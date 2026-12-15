// Excerpt from core.js. Surrounding definitions and runtime dependencies are omitted.
'use strict';
const {fs,path,root,init,read,save,log,saveAtomicAsync,encodeQueue}=require('./common');

// Excerpt from core.js. Surrounding definitions and runtime dependencies are omitted.
const waitingFiles=[];
let publicationWindow=false, publicationFile=null;
async function duringPublicationNetwork(run){
 if(!busy || publicationWindow)throw Object.assign(Error('PUBLICATION_EXECUTOR_STATE'),{code:'PUBLICATION_EXECUTOR_STATE'});
 publicationWindow=true;
 startWaitingFile();
 try{return await run();}
 finally{
  publicationWindow=false;
  // A file already admitted in the window must finish before the publisher
  // can reacquire writer.lock. General queue jobs never enter this window.
  if(publicationFile)await publicationFile;
 }
}
function runFileWhenIdle(run){
 return new Promise((resolve,reject)=>{
  waitingFiles.push({run,resolve,reject});
  startWaitingFile();
 });
}
function startWaitingFile(afterOrdinaryTurn=false){
 if(!waitingFiles.length)return;
 if(busy){
  if(!publicationWindow || publicationFile)return;
  const {run,resolve,reject}=waitingFiles.shift();
  publicationFile=Promise.resolve().then(run).then(resolve,reject).finally(()=>{
   publicationFile=null;
   if(publicationWindow && waitingFiles.length)setImmediate(startWaitingFile);
  });
  return;
 }
 if(!afterOrdinaryTurn){
  const inbox=path.join(root,'queue','inbox');
  if(jobs.some(job=>['pending','retry'].includes(job.state) && (!job.nextAttempt || Date.now()>=job.nextAttempt)) ||
     (fs.existsSync(inbox) && fs.readdirSync(inbox).some(name=>/^[a-f0-9-]+\.json$/.test(name))))return;
 }
 const {run,resolve,reject}=waitingFiles.shift();
 busy=true;
 Promise.resolve().then(run).then(resolve,reject).finally(()=>{
  busy=false;
  // Let a normal timer that is already due run between two direct requests.
  if(waitingFiles.length)setImmediate(startWaitingFile);
 });
}
