// Excerpt from memory-local-first-io.cjs. Surrounding definitions and runtime dependencies are omitted.
'use strict';
// Fixed local paths and the existing immutable Memory writer. This module has
// no network client, shell, generic filesystem operation or rule-pin writer.
const u=require('./adapter-utils'),c=require('./memory-local-first.cjs'),p=require('./gateway-protocol');
const memory=require('./memory-adapter');
const documents=require('./pc-rule-documents.cjs');
const {fs,path}=u;
const normal=require('./memory-ordinary-input.cjs');
function isPublication(s){return ['ordinary','completion-test'].includes(s?.publicationMode);}

// Excerpt from memory-local-first-io.cjs. Surrounding definitions and runtime dependencies are omitted.
 function saveManifest(oldHead,before,next,event){
  const dir=path.join(u.root,'data','memory','sources');
  if(!c.hex(next.commit,40)||next.complete!==true)c.fail('MEMORY_LOCAL_MANIFEST_INVALID');
  const beforeHash=storeObject(before),afterHash=storeObject(next),afterPointer={...oldHead,commit:next.commit,tree:next.tree,manifestHash:afterHash},binding={eventId:event.id,eventKind:event.kind,beforeHash,afterHash,beforePointer:oldHead,afterPointer,revisions:event.revisions},digest=c.sha(binding),tx={version:1,state:'publishing',...binding,digest};
  storeObject(binding);
  const currentHead=json(path.join(dir,'current.json'),65536),currentBody=json(path.join(dir,oldHead.commit+'.json'),33554432),destinationBody=json(path.join(dir,next.commit+'.json'),33554432);
  if(c.sha(currentHead)!==c.sha(oldHead)||c.sha(currentBody)!==beforeHash||(destinationBody&&![beforeHash,afterHash].includes(c.sha(destinationBody))))c.fail('MEMORY_LOCAL_MANIFEST_RECOVERY_CONFLICT');
  event.record.manifestTransaction=digest;
  if(event.kind==='local')saveReceipt(event.id,event.record,false);else if(event.kind==='active-publication')savePublication(event.record);else saveDaily(event.record);
  put(journalFile(),tx,false,65536);
  put(path.join(dir,next.commit+'.json'),next,false,33554432);
  put(path.join(dir,'current.json'),afterPointer,false,65536);
  memory.execute({operation:'index',payload:{}});
  tx.state='completed';put(journalFile(),tx,false,65536);
 }
 function preflight(j,s,authorization){
  const pending=s.row.localPending,ids=[...(pending?.sourceJobIds||[]),j.id];
  if(ids.length>128||new Set(ids).size!==ids.length||(pending&&pending.principal!==authorization.principal))c.fail('MEMORY_LOCAL_PENDING_CONFLICT');
 }
 // The creation receipt binds the exact pre-save manifest and the group writer.
 // During recovery the same signed input and the frozen pre-save manifest reproduce the jobs.
 function registrationJobs(r,manifest){
  if((r.localWrite.registerPCIndexes || r.binding?.path?.startsWith('index/')) && cleanup.awaitingMirror())c.fail('CLEANUP_SYNC_PENDING');
  if(!r.localWrite.registerPCIndexes)return [];
  if(r.operation!=='create')c.fail('MEMORY_LOCAL_MANIFEST_RECOVERY_CONFLICT');
  const target=r.binding.path,category=newRow(r.binding.key,!r.binding.normalSearch).classificationTag;
  const names=['index/catalog.tsv','index/list.md','index/groups/'+category+'.md'];
  const before={},versions={};
  for(const name of names){
   const rows=manifest.rows.filter(row=>row.path===name);
   const row=rows[0];
   if(rows.length!==1||row.key!=='private-store/'+name||row.localPending||row.role!=='reference'||
      row.normalSearch!==true||row.synthetic||row.relocated||row.relocatedTo||row.currentRuleAdopted||
      manifest.reconciliation?.rulePins?.some(pin=>pin.key===row.key))c.fail('MEMORY_LOCAL_INDEX_REVISION_CONFLICT');
   const v=memory.readVersion(rows[0].appliedRevision);
   if(v.key!==rows[0].key)c.fail('MEMORY_LOCAL_INDEX_REVISION_CONFLICT');
   before[name]=v.content;versions[name]=v;
  }
  const after=require('./memory-create').patch(before,target,undefined,1048576);
  return names.map(name=>{
   const old=versions[name],row=manifest.rows.find(x=>x.path===name),content=after[name];
   const bytes=Buffer.from(content),blob=require('crypto').createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
   return {id:r.localWrite.id+':'+name,created:r.createdAt,operation:'correct',
    payload:{key:old.key,expectedRevision:row.appliedRevision,kind:old.kind,content,
     source:{...old.source,origin:'pc-index-registration',blob,sha256:c.sha(content),localFirst:{jobId:r.localWrite.pending.sourceJobIds[0],registrationFor:target}}}};
  });
 }
 function applyLocalGroup(r,indexJobs){
  const w=r.localWrite,document={id:w.id,created:w.created,operation:w.operation,payload:w.payload};
  const results=memory.commitWrites([document,...indexJobs]);
  return {value:results[0],indexes:results.slice(1).map((result,i)=>{
   const actual=memory.execute({operation:'read',payload:{key:result.key}});
   if(actual.revision!==result.revision||actual.content!==indexJobs[i].payload.content)c.fail('MEMORY_LOCAL_INDEX_REVISION_CONFLICT');
   return {key:result.key,revision:result.revision,contentHash:c.sha(actual.content)};
  })};
 }
 function registrationFor(r){
  const w=r.localWrite,manifest=loadObject(w.beforeHash);
  if(c.sha(manifest)!==r.binding.manifestHash||w.registerPCIndexes&&c.sha(w)!==r.localWriteHash)c.fail('PUBLICATION_CREATE_REGISTRATION_CONFLICT');
  const target=r.binding.path,category=newRow(r.binding.key,!r.binding.normalSearch).classificationTag;
  const contents={},ledger=w.registerPCIndexes?readLedger():null;
  for(const name of ['index/catalog.tsv','index/list.md','index/groups/'+category+'.md']){
   const key='private-store/'+name;
   if(w.registerPCIndexes){
    const item=ledger.receipts[w.id+':'+name];
    if(!item||item.result.key!==key)c.fail('PUBLICATION_CREATE_REGISTRATION_CONFLICT');
    const v=memory.readVersion(item.result.revision);
    if(v.key!==key||v.requestId!==w.id+':'+name||v.source?.localFirst?.registrationFor!==target)c.fail('PUBLICATION_CREATE_REGISTRATION_CONFLICT');
    contents[name]=v.content;
   }else contents[name]=memory.execute({operation:'read',payload:{key}}).content;
  }
  return require('./memory-create').registrationRows(contents,target,category);
 }
 function pendingManifest(before,r,revision,indexes=[]){
  const next=JSON.parse(JSON.stringify(before)),b=r.binding;
  let row=next.rows.find(x=>x.key===b.key);
  if(r.operation==='create'){
   if(row)c.fail('MEMORY_ALREADY_EXISTS');
   row=newRow(b.key,!b.normalSearch);next.rows.push(row);
  }else if(!row||row.appliedRevision!==b.expectedRevision)c.fail('MEMORY_LOCAL_MANIFEST_RECOVERY_CONFLICT');
  row.appliedRevision=revision;
  for(const index of indexes){
   const indexRow=next.rows.find(item=>item.key===index.key);
   if(!indexRow||indexRow.localPending)c.fail('MEMORY_LOCAL_INDEX_REVISION_CONFLICT');
   indexRow.appliedRevision=index.revision;
  }
  if(!c.pcOnlySave(r))row.localPending={...r.localWrite.pending,revision};
  return next;
 }
 function writeLocal(j,s,plan,r){
  const pending=s.row.localPending,ids=[...(pending?.sourceJobIds||[]),j.id];
  const source={...s.value.source,origin:'owner-authorized-pc-first',authority:'reference-only',localFirst:{storagePolicy:c.policy,jobId:j.id,baseHead:plan.binding.expectedHead,baseBlob:plan.binding.expectedBlob,previousRevision:s.value.revision,contentHash:plan.binding.contentHash,requestDigest:r.requestDigest}};
  const pendingFields={version:1,storagePolicy:c.policy,baseHead:plan.binding.expectedHead,baseBlob:plan.binding.expectedBlob,baseContentHash:pending?.baseContentHash||plan.binding.oldContentHash,contentHash:plan.binding.contentHash,principal:r.authorization.principal,sourceJobIds:ids,roleHash:c.sha({path:s.row.path,role:s.row.role,normalSearch:s.row.normalSearch,classificationTag:s.row.classificationTag??null}),reviewedRulesHash:plan.binding.reviewedRulesHash,createdAt:pending?.createdAt||r.createdAt,updatedAt:r.createdAt};
  if(s.creating||pending?.creation===true){pendingFields.creation=true;pendingFields.baseBlob=null;pendingFields.baseContentHash=null;}
  r.localWrite={id:j.id+':local-first',created:r.createdAt,operation:s.creating?'save':'correct',payload:{key:s.row.key,content:plan.content,kind:s.value.kind,expectedRevision:s.value.revision,source},beforeHash:storeObject(s.manifest),beforePointer:s.head,pending:pendingFields,...(s.creating&&{registerPCIndexes:true})};
  const indexJobs=registrationJobs(r,s.manifest);
  r.localWriteHash=c.sha(r.localWrite);saveReceipt(j.id,r,true);
  put(journalFile(),{version:1,state:'awaiting-local-writer',eventId:j.id,eventKind:'local',requestDigest:r.requestDigest,writeHash:r.localWriteHash},false,65536);
  const {value,indexes}=applyLocalGroup(r,indexJobs);
  if(s.creating){
   const stored=memory.execute({operation:'read',payload:{key:r.binding.key}});
   if(stored.key!==r.binding.key||stored.kind!=='reference'||stored.parent!==null||stored.revision!==value.revision||
      stored.content!==plan.content||stored.requestId!==r.localWrite.id)c.fail('MEMORY_LOCAL_READBACK_FAILED');
  }
  const next=pendingManifest(s.manifest,r,value.revision,indexes);
  r.pendingResult=c.resultFor(r,value.revision);
  saveManifest(s.head,s.manifest,next,{id:j.id,kind:'local',record:r,revisions:[{key:s.row.key,revision:value.revision,contentHash:plan.binding.contentHash},...indexes]});return value;
 }
