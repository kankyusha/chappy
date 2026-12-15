'use strict';
const fs=require('fs'),path=require('path');
const root=path.resolve(process.env.CHAPPY_ROOT||path.join(__dirname,'..','..'));
const dirs=['config','data','data/files','data/status','queue','logs','backups'];
function init(){for(const d of dirs)fs.mkdirSync(path.join(root,d),{recursive:true});}
function read(p,fallback){try{return JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));}catch(e){if(e.code==='ENOENT')return fallback;throw e;}}
function save(p,x){const t=p+'.'+process.pid+'.tmp';const fd=fs.openSync(t,'w');try{fs.writeFileSync(fd,JSON.stringify(x,null,2));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}for(let attempt=0;;attempt++){try{fs.renameSync(t,p);break;}catch(e){if(!['EPERM','EACCES','EBUSY'].includes(e.code)||attempt>=7)throw e;Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,25);}}}
function log(component,message){const p=path.join(root,'logs',component+'.log');if(fs.existsSync(p)&&fs.statSync(p).size>1024*1024){for(let i=3;i>=1;i--){const a=p+'.'+i,b=p+'.'+(i+1);if(fs.existsSync(a)){if(i===3)fs.unlinkSync(a);else fs.renameSync(a,b);}}fs.renameSync(p,p+'.1');}fs.appendFileSync(p,JSON.stringify({time:new Date().toISOString(),message})+'\n');}
// Only one Core tick owns the queue until its durable checkpoint completes.
const retryableWrite = error => ['EPERM', 'EACCES', 'EBUSY'].includes(error.code);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function saveAtomicAsync(file, bytes) {
  const temp = file + '.' + process.pid + '.async.tmp';
  let handle;
  try {
    handle = await fs.promises.open(temp, 'w');
    await handle.writeFile(bytes, 'utf8');
    await handle.sync();
    await handle.close();
    handle = null;
    for (let attempt = 0; ; attempt++) {
      try {
        await fs.promises.rename(temp, file);
        return;
      } catch (error) {
        if (!retryableWrite(error) || attempt >= 7) throw error;
        await delay(25);
      }
    }
  } finally {
    if (handle) await handle.close().catch(() => {});
    await fs.promises.unlink(temp).catch(() => {});
  }
}

async function encodeQueue(jobs) {
  const rows = [];
  let lastYield = Date.now();
  for (const job of jobs) {
    rows.push(JSON.stringify(job));
    if (Date.now() - lastYield >= 8) {
      await new Promise(resolve => setImmediate(resolve));
      lastYield = Date.now();
    }
  }
  return '[' + rows.join(',\n') + ']';
}
module.exports={fs,path,root,init,read,save,log,saveAtomicAsync,encodeQueue};
