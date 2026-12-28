// Browser-side storage protocol. Only encrypted objects and a separate access capability leave this device.
(()=>{
'use strict';
const endpoint='https://listen-forest-relay.howie-liu-7501.chatgpt.site/v1';
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const utf=s=>new TextEncoder().encode(s);
const decode=buf=>new TextDecoder('utf-8',{fatal:true}).decode(buf);
const random=n=>crypto.getRandomValues(new Uint8Array(n));
const hex=data=>Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('');
const uid=()=>hex(random(16));
const newCode=()=>Array.from(random(32),n=>alphabet[n&31]).join('');
const tidy=s=>String(s).normalize('NFKC').toUpperCase().replace(/[\s-]/g,'');
const display=s=>tidy(s).match(/.{1,4}/g).join('-');
const error=message=>{throw new Error(message)};
const check=ok=>{if(!ok)error('家庭資料格式有誤，已停止合併。')};
const id=s=>typeof s==='string'&&/^[0-9a-f]{32}$/.test(s);
const clock=n=>Number.isSafeInteger(n)&&n>=0;
const empty=()=>({v:1,erased:0,log:[],users:[],clips:[]});
async function keys(code){
 const raw=tidy(code);
 if(raw.length!==32||Array.from(raw).some(c=>!alphabet.includes(c)))error('請確認配對碼有 8 組，每組 4 個英文字母或數字。');
 const base=await crypto.subtle.importKey('raw',utf(raw),'HKDF',false,['deriveKey','deriveBits']);
 const params=label=>({name:'HKDF',hash:'SHA-256',salt:utf('listen-forest/v1'),info:utf(label)});
 const proof=hex(await crypto.subtle.deriveBits(params('access'),base,256));
 const aes=await crypto.subtle.deriveKey(params('content'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 return {proof,aes}
}
const aesParams=(iv,scope)=>({name:'AES-GCM',iv,additionalData:utf('listen-forest/v1/'+scope),tagLength:128});
async function seal(k,scope,data){
 const iv=random(12);
 const cipher=await crypto.subtle.encrypt(aesParams(iv,scope),k.aes,data);
 const out=new Uint8Array(13+cipher.byteLength);
 out[0]=1;out.set(iv,1);out.set(new Uint8Array(cipher),13);return out
}
async function open(k,scope,bytes){
 if(bytes.length<29||bytes[0]!==1)error('收到不完整的資料，請再同步一次。');
 try{return await crypto.subtle.decrypt(aesParams(bytes.slice(1,13),scope),k.aes,bytes.subarray(13))}
 catch{error('資料驗證失敗。請確認配對碼，原有資料已保留。')}
}
function validate(v){
 check(v&&v.v===1&&clock(v.erased)&&Array.isArray(v.log)&&Array.isArray(v.users)&&Array.isArray(v.clips));
 for(const x of v.log){
  check(x&&clock(x.time)&&clock(x.session)&&typeof x.name==='string'&&typeof x.k==='string'&&Number.isInteger(x.m)&&x.m>=0&&x.m<=5&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&['solo','repeat','help','learn','story'].includes(x.outcome));
  if(x.sid!==undefined)check(id(x.sid));
  if(x.m===2)check(Array.isArray(x.seq)&&x.seq.length>0&&x.seq.length<=4&&x.seq.every(n=>typeof n==='string'))
 }
 for(const x of v.users){
  check(x&&clock(x.at)&&id(x.rev)&&typeof x.name==='string'&&x.name.length<=12);
  if(!x.deleted)check(x.cat==='我的題目'&&typeof x.art==='string'&&Array.isArray(x.clues)&&x.clues.length>=2&&x.clues.length<=4&&x.clues.every(a=>typeof a==='string'&&a.length<=38))
 }
 for(const x of v.clips){
  check(x&&clock(x.at)&&id(x.rev)&&typeof x.slot==='string'&&/^(dad|mom)\|(word:|story:|week:|clue:)/.test(x.slot)&&x.slot.length<2048);
  if(!x.deleted)check(typeof x.type==='string'&&/^(audio|video)\/[a-z0-9.+-]+(?:;[^\r\n]{1,120})?$/i.test(x.type)&&clock(x.size)&&x.size<=8388608&&x.size>0)
 }
 return v
}
const rowKey=x=>x.sid||JSON.stringify([x.time,x.session,x.m,x.k,x.pair,x.side,x.outcome,x.note||'']);
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function merge(left,right){
 const erased=Math.max(left.erased,right.erased);
 const all=new Map();
 for(const x of [...left.log,...right.log])if(x.time>erased)all.set(rowKey(x),x);
 function latest(field,by){
  const m=new Map();
  for(const x of [...left[field],...right[field]]){
   const y=m.get(x[by]);
   if(!y||x.at>y.at||(x.at===y.at&&x.rev>y.rev))m.set(x[by],x)
  }
  return [...m.values()].sort((a,b)=>cmp(a[by],b[by]))
 }
 return {v:1,erased,log:[...all.values()].sort((a,b)=>a.time-b.time||cmp(rowKey(a),rowKey(b))),users:latest('users','name'),clips:latest('clips','slot')}
}
async function connect(code,transport=fetch){
 const k=await keys(code);
 async function request(op,arg='-',data=''){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),45000);
  try{
   const r=await transport(endpoint,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain'},signal:ctl.signal,
    body:new Blob(['LF1 '+op+' '+k.proof+' '+arg+'\n',data])});
   if(r.status===409)return false;
   if(r.status===404)error(op==='get'?'錄音已更新，請再同步一次。':'找不到家庭，請核對配對碼，或確認家庭是否已停用。');
   if(r.status===429)error('同步次數較多，稍後會再試。');
   if(r.status===413)error('資料超過單次同步容量，本機資料已保留。');
   if(!r.ok||!r.headers.get('Content-Type')?.startsWith('application/octet-stream'))error('同步服務暫時忙碌，請稍後再試。');
   return new Uint8Array(await r.arrayBuffer())
  }finally{clearTimeout(timer)}
 }
 async function write(state,tag){
  const bytes=utf(JSON.stringify(validate(state)));
  if(bytes.length>8388608)error('紀錄容量已滿，請先匯出備份。');
  const result=await request(tag?'write':'create',tag||'-',await seal(k,'state',bytes));
  if(result===false)return null;
  const next=decode(result);check(id(next));return next
 }
 async function read(tag){
  const result=await request('read',tag||'-');
  if(result.length===0&&tag)return null;
  const version=decode(result.slice(0,32));check(id(version));
  const data=validate(JSON.parse(decode(await open(k,'state',result.subarray(32)))));
  return {version,data}
 }
 async function reconcile(local,files,tag,update=()=>{}){
  const uploaded=new Set(),cache=new Map();
  for(let attempt=0;attempt<5;attempt++){
   const remote=await read(attempt?null:tag);
   if(!remote)return null;
   const state=merge(remote.data,validate(local));
   const lookup=x=>new Map(x.clips.map(t=>[t.slot,t]));
   const ours=lookup(local),theirs=lookup(remote.data);
   const missing=state.clips.filter(c=>!c.deleted&&(ours.get(c.slot)?.rev!==c.rev||theirs.get(c.slot)?.rev!==c.rev));
   let count=0;
   for(const c of missing){
    update(++count,missing.length);
    if(ours.get(c.slot)?.rev===c.rev){
     if(uploaded.has(c.rev))continue;
     const buffer=await files(c);check(buffer&&buffer.byteLength===c.size);
     const existed=await request('put',c.rev,await seal(k,c.rev,buffer))===false;
     if(existed){
      // A previous attempt may have uploaded this file before its manifest was committed.
      const prior=new Uint8Array(await open(k,c.rev,await request('get',c.rev)));
      const b=new Uint8Array(buffer);check(prior.length===b.length&&prior.every((x,i)=>x===b[i]))
     }
     uploaded.add(c.rev)
    }else if(!cache.has(c.rev)){
     const buffer=await open(k,c.rev,await request('get',c.rev));check(buffer.byteLength===c.size);
     cache.set(c.rev,buffer)
    }
   }
   let version=remote.version;
   if(JSON.stringify(state)!==JSON.stringify(remote.data)){
    version=await write(state,version);
    if(!version)continue
   }
   const keep=new Set(state.clips.filter(c=>!c.deleted).map(c=>c.rev));
   const obsolete=[...new Set([...uploaded,...remote.data.clips.filter(c=>!c.deleted).map(c=>c.rev)])].filter(rev=>!keep.has(rev));
   for(const rev of obsolete)await request('remove',rev).catch(()=>{});
   return {state,version,cache}
  }
  error('其他裝置也在更新，稍後會自動重試。')
 }
 async function destroy(){
  const remote=await read();
  if(!await request('destroy',remote.version))error('其他裝置也在同步，請稍後再試。')
 }
 return {create:async()=>{if(!await write(empty()))error('建立失敗，請重新產生配對碼。')},read,reconcile,destroy}
}
globalThis.ForestVault=Object.freeze({newCode,tidy,display,connect,uid,merge,empty,validate});
})();

