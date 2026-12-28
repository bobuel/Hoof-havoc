// Server simulation. Clients submit controls, never positions, race times or hits.
const {abs,min,max,sign}=Math
const bound=(n,a,b)=>max(a,min(n,b))
const colors=['Ruby','Azure','Jade','Amber']
const finish=720
function rider(id,now){
 return {id,x:(id-1.5)*2.25,d:0,hp:3,gun:0,swing:0,dash:0,rope:0,stun:0,shield:0,ammo:6,reload:0,stance:'sit',name:colors[id],seen:now,input:{},target:-1}
}
function event(s,p,kind,v=null){
 s.events.push({n:++s.serial,id:p.id,kind,target:v?.id??-1})
 if(s.events.length>16)s.events.shift()
}
function hurt(s,p,v,power){
 if(v.shield>0||v.dash>3.4||v.stun>0)return
 v.hp-=power
 v.kick=.38
 if(v.hp<=0){
   v.hp=3;v.stun=1.1;v.shield=2.65;event(s,p,'down',v)
 }else{v.shield=.48;event(s,p,'hit',v)}
}
function step(s,dt,time){
 let contenders=s.players.filter(p=>!p.left&&time-p.seen<16000)
 const lead=max(0,...contenders.map(p=>p.d))
 for(const p of contenders){
   const a=time-p.seen>650?{}:p.input
   for(const key of ['shield','gun','swing','rope','dash','stun','kick','reload'])p[key]=max(0,(p[key]||0)-dt)
   if(!p.reload&&!p.ammo)p.ammo=6
   if(p.stun>0)continue
   if(!p.swing)p.stance=a.stance||p.stance
   p.x=bound(p.x+(a.move||0)*dt*8,-5.4,5.4)
   if(a.dash&&!p.dash){p.dash=4;event(s,p,'dash')}
   p.d+=dt*(p.dash>3.4?30:p.kick?5:13+min(3.5,(lead-p.d)*.13))
   for(const gate of s.gates){
     if(gate.broken||gate.d<p.d-1||gate.d>p.d+1.35||abs(gate.x-p.x)>1.55)continue
     gate.broken=true;event(s,p,'smash',gate)
     if(p.dash<3.4&&p.swing<.24&&!a.swing)p.kick=.62
   }
   const rivals=contenders.filter(v=>v!==p&&!v.stun).sort((v,w)=>Math.hypot(v.x-p.x,v.d-p.d)-Math.hypot(w.x-p.x,w.d-p.d))
   if(a.lasso&&!p.rope){
     let v=rivals.find(v=>v.d>=p.d-1&&v.d<p.d+17)
     if(v){p.rope=4;v.d=max(0,v.d-4);v.x=bound(p.x+sign(p.x-v.x||1)*2.8,-5.4,5.4);event(s,p,'lasso',v);hurt(s,p,v,1)}
   }
   if(a.swing&&!p.swing){
     const high=p.stance==='stand',low=p.stance==='hang'
     p.swing=high?.87:low?.48:.64
     event(s,p,'swing')
     for(const v of rivals)if(abs(v.d-p.d)<(high?6.3:low?3.5:4.5)&&abs(v.x-p.x)<(high?1.8:low?5.35:4.5))hurt(s,p,v,high?3:2)
   }
   if(a.shoot&&!p.gun&&p.ammo){
     p.gun=p.stance==='hang'?.28:.41
     if(!--p.ammo)p.reload=1.55
     let v=rivals.find(v=>v.d>=p.d-1&&v.d<p.d+27&&abs(v.x-p.x)<4.5)
     event(s,p,'fire',v)
     if(v)hurt(s,p,v,1)
   }
   for(const v of rivals)if(p.dash>3.4&&abs(v.d-p.d)<3&&abs(v.x-p.x)<2.1)hurt(s,p,v,3)

 }
 const leader=contenders.sort((a,b)=>b.d-a.d)[0]
 if(leader?.d>=finish)s.winner=leader.id
}
function advance(s,now){
 if(!s.start||s.winner!=null||now<s.start)return
 let t=max(s.tick,now-4800)
 while(t<now&&s.winner==null){
   let ms=min(33,now-t)
   step(s,ms*.001,t+=ms)
 }
 s.tick=now
}
function add(s,now){
 let id=colors.findIndex((_,i)=>!s.players.some(p=>p.id===i))
 if(id<0)throw Error('Room is full')
 const p=rider(id,now);p.key=crypto.randomUUID()
 s.players.push(p)
 return p
}
function view(s,p,now){
 const {key,id}=p
 return {key,id,code:s.code,seed:s.seed,host:s.host,start:s.start,now,finish,winner:s.winner,events:s.events,gates:s.gates,players:s.players.map(({key,input,seen,...v})=>v)}
}
const fail=(error,status=400)=>Response.json({error},{status})
export async function arena(request,DB){
 if(request.method!=='POST')return fail('Use POST',405)
 const origin=request.headers.get('origin')
 if(origin&&new URL(request.url).origin!==origin)return fail('Wrong origin',403)
 if(Number(request.headers.get('content-length'))>1800)return fail('Too large',413)
 let q
 try{q=await request.json()}catch{return fail('Invalid request')}
 if(!q||typeof q.op!=='string')return fail('Missing action')
 const now=Date.now()
 if(q.op==='create'){
   const code=Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v%32]).join('')
   const seed=crypto.getRandomValues(new Uint32Array(1))[0]%90000+10000
   const s={code,seed,host:0,players:[],start:0,serial:0,events:[],gates:Array.from({length:18},(_,id)=>({id,d:38+id*38,x:((seed*(id+3)*17)%13-6)*.68}))}
   const p=add(s,now)
   const [,result]=await DB.batch([DB.prepare('DELETE FROM races WHERE expires < ?').bind(now),DB.prepare('INSERT OR IGNORE INTO races(code,expires,body) VALUES(?,?,?)').bind(code,now+900000,JSON.stringify(s))])
   if(!result.meta.changes)return fail('Please try again',409)
   return Response.json(view(s,p,now))
 }
 if(!/^[A-Z2-9]{5}$/.test(q.code))return fail('Enter the five-character code')
 for(let attempt=0;attempt<6;attempt++){
   const row=await DB.prepare('SELECT revision,body FROM races WHERE code=? AND expires>?').bind(q.code,now).first()
   if(!row)return fail('Room unavailable or expired',404)
   const s=JSON.parse(row.body)
   let p=s.players.find(v=>v.key===q.key)
   if(!s.start){
     s.players=s.players.filter(v=>now-v.seen<45000)
     if(!s.players.some(v=>v.id===s.host))s.host=s.players[0]?.id
   }
   if(q.op==='join'&&!p){
     if(s.start)return fail('Race already started')
     try{p=add(s,now)}catch{return fail('Room is full',409)}
     s.host??=p.id
   }
   if(!p||!s.players.includes(p)||p.left)return fail('Rejoin the room',403)
   if(s.winner!=null)return Response.json(view(s,p,now))
   advance(s,now)
   p.seen=now
   if(q.op==='start'&&!s.start){
     if(s.host!==p.id||s.players.length<2)return fail('Host needs at least two riders')
     s.tick=s.start=now+3600
   }
   if(q.op==='leave'){
     if(s.start)p.left=true
     else {s.players=s.players.filter(v=>v!==p);if(p.id===s.host)s.host=s.players[0]?.id}
   }
   if(s.start&&q.input){
     const a=q.input
     p.input={move:bound(Number(a.move)||0,-1,1),swing:!!a.swing,dash:!!a.dash,shoot:!!a.shoot,lasso:!!a.lasso,stance:['sit','hang','stand'].includes(a.stance)?a.stance:'sit'}
   }
   const result=await DB.prepare('UPDATE races SET revision=revision+1,body=? WHERE code=? AND revision=?').bind(JSON.stringify(s),q.code,row.revision).run()
   if(result.meta.changes)return Response.json(view(s,p,now))
 }
 return fail('Room busy',409)
}
