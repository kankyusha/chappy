// Excerpt from memory-source-integration.js. Surrounding definitions and runtime dependencies are omitted.
'use strict';
// Uses the existing Memory ledger/version writer. Raw repository objects are data,
// never materialized as executable paths. Latest bytes must be fetched on the PC.
const {fs,path,root,read,save,hash,fail,directory,immutable}=require('./adapter-utils');
const memory=require('./memory-adapter'),migration=require('./memory-migration'),crypto=require('crypto');
const gitHash=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
function documents(){const snap=memory.snapshot();return Object.entries(snap.ledger.documents).filter(([key])=>!snap.ledger.aliases?.[key]).map(([key,d])=>({key,revision:d.revision,...snap.versions[d.revision]}));}
function dryRun(source,prior=[]){return migration.plan({...source,documents:documents(),prior});}

// Excerpt from memory-source-integration.js. Surrounding definitions and runtime dependencies are omitted.
 function manifest(){return require('./memory-local-first-io.cjs').create().current().manifest;}

// Excerpt from memory-source-integration.js. Surrounding definitions and runtime dependencies are omitted.
 function select({key,query,heading,expectedRevision,cursor,history=false,maxItems=3,maxBytes=2304}){
  const requestedKey=key;if(key)key=memory.resolve(key);
  const ranged=key&&(query!==undefined||heading!==undefined);
  if((ranged&&!require('./memory-context').validate({mode:'memory',key,query,heading,expectedRevision,cursor,history}))||(!key&&!query)||typeof history!=='boolean'||!Number.isInteger(maxItems)||maxItems<1||maxItems>3||!Number.isInteger(maxBytes)||maxBytes<128||maxBytes>2304)fail('SELECTION_INVALID');
  let selection=ranged?{status:'uncertain',reason:'TARGET_UNAVAILABLE'}:undefined;
  const m=manifest(),rows=new Map(m.rows.map(r=>[r.key,r]));
  // Search delegates to existing generation-index/cache. Exact keys skip search.
  const hits=key?[{key}]:memory.execute({operation:'search',payload:{query,history}}),items=[];let used=0;
  for(const hit of hits){const row=rows.get(hit.key);const explicitRule=key===row?.key&&row?.role==='rule-candidate'&&['priority/common.md','rules/dialogue/guide.md','rules/dialogue/local.md','rules/decisions/guide.md','rules/tasks/guide.md'].includes(row.path);if(!row?.appliedRevision||(!row.normalSearch&&!explicitRule&&!(history&&(row.role==='history'||row.retrievalState==='history_only'))&&!(key===migration.syntheticKey&&migration.isSynthetic(row))&&!(key===migration.createSyntheticKey&&migration.isCreateSynthetic(row))&&!(key===migration.mergeSyntheticKey&&migration.isMergeSynthetic(row))&&!(key===row.key&&row.relocated&&row.role==='synthetic-test')))continue;const value=memory.execute({operation:'read',payload:{key:row.key}});if(value.revision!==row.appliedRevision)fail('SOURCE_VIEW_STALE');
   if(ranged&&value.revision!==expectedRevision){selection={status:'uncertain',reason:'REVISION_CONFLICT'};break;}
   const observation=value.source?.historicalObservation;const visibleContent=observation&&!history?value.content.slice(0,observation.start):value.content;if(observation&&!history&&query&&!visibleContent.toLocaleLowerCase().includes(query.toLocaleLowerCase())){if(ranged)selection={status:'uncertain',reason:'HISTORICAL_RANGE_REQUIRES_HISTORY',revision:value.revision};continue;}
   const range=ranged?require('./memory-range').select(visibleContent,{key,query,heading,expectedRevision,cursor}):null;
   if(range){const {excerpt,...meta}=range;selection={...meta,revision:value.revision};if(range.status!=='selected')break;}
   const item={key:row.key,...(requestedKey&&requestedKey!==key?{requestedKey,resolvedKey:key,moved:true}:{}),revision:value.revision,role:row.role,classification:row.classificationTag||null,synthetic:row.role==='synthetic-test',normalSearch:row.normalSearch,retrievalState:row.retrievalState||'default',retrievalSourceChanged:row.retrievalSourceChanged===true,source:{repository:m.repository,commit:row.sourceCommit||m.commit,path:row.path,blob:row.blob,contentHash:crypto.createHash('sha256').update(value.content,'utf8').digest('hex'),...(row.localPending?{storage:{policy:'pc-first-daily',pcSaved:true,syncStatus:'pending',remoteVerified:false,baseCommit:row.localPending.baseHead,baseBlob:row.localPending.baseBlob,revision:value.revision}}:{})},referenceOnly:true,...(observation?{historicalObservation:history,observationStatus:'dated-unverified-current-state; no new permission'}:{}),excerpt:''};
   const remaining=maxBytes-used-Buffer.byteLength(JSON.stringify(item));if(remaining<16)break;let text=visibleContent;const needle=query?.toLocaleLowerCase();const pos=needle?text.toLocaleLowerCase().indexOf(needle):-1;if(pos>128)text=text.slice(pos-128);let excerpt=range?range.excerpt:'';for(const char of range?'':text){if(Buffer.byteLength(excerpt+char)>Math.min(768,remaining))break;excerpt+=char;}
   if(/-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{16,}|\bAKIA[A-Z0-9]{16}\b|(?:password|client_secret|access_token|refresh_token)\s*[=:]\s*["']?[^\s"']{8,}/i.test(excerpt))fail('SENSITIVE_CONTEXT_STOPPED');
   item.excerpt=excerpt;item.truncated=range?range.truncated:excerpt.length!==visibleContent.length;if(!range){let chars=Array.from(item.excerpt);while(chars.length&&used+Buffer.byteLength(JSON.stringify(item))>maxBytes){chars.pop();item.excerpt=chars.join('');item.truncated=true;}}const size=Buffer.byteLength(JSON.stringify(item));if(used+size>maxBytes)break;items.push(item);used+=size;if(items.length>=maxItems)break;
  }
  return {...(selection?{selection}:{}),sourceCommit:m.commit,items,outputBytes:used,searchMode:key?'exact-key':'existing-index',executionAuthorized:false,referenceOnly:true};
 }
