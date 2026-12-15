'use strict';
// Bounded PC-first branches of the existing Memory adapter. No caller paths,
// new authority, rule adoption, remote transport or general writer is exposed.
const crypto=require('crypto');
const {ordinary,isTranscript,isStandardFile,isEditableIndex}=require('./memory-ordinary-input.cjs');
const rebase=require('./memory-ordinary-rebase.cjs');
const documents=require('./pc-rule-documents.cjs');
const paths=require('./file-paths.cjs');
const policy='pc-first-daily',prefixes=['remember','correct','rule.update','create'];
const bindingFields=['planJobId','expectedRevision','expectedHead','expectedBlob','contentHash','previewDigest'];
const sha=x=>crypto.createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
const exact=(x,ks)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k));
const uuid=x=>/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(x||'');
const hex=(x,n)=>typeof x==='string'&&new RegExp('^[a-f0-9]{'+n+'}$').test(x);
const utc=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(x)&&Number.isFinite(Date.parse(x));
const fail=code=>{throw Object.assign(Error(code),{code,adapterError:true,retryable:false});};
const kinds=['unclassified','reported_owner_statement','reported_owner_correction','verified_result','ai_summary','uncertain_inference'];
function kind(j){return prefixes.find(x=>j?.operation===x+'.plan'||j?.operation===x+'.commit');}
function find(j){return j?.action==='adapter'&&j.adapter==='memory-source'&&(ordinary(j)||(kind(j)==='rule.update'&&j.payload?.storagePolicy===policy));}
function text(x,max){return typeof x==='string'&&x.trim().length>0&&Buffer.byteLength(x)<=max&&!/[\x00-\x1f]/.test(x)&&Buffer.from(x).toString('utf8')===x;}
function validBody(value,limit=262144){return typeof value==='string'&&value.trim().length>0&&!value.includes('\0')&&Buffer.from(value).toString('utf8')===value&&Buffer.byteLength(value)<=limit;}
function sensitive(x){return /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{16,}|\bAKIA[A-Z0-9]{16}\b|(?:password|client_secret|access_token|refresh_token)\s*[=:]\s*["']?[^\s"']{8,}/i.test(JSON.stringify(x));}
const createBindings=['planJobId','expectedHead','contentHash','previewDigest'];
function basicFields(type,payload){
 if(type==='correct'&&(documents.keys.has(payload?.key)||payload?.filePath)&&Object.hasOwn(payload,'edits'))return ['storagePolicy','key','currentRevision','edits','resultHash','provenance','expiresAt'];
 if(type==='create')return ['storagePolicy','slug','title','entry','expiresAt',...(Object.hasOwn(payload,'synthetic')?['synthetic']:[])];
 return type==='remember'?['storagePolicy','key','entry','expiresAt']:['storagePolicy','key','currentRevision','match','replacement','provenance','expiresAt'];}
function inputFields(type,payload){
 const fields=basicFields(type,payload);
 if((type==='create'||type==='correct')&&Object.hasOwn(payload||{},'filePath'))fields.push('filePath');
 if(type!=='rule.update'&&payload&&Object.hasOwn(payload,'baseConditions'))fields.push('baseConditions');
 return fields;
}
function input(j){return Object.fromEntries(inputFields(kind(j),j.payload).map(k=>[k,j.payload[k]]));}
function validate(j){
 const type=kind(j),x=j?.payload,commit=j?.operation?.endsWith('.commit');
 if(!find(j)||!type||!exact(x,[...inputFields(type,x),...(commit?(type==='create'?createBindings:bindingFields):[])]))return 'PC-first Memory fields';
 if(j.requireApproval!==undefined&&typeof j.requireApproval!=='boolean')return 'PC-first approval flag';
 const filePath=x.filePath;
 if(filePath!==undefined && !(type==='create' ? (isTranscript(filePath)||require('./file-paths.cjs').creatable(filePath)) && x.slug===require('./memory-ordinary-input.cjs').fileSlug(filePath) && x.synthetic===undefined : type==='correct' && (isStandardFile(filePath)||isEditableIndex(filePath)||require('./file-paths.cjs').writable(filePath)) && x.key==='private-store/'+filePath))return 'Invalid file destination';
 if(type==='create'){
  const fields=input(j);
  delete fields.storagePolicy;
  const e=fields.entry;
  if(!filePath && (!/^[a-z][a-z0-9-]{0,63}$/.test(fields.slug)||typeof fields.slug!=='string'||/^(con|prn|aux|nul|com[0-9]|lpt[0-9]|android-merge-synthetic)$/i.test(fields.slug)))return 'Invalid note name';
  if(Object.hasOwn(fields,'synthetic')?(fields.synthetic!==true||fields.slug!=='android-create-synthetic'):fields.slug==='android-create-synthetic')return 'Reserved synthetic target';
  if(!text(fields.title,262144)||!e||!text(e.kind,262144)||!validBody(e.text,1048576)||!text(e.sourceReference,262144)||!text(e.observedAt,262144)||!utc(fields.expiresAt))return 'Invalid note';
  if(sensitive(fields))return 'Sensitive Memory content';
  if([fields.title,fields.entry.text,fields.entry.sourceReference].some(v=>Buffer.from(v).toString('utf8')!==v))return 'Invalid UTF-8 text';
  if(commit&&(!uuid(x.planJobId)||!hex(x.expectedHead,40)||!hex(x.contentHash,64)||!hex(x.previewDigest,64)))return 'PC-first preview bindings';
  return null;
 }
 if(!text(x.key,300)||!x.key.startsWith('private-store/')||!utc(x.expiresAt))return 'PC-first Memory identity or expiry';
 if(type==='remember'){
  const e=x.entry;if(!exact(e,['kind','text','sourceReference','observedAt'])||!text(e.kind,262144)||typeof e.text!=='string'||!e.text.trim()||Buffer.byteLength(e.text)>262144||e.text.includes('\0')||Buffer.from(e.text).toString('utf8')!==e.text||!text(e.sourceReference,262144)||!text(e.observedAt,262144))return 'PC-first entry';
 }else{
  if(!(ordinary(j)&&x.currentRevision===null)&&!hex(x.currentRevision,64))return 'PC-first current revision';
  if(documents.isCorrection(j)&&Object.hasOwn(x,'edits')){
   if(!documents.validEdits(x.edits,x.resultHash)||sensitive(x.edits))return 'Invalid document edits';
  }else if(x.filePath && Object.hasOwn(x,'edits')){
   if(!hex(x.currentRevision,64)||!hex(x.resultHash,64)||!Array.isArray(x.edits)||!x.edits.length||
      x.edits.length>65536||sensitive(x.edits))return 'Invalid document edits';
  }else if(!(ordinary(j)?validBody(x.match):text(x.match,1024))||!(ordinary(j)?validBody(x.replacement):text(x.replacement,1024))||x.match===x.replacement)return 'PC-first unique partial replacement';
  const p=x.provenance;if(!exact(p,['kind','sourceReference','observedAt','reason'])||!(ordinary(j)?text(p.kind,262144):kinds.includes(p.kind))||!text(p.sourceReference,ordinary(j)?262144:256)||!text(p.reason,ordinary(j)?262144:256)||!(ordinary(j)?text(p.observedAt,262144):utc(p.observedAt)))return 'PC-first provenance';
 }
 if(sensitive(x.entry||{match:x.match,replacement:x.replacement,provenance:x.provenance}))return 'Sensitive Memory content';
 if(commit&&(!uuid(x.planJobId)||!hex(x.expectedRevision,64)||!hex(x.expectedHead,40)||!hex(x.expectedBlob,40)||!hex(x.contentHash,64)||!hex(x.previewDigest,64)))return 'PC-first preview bindings';
 if(type==='rule.update'&&x.provenance.kind==='unclassified')return 'Rule provenance required';
 if(commit&&type==='rule.update'&&j.requireApproval!==true)return 'Rule update owner confirmation required';
 return null;
}
function expiry(value,now){const n=Date.parse(value)-now;if(!(n>0&&n<=1800000))fail('MEMORY_LOCAL_EXPIRED');}
function scope(j){return kind(j)==='create'?'memory.create':kind(j)==='rule.update'?'memory.rule.update':kind(j)==='correct'?'memory.correct':'memory.append';}
function projection(j){return {action:j.action,adapter:j.adapter,operation:j.operation,payload:j.payload,requireApproval:j.requireApproval===true};}
function authorizeInput(j,subject){
 if(!paths.projectUpdateAllowed(j.payload?.filePath,subject))fail('SCOPE_DENIED');
 if(validate(j))fail('MEMORY_LOCAL_FIELDS');if(!subject?.scopes?.includes(scope(j))||(documents.isCorrection(j)&&!documents.canCorrect(subject,j.payload.key)))fail('SCOPE_DENIED');
}
function authorize(j,subject,ownedPlan){
 authorizeInput(j,subject);
 if(j.operation.endsWith('.commit')){
  const p=ownedPlan(j.payload.planJobId,kind(j)+'.plan');
  if(p?.state!=='completed'||p.result?.healthy!==true||p.result?.intentStatus!=='ready'||p.result?.storagePolicy!==policy||sha(input(p))!==sha(input(j))||p.result.previewDigest!==j.payload.previewDigest)fail('MEMORY_LOCAL_PLAN_NOT_COMPLETED');
 }
}
function protectedLine(content,start,end){
 const lineStart=content.lastIndexOf('\n',start-1)+1,next=content.indexOf('\n',start),lineEnd=next<0?content.length:next;
 if(end>lineEnd)return true;
 const line=content.slice(lineStart,lineEnd).replace(/\r$/,'');
 if(/^\s{0,3}(?:#{1,6}\s|`{3,}|~{3,}|---\s*$|\.\.\.\s*$)|^\s*(?:Provenance|Source reference(?: \(reported\))?|Authority|Initial source|Created at)\s*:|<!--|-->/i.test(line))return true;
 let front=false,fence=null,seenHeading=false;
 const prior=content.slice(0,lineStart).split('\n');
 for(let i=0;i<prior.length;i++){
  const s=prior[i].replace(/\r$/,'');
  if(i===0&&s==='---'){front=true;continue;}
  if(front){if(s==='---'||s==='...')front=false;continue;}
  const f=/^\s{0,3}(`{3,}|~{3,})/.exec(s);
  if(f){if(!fence)fence=f[1][0];else if(f[1][0]===fence)fence=null;}
  if(!fence&&/^#\s+\S/.test(s))seenHeading=true;
 }
 return front||fence!==null||!seenHeading;
}
function protectedRange(content,start,end,multiline){
 if(!multiline)return protectedLine(content,start,end);
 // The original check identifies headers, metadata, front matter and fenced code.
 // For a multi-line edit, apply it to each touched line, including inserted lines.
 let pos=start;
 while(pos<end){
  const newline=content.indexOf('\n',pos);
  const last=newline<0?end:Math.min(end,newline);
  if(protectedLine(content,pos,last))return true;
  pos=last+1;
 }
 return false;
}
function ordinaryMetadata(content,rawDocument=false){
 const regions=[];
 let start=0,readingHeader=true,seenTitle=false,inFrontMatter=false;
 for(const line of content.split(/(?<=\n)/)){
  const text=line.replace(/\r?\n$/,'');
  let protect=false;
  if(start===0 && text==='---'){inFrontMatter=true;protect=true;}
  else if(inFrontMatter){protect=true;if(text==='---'||text==='...')inFrontMatter=false;}
  else if(!seenTitle && /^#\s+/.test(text)){
   protect=!rawDocument || /^\s*(?:Provenance|Authority|Source reference)(?:[: (])/i.test(content.slice(start+line.length));
   seenTitle=true;readingHeader=true;
  }
  else if(/^<!-- chappy-entry:[0-9a-f]{64} -->$/.test(text)){protect=true;readingHeader=true;}
  else if(readingHeader){
   if(/^### PC memory entry \/ |^(?:Provenance|Source reference(?: \(reported\))?|Observed at|Created at|Authority|Initial source|Synthetic test):/i.test(text))protect=true;
   else if(text.trim())readingHeader=false;
  }
  if(protect)regions.push([start,start+line.length,text]);
  start+=line.length;
 }
 return regions;
}
function ordinaryPartial(original,p){
 const start=original.indexOf(p.match);
 if(start<0||original.indexOf(p.match,start+1)>=0)fail('MEMORY_LOCAL_MATCH_NOT_UNIQUE');
 const end=start+p.match.length, before=original.slice(0,start),after=original.slice(end);
 const content=before+p.replacement+after;
 const meta=ordinaryMetadata(original),next=ordinaryMetadata(content);
 if(start===0&&end===original.length||meta.some(([a,b])=>start<b&&end>a)||
   next.some(([a,b])=>start+p.replacement.length>a&&start<b)||
   meta.length!==next.length||meta.some(([, ,line],i)=>next[i][2]!==line))fail('MEMORY_LOCAL_PROTECTED_REGION');
 return {content,diff:{offsetUnit:'utf16',start,oldEnd:end,newEnd:start+p.replacement.length,removedBytes:Buffer.byteLength(p.match),insertedBytes:Buffer.byteLength(p.replacement),before:p.match,after:p.replacement},unchangedHash:sha([before,after])};
}

function partial(original,p,multiline=false){
 const start=original.indexOf(p.match);if(start<0||original.indexOf(p.match,start+1)>=0)fail('MEMORY_LOCAL_MATCH_NOT_UNIQUE');
 const end=start+p.match.length;if(p.match.length===original.length||protectedRange(original,start,end,multiline))fail('MEMORY_LOCAL_PROTECTED_REGION');
 const before=original.slice(0,start),after=original.slice(end),content=before+p.replacement+after;
 if(protectedRange(content,start,start+p.replacement.length,multiline))fail('MEMORY_LOCAL_PROTECTED_REGION');
 return {content,diff:{offsetUnit:'utf16',start,oldEnd:end,newEnd:start+p.replacement.length,removedBytes:Buffer.byteLength(p.match),insertedBytes:Buffer.byteLength(p.replacement),before:p.match,after:p.replacement},unchangedHash:sha([before,after])};
}
function newNoteKey(j){return 'private-store/'+(j.payload.filePath || 'memory/notes/'+j.payload.slug+'.md');}
function buildCreation(j,s){
 const body=require('./memory-create').content(j.payload);
 if(Buffer.byteLength(body)>1048576)fail('MEMORY_LOCAL_SIZE_LIMIT');
 const binding={version:1,storagePolicy:policy,operation:'create',key:s.row.key,path:s.row.path,
  role:'reference',kind:'reference',normalSearch:s.row.normalSearch,classificationTag:s.row.classificationTag,
  expectedRevision:null,expectedBlob:null,expectedHead:s.head.commit,oldContentHash:null,
  contentHash:sha(body),inputDigest:sha(input(j)),manifestHash:sha(s.manifest),reviewedRulesHash:s.reviewedRulesHash,
  entryKind:j.payload.entry.kind,entryDigest:sha(j.payload.entry),expiresAt:j.payload.expiresAt};
 return {binding,content:body,previewDigest:sha(binding),change:{},entryDigest:binding.entryDigest};
}
const pcOnlyPath='rules/dialogue/local.md';
function pcOnlySave(record){
 return record.binding.path===pcOnlyPath && record.syncPolicy==='pc-only';
}
function resultFor(r,revision){
 const b=r.binding;
 const result={healthy:true,executed:true,storagePolicy:policy,key:b.key,revision,previousRevision:b.expectedRevision,
  contentHash:b.contentHash,pcSaved:true,pcReadbackVerified:true,remoteVerified:false,remoteWrite:false,
  syncStatus:'pending',syncPolicy:'daily',historyRetained:true,indexesUnchanged:true,authority:'reference-only',currentRulesAdopted:0};
 if(pcOnlySave(r))Object.assign(result,{syncStatus:'excluded',syncPolicy:'pc-only'});
 if(r.operation==='create')return {...result,createdOnly:true,entryDigest:r.entryDigest,...(r.localWrite?.registerPCIndexes&&{indexesUnchanged:false,registeredIndexes:3})};
 if(r.operation==='remember')return {...result,appendOnly:true,entryDigest:r.entryDigest};
 if(r.operation==='correct'&&documents.keys.has(b.key))return {...result,documentSource:'pc-memory'};
 return {...result,partialOnly:true,outsideMatchUnchanged:true,originalBindingPreserved:true,ruleOriginalOnly:r.operation==='rule.update'};
}
function build(j,s,now){
 if(validate(j))fail('MEMORY_LOCAL_FIELDS');if(!ordinary(j))expiry(j.payload.expiresAt,now);
 if(kind(j)==='create')return buildCreation(j,s);
 const p=input(j),type=kind(j),m=s.manifest,row=s.row,v=s.value;
 if(!m?.complete||m.repository!=='example/private-store'||!row||row.key!==p.key||row.key!=='private-store/'+row.path||s.canonicalKey!==p.key||v?.key!==p.key||v.revision!==row.appliedRevision||typeof v.content!=='string'||Buffer.from(v.content).toString('utf8')!==v.content||!hex(v.revision,64))fail('MEMORY_LOCAL_SOURCE_CHANGED');
 const supportedFile=paths.registeredDocument(row);
 const fileUpdate=type==='correct' && p.filePath===row.path && supportedFile && !s.pinnedRuleKeys.includes(row.key);
 if((!fileUpdate && !/^(memory|reference|rules|priority)\/[A-Za-z0-9_./-]+\.md$/.test(row.path))||row.path.split('/').some(x=>x==='.'||x==='..')||Buffer.byteLength(v.content)>1048576)fail('MEMORY_LOCAL_TARGET_DENIED');
 if(type==='rule.update'){
  if(row.role!=='rule-candidate'||row.normalSearch!==false)fail('MEMORY_LOCAL_RULE_TARGET_DENIED');
  // Updating a source is not a rule-adoption operation. Existing adopted and
  // reconciliation pins must remain valid for every old and new Memory route.
  if(s.pinnedRuleKeys.includes(row.key))fail('RULE_ADOPTION_UPDATE_REQUIRED');
 }else if(!fileUpdate&&!documents.isCorrection(j)&&(row.role!=='reference'||(type==='correct'&&!/^memory\/notes\/[a-z][a-z0-9-]{0,63}\.md$/.test(row.path))||(type==='remember'&&!/^(memory|reference)\/.+\.md$/.test(row.path))))fail('MEMORY_LOCAL_NOTE_TARGET_DENIED');
 if(type!=='remember'&&!(ordinary(j)&&p.currentRevision===null)&&p.currentRevision!==v.revision){
  // Admission keeps its signed target. An unchanged direct sync child may
  // become current before execution; bind the write to that current version.
  const parent=type==='correct'&&(fileUpdate||documents.isCorrection(j))&&
   v.source?.origin==='owner-authorized-pc-first-synced'&&v.parent===p.currentRevision
   ? require('./memory-adapter').readVersion(v.parent) : null;
  if(!parent||parent.key!==v.key||parent.kind!==v.kind||parent.content!==v.content){
   if(type!=='correct'||!rebase.isNote(row.key)||documents.isCorrection(j))fail('MEMORY_LOCAL_REVISION_CONFLICT');
   rebase.unchangedMatch(v,p.currentRevision,p.match);
  }
 }
 const pending=row.localPending;
 if(pending&&(pending.revision!==v.revision||pending.contentHash!==sha(v.content)||pending.roleHash!==sha({path:row.path,role:row.role,normalSearch:row.normalSearch,classificationTag:row.classificationTag??null})))fail('MEMORY_LOCAL_PENDING_CHANGED');
 // Publication may already have advanced an index's manifest blob. Bind the
 // edit to the actual PC version; the byte check below also verifies this blob.
 const pcIndexBase=fileUpdate && paths.isGeneratedIndex(row.path) && !pending;
 const baseBlob=pcIndexBase ? v.source?.blob : row.blob;
 const expectedHead=pending?.baseHead||row.writeBaseline?.head||row.sourceCommit||m.commit,expectedBlob=pending?.baseBlob||baseBlob||
  (pending?.creation===true&&pending.baseBlob===null ? crypto.createHash('sha1').update('blob '+Buffer.byteLength(v.content)+'\0').update(v.content).digest('hex') : null);
 if(!hex(expectedHead,40)||!hex(expectedBlob,40)||(!documents.isCorrection(j)&&!pending&&v.source?.blob!==baseBlob))fail('MEMORY_LOCAL_BASELINE_INVALID');
 const localBase=row.path===pcOnlyPath && v.source?.localFirst?.contentHash===sha(v.content);
 if(!pending&&!documents.isCorrection(j)&&!localBase){const bytes=Buffer.from(v.content),actual=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(actual!==expectedBlob)fail('MEMORY_LOCAL_BASELINE_UNSYNCED');}
 let change,entryDigest=null;
 if(type==='remember'){
  entryDigest=sha(p.entry);const tag='<!-- chappy-entry:'+entryDigest+' -->';
  if(v.content.includes(tag))return {duplicate:true,key:p.key,revision:v.revision,entryDigest};
  const addition='\n\n'+tag+'\n### PC memory entry / '+p.entry.observedAt+'\n\nProvenance: '+p.entry.kind+'\nSource reference (reported): '+p.entry.sourceReference+'\nAuthority: reference only; not execution permission; owner wording is not independently verified by this transport.\n\n'+p.entry.text+'\n';
  change={content:v.content+addition,unchangedHash:sha(v.content),appendBytes:Buffer.byteLength(addition)};
 }else if(documents.isCorrection(j)&&p.edits){
  change=documents.applyEdits(v.content,p.edits,p.resultHash);
  }else if(ordinary(j)&&type==='correct'&&fileUpdate&&p.edits){
  change=require('./file-edits.cjs').guarded(v.content,p.edits,p.resultHash,s=>ordinaryMetadata(s,require('./file-paths.cjs').raw(p.filePath)));
 }else if(ordinary(j)&&type==='correct'&&(fileUpdate||rebase.isNote(row.key)))change=ordinaryPartial(v.content,p);
 else change=partial(v.content,p,ordinary(j));
 if(Buffer.byteLength(change.content)>1048576)fail('MEMORY_LOCAL_SIZE_LIMIT');
 const binding={version:1,storagePolicy:policy,operation:type,key:row.key,path:row.path,role:row.role,normalSearch:row.normalSearch,classificationTag:row.classificationTag??null,expectedRevision:v.revision,expectedHead,expectedBlob,contentHash:sha(change.content),oldContentHash:sha(v.content),unchangedHash:change.unchangedHash,inputDigest:sha(p),manifestHash:sha(m),sourceHash:sha(v.source),reviewedRulesHash:s.reviewedRulesHash,expiresAt:p.expiresAt};
 if(documents.isCorrection(j))binding.ordinaryDocument=true;
 return {binding,previewDigest:sha(binding),content:change.content,change,entryDigest};
}
function approvedPlan(j,stored,owner){
 if(!stored||stored.operation!==j.operation.replace(/\.commit$/,'.plan')||stored.owner.principal!==owner.principal||
    sha(stored.input)!==sha(input(j))||sha(stored.binding)!==stored.previewDigest||stored.previewDigest!==j.payload.previewDigest)return false;
 const fields=kind(j)==='create'?['expectedHead','contentHash']:['expectedRevision','expectedHead','expectedBlob','contentHash'];
 return fields.every(k=>j.payload[k]===stored.binding[k]);
}
function checkConditions(j,s,current){
 const conditions=j.payload.baseConditions;
 if(!conditions)return;
 const target=current.key;
 for(const [k,v] of Object.entries(conditions)){
  if(!['expectedRevision','expectedBlob','expectedHead'].includes(k))fail('MEMORY_LOCAL_REVISION_CONFLICT');
  if(v===current[k])continue;
  if(!ordinary(j)||!rebase.supports(kind(j),target))fail('MEMORY_LOCAL_REVISION_CONFLICT');
  if(k==='expectedHead'&&hex(v,40))continue; // The note, rather than an unrelated repository change, is the compare target.
  if(s.creating)fail('MEMORY_LOCAL_REVISION_CONFLICT');
  const revision=conditions.expectedRevision||j.payload.currentRevision;
  const base=rebase.changesSince(s.value,revision).base;
  if(k==='expectedRevision'){
   if(kind(j)==='correct')rebase.unchangedMatch(s.value,revision,j.payload.match);
  }else if(k==='expectedBlob'){
   const blob=crypto.createHash('sha1').update('blob '+Buffer.byteLength(base.content)+'\0').update(base.content).digest('hex');
   if(v!==blob&&v!==base.source?.blob)fail('MEMORY_LOCAL_REVISION_CONFLICT');
  }else fail('MEMORY_LOCAL_REVISION_CONFLICT');
 }
}
function checkApplied(j,stored,plan,s){
 if(stored.previewDigest===plan.previewDigest)return;
 if(!rebase.compatible(stored.binding,plan.binding))fail('MEMORY_LOCAL_PREVIEW_CHANGED');
 if(kind(j)==='create'){
  if(!s.creating||stored.binding.contentHash!==plan.binding.contentHash)fail('MEMORY_LOCAL_PREVIEW_CHANGED');
 }else if(kind(j)==='correct'){
  rebase.unchangedMatch(s.value,stored.binding.expectedRevision,j.payload.match);
 }else rebase.changesSince(s.value,stored.binding.expectedRevision);
}
function create(io){
 io||=require('./memory-local-first-io.cjs').create();const now=io.now||Date.now;
 async function execute(j){
  if(validate(j)||!uuid(j.id))fail('MEMORY_LOCAL_FIELDS');const commit=j.operation.endsWith('.commit'),digest=sha(projection(j));
  if(commit){let previous=io.receipt(j.id);if(previous){if(previous.requestDigest!==digest)fail('MEMORY_LOCAL_ID_CONFLICT');if(previous.state!=='completed'){io.recoverCommitted(j.id,j);previous=io.receipt(j.id);}if(previous.state!=='completed')fail('MEMORY_LOCAL_OUTCOME_UNKNOWN');io.verifyCompleted(j,previous);return {...previous.result,reused:true};}}
  const release=io.lock();try{
   if(io.unresolved())fail('MEMORY_LOCAL_OUTCOME_UNKNOWN');
   const creating=kind(j)==='create',owner=io.requestOwner(j);
   const stored=commit?io.plan(j.payload.planJobId):null;
   if(commit&&!approvedPlan(j,stored,owner))fail('MEMORY_LOCAL_PREVIEW_CHANGED');
   const key=creating?newNoteKey(j):j.payload.key;
   let s;
   try{s=creating?io.snapshotNew(key,j.payload.synthetic===true):io.snapshot(key,documents.isCorrection(j));}
   catch(e){
    if(!creating||!commit||e.code!=='MEMORY_ALREADY_EXISTS')throw e;
    const prior=io.completedPlan(io.snapshot(key).value,stored);
    if(prior)return {...prior.result,reused:true};
    throw e;
   }
   if(commit&&!creating&&rebase.supports(kind(j),key)&&s.value.revision!==stored.binding.expectedRevision){
    const prior=io.completedPlan(s.value,stored);
    if(prior)return {...prior.result,reused:true};
   }
   const plan=build(j,s,now());
   checkConditions(j,s,plan.binding||{key,expectedRevision:s.value.revision,expectedBlob:s.row.localPending?.baseBlob||s.row.blob,expectedHead:s.row.localPending?.baseHead||s.row.writeBaseline?.head||s.row.sourceCommit||s.manifest.commit});
   if(plan.duplicate)return {healthy:true,executed:false,duplicate:true,storagePolicy:policy,key:plan.key,revision:plan.revision,entryDigest:plan.entryDigest,remoteWrite:false};
   if(!commit){
    const record={version:1,id:j.id,operation:j.operation,input:input(j),binding:plan.binding,previewDigest:plan.previewDigest,owner,createdAt:new Date(now()).toISOString()};io.savePlan(j.id,record);
    return {healthy:true,executed:false,intentStatus:'ready',storagePolicy:policy,planJobId:j.id,key:plan.binding.key,target:plan.binding.path,role:plan.binding.role,normalSearch:plan.binding.normalSearch,...Object.fromEntries(['expectedRevision','expectedHead','expectedBlob','contentHash'].map(k=>[k,plan.binding[k]])),previewDigest:plan.previewDigest,expiresAt:j.payload.expiresAt,remoteWrite:false,syncPolicy:'daily',ownerApprovalRequired:kind(j)==='rule.update',currentRulesAdopted:0,authority:'reference-only',...(!creating&&{outsideMatchUnchanged:true}),...(j.payload.edits?{contentBytes:Buffer.byteLength(plan.content),edits:j.payload.edits.length}:creating?{entryKind:j.payload.entry.kind,contentBytes:Buffer.byteLength(plan.content)}:plan.change.diff?{diff:plan.change.diff}:{entryKind:j.payload.entry.kind,appendBytes:plan.change.appendBytes}),executionAuthorized:false};
   }
   checkApplied(j,stored,plan,s);
   const authorization=kind(j)==='rule.update'?io.ruleApproval(j,owner):owner;
   io.assertUnchanged(s);if(!ordinary(j))expiry(j.payload.expiresAt,now());io.preflight(j,s,authorization);
   const record={version:1,state:'applying',requestDigest:digest,operation:kind(j),binding:plan.binding,authorization,createdAt:j.created||new Date(now()).toISOString(),entryDigest:plan.entryDigest,planJobId:stored.id,...(stored.previewDigest!==plan.previewDigest&&{plannedPreviewDigest:stored.previewDigest})};
   const local=io.writeLocal(j,s,plan,record);
   const after=io.snapshot(plan.binding.key,documents.isCorrection(j));
   const publicationMatches=pcOnlySave(record)
    ? !after.row.localPending && after.value.source?.localFirst?.jobId===j.id
    : !!after.row.localPending;
   if(after.value.revision!==local.revision||after.value.content!==plan.content||after.row.appliedRevision!==local.revision||!publicationMatches||after.reviewedRulesHash!==s.reviewedRulesHash)fail('MEMORY_LOCAL_READBACK_FAILED');
   record.state='completed';record.result=resultFor(record,local.revision);delete record.pendingResult;record.completedAt=new Date(now()).toISOString();io.saveReceipt(j.id,record,false);return record.result;
  }finally{release();}
 }
 return {execute};
}
function stageRequest(e){return require('./memory-local-first-io.cjs').create().stageRequest(e);}
module.exports={pcOnlyPath,pcOnlySave,newNoteKey,approvedPlan,checkApplied,checkConditions,resultFor,policy,bindingFields,find,kind,scope,input,validate,authorizeInput,authorize,projection,partial,build,create,stageRequest,sha,fail,uuid,hex,utc};
