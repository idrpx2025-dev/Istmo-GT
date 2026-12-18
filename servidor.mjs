// Each deployment has an independent invitation link, room and SQLite grid.
// No login, client-selected public names, chat, coordinates outside the game or cookies.
const REALM=1,MAIN='https://istmo-gt-pacifico-7204.rea-de-traba-0332.chatgpt.site';
const rooms=['','Pacífico','Sierra','Cañón'];
const routes=[[],[[108,67],[125,411],[547,315]],[[-342,153],[-382,454],[125,411]],[[-180,-121],[-65,-435],[418,-164]]];
const TTL=17000,LAP=180000,capacity=10;
const bound=(x,a,b)=>Math.min(b,Math.max(a,x));
function result(data,status=200){
 return new Response(JSON.stringify(data),{status,headers:{
  'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*',
  'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type',
  'Cache-Control':'no-store, max-age=0','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'
 }})
}
async function hash(s){
 const buffer=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
 return Array.from(new Uint8Array(buffer),n=>n.toString(16).padStart(2,'0')).join('')
}
async function handle(request,db,now){
 if(request.method==='OPTIONS')return result({});
 const path=new URL(request.url).pathname;
 if(path==='/'&&request.method==='GET')return Response.redirect(MAIN+'/?sala='+REALM,302);
 if(path!=='/v1')return result({error:'ruta'},404);
 const lap=Math.floor(now/LAP),info={realm:REALM,name:rooms[REALM],now,lap,end:(lap+1)*LAP,capacity};
 if(request.method==='GET'){
   const count=await db.prepare('SELECT COUNT(*) AS n FROM grid WHERE stamp>?').bind(now-TTL).first();
   return result({...info,online:count.n})
 }
 if(request.method!=='POST')return result({error:'método'},405);
 if(Number(request.headers.get('Content-Length'))>768)return result({error:'tamaño'},413);
 let q;
 try{ const s=await request.text();if(s.length>768)throw Error();q=JSON.parse(s) }catch{return result({error:'datos'},400)}
 if(typeof q?.key!=='string'||!/^[a-f0-9]{32}$/.test(q.key))return result({error:'sesión'},400);
 const sid=await hash(q.key);
 if(q.exit===true){await db.prepare('DELETE FROM grid WHERE session=?').bind(sid).run();return result({ok:true})}
 const b=q.body;
 if(!Array.isArray(b)||b.length!==9||!b.every(Number.isFinite)||Math.hypot(b[0],b[1])>910)return result({error:'posición'},400);
 const data=[+b[0].toFixed(2),+b[1].toFixed(2),+(b[2]%(2*Math.PI)).toFixed(3),+bound(b[3],-50,155).toFixed(2),bound(b[4]|0,0,11),bound(b[5]|0,0,13),bound(b[6]|0,0,1),bound(b[7]|0,0,1),bound(b[8]|0,0,1)];
 // Admission is atomic. Expired slots can be claimed without a background job.
 const sql=`INSERT INTO grid (id,session,stamp,body,lap,gates,finish)
  SELECT seats.id,?1,?2,?3,?4,0,0
  FROM (SELECT value AS id FROM json_each('[1,2,3,4,5,6,7,8,9,10]')) seats
  LEFT JOIN grid g ON seats.id=g.id WHERE g.id IS NULL OR g.stamp<=?5 OR g.session=?1
  ORDER BY CASE WHEN g.session=?1 THEN 0 ELSE 1 END,seats.id LIMIT 1
  ON CONFLICT(id) DO UPDATE SET
  session=excluded.session,stamp=excluded.stamp,body=excluded.body,lap=excluded.lap,
  gates=CASE WHEN grid.session=?1 AND grid.stamp>?5 AND grid.lap=?4 THEN grid.gates ELSE 0 END,
  finish=CASE WHEN grid.session=?1 AND grid.stamp>?5 AND grid.lap=?4 THEN grid.finish ELSE 0 END
  WHERE grid.stamp<=?5 OR (grid.session=?1 AND grid.stamp<=?6)`;
 const targets=routes[REALM];
 const distance=targets.map(([x,z])=>Math.hypot(x-data[0],z-data[1]));
 const vals=[sid,now,JSON.stringify(data),lap,now-TTL,now-240],args=[];
 const stmt=sql.replace(/\?([1-6])/g,(_,i)=>{args.push(vals[i-1]);return '?'});
 await db.prepare(stmt).bind(...args).run();
 if(!data[6]&&!data[8]&&Math.min(...distance)<27){
   const goal=distance.indexOf(Math.min(...distance));
   await db.prepare('UPDATE grid SET gates=gates+1,finish=CASE WHEN gates=2 THEN ? ELSE 0 END WHERE session=? AND stamp=? AND gates=? AND finish=0').bind(now,sid,now,goal).run()
 }
 const {results:rows}=await db.prepare('SELECT id,session,stamp,body,lap,gates,finish FROM grid WHERE stamp>? ORDER BY id').bind(now-TTL).all();
 const me=rows.find(x=>x.session===sid);
 if(!me)return result({...info,error:'llena'},409);
 const participants=rows.map(r=>({id:r.id,t:r.stamp,b:JSON.parse(r.body),g:r.lap===lap?r.gates:0,f:r.lap===lap?r.finish:0}));
 return result({...info,me:me.id,players:participants})
}
export default {async fetch(request,env){
 try{return await handle(request,env.DB,Date.now())}catch(e){console.error('Storage: '+String(e.message).replace(/[a-f0-9]{28,}/gi,'*').slice(0,200));return result({error:'reintentando'},503)}
}};
