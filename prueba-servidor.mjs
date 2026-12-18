import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import worker from './servidor.mjs';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./0000_grid.sql',import.meta.url),'utf8'));
const DB={prepare(sql){return{bind(...args){let st=db.prepare(sql);return{first(){return st.get(...args)},run(){return st.run(...args)},all(){return {results:st.all(...args)}}}}}}};
let t=1800000000500;Date.now=()=>t;
async function call(v,want=200){
 const req=new Request('https://example.test/v1',v?{method:'POST',body:JSON.stringify(v)}:{});
 const reply=await worker.fetch(req,{DB});assert.equal(reply.status,want);
 let data=await reply.json();assert(!('session' in (data.players?.[0]||{})));return data
}
const obj=i=>({key:i.toString(16).padStart(32,'0'),body:[2,5,0,0,0,12,0,0,0]});
const first=await call();assert.equal(first.online,0);
for(let i=1;i<=10;i++){const s=await call(obj(i));assert.equal(s.me,i);assert.equal(s.players.length,i)}
await call(obj(11),409);
await call({key:'xyz'},400);await call({key:obj(1).key,body:['no']},400);
const points=[[],[[108,67],[125,411],[547,315]],[[-342,153],[-382,454],[125,411]],[[-180,-121],[-65,-435],[418,-164]]][first.realm];
let j=0;
for(const pt of points){
 t+=1800;
 let s=obj(1);s.body.splice(0,2,...pt);
 const row=(await call(s)).players[0];assert.equal(row.g,++j);assert.equal(!!row.f,j===3)
}
assert.equal((await call(obj(2))).players[0].g,3);
await call({key:obj(1).key,exit:true});assert.equal((await call(obj(11))).me,1);
t+=17500;assert.equal((await call()).online,0);assert.equal((await call(obj(5))).players.length,1);
console.log('Passed',first.name,first.realm,': admission, synch, gates, finish, 10 slots, exit, timeout, privacy and input validation');
