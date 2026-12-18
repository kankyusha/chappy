'use strict';
const {fs,path,read,save,hash,fail,directory,immutable}=require('./adapter-utils');
const operations=['read','save','correct','search','rules','current','history','index','health'];
let cache=new Map();
let verifiedIndexCache=null;
function locations(){const dir=directory('data','memory');return {dir,ledger:path.join(dir,'ledger.json'),versions:directory('data','memory','versions')};}
function ledger(){return read(locations().ledger,{generation:0,documents:{},receipts:{}});}
function validate(j,queryLimit=256){if(!operations.includes(j.operation))return 'Memory operation not allowed';const p=j.payload||{};if(!p||typeof p!=='object'||Array.isArray(p))return 'Invalid payload';if(['read','save','correct','history'].includes(j.operation)&&(typeof p.key!=='string'||!p.key||p.key.length>300||['__proto__','constructor','prototype'].includes(p.key)))return 'Memory key required';if(['save','correct'].includes(j.operation)){if(typeof p.content!=='string'||Buffer.byteLength(p.content)>1048576)return 'Memory content limit';if(p.expectedRevision!==null&&!/^[a-f0-9]{64}$/.test(p.expectedRevision||''))return 'Explicit expectedRevision required (null for creation)';if(p.kind!==undefined&&!['note','rule','current','archive','reference'].includes(p.kind))return 'Invalid memory kind';}if(p.history!==undefined&&typeof p.history!=='boolean')return 'History flag';if(p.query!==undefined&&(typeof p.query!=='string'||p.query.length>queryLimit))return 'Query limit';return null;}
function version(rev){if(!/^[a-f0-9]{64}$/.test(rev||''))fail('INVALID_REVISION');const v=read(path.join(locations().versions,rev+'.json'),null);if(!v||hash(v)!==rev)fail('CORRUPT_VERSION');return v;}
function delta(a,b){let s=0;while(s<a.length&&s<b.length&&a[s]===b[s])s++;let e=0;while(e<a.length-s&&e<b.length-s&&a[a.length-1-e]===b[b.length-1-e])e++;return {start:s,deleteCount:a.length-s-e,insert:b.slice(s,b.length-e)};}
// A derived index is reusable only after a complete, version-verified build.
// The checksum also detects a truncated or altered cache without rereading
// unchanged immutable versions. Old-format caches take the full-build path.
function indexDigest(x){
  const digest=require('crypto').createHash('sha256');
  digest.update(JSON.stringify([x.format,x.generation,x.rows.length])+'\n');
  for(const r of x.rows){
    digest.update(JSON.stringify([r.key,r.revision,r.kind,r.text.length])+'\n');
    // UTF-16 preserves every JavaScript code unit, including lone surrogates.
    // Streaming avoids another full-index JSON string on every access.
    digest.update(r.text,'utf16le');
  }
  return digest.digest('hex');
}
function verifiedIndex(x,generation){
  if(x?.format!==1||!Number.isSafeInteger(x.generation)||x.generation<0||x.generation>generation||
     !Array.isArray(x.rows)||typeof x.integrity!=='string')return null;
  const rows=new Map();
  for(const r of x.rows){
    if(!r||typeof r.key!=='string'||!r.key||!/^[a-f0-9]{64}$/.test(r.revision||'')||
       typeof r.kind!=='string'||typeof r.text!=='string'||rows.has(r.key))return null;
    rows.set(r.key,r);
  }
  return indexDigest(x)===x.integrity?rows:null;
}
function indexBytes(p){try{return fs.readFileSync(p);}catch(e){if(e.code==='ENOENT')return null;throw e;}}
function indexFileHash(bytes){return require('crypto').createHash('sha256').update(bytes).digest('hex');}
function index(l){
  const p=path.join(locations().dir,'index.json'),bytes=indexBytes(p),fileHash=bytes===null?null:indexFileHash(bytes);let x,previous;
  // File timestamps can remain equal after a same-size write on Windows.
  // Reuse requires the current bytes, not just stat, to match a verified object.
  if(bytes!==null&&verifiedIndexCache?.path===p&&verifiedIndexCache.fileHash===fileHash&&verifiedIndexCache.index.generation<=l.generation){
    x=verifiedIndexCache.index;previous=verifiedIndexCache.rows;
  }else{
    verifiedIndexCache=null;
    try{x=bytes===null?null:JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/,''));}catch(e){if(!(e instanceof SyntaxError))throw e;x=null;}
    previous=verifiedIndex(x,l.generation);
    if(previous)verifiedIndexCache={path:p,fileHash,index:x,rows:previous};
  }
  const entries=Object.entries(l.documents);
  if(x?.generation===l.generation){
    const unchanged=previous&&previous.size===entries.length&&entries.every(([key,d],i)=>{
      const r=x.rows[i];return r.key===key&&r.revision===d.revision&&r.kind===d.kind;
    });
    if(unchanged)return x;
    // Equal generation with a different inventory is inconsistent, not a delta.
    previous=null;
  }
  const rows=entries.map(([key,d])=>{
    const r=previous?.get(key);
    return r?.revision===d.revision&&r.kind===d.kind?r:
      {key,revision:d.revision,kind:d.kind,text:version(d.revision).content.toLocaleLowerCase()};
  });
  x={format:1,generation:l.generation,rows};x.integrity=indexDigest(x);
  // Keep the existing atomic commit and cache invalidation after success.
  // This is the exact serialization used by common.save; do not associate
  // an unchecked post-write file read with the verified in-memory object.
  const savedFileHash=indexFileHash(JSON.stringify(x,null,2));
  save(p,x);
  verifiedIndexCache={path:p,fileHash:savedFileHash,index:x,rows:new Map(rows.map(r=>[r.key,r]))};
  cache.clear();return x;
}
// All jobs are internal, version-bound PC writes made under the existing writer lock.
function stageWrite(j,l,loc){
  const p=j.payload;
  if(l.deleted?.[p.key])fail('MEMORY_DELETED_USE_RESTORE');
  if(l.aliases?.[p.key])fail('MUTATION_VIA_ALIAS_DENIED');
  const requestHash=hash({operation:j.operation,payload:p});
  if(l.receipts[j.id]){if(l.receipts[j.id].requestHash!==requestHash)fail('IDEMPOTENCY_CONFLICT');
  return l.receipts[j.id].result;
  }const old=l.documents[p.key];
  if((old?.revision||null)!==p.expectedRevision)fail('REVISION_CONFLICT');
  if(j.operation==='correct'&&!old)fail('NOT_FOUND');
  const previous=old?version(old.revision):null;
  const v={key:p.key,content:p.content,kind:p.kind||old?.kind||'note',parent:old?.revision||null,requestId:j.id,created:j.created||new Date().toISOString(),source:p.source||null,referenceOnly:true,diff:delta(previous?.content||'',p.content)};
  const revision=hash(v);
  immutable(path.join(loc.versions,revision+'.json'),v);
  l.documents[p.key]={revision,kind:v.kind};
  l.generation++;
  const result={key:p.key,revision,generation:l.generation};
  l.receipts[j.id]={requestHash,result};
  
  return result;
}
// Project only immutable versions. The cleanup journal publishes the ledger.
function stageCleanup(j,l){ if(validate(j)||j.operation!=='correct')fail('INVALID_REQUEST'); return stageWrite(j,l,locations()); }
function commitWrites(jobs){
  const l=ledger(),loc=locations();
  const generation=l.generation;
  const results=jobs.map(job=>{
    if(!['save','correct'].includes(job.operation)||validate(job))fail('INVALID_REQUEST');
    return stageWrite(job,l,loc);
  });
  if(l.generation!==generation){save(loc.ledger,l);cache.clear();}
  return results;
}
function execute(j,searchLimit=100){
  const reason=validate(j,searchLimit===Infinity?262144:256);
  if(reason)fail('INVALID_REQUEST');
  const p=j.payload||{};
  if(['save','correct'].includes(j.operation))return commitWrites([j])[0];
  const l=ledger();
  if(j.operation==='health'){
    return {healthy:true,documents:Object.keys(l.documents).length,generation:l.generation};
  }
  if(j.operation==='index')return {documents:index(l).rows.length,generation:l.generation};
  if(j.operation==='read'){
    const resolved=resolveKey(l,p.key);
    const d=l.documents[resolved];
    if(!d)fail('NOT_FOUND');
    return {revision:d.revision,...version(d.revision),
      ...(resolved!==p.key?{requestedKey:p.key,resolvedKey:resolved,moved:true}:{})};
  }
  if(j.operation==='history'){
    const out=[];
    const key=resolveKey(l,p.key);
    let rev=l.documents[key]?.revision||l.deleted?.[key]?.revision;
    while(rev&&out.length<100){
      const v=version(rev);
      out.push({revision:rev,parent:v.parent,created:v.created,source:v.source,diff:v.diff});
      rev=v.parent;
    }
    return out;
  }
  const sourceLoc=path.join(locations().dir,'sources');
  const sourceHead=read(path.join(sourceLoc,'current.json'),null);
  const sourceManifest=sourceHead?read(path.join(sourceLoc,sourceHead.commit+'.json'),null):null;
  if(sourceHead&&(!sourceManifest?.complete||hash(sourceManifest)!==sourceHead.manifestHash)){
    fail('SOURCE_MANIFEST_CHANGED');
  }
  // A hit already evaluated the exclusion rules for this verified manifest hash.
  const q=(p.query||'').toLocaleLowerCase();
  const cacheKey=hash([l.generation,sourceHead?.manifestHash||null,j.operation,q,p.history===true,String(searchLimit)]);
  if(cache.has(cacheKey))return cache.get(cacheKey);
  const excluded=new Set((sourceManifest?.rows||[]).filter(r=>
    (r.classificationTag==='evidence'&&r.role==='history'&&r.normalSearch===false)||
    r.retrievalState==='history_only'
  ).map(r=>r.key));
  const result=index(l).rows.filter(r=>
    r.key!=='private-store/index/visibility.json'&&!l.aliases?.[r.key]&&
    (l.movePolicies?.[r.key]?.normalSearch!==false||
      (j.operation==='search'&&p.history===true&&l.movePolicies?.[r.key]?.role==='history'))&&
    (!excluded.has(r.key)||(j.operation==='search'&&p.history===true))&&
    r.key!==require('./memory-migration').syntheticKey&&
    r.key!==require('./memory-migration').createSyntheticKey&&
    r.key!==require('./memory-migration').mergeSyntheticKey&&
    (j.operation!=='rules'||r.kind==='rule')&&(j.operation!=='current'||r.kind==='current')&&
    (!q||r.text.includes(q)||r.key.toLocaleLowerCase().includes(q))
  ).slice(0,searchLimit).map(({key,revision,kind})=>({key,revision,kind,referenceOnly:true}));
  if(cache.size>=100)cache.clear();
  cache.set(cacheKey,result);
  return result;
}
function snapshot(){const l=ledger(),versions={};for(const d of [...Object.values(l.documents),...Object.values(l.deleted||{})]){let r=d.revision;while(r&&!versions[r]){versions[r]=version(r);r=versions[r].parent;}}return {format:1,ledger:l,versions};}
function verifySnapshot(s){if(s?.format!==1||!s.ledger?.documents||!s.versions)fail('INVALID_SNAPSHOT');for(const [r,v] of Object.entries(s.versions)){if(hash(v)!==r)fail('CORRUPT_VERSION');if(v.parent&&!s.versions[v.parent])fail('MISSING_PARENT');}for(const d of [...Object.values(s.ledger.documents),...Object.values(s.ledger.deleted||{})])if(!s.versions[d.revision])fail('MISSING_VERSION');for(const key of Object.keys(s.ledger.aliases||{}))resolveKey(s.ledger,key);return true;}
function resolveKey(l,key){const alias=l.aliases?.[key];if(!alias)return key;if(alias===key||l.aliases?.[alias]||!l.documents[alias])fail('ALIAS_INVALID');return alias;}
function moveState(key,destination){const l=ledger();if(resolveKey(l,key)!==key)fail('MOVE_SOURCE_IS_ALIAS');if(!l.documents[key])fail('NOT_FOUND');const incoming=Object.keys(l.aliases||{}).filter(k=>l.aliases[k]===key);if(incoming.some(k=>k!==destination))fail('MOVE_ALIAS_CHAIN_DENIED');if(l.documents[destination]&&l.aliases?.[destination]!==key)fail('MOVE_DESTINATION_EXISTS');if(l.aliases?.[destination]&&l.aliases[destination]!==key)fail('MOVE_ALIAS_COLLISION');return {digest:hash({aliases:l.aliases||{},source:l.documents[key],destination:l.documents[destination]||null}),reverse:l.aliases?.[destination]===key};}
// Internal-only identity transition; not an operation accepted by execute/validate.
function relocate(requestId,b,commit,created){const l=ledger(),loc=locations(),rh=hash({b,commit});if(l.receipts[requestId]){if(l.receipts[requestId].requestHash!==rh)fail('IDEMPOTENCY_CONFLICT');return l.receipts[requestId].result;}if(moveState(b.key,b.destinationKey).digest!==b.aliasDigest)fail('MOVE_ALIAS_CONFLICT');const old=version(b.expectedRevision);if(l.documents[b.key].revision!==b.expectedRevision||hash(old.content)!==b.contentHash)fail('REVISION_CONFLICT');const v={...old,key:b.destinationKey,parent:b.expectedRevision,requestId,created,source:{...old.source,path:b.destination,blob:b.expectedBlob,commit,origin:'verified-source-relocation',previousKey:b.key,previousRevision:b.expectedRevision},diff:{start:old.content.length,deleteCount:0,insert:''}};const revision=hash(v);immutable(path.join(loc.versions,revision+'.json'),v);l.documents[b.destinationKey]={revision,kind:v.kind};l.aliases={...(l.aliases||{})};delete l.aliases[b.destinationKey];l.aliases[b.key]=b.destinationKey;l.movePolicies={...(l.movePolicies||{})};delete l.movePolicies[b.key];l.movePolicies[b.destinationKey]={role:b.role,normalSearch:b.normalSearch,sourceKey:b.key,receipt:requestId};l.generation++;const result={key:b.destinationKey,revision,previousRevision:b.expectedRevision};l.receipts[requestId]={requestHash:rh,result};save(loc.ledger,l);cache.clear();return result;}

module.exports={stageCleanup,indexDigest,commitWrites,readVersion:version,resolve:key=>resolveKey(ledger(),key),moveState,relocate,name:'memory',version:1,operations,validate,execute,health:()=>execute({operation:'health'}),snapshot,verifySnapshot};
