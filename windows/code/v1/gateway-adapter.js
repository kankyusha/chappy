// Excerpt from gateway-adapter.js. Surrounding definitions and runtime dependencies are omitted.
'use strict';
const crypto=require('crypto'),{DatabaseSync}=require('node:sqlite');
const c=require('./common'),u=require('./adapter-utils'),p=require('./gateway-protocol'),api=require('./local-api'),approvals=require('./approvals');

// Excerpt from gateway-adapter.js. Surrounding definitions and runtime dependencies are omitted.
const fileOperations=Object.freeze({'file.fetch':'fetch_file','file.create':'create_file','file.update':'update_file','memory.search':'search_memory_documents'});
const fileReadNames=new Set(['fetch_file','search_memory_documents']);
function fileName(e){return Object.hasOwn(fileOperations,e.operation)?fileOperations[e.operation]:undefined;}

// Excerpt from gateway-adapter.js. Surrounding definitions and runtime dependencies are omitted.
 function rangeResult(result,line) {
  if(line.start===undefined && line.end===undefined)return result;
  const part=body=>(body.match(/[^\n]*\n|[^\n]+$/g)??[]).slice((line.start??1)-1,line.end).join('');
  if(result.operation==='document.rules')
   return {...result,documents:result.documents.map(doc=>({...doc,body:part(doc.body)}))};
  return {...result,body:part(result.body)};
 }
 function checkCommon(subject,principal){
  const rule={action:'adapter',adapter:'memory-source',operation:'document.rules',payload:{path:'priority/common.md'}};
  require('./memory-document.cjs').authorize(rule,subject);
  require('./common-entry.cjs').admit(rule,principal,subject,[],id=>strictOwned(id,{principal}));
  guard(rule);
 }
 function canReadNow(envelope){
  const {job,lines,chatRead}=envelope.payload;
  // The verified pair and the legacy full experience read use this same job.
  // Eligibility depends on the document, never on an assumed caller identity.
  const experience=envelope.operation==='file.fetch' && !lines &&
    job?.operation==='document.read' && job.payload?.view==='file' &&
    job.payload.path==='reference/experience.md';
  if(!(experience || chatRead && fileReadNames.has(fileName(envelope))))return false;
  const base=c.path.join(c.root,'data','memory','local-first');
  if(c.fs.existsSync(c.path.join(base,'writer.lock')))return false;
  const tx=c.read(c.path.join(base,'manifest-transaction.json'),null);
  return !tx || tx.state==='completed' && (tx.eventKind!=='local' ||
    require('./memory-local-first-io.cjs').create().receipt(tx.eventId)?.state==='completed');
 }
 const fileRuns=new Map();
 async function executeFile(envelope,admission) {
  const id=envelope.requestId,name=fileName(envelope);
  if(fileRuns.has(id))return fileRuns.get(id);
  if(admission.state==='running')return fileStatus(id,name,envelope.issuer+'|'+envelope.subject);
  if(admission.state!=='submitted'||admission.fileName!==name)return admission;
  const original=JSON.stringify(admission);
  const running={...admission,state:'running'};
  const dbRunning=JSON.stringify(running);
  const won=db.prepare('UPDATE receipts SET response=? WHERE id=? AND response=?').run(dbRunning,id,original).changes;
  if(!won)return fileStatus(id,name,envelope.issuer+'|'+envelope.subject);
  const delivery=Promise.withResolvers();
  const task=(async()=>{
   let reply;
   const job={...envelope.payload.job,id,created:new Date(envelope.issuedAt).toISOString(),state:'running'};
   try{
    const core=require('./core');
    const execute=async()=>{
     guard(job);
     const pair=envelope.payload.includeRules===true;
     const head=()=>c.read(c.path.join(c.root,'data','memory','sources','current.json'),null)?.manifestHash;
     let rule,stamp;
     if(pair){
      const principal=envelope.issuer+'|'+envelope.subject;
      checkCommon(policy().subjects?.[principal],principal);
      stamp=head();
      [rule]=require('./pc-rule-documents.cjs').readSources(['priority/common.md']);
     }
     const result=await core.execute(job);
     if(!result?.healthy || (!fileReadNames.has(name) && (result.receiptId!==id||!result.pcSaved||!result.readbackMatched)))p.fail('INVALID_RECEIPT');
     const response={state:'completed',jobId:id,result:rangeResult(result,envelope.payload.lines||{}),fileName:name};
     if (envelope.payload.association && result.path === job.payload.path)
      // Match the stored JSON projection before the first delivery. Optional evidence fields can be undefined.
      response.result.association = JSON.parse(JSON.stringify(recallModule().fromPC(envelope.payload.association)));
     if(pair){
      if(!stamp || head()!==stamp || result.path!==job.payload.path || result.operation!=='document.read')
       p.fail('SOURCE_VIEW_STALE');
      const {path,revision,content:body,bytes,sha256}=rule;
      const exp={path:result.path,revision:result.revision,body:result.body,bytes:result.bytes,sha256:result.sha256};
      if(envelope.payload.association)exp.association=response.result.association;
      response.result={adapter:'memory-source',operation:'document.read',healthy:true,
       documents:[{path,revision,body,bytes,sha256},exp]};
     }
     if(Buffer.byteLength(JSON.stringify(response))>(fileReadNames.has(name)?8*1024*1024:262144))p.fail('RESULT_TOO_LARGE');
     // Commit the local result before permitting publication or delivering it.
     if(!db.prepare('UPDATE receipts SET response=? WHERE id=? AND response=?').run(JSON.stringify(response),id,dbRunning).changes)p.fail('FILE_RECEIPT_UNCONFIRMED');
     if(!fileReadNames.has(name)){
      // The verified PC receipt is durable. Keep the writer slot until publication finishes.
      delivery.resolve(response);
      try{await require('./memory-active-publication.cjs').afterJob({...job,state:'completed',result});}
      catch(error){c.log('core',/^[A-Z][A-Z0-9_]{1,95}$/.test(error.code||'')?error.code:'MEMORY_PUBLICATION_DEFERRED');}
     }
     return response;
    };
    // Rule reads use a verified, committed snapshot and can run while the general queue is busy.
    reply=(name==='fetch_file' && job.operation==='document.rules') || canReadNow(envelope) ? await execute() : await core.runFileWhenIdle(execute);
   }catch(error){
    const code=error.gatewayError||error.adapterError||error.commonEntryError?error.code:'FILE_RECEIPT_UNCONFIRMED';
    reply={...fileResult(id,code),fileName:name};
    if(code!=='FILE_RECEIPT_UNCONFIRMED' && fileReadNames.has(name))
     db.prepare('UPDATE receipts SET response=? WHERE id=? AND response=?').run(JSON.stringify(reply),id,dbRunning);
    else if(!fileReadNames.has(name) && code!=='FILE_RECEIPT_UNCONFIRMED' && !require('./memory-local-first-io.cjs').create().receipt(id))
     db.prepare('UPDATE receipts SET response=? WHERE id=? AND response=?').run(JSON.stringify(reply),id,dbRunning);
   }
   return reply;
  })();
  task.then(delivery.resolve,delivery.reject);
  fileRuns.set(id,delivery.promise);
  try{return await delivery.promise;}finally{fileRuns.delete(id);}
 }

// Excerpt from gateway-adapter.js. Surrounding definitions and runtime dependencies are omitted.
let recallInstance;
function recallModule(){ return recallInstance ??= (() => { const module = {exports:{}};
'use strict';

const {select,cues} = (() => { const module = {exports:{}};
'use strict';
// Read-only candidate selector. Caller must supply the actual utterance and context.
// Does not change PC Memory, execute a retrieved instruction, or certify a candidate as fact.
const path=require('node:path').posix;
let lastCues,lastCatalog;
const MAX_MESSAGE=2048, MAX_CONTEXT=1024;
const weak=new Set(['ai','pc','work','記憶','記事','サイト','ゲーム','話','昔','動画','人','猫','犬','旅','メモリ','モデル']);
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
function match(h,s){
 const needle=norm(s),hay=norm(h);
 if(!needle||!hay||(needle.length===1&&/^[a-z0-9]$/.test(needle)))return false;
 if(/^[a-z][0-9]$/.test(needle))return new RegExp('(^|[^a-z0-9_%./-])'+needle+'(?![a-z0-9_/-]|[.][a-z0-9])').test(hay);
 if(/^[a-z0-9 ]+$/.test(needle)){
  const n=needle.replace(/[.*+?^$()|[\]{}\\]/g,'\\$&');
  return new RegExp('(^|[^a-z0-9])'+n+'(?=$|[^a-z0-9])','u').test(hay);
 }
 return hay.includes(needle);
}
function target(link){
 if(!link||/^(https?:|data:|file:|#)/i.test(link)||/[\\\x00-\x1f]/.test(link))return null;
 const fragment=link.split(/[?#]/)[0];
 const p=path.normalize(path.join('memory',fragment));
 return !fragment||fragment.startsWith('/')||/^[a-z][a-z0-9+.-]*:/i.test(fragment)||p==='..'||p.startsWith('../')||!p.endsWith('.md')?null:p;
}
function cues(md){
 if(lastCues&&lastCues.md===md)return lastCues.out;
 const out=[];
 for(const line of String(md||'').split(/\r?\n/)){
  if(!line.startsWith('|'))continue;
  const cells=line.split('|').slice(1,-1).map(x=>x.trim());
  if(cells.length<3||cells[0].includes('連想ワード')||/^[-: ]+$/.test(cells[0]))continue;
  const aliases=[...new Set(cells[0].split(/[/／、,，]/).map(s=>s.trim()).filter(s=>{const x=norm(s);return x.length>=2||/^[一-龯ぁ-んァ-ン]$/.test(x)}))].slice(0,35);
  if(!aliases.length)continue;
  for(const m of cells[2].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
   const p=target(m[2]);
   if(p)out.push({path:p,aliases,history:/履歴|旧案|旧版/.test(m[1])});
  }
 }
 lastCues={md,out};return out;
}
function catalog(tsv){
 if(lastCatalog&&lastCatalog.tsv===tsv)return lastCatalog.out;
 const out=String(tsv||'').split(/\r?\n/).map(line=>{
  const p=line.split('\t')[0];
  if(!p||!p.endsWith('.md')||p.startsWith('/')||p.includes('..')||!/^[-\w/.\u0080-\uffff]+$/.test(p))return null;
  return {path:p,terms:path.basename(p,'.md').replace(/[-_]/g,' ').split(/\s+/).filter(x=>x.length>=3&&!/^\d{2,4}$/.test(x)&&!weak.has(norm(x)))};
 }).filter(Boolean);
 lastCatalog={tsv,out};return out;
}
function select({utterance,context='',cuesMarkdown='',catalogTsv='',limit=3,visible=()=>true}={}){
 if(typeof utterance!=='string'||!utterance.trim()||utterance.length>MAX_MESSAGE)throw Error('ASSOCIATION_UTTERANCE_INVALID');
 if(typeof context!=='string'||context.length>MAX_CONTEXT)throw Error('ASSOCIATION_CONTEXT_INVALID');
 if(!Number.isInteger(limit)||limit<1||limit>3)throw Error('ASSOCIATION_LIMIT_INVALID');
 const m=norm(utterance),c=norm(context),out=new Map();
 const followUp=/(それ|さっき|あれ|続き|前の|その|覚え|思い出|やろ|再開|増え|減っ|戻っ)/.test(m);
 function add(p,score,reason,source){
  if(score<=0||!visible(p))return;
  const date=/(20\d{2})[-年/](\d{1,2})(?:[-月/](\d{1,2}))?/.exec(m+' '+c);
  if(date && p.includes(date[1]+'-'+date[2].padStart(2,'0')+(date[3]?'-'+date[3].padStart(2,'0'):'')))score+=1;
  const entry=out.get(p)||{path:p,score:0,reasons:[],sources:[],referenceOnly:true,needsSourceRead:true};
  entry.score+=score;
  if(entry.reasons.length<3&&!entry.reasons.includes(reason))entry.reasons.push(reason);
  if(!entry.sources.includes(source))entry.sources.push(source);
  out.set(p,entry);
 }
 for(const x of cues(cuesMarkdown)){
  const a=x.aliases.filter(w=>match(m,w)),b=x.aliases.filter(w=>match(c,w));
  if(!a.length&&!b.length)continue;
  if(!b.length&&a.every(w=>weak.has(norm(w)))&&!followUp&&!/(だっけ|の話|以前|当時|取り違|覚え|言って)/.test(m))continue;
  if(!a.length&&(!followUp||!b.some(w=>!weak.has(norm(w)))))continue;
  a.sort((u,v)=>v.length-u.length);
  const best=a[0];
  const s=(best?(weak.has(norm(best))?2:5+Math.min(2,norm(best).length/5))+Math.min(2,Math.max(0,a.length-1)):2+Math.min(2,b.length*0.5))+(b.length?0.75:0);
  add(x.path,s,'連想語: '+(best||b[0]),'association-cues');
 }
 for(const x of catalog(catalogTsv)){
  const hits=x.terms.filter(t=>m.includes(norm(t))&&match(m,t));
  if(!hits.length && followUp && c){
   const prior=x.terms.filter(t=>c.includes(norm(t))&&match(c,t));
   if(prior.length>=2)add(x.path,1+prior.length*0.5,'文脈: '+prior.join(' '),'catalog');
  }
  if(hits.length>=2 || (hits.length===1 && x.terms.length===1))add(x.path,1.25+Math.min(2,hits.length*0.5),'ファイル名: '+hits[0],'catalog');
 }
 const ranked=[...out.values()].sort((a,b)=>b.score-a.score||a.path.localeCompare(b.path,'ja'));
 return ranked.filter(x=>x.score>=ranked[0].score*0.6).slice(0,limit)
   .map(x=>({...x,score:Math.round(x.score*100)/100,confidence:'candidate_only'}));
}
module.exports={select,cues,catalog,match};


return module.exports; })();
const indexes = ['memory/cues.md', 'index/catalog.tsv'];

function validHint(hint) {
  const bounded = (s, max) => typeof s === 'string' && s.trim().length > 0 &&
    s.length <= max && !/[\u0000-\u001f]/u.test(s);
  return hint && typeof hint === 'object' && !Array.isArray(hint) &&
    Object.keys(hint).every(k => k === 'utterance' || k === 'context') &&
    bounded(hint.utterance, 2048) && (hint.context === undefined || bounded(hint.context, 1024));
}

function retrieve(hint, manifest, readIndex) {
  if (!validHint(hint)) throw Error('ASSOCIATION_HINT_INVALID');
  const byPath = new Map(manifest.rows.map(row => [row.path, row]));
  const docs = indexes.map(path => {
    const row = byPath.get(path);
    if (!row || row.key !== 'private-store/' + path || !row.appliedRevision) throw Error('INDEX_UNAVAILABLE');
    const doc = readIndex(row.key);
    if (doc.revision !== row.appliedRevision || doc.path !== path) throw Error('INDEX_CHANGED');
    return doc;
  });
  const visible = path => {
    const row = byPath.get(path);
    return row && row.key === 'private-store/' + path && row.appliedRevision &&
      !row.synthetic && !row.relocated && !row.relocatedTo &&
      !['quarantine','conflict-local-edited'].includes(row.disposition) &&
      (row.normalSearch === true || row.role === 'history' || row.retrievalState === 'history_only');
  };
  const candidates = select({...hint, cuesMarkdown:docs[0].body, catalogTsv:docs[1].body, visible})
    .filter((item, index, ranked) => item.score >= ranked[0].score * 0.85)
    .map(item => ({...item, revision:byPath.get(item.path).appliedRevision,
      role:byPath.get(item.path).role, retrievalState:byPath.get(item.path).retrievalState||(byPath.get(item.path).role==='history'?'history_only':undefined), referenceOnly:true, executionAuthorized:false}));
  if (/たっけ|たかった|何て言った|だっけ|だった|してた|話した|言ってた|決めた|覚えて|思い出|以前|当時|この前|取り違え|元ネタ|何行|どっち|題名|犬種|どんな|何だ|どこから|実際|届いて|何を|どこの|いつ|変更|訂正|どうな|その後|苦手|届い|起点|昇格|昔|先月|前回|どこ|どう|どの|なぜ|何[がとて人件秒番]|誰|どれ|どちら|[0-9]月[0-9]+日|[たっ]け|た[のと時よ話？?]|て[たい]|頼ん|言っ|聞い|求め|話で|の件|のあと|あの|最終|当初|発端|実利用|報告し|本人が|挙げ|伝え|考え|見送|決ま|答え|調べた|後の|紹介され|作った|直した|対処し|抗議し/.test((hint.utterance+" "+(hint.context||"")).normalize("NFKC"))) try {
    const groups=[...new Map(cues(docs[0].body).map(x=>[JSON.stringify(x.aliases),x.aliases])).values()];
    const hits=require("./memory-document.cjs").recallPC(hint,byPath,visible,groups,require("./memory-adapter").readVersion);
    if(hits.length||hits.hold){
      // Retain original index-only references for multi-part questions when space permits.
      if(!hits.hold&&hits.length<3&&(hint.utterance.match(/[?？]/g)||[]).length>=2)
        for(const v of candidates)if(hits.length<3&&v.role==='writing'&&!hits.some(x=>x.path===v.path))hits.push(v);
      candidates.splice(0,candidates.length,...hits);
      if(hits.missing?.length)return {status:'selected',candidates,unresolved:hits.missing,indexes:docs.map(({path,revision})=>({path,revision}))};
    }
  }catch{} // Preserve ordinary association if hints cannot be built.
  return {status:'selected', candidates, indexes:docs.map(({path,revision}) => ({path,revision}))};
}

function fromPC(hint) {
  try {
    const source = require('./memory-source-integration').create({});
    const read = require('./memory-document.cjs').documentRead;
    const selectMemory = require('./memory-context').select;
    return retrieve(hint, source.manifest(), key => read(key, p => selectMemory(p, true), true));
  } catch {
    return {status:'unavailable', candidates:[]};
  }
}
module.exports = {validHint, retrieve, fromPC};

return module.exports; })(); }
