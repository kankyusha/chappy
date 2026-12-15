'use strict';
const {fs,path,root,read,save}=require('./common');const crypto=require('crypto');
const hash=x=>crypto.createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
function fail(code){const e=Error(code);e.code=code;e.adapterError=true;throw e;}
function directory(...parts){const p=path.join(root,...parts);let cur=root;for(const part of path.relative(root,p).split(path.sep)){cur=path.join(cur,part);if(fs.existsSync(cur)&&fs.lstatSync(cur).isSymbolicLink())fail('UNSAFE_LINK');fs.mkdirSync(cur,{recursive:true});}return p;}
function immutable(p,value){const bytes=JSON.stringify(value);if(fs.existsSync(p)){if(fs.readFileSync(p,'utf8')!==bytes)fail('IMMUTABLE_CONFLICT');return;}const tmp=p+'.'+crypto.randomUUID()+'.tmp',fd=fs.openSync(tmp,'wx');try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}try{fs.linkSync(tmp,p);}catch(e){if(e.code!=='EEXIST')throw e;if(fs.readFileSync(p,'utf8')!==bytes)fail('IMMUTABLE_CONFLICT');}finally{fs.unlinkSync(tmp);}}
module.exports={fs,path,root,read,save,hash,fail,directory,immutable};
