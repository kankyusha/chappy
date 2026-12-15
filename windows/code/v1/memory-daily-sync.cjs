// Excerpt from memory-daily-sync.cjs. Surrounding definitions and runtime dependencies are omitted.
'use strict';

// Excerpt from memory-daily-sync.cjs. Surrounding definitions and runtime dependencies are omitted.
const c=require('./memory-local-first.cjs'),crypto=require('crypto');
const origin='pc-first-daily-v1';
const clone=x=>JSON.parse(JSON.stringify(x));
const blob=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const day=x=>new Date(x+9*60*60*1000).toISOString().slice(0,10);
function idFor(date){const h=c.sha(origin+':'+date);return h.slice(0,8)+'-'+h.slice(8,12)+'-4'+h.slice(13,16)+'-a'+h.slice(17,20)+'-'+h.slice(20,32);}
function exact(x,ks){return x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k));}
function find(j){return j?.action==='adapter'&&j.adapter==='memory-source'&&['local.sync.status','local.sync.reconcile','local.sync.daily'].includes(j.operation);}
function validate(j){
 if(!find(j)||j.payload?.storagePolicy!==c.policy)return 'Daily Memory fields';
 if(j.operation==='local.sync.status'){
  const q=j.payload;
  return exact(q,['storagePolicy']) || (exact(q,['storagePolicy','offset','expectedHash']) &&
    Number.isSafeInteger(q.offset)&&q.offset>0&&c.hex(q.expectedHash,64)) ? null : 'Daily Memory status fields';
 }
 if(j.operation==='local.sync.reconcile')return exact(j.payload,['storagePolicy','dailyJobId','expiresAt'])&&c.uuid(j.payload.dailyJobId)&&c.utc(j.payload.expiresAt)&&(j.requireApproval===undefined||typeof j.requireApproval==='boolean')?null:'Daily Memory reconciliation fields';
 if(j.internalOrigin!==origin||j.requireApproval!==false||!exact(j.payload,['storagePolicy','day'])||!/^\d{4}-\d\d-\d\d$/.test(j.payload.day||'')||idFor(j.payload.day)!==j.id)return 'Internal daily Memory job only';return null;
}
function batchBinding(s){return {version:1,id:s.id,day:s.day,requestDigest:s.requestDigest,createdAt:s.createdAt,reviewedRulesHash:s.reviewedRulesHash,targets:s.targets};}
function status(io,query={}){
 io||=require('./memory-local-first-io.cjs').create();
 const {head,rows,changes,publication,latest:s}=io.syncSnapshot();
 const selected=new Map(),indexes=new Set(),byPath=new Map();
 const invalid=()=>c.fail('MEMORY_LOCAL_STATUS_INVALID');
 function add(path,revision,kind){
  if(!require('./memory-migration').validPath(path)||!c.hex(revision,64)||selected.has(path))invalid();
  selected.set(path,{path,revision,kind});
 }
 let pendingDocuments=0;
 for(const r of rows){
  if(!r||typeof r.path!=='string'||byPath.has(r.path))invalid();
  byPath.set(r.path,r);
  const excluded=r.pcOnly===true||r.syncPolicy==='pc-only';
  if(r.localPending==null&&r.pendingReconciliation==null&&!excluded)continue;
  if(r.key!=='private-store/'+r.path||[r.localPending!=null,r.pendingReconciliation!=null,excluded].filter(Boolean).length!==1)invalid();
  if(excluded){add(r.path,r.appliedRevision,'excluded');continue;}
  if(r.pendingReconciliation!=null){
   if(!c.hex(r.pendingReconciliation,64))invalid();
   add(r.path,r.appliedRevision,'reconciliation');continue;
  }
  const p=r.localPending;
  if(p.revision!==r.appliedRevision||!c.hex(p.contentHash,64))invalid();
  pendingDocuments++;
  add(r.path,p.revision,p.creation===true?'create':'update');
  if(p.creation===true){
   if(!['memory','evidence','writing'].includes(r.classificationTag))invalid();
   for(const name of ['index/catalog.tsv','index/list.md','index/groups/'+r.classificationTag+'.md'])indexes.add(name);
  }
 }
 for(const name of indexes){
  const row=byPath.get(name);
  if(row?.key!=='private-store/'+name)invalid();
  if(!selected.has(name))add(name,row.appliedRevision,'registration');
 }
 for(const f of changes){
  if(!f|| (f.deleted===true?byPath.has(f.path):byPath.get(f.path)?.appliedRevision!==f.revision))invalid();
  add(f.path,f.revision,f.deleted===true?'delete':'restore-group');
 }
 if(publication!==null&&!['preparing','sending','unknown','verified','finalizing','completed','advanced-locally','failed-before-send'].includes(publication))invalid();
 const entries=[...selected.values()],snapshotHash=c.sha([head.manifestHash,publication,entries]);
 const offset=query.offset??0;
 if(offset&&(query.expectedHash!==snapshotHash||offset>=entries.length))c.fail('MEMORY_LOCAL_STATUS_CHANGED');
 // Keep the existing transport limit, with room for Unicode paths and receipt metadata.
 const inventory=[];
 for(const item of entries.slice(offset,offset+16)){
  if(Buffer.byteLength(JSON.stringify([...inventory,item]))>5600)break;
  inventory.push(item);
 }
 if(entries.length&&!inventory.length)invalid();
 const end=offset+inventory.length;
 return {adapter:'memory-source',operation:'local.sync.status',healthy:true,executed:false,storagePolicy:c.policy,
  pcFirst:true,syncPolicy:'daily',pendingDocuments,remoteWrite:false,remoteVerified:false,
  inventory,snapshotHash,offset,total:entries.length,nextOffset:end<entries.length?end:null,
  publication,latest:s?{jobId:s.id,day:s.day,state:s.state,remoteCommit:s.commit||null,
   remoteVerified:['remote-verified','local-finalizing','completed'].includes(s.state),reason:s.reason||null,completedAt:s.completedAt||null}:null};
}
