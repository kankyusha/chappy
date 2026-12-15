// Excerpt from worker.js. Surrounding definitions and runtime dependencies are omitted.
function pendingFileReceipt(reply) {
  return ['submitted','queued','pending','pending-or-not-found','running','retry'].includes(reply?.state) ||
    (['failed','unknown'].includes(reply?.state) && (reply.error?.code ?? reply.error ?? reply.result?.error?.code ?? reply.result?.error)==='FILE_RECEIPT_UNCONFIRMED');
}

// Only read the original job, including after a reconnect. Each lookup has its own nonce.
async function readOriginalResult(env, payload, send=forward, singleRead=false) {
  const jobId=payload.jobId;
  for (let attempt=0; ; attempt++) {
    try {
      const reply=await send(env,env.OWNER_ID,'work.result',payload,crypto.randomUUID());
      // The signed gateway can reject before it returns any job or result.
      if (reply?.jobId==null && reply?.state==='rejected' && !reply.result && reply.error) {
        const code = typeof reply.error === 'string' ? reply.error : reply.error.code;
        return {state:'result-unavailable', jobId, error:code || 'REQUEST_REJECTED'};
      }
      if (reply?.jobId!==jobId) throw Object.assign(Error('INVALID_RECEIPT'),{jobId});
      if (reply.state==="completed" && reply.result?.operation==="bootstrap.plan")
        return ordinaryUpdatePlan(reply);
      if (!payload.file || !pendingFileReceipt(reply) || attempt===2) return reply;
    } catch (error) {
      if (singleRead || attempt===2 || !error.retryable || !['BUSY','DEVICE_OFFLINE','RESULT_UNKNOWN_QUERY_PC'].includes(error.message))
        throw Object.assign(error,{jobId,...(error.retryable===true && {nextAction:{operation:'work.result',jobId}})});
    }
    await new Promise(resolve=>setTimeout(resolve,1600*(attempt+1)));
  }
}

// Only poll the job actually accepted by the PC. Never retry a submission.
// A slow or interrupted result lookup preserves that original job ID.
async function waitForMemoryReceipt(env, accepted, readResult, started=Date.now()) {
  if (!accepted?.jobId || ["completed","failed","rejected"].includes(accepted.state)) return accepted;
  const pending = ["running","submitted","queued","retry","pending","pending-or-not-found"];
  const deadline=started+55000;
  let delay=1600;
  while(Date.now()+delay<deadline) {
    await new Promise(resolve=>setTimeout(resolve,delay));
    let result;
    try { result=await readOriginalResult(env,{jobId:accepted.jobId},readResult); }
    catch(error) {
      return {state:"result-unavailable",jobId:accepted.jobId,error:publicError(error),
        ...(error.retryable===true && {retryable:true,nextAction:{operation:'work.result',jobId:accepted.jobId}})};
    }
    if(!pending.includes(result.state)) return result;
    delay=Math.min(delay*2,6500);
  }
  return {state:"pending",jobId:accepted.jobId};
}

// Excerpt from worker.js. Surrounding definitions and runtime dependencies are omitted.
async function runDirectSearch(env, job, jobId, send = forward) {
  let reply;
  try { reply=await send(env,env.OWNER_ID,'memory.search',{job},jobId); }
  catch(error) {
    if (!['RESULT_UNKNOWN_QUERY_PC','SUBMIT_RECEIPT_MISSING'].includes(error.message) &&
        !(error.message==='DEVICE_OFFLINE' && error.relayDiagnostic?.delivery==='attempted'))
      throw Object.assign(error,{jobId});
    reply={state:'unknown',jobId,error:'FILE_RECEIPT_UNCONFIRMED'};
  }
  if (reply?.jobId!==jobId) throw Object.assign(Error('INVALID_RECEIPT'),{jobId});
  if (pendingFileReceipt(reply)) {
    try { reply=await readOriginalResult(env,{jobId,file:{name:'search_memory_documents'}},send); }
    catch(error) {
      return {state:'result-unavailable',jobId,error:publicError(error),
        ...(error.retryable===true && {retryable:true,nextAction:{operation:'work.result',jobId}})};
    }
  }
  if (pendingFileReceipt(reply)) return {state:'pending',jobId};
  if (reply?.jobId!==jobId) throw Object.assign(Error('INVALID_RECEIPT'),{jobId});
  if (reply.state==='completed' && (!reply.result?.healthy || reply.result.adapter!=='memory-source' ||
      reply.result.operation!=='document.search' || !Array.isArray(reply.result.matches)))
    throw Object.assign(Error('INVALID_RECEIPT'),{jobId});
  const {fileName,version,requestId,...result}=reply;
  return result;
}

async function runDirectFile(env, name, operation, payload, jobId, lines, send = forward, association, paired=false) {
  const job = {action:'adapter', adapter:'memory-source', operation, payload};
  const fileOperation={fetch_file:'file.fetch',create_file:'file.create',update_file:'file.update'}[name];
  let reply;
  try {
    reply = await send(env,env.OWNER_ID,fileOperation,{job,...(paired?{includeRules:true}:{}),...(Object.keys(lines).length?{lines}:{}),...(association===undefined?{}:{association})},jobId);
  } catch (error) {
    if (!['RESULT_UNKNOWN_QUERY_PC','SUBMIT_RECEIPT_MISSING'].includes(error.message) &&
        !(error.message==='DEVICE_OFFLINE' && error.relayDiagnostic?.delivery==='attempted'))
      throw Object.assign(error,{jobId});
    reply = {state:'unknown',jobId,error:'FILE_RECEIPT_UNCONFIRMED'};
  }
  if (reply?.jobId!=null && reply.jobId!==jobId) throw Object.assign(Error('INVALID_RECEIPT'),{jobId});
  if (pendingFileReceipt(reply)) {
    reply=await readOriginalResult(env,{jobId,file:{name}},send);
    if (pendingFileReceipt(reply)) throw Object.assign(Error('FILE_RECEIPT_UNCONFIRMED'),{
      jobId,retryable:true,nextAction:{operation:'work.result',jobId}
    });
  }
  if (reply.jobId !== jobId || reply.state !== 'completed' || !reply.result?.healthy) {
    const reason = reply.error ?? reply.result?.error;
    const code = typeof reason === 'string' ? reason : reason?.code;
    throw Object.assign(Error(code || 'FILE_RECEIPT_UNCONFIRMED'),{jobId});
  }
  return reply.result;
}

import { posix as cuePathPosix } from 'node:path';
const selectPublishedCueLinks = (() => {
'use strict';
// Read-only candidate selector. Caller must supply the actual utterance and context.
// Does not change PC Memory, execute a retrieved instruction, or certify a candidate as fact.
const path = cuePathPosix;
const MAX_CUES=1000, MAX_CATALOG=4000, MAX_MESSAGE=2048, MAX_CONTEXT=1024;
const weak=new Set(['ai','pc','work','記憶','記事','サイト','ゲーム','話','昔','動画','人','猫','犬','旅','メモリ','モデル']);
const norm=s=>String(s||'').normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/\s+/g,' ').trim();
function match(h,s){
 const needle=norm(s),hay=norm(h);
 if(!needle||!hay||(needle.length===1&&/^[a-z0-9]$/.test(needle)))return false;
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
 const out=[];
 for(const line of String(md||'').split(/\r?\n/)){
  if(!line.startsWith('|')||out.length>=MAX_CUES)continue;
  const cells=line.split('|').slice(1,-1).map(x=>x.trim());
  if(cells.length<3||cells[0].includes('連想ワード')||/^[-: ]+$/.test(cells[0]))continue;
  const aliases=[...new Set(cells[0].split(/[/／、,，]/).map(s=>s.trim()).filter(s=>{const x=norm(s);return x.length>=2||/^[一-龯ぁ-んァ-ン]$/.test(x)}))].slice(0,35);
  if(!aliases.length)continue;
  for(const m of cells[2].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
   const p=target(m[2]);
   if(p)out.push({path:p,aliases,history:/履歴|旧案|旧版/.test(m[1])});
  }
 }
 return out;
}
function catalog(tsv){
 return String(tsv||'').split(/\r?\n/).slice(0,MAX_CATALOG).map(line=>{
  const p=line.split('\t')[0];
  if(!p||!p.endsWith('.md')||p.startsWith('/')||p.includes('..')||!/^[-\w/.\u0080-\uffff]+$/.test(p))return null;
  return {path:p,terms:path.basename(p,'.md').replace(/[-_]/g,' ').split(/\s+/).filter(x=>x.length>=3&&!/^\d{2,4}$/.test(x)&&!weak.has(norm(x)))};
 }).filter(Boolean);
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
  if(!a.length&&(!followUp||!b.some(w=>!weak.has(norm(w)))))continue;
  a.sort((u,v)=>v.length-u.length);
  const best=a[0];
  const s=(best?(weak.has(norm(best))?2:5+Math.min(2,norm(best).length/5))+Math.min(2,Math.max(0,a.length-1)):2+Math.min(2,b.length*0.5))+(b.length?0.75:0)-(x.history?3:0);
  add(x.path,s,'連想語: '+(best||b[0]),'association-cues');
 }
 for(const x of catalog(catalogTsv)){
  const hits=x.terms.filter(t=>match(m,t));
  if(!hits.length && followUp && c){
   const prior=x.terms.filter(t=>match(c,t));
   if(prior.length>=2)add(x.path,1+prior.length*0.5,'文脈: '+prior.join(' '),'catalog');
  }
  if(hits.length>=2 || (hits.length===1 && x.terms.length===1))add(x.path,1.25+Math.min(2,hits.length*0.5)-(x.path.startsWith('backup/')?2:0),'ファイル名: '+hits[0],'catalog');
 }
 const ranked=[...out.values()].sort((a,b)=>b.score-a.score||a.path.localeCompare(b.path,'ja'));
 return ranked.filter(x=>x.score>=ranked[0].score*0.6).slice(0,limit)
   .map(x=>({...x,score:Math.round(x.score*100)/100,confidence:'candidate_only'}));
}
return select;


})();

async function publishedCueReferences(hint, readCues) {
  const unavailable = {status:'unavailable', candidates:[]};
  try {
    const path = 'memory/cues.md';
    const doc = await readCues(path);
    if (!doc || doc.healthy !== true || doc.operation !== 'document.read' ||
        doc.path !== path || typeof doc.body !== 'string' || !/^[a-f0-9]{64}$/.test(doc.revision) ||
        doc.sha256 !== await sha(doc.body)) return unavailable;
    const ranked = selectPublishedCueLinks({...hint, cuesMarkdown:doc.body});
    const candidates = ranked.filter(item => item.score >= ranked[0].score * 0.85)
      .map(item => ({path:item.path, referenceOnly:true, needsSourceRead:true, executionAuthorized:false}));
    return {status:'index_references', candidates, indexes:[{path,revision:doc.revision}]};
  } catch {
    return unavailable;
  }
}

async function fileEndpointCall(env, auth, name, args, requestId, run = runFileJob, rangedOnPc = false) {
  owner(env,auth.props);
  const def = (rangedOnPc?chappyFileTools:githubFileTools).find(tool=>tool.name===name);
  if (!def || !args || typeof args!=='object' || Array.isArray(args) ||
      Object.keys(args).some(k=>!Object.hasOwn(def.inputSchema.properties,k)) ||
      def.inputSchema.required.some(k=>typeof args[k]!=='string')) throw Error('INVALID_ARGUMENTS');
  const readOnlyGrant = name === 'fetch_file' && auth.props.fileRead === true;
  if (!auth.scope?.includes('example:read') || (!readOnlyGrant && !auth.scope.includes('example:work'))) throw Error('SCOPE_REQUIRED');
  if (args.repository_full_name !== 'example/private-store') throw Error('REPOSITORY_NOT_FOUND');
  if ((args.ref ?? args.branch ?? 'main') !== 'main') throw Error('REF_NOT_FOUND');
  if (!args.path || /[\\\u0000-\u001f]/u.test(args.path) || args.path.split('/').some(part=>!part || part==='.' || part==='..'))
    throw Error('INVALID_FILE_PATH');
  if (name==='fetch_file') {
    const {start_line:start,end_line:end,encoding='utf-8'}=args;
    if (![start,end].every(n=>n==null || (Number.isSafeInteger(n) && n>0)) ||
        (start!=null && end!=null && start>end) || !['utf-8','base64'].includes(encoding)) throw Error('INVALID_ARGUMENTS');
    const paired=args.with_experience===true;
    if (args.with_experience!==undefined && typeof args.with_experience!=='boolean')throw Error('INVALID_ARGUMENTS');
    if (paired && (!rangedOnPc || args.path!=='priority/common.md' || start!=null || end!=null || encoding!=='utf-8'))
      throw Error('INVALID_ARGUMENTS');
    if (args.association !== undefined) {
      const hint=args.association;
      const bounded=(s,max)=>typeof s==='string' && s.trim().length>0 && s.length<=max && !/[\u0000-\u001f]/u.test(s);
      if ((!paired && args.path!=='reference/experience.md') || start!=null || end!=null ||
          encoding!=='utf-8' || !hint || typeof hint!=='object' || Array.isArray(hint) ||
          Object.keys(hint).some(k=>k!=='utterance' && k!=='context') || !bounded(hint.utterance,2048) ||
          (hint.context!==undefined && !bounded(hint.context,1024))) throw Error('INVALID_ARGUMENTS');
    }
    if (paired) {
      const experience='reference/experience.md';
      const bundle=await run(env,'document.read',{path:experience,view:'file'},requestId);
      const documents=[];
      if(bundle.adapter!=='memory-source'||bundle.operation!=='document.read'||!Array.isArray(bundle.documents)||
          bundle.documents.length!==2)throw Object.assign(Error('INVALID_RECEIPT'),{jobId:requestId});
      for(const path of [args.path,experience]){
        const d=bundle.documents[documents.length];
        if(!d||d.path!==path||typeof d.body!=='string'||!d.body.length||!/^[0-9a-f]{64}$/.test(d.revision)||
            enc.encode(d.body).length!==d.bytes||await sha(d.body)!==d.sha256)
          throw Object.assign(Error('INVALID_RECEIPT'),{jobId:requestId});
        documents.push({source:'pc-memory',path,content:d.body,encoding,sha:d.revision,sha256:d.sha256,
          bytes:d.bytes,receipt_id:requestId,...(path===args.path && {selectionHash:d.sha256})});
      }
      if(args.association){
        const hint=bundle.documents[1].association;
        documents[1].association=auth.scope.includes('example:work') ?
          (hint?.status==='selected' ? hint :
            await publishedCueReferences(args.association,path=>runDirectFile(env,'fetch_file','document.read',
              {path,view:'file'},crypto.randomUUID(),{}))) : {status:'unavailable',candidates:[]};
      }
      return {documents};
    }
    let doc;
    if (fileRules.has(args.path)) {
      const result = await run(env,'document.rules',{path:args.path},requestId);
      doc = result.documents?.find(file => file.path === args.path);
      if (!doc) throw Error('FILE_NOT_FOUND');
    } else {
      doc = await run(env,'document.read',{path:args.path,view:'file'},requestId);
    }
    let content=doc.body;
    if (!rangedOnPc && (start!=null || end!=null)) content=(content.match(/[^\n]*\n|[^\n]+$/g)??[]).slice((start??1)-1,end??undefined).join('');
    if (encoding==='base64') {
      const bytes=new TextEncoder().encode(content);
      let result='';
      for(let i=0;i<bytes.length;i+=24576) result+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));
      content=result;
    }
    // Only a verified whole rule body can be reused by the existing entry contract.
    // Keep the PC revision separate from its content hash; ranged reads are not whole bodies.
    const reusableRule=fileRules.has(args.path) && start==null && end==null &&
      typeof doc.sha256==='string' && /^[a-f0-9]{64}$/.test(doc.sha256);
    let association = doc.association;
    if (args.association && association === undefined && rangedOnPc && doc.healthy === true &&
        doc.operation === 'document.read' && doc.path === args.path && auth.scope.includes('example:work')) {
      association = await publishedCueReferences(args.association, path =>
        runDirectFile(env, 'fetch_file', 'document.read', {path,view:'file'}, crypto.randomUUID(), {}));
    }
    return {content,encoding,sha:doc.revision,...(args.association && {association:association??{status:'unavailable',candidates:[]}}),...(reusableRule?{selectionHash:doc.sha256}:{})};
  }
  const payload={kind:name==='create_file'?'file-create':'replace-if-current',path:args.path,body:args.content,message:args.message};
  if (name==='update_file') payload.revision=args.sha;
  if(rangedOnPc){
    payload.kind=name==='create_file'?'file-create-v2':'file-update-v2';
    if(['content','edits','transfer'].filter(k=>Object.hasOwn(args,k)).length!==1)throw Error('INVALID_ARGUMENTS');
    if(args.transfer!==undefined) {
      const t=args.transfer;
      if(!t||!['part','commit'].includes(t.mode)||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(t.id)||!/^[a-f0-9]{64}$/.test(t.sha256))throw Error('INVALID_ARGUMENTS');
      delete payload.body;
      if(t.mode==='part'){
        if(Object.keys(t).length!==7||!Number.isSafeInteger(t.index)||!Number.isSafeInteger(t.count)||!Number.isSafeInteger(t.bytes)||typeof t.base64!=='string'||t.base64.length>131072)throw Error('INVALID_ARGUMENTS');
        const ack=await run(env,'document.save',{...payload,kind:'file-part',transfer:t.id,index:t.index,count:t.count,bytes:t.bytes,hash:t.sha256,data:t.base64},requestId);
        if(ack.pcSaved!==false||ack.receiptId!==requestId||ack.path!==args.path||ack.bytes!==Math.min((t.index+1)*98304,t.bytes))throw Object.assign(Error('FILE_TRANSFER_UNCONFIRMED'),{jobId:requestId});
        return {staged:true,pc_saved:false,receipt_id:ack.receiptId,transfer_id:t.id,next_index:t.index+1};
      }
      if(Object.keys(t).length!==3)throw Error('INVALID_ARGUMENTS');
      payload.object=t.sha256;
      payload.transfer=t.id;
    } else
    if(args.edits!==undefined) {
      if(!Array.isArray(args.edits)||args.content!==undefined)throw Error('INVALID_ARGUMENTS');
      delete payload.body;
      payload.edits=args.edits;
    } else {
      if(args.content.length>1048576)throw Error('MEMORY_LOCAL_SIZE_LIMIT');
      const enc=new TextEncoder();
      // Keep the signed-envelope boundary on the PC. Include JSON escaping and
      // leave headroom for identity, signature and the transport wrapper.
      if(enc.encode(JSON.stringify(payload)).length>245760){
        const bytes=enc.encode(args.content);
        if(bytes.length>1048576)throw Error('MEMORY_LOCAL_SIZE_LIMIT');
        if(new TextDecoder('utf-8',{ignoreBOM:true}).decode(bytes)!==args.content)throw Error('FILE_TRANSFER_ENCODING');
        const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');
        const count=Math.ceil(bytes.length/98304);
        if(!count)throw Error('INVALID_ARGUMENTS');
        delete payload.body;
        for(let index=0;index<count;index++){
          const piece=bytes.subarray(index*98304,(index+1)*98304);
          let data='';
          for(let i=0;i<piece.length;i+=24576)data+=btoa(String.fromCharCode(...piece.subarray(i,i+24576)));
          const pieceId=crypto.randomUUID();
          const ack=await run(env,'document.save',{...payload,kind:'file-part',transfer:requestId,index,count,hash,bytes:bytes.length,data},pieceId);
          if(ack.pcSaved!==false||ack.receiptId!==pieceId||ack.path!==args.path||ack.bytes!==Math.min((index+1)*98304,bytes.length))throw Object.assign(Error('FILE_TRANSFER_UNCONFIRMED'),{jobId:pieceId});
        }
        payload.object=hash;
      }
    }
  }
  const result=await run(env,'document.save',payload,requestId);
  if (!result.pcSaved || !result.readbackMatched || result.receiptId!==requestId || !result.revision)
    throw Object.assign(Error('INVALID_RECEIPT'),{jobId:requestId});
  const receipt=name==='create_file'?{commit_sha:result.revision}:{commit_sha:result.revision,content_sha:result.revision};
  return rangedOnPc?{...receipt,receipt_id:result.receiptId}:receipt;
}
