import {mount,clamp,V} from './art.js'
import {styles} from './ride.js'
const $=s=>document.getElementById(s)
const tint=['#ff857a','#72ddff','#95f4aa','#ffd574']
export function raceClub({scene,kit,show,dialog,start,home,fx,event,place,streak,road}){
 let sync=null,state=null,session=0,timer=null,lastEvent=0,drawn='',controls={},held={},seq=0,received=0,live=false,pending=false
 const rivals=[]
 function clear(){
   sync?.terminate();sync=null
   session++;clearTimeout(timer);live=false;pending=false
   if(state&&state.winner==null)send('leave').catch(()=>{})
   state=null;drawn='';lastEvent=0;controls={};held={};seq=0
   for(const o of rivals)if(o){o.root.visible=false;o.tag.remove()}
   $('standings').hidden=true
 }
 function menu(){
   clear();show('club')
   dialog('RACE NIGHT','<p>2–4 players · First to 720 m wins.</p><p>Knock rivals back, rope the leader and dash through barriers. Three hits cost you a second.</p><div id="notice"></div>',[
     ['HOST RACE','big',()=>connect('create')],
     ['JOIN WITH CODE','pick join',join],
     ['BACK','plain',home]])
 }
 function join(){
   dialog('JOIN RACE','<p>Get the five-character code from your host.</p><input id="code" aria-label="Room code" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="CODE"><div id="notice"></div>',[
    ['JOIN','big',()=>connect('join',$('code').value.toUpperCase().trim())],['BACK','plain',menu]])
   $('code').focus()
 }
 $('race').onclick=menu
 async function send(op,code){
   const data={op,code:code||state?.code,key:state?.key}
   if(op==='sync'&&live){data.input={...controls,...held};held={}}
   const res=await fetch('/api/race',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(6500)})
   if(!res.headers.get('content-type')?.includes('application/json'))throw Error('Race server unavailable')
   const v=await res.json()
   if(v.error)throw Error(v.error)
   return v
 }
 async function connect(op,code){
   if(pending)return
   if(op==='join'&&!/^[A-Z2-9]{5}$/.test(code)){$('notice').textContent='Enter all five characters.';return}
   pending=true
   const n=session
   if($('notice'))$('notice').textContent='Connecting…'
   try{
     const v=await send(op,code)
     if(n!==session)return
     state=v;received=performance.now()
     advance()
   }catch(e){if(session===n&&$('notice'))$('notice').textContent=e.message}
   finally{if(session===n)pending=false}
 }
 function lobby(){
   const v=state,host=v.host===v.id
   const key=v.players.map(p=>p.id).join('')+':'+v.host
   if(drawn===key)return
   drawn=key
   let actions=[]
   if(host&&v.players.length>1)actions.push(['START RACE','big',()=>{clearTimeout(timer);poll('start') }])
   actions.push(['LEAVE ROOM','plain',home])
   dialog('ROOM '+v.code,'<p>Share the game link and this room code.</p><div id="grid">'+v.players.map(p=>'<b style="color:'+tint[p.id]+'">'+p.name+(p.id===v.id?' · You':'')+(p.id===v.host?' ★':'')+'</b>').join('')+'</div><p id="notice">'+(host?v.players.length===1?'Waiting for riders…':'Ready to race':'Waiting for the host…')+'</p>',actions)
 }
 function advance(){
   const v=state
   if(v.winner!=null){
     const winner=v.players.find(p=>p.id===v.winner)
     show('results')
     dialog(v.id===v.winner?'VICTORY':winner.name.toUpperCase()+' WINS','<p>720 m · Race complete</p>'+v.players.slice().sort((a,b)=>a.id===v.winner?-1:b.id===v.winner?1:b.d-a.d).map((p,i)=>'<p style="color:'+tint[p.id]+'">'+(i+1)+' · '+p.name+(p.id===v.id?' (you)':'')+' · '+Math.min(v.finish,Math.floor(p.d))+' m</p>').join(''),[['NEW ROOM','big',()=>{home();menu()}],['MENU','plain',home]])
     sync?.terminate();sync=null;live=false;fx(v.id===v.winner?'won':'lost');return
   }
   if(!v.start)lobby()
   else if(!live){
     live=true
     const r=start(v.seed,true)
     r.racing=true;r.queue=[];r.life=r.health=3;r.count=v.finish;r.foes=[]
     r.x=v.players.find(p=>p.id===v.id).x
     $('standings').hidden=false
     try{
       const w=sync=new Worker('/race-sync.js')
       w.onmessage=({data})=>{
         if(w!==sync)return
         if(data.error){home();menu();$('notice').textContent=data.error;return}
         state=data.view;received=performance.now()
         if(state.winner!=null)advance()
       }
       w.onerror=()=>{if(sync===w){w.terminate();sync=null;poll('sync')}}
       w.postMessage({room:{key:v.key,code:v.code}})
     }catch{sync=null}
   }
   clearTimeout(timer)
   if(!sync)timer=setTimeout(()=>poll('sync'),live?103:850)
 }
 async function poll(op){
   const n=session,i=++seq
   try{
     const v=await send(op)
     if(n!==session||i!==seq)return
     state=v;received=performance.now();advance()
   }catch(e){
     if(n!==session||i!==seq)return
     if(['Rejoin the room','Room unavailable or expired'].includes(e.message)){
       home();menu();$('notice').textContent=e.message;return
     }
     if($('notice'))$('notice').textContent=e.message
     timer=setTimeout(()=>poll('sync'),650)
   }
 }
 function rival(id){
   if(!rivals[id]){
     const m=mount(scene,['bull','bird','boar','rhino'][id],kit),tag=document.createElement('b')
     tag.className='rival';tag.style.color=tint[id]
     rivals[id]={...m,tag}
   }
   return rivals[id]
 }
 function sample(r,dt,a,taps){
   const v=state,me=v.players.find(p=>p.id===v.id),since=(performance.now()-received)/1000
   const countdown=(v.start-v.now)/1000-since
   controls={...a,stance:r.requested}
   for(let k of ['swing','shoot','dash','lasso'])if(taps[k])held[k]=true
   if(sync){sync.postMessage({controls,taps:held});held={}}
   const smooth=1-Math.exp(-dt*14)
   const estimate=p=>p.d+(countdown>=0||p.stun?0:Math.min(.23,since)*(p.dash>3.4?30:13))
   r.time+=dt;r.elapsed+=dt
   r.x+=((me.x-r.x)*smooth+(!me.stun&&countdown<=0?a.move*dt*4:0));r.x=clamp(r.x,-5.4,5.4)
   r.distance+=(estimate(me)-r.distance)*smooth;r.done=r.distance
   r.v=8*a.move;r.health=me.hp;r.ammo=me.ammo
   r.stance=me.stance
   r.dash=clamp(me.dash-3.4-since,0,.48);r.cool=Math.max(0,me.dash-since)
   r.ropeCool=Math.max(0,me.rope-since);r.swing=Math.max(0,me.swing-since)
   r.fire=Math.max(0,me.gun-since);r.immune=me.stun>0?1.1:0
   r.props=v.gates.filter(g=>!g.broken&&g.d>r.distance-4&&g.d<r.distance+50).map(g=>({kind:'fence',x:g.x,d:g.d-r.distance}))
   const players=v.players.filter(p=>!p.left).sort((a,b)=>b.d-a.d)
   r.rank=players.indexOf(me)+1;r.total=players.length
   for(const o of rivals)if(o){o.root.visible=false;o.tag.hidden=true}
   for(const p of players){
     if(p===me)continue
     let o=rival(p.id),d=estimate(p)-r.distance
     if(!o.tag.isConnected)$('pops').append(o.tag)
     o.root.visible=d>=-2&&d<46
     o.tag.hidden=!o.root.visible
     if(!o.root.visible)continue
     o.root.position.x+=(p.x-o.root.position.x)*smooth
     o.root.position.z+=(-d-o.root.position.z)*smooth
     o.root.rotation.y=0;o.pose(p.d*1.2,0,p.swing?1-p.swing/styles[p.stance].duration:0,p.gun)
     o.animal.rotation.z=p.stun?.69:0
     o.tag.textContent=p.name+' '+'♥'.repeat(p.hp)
   }
   for(let e of v.events)if(e.n>lastEvent){
     lastEvent=e.n
     const f=v.players.find(p=>p.id===e.id),g=v.players.find(p=>p.id===e.target)
     if(e.kind==='smash'){
       const gate=v.gates[e.target];event('smash',{x:gate.x,d:gate.d-r.distance,kind:'fence'},0);continue
     }
     if(e.id===me.id)fx(e.kind==='lasso'?'rope':e.kind)
     if(e.kind==='fire'&&g)streak(V(f.x,2.42,r.distance-f.d),V(g.x,2.34,r.distance-g.d))
     if(e.kind==='lasso'&&g&&f===me)r.rope={f:{x:g.x,d:g.d-r.distance},age:0}
     if(e.target===me.id&&['down','hit'].includes(e.kind))event('hurt')
   }
   if(r.rope&&(r.rope.age+=dt)>.49)r.rope=null
   r.message=since>2?'RECONNECTING…':countdown>0?Math.ceil(countdown)+'':me.stun?'UNSEATED':countdown>-.55?'RIDE!':''
   const line=players.map(p=>'<span style="color:'+tint[p.id]+'">'+(p===me?'YOU':p.name)+' '+Math.floor(p.d)+'</span>').join(' ')
   if(line!==drawn){$('standings').innerHTML=line;drawn=line}
 }
 function labels(){
   for(const o of rivals)if(o?.root.visible)place(o.tag,o.root.position.x,o.height+.3,o.root.position.z)
 }
 return {clear,sample,labels,menu}
}
