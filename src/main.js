import * as T from 'three'
import {finishRate,remount,unseat,takedown} from './unseat.js'
import {roadside,addFortress} from './raid.js'
import {paths} from './encounters.js'
import {raceClub} from './race.js'
import {charger} from './cavalry.js'
import {saberTrail,finishWeight} from './slash.js'
import {createKit} from './wayfarer.js'
import {mount,clamp,rng,V,PI,sin,cos,min,max,abs,hypot} from './art.js'
import {pass} from './pass.js'
const $=s=>document.querySelector('#'+s), scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.1,230)
const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,alpha:false})
camera.layers.enable(1)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const kit=createKit({scene,camera,renderer,preset:'lake',seed:713,enhanced:true})
const trail=pass(scene,kit),hero=charger(scene,kit)
kit.reflections(.56)
kit.lighting().sun.shadow.camera.layers.enable(1)
const road=roadside(scene)
const swipe=saberTrail(hero.actor),ribbon=swipe.mesh
let shotEnd=null,finale=null,standWeight=0,hangWeight=0
const glints=Array.from({length:6},()=>{let o=kit.glow([0,0,0],0xffb234,3,3,.78);o.visible=false;return o})
// Ground-hugging puffs, using the kit’s soft radial texture. Recycle instead of reallocating.
const puffs=Array.from({length:16},()=>{let o=kit.glow([0,0,0],0xffbc78,1,1,.4);o.visible=false;o.material.blending=T.NormalBlending;return o})
let puffIndex=0
function dust(x,z,pace){
 let o=puffs[puffIndex++%puffs.length];o.visible=true;o.position.set(x,.18,z)
 o.speed=pace;o.life=.54;o.material.rotation=Math.random()*PI;o.material.opacity=.57
}
let flashIndex=0,tracking=0,zoom=0
function flare(x,y,z,c,size){
 const o=glints[flashIndex++%glints.length];o.visible=true;o.life=.174;o.position.set(x,y,z);o.material.color.set(c);o.scale.set(size,size,1)
}
let W,H,portrait,ratio=1.55,clock=0,travel=0,mode='menu',last=performance.now()
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const herd=makeStable(scene,kit,hero,reduced)
let compact=false,mountHeight=0
function renderWorld(){kit.finish(compact)}
function resize(){
 W=innerWidth;H=innerHeight;portrait=W<=H
 renderer.setPixelRatio(min(ratio,devicePixelRatio,Math.sqrt(1750000/(W*H))))
 renderer.setSize(W,H,false);camera.aspect=W/H
 if(ride&&['pause','pick','lost','won'].includes(mode)){chase(0);renderWorld()}
}
window.addEventListener('resize',resize)
function title(){
 let a=W/H
 camera.fov=portrait?51:40
 camera.position.set(0,portrait?1.72:1.29,portrait?max(8.6,5.22/a):max(7.9,11.6/a))
 camera.lookAt(0,portrait?2.38:1.79,0);camera.updateProjectionMatrix()
 hero.root.position.set(portrait?0:max(1.96,a*1.11),0,0)
 hero.root.rotation.y=-2.19
 hero.pose(reduced?.15:clock*3.7,0);hero.blade.rotation.x=.07;hero.blade.rotation.z=1.11
 trail.update(clock,0,true,camera,1,compact)
}
import {Ride,beasts,stealTime,leapTime} from './ride.js'
import {stable as makeStable} from './stable.js'
import {audio,fx} from './sfx.js'
let ride,paused=false,input={},taps={},steer=null,move=0,sound=true,seed=0,best=0,toastTime=0,shake=0,foot=0
try{best=+localStorage.hoofBest||0;sound=localStorage.hoofSound!=='off'}catch{}
const control={lasso:'lasso',swing:'slash',shoot:'shoot',dash:'dash'},held=new Map()
function resetInput(){
 held.clear();input={};taps={};steer=null;move=0
 for(let k of Object.values(control))$(k).classList.remove('down')
 $('stick').querySelector('i').style.transform=''
}
function show(m){
 mode=m;resetInput()
 $('menu').hidden=!['menu','help'].includes(m)
 $('hud').hidden=!['run','pause'].includes(m)
 $('pause').hidden=m!=='run';$('sound').hidden=!['menu','pause','help'].includes(m)
 $('overlay').hidden=m==='menu'||m==='run'
}
function dialog(title,body,actions){
 $('panel').innerHTML='<h1>'+title+'</h1>'+body
 for(let [label,cls,action] of actions){
 let el=document.createElement('button');el.className=cls;el.innerHTML=label;el.onclick=()=>{audio(sound);fx('click');action()};$('panel').append(el)
 }
}
function help(){
 show('help');dialog('HOW TO PLAY',
 '<p>Survive five waves and beat the Mammoth King. Your horse gallops on its own.</p><p><strong>Drag left or right</strong> to steer. Dodge red paths.</p><p><strong>Sit</strong> for a wide swing. <strong>Stand</strong> to chop straight ahead and shoot through armor. <strong>Hang</strong> for fast shots and low cuts on the nearest side.</p><p>Hold to attack. Hold Lasso and steer to drag a rider. Release to throw them. Smash stalls and carts for points.</p><p>Tap <strong>Steal</strong> when a loose animal runs beside you. Its special replaces Dash. Keep an ostrich to leap a ravine or a rhino to ram a formation.</p><p><strong>Dash</strong> through enemies to smash them and avoid damage.</p><p>R · lasso &nbsp; E · steal &nbsp; 1 / 2 / 3 · stance &nbsp; A / D · steer &nbsp; J · swing &nbsp; K · shoot &nbsp; L · dash</p>',
 [['RIDE OUT','big',()=>start()],['BACK','plain',()=>show('menu')]])
}
const club=raceClub({scene,kit,show,dialog,start,home,fx,event,place,streak,road})
function pause(){
 if(mode==='pause'){show('run');return}
 if(mode!=='run')return
 if(ride.racing){
   show('pause');dialog('LEAVE RACE?','<p>The other riders are still racing.</p>',[['RESUME','big',pause],['LEAVE','plain',home]])
   return
 }
 show('pause');dialog('PAUSED','<p>Wave '+ride.wave+' &nbsp; · &nbsp; '+ride.kills+' riders down &nbsp; · &nbsp; '+ride.score+' points</p><p><strong>'+ride.beast.name+'</strong> · '+ride.beast.hint+'</p><p>Tap Steal or press E when a loose animal comes alongside. Your mount stays with you across waves.</p>',[['RESUME','big',pause],['QUIT RIDE','plain',home]])
}
function home(){club.clear();clearAll();show('menu')}
function choose(){
 show('pick')
 dialog('CHOOSE A ROUTE','<p>Wave '+ride.wave+' clear &nbsp; · &nbsp; '+(ride.health<ride.life?'+1 heart':'Full health')+'</p>',ride.choices.map(([name,desc],i)=>['<b>'+paths[i][0].toUpperCase()+'</b>'+paths[i][1]+'<span>'+name+' · '+desc+'</span>','pick',()=>{show('run');ride.choose(i,i)}]))
}
function finish(won){
 show(won?'won':'lost');best=max(ride.score,best);try{localStorage.hoofBest=best}catch{}
 dialog(won?'TRAIL TAMED':'DUSTED', '<p>Wave '+ride.wave+' &nbsp; · &nbsp; '+ride.kills+' riders down</p><p><strong>'+ride.score+' POINTS</strong> &nbsp; · &nbsp; BEST '+best+'</p><p>Mounts stolen · '+ride.steals+'</p><p>Trail #'+seed+'</p>',[['NEW RIDE','big',()=>start()],['RETRY TRAIL','plain',()=>start(seed)],['MENU','plain',home]])
}
function start(s=Math.floor(10000+90000*Math.random()),online=false){
 if(!online)club.clear()
 standWeight=hangWeight=tracking=zoom=0;seed=s;audio(sound);fx('load');clearAll();trail.reset(s);show('run')
 ride=new Ride(s,event);drawStance();travel=0;shake=0;foot=0
 hero.root.position.set(0,0,0);hero.root.rotation.y=0
 return ride
}
function drawSound(){
 $('speaker').setAttribute('d',sound?'M16 8q3 4 0 8M19 5q6 7 0 14':'M16 9l6 6m0-6-6 6')
 $('sound').setAttribute('aria-label',sound?'Mute sound':'Enable sound')
}
$('sound').onclick=()=>{sound=!sound;audio(sound);fx('click');drawSound();try{localStorage.hoofSound=sound?'on':'off'}catch{}}
$('start').onclick=()=>start();$('help').onclick=help;$('pause').onclick=pause
drawSound()
function press(id,key){held.set(id,key);input[key]=true;taps[key]=true;if(control[key])$(control[key]).classList.add('down')}
function release(id){
 const key=held.get(id);held.delete(id)
 if(key&&![...held.values()].includes(key)){input[key]=false;if(control[key])$(control[key]).classList.remove('down')}
 if(steer&&id===steer.id){move=0;steer=null;$('stick').querySelector('i').style.transform=''}
}
const stanceButtons=[...$('stances').querySelectorAll('button')]
let lastStyle=''
function drawStance(){
 const id=ride.stance+ride.requested
 if(lastStyle===id)return
 lastStyle=id
 for(let b of stanceButtons){
   const key=b.dataset.stance
   b.setAttribute('aria-pressed',key===ride.stance)
   b.toggleAttribute('data-queued',key===ride.requested&&key!==ride.stance)
 }
 $('slash').lastElementChild.textContent=ride.style.label
}
function switchStance(key){
 if(mode!=='run'||ride.clear)return
 ride.changeStance(key);drawStance();fx('click')
}
for(let b of stanceButtons)b.onclick=e=>{if(!e.detail)switchStance(b.dataset.stance)}
$('hud').addEventListener('pointerdown',e=>{
 if(mode!=='run'||e.target.closest('#pause'))return
 e.preventDefault();$('hud').setPointerCapture(e.pointerId)
 if(e.target.closest('#steal')){ride.steal();return}
 const choice=e.target.closest('[data-stance]')
 if(choice){switchStance(choice.dataset.stance);return}
 let k=Object.keys(control).find(k=>$(control[k]).contains(e.target))
 if(k)press(e.pointerId,k)
 else if(!steer){
 let rect=$('stick').getBoundingClientRect()
 let start=e.clientX<rect.right+14&&e.clientY>rect.top-25?rect.left+rect.width/2:e.clientX
 steer={id:e.pointerId,start,range:rect.width*.3};drag(e)
 }
})
$('steal').onclick=e=>{if(!e.detail&&mode==='run')ride.steal()}
function drag(e){
 if(!steer||e.pointerId!==steer.id)return
 let diff=e.clientX-steer.start
 move=clamp(diff/steer.range,-1,1)
 if(abs(diff)>steer.range)steer.start=e.clientX-move*steer.range
 $('stick').querySelector('i').style.transform='translateX('+move*steer.range+'px)'
}
addEventListener('pointermove',drag)
for(let k of ['pointerup','pointercancel','lostpointercapture'])addEventListener(k,e=>release(e.pointerId))
const keys={KeyR:'lasso',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyJ:'swing',Space:'swing',KeyK:'shoot',KeyL:'dash',ShiftLeft:'dash'}
addEventListener('keydown',e=>{
 if(e.repeat||e.target.tagName==='INPUT')return
 if(e.code==='KeyE'&&mode==='run'){ride.steal();return}
 if(mode==='run'&&/^Digit[123]$/.test(e.code)){switchStance(stanceButtons[+e.code[5]-1].dataset.stance);return}
 if(e.code==='Escape'||e.code==='KeyP')pause()
 else if(mode==='run'&&keys[e.code]){e.preventDefault();press(e.code,keys[e.code])}
})
addEventListener('keyup',e=>release(e.code))
addEventListener('blur',()=>{if(mode==='run')pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='run')pause()})
addEventListener('contextmenu',e=>e.preventDefault())
// Pool mounts and effects. All markers are in the same coordinates as the collision tests.
const pool=[],actors=new Map(),sparks=[],labels=[],lines=[],orbs=[]
const particle=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),300)
particle.frustumCulled=false;scene.add(particle)
const dummy=new T.Object3D(),color=new T.Color(),pos=V()
function spray(x,y,z,c,count,power=1,dust=false){
 for(let i=0;i<count&&sparks.length<260;i++){
 let r=Math.random,l=dust?.28+r()*.24:.15+r()*.22
 sparks.push({x,y,z,c,l,t:l,vx:(r()-.5)*power*10,vy:r()*power*6,vz:(r()-.5)*power*8+(dust?8:0),dust,s:dust?.07+r()*.105:.031+r()*.061})
 }
}
function streak(a,b,c=0xfff3a6){
 let m=lines.find(o=>!o.visible)
 if(!m){m=new T.Mesh(new T.CylinderGeometry(.022,.046,1,5),new T.MeshBasicMaterial());scene.add(m);lines.push(m)}
 m.visible=true;m.life=.104;m.material.color.set(c);m.position.copy(a).lerp(b,.5)
 let vec=b.clone().sub(a);m.scale.y=vec.length();m.quaternion.setFromUnitVectors(V(0,1,0),vec.normalize())
}
function pop(x,y,z,text,c='#ffea85'){
 let el=document.createElement('b');el.innerText=text;el.style.color=c;$('pops').append(el);labels.push({x,y,z,el,t:.79})
}
function place(el,x,y,z){
 pos.set(x,y,z).project(camera);el.style.left=clamp((pos.x*.5+.5)*W,23,W-23)+'px';el.style.top=clamp((.5-.5*pos.y)*H,72,H*.86)+'px'
}
function flat(geo,color,opacity){
 let m=new T.Mesh(geo,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));m.rotation.x=-PI/2;scene.add(m);m.visible=false;return m
}
const arc=flat(new T.RingGeometry(.969,1,45,1,-.17,PI+.34),0x92ffff,.76)

const chopArc=flat(new T.RingGeometry(.969,1,28,1,PI/2-.26,.52),0xffe38c,.92)
const sliceArc=flat(new T.RingGeometry(.969,1,28,1,-.16,.86),0x92ffff,.85)
const dashRing=flat(new T.RingGeometry(1.82,2,32),0xffcf37,.84)
function acquire(f){
 let a=pool.find(a=>!a.busy&&a.type===f.type)
 if(!a){
 let m=mount(scene,f.type,kit)
 if(f.type==='mammoth')m.fort=addFortress(m)
 let lanes=Array.from({length:f.type==='mammoth'?3:1},()=>{
 let o=flat(new T.PlaneGeometry(),0xe11b17,.48)
 for(let s of [-1,1]){let l=new T.Mesh(new T.PlaneGeometry(.034,1),new T.MeshBasicMaterial({color:0xffda7b}));l.position.x=s*.482;o.add(l)}
 return o})
 let hp=document.createElement('div');hp.className='enemy';hp.innerHTML='<i></i><span>!</span>'
 let target=flat(new T.RingGeometry(.88,.95,32),0xffe371,.95)
 a={...m,lanes,type:f.type,hp,target};pool.push(a)
 }
 a.fall=null;a.busy=true;a.root.visible=true;$('pops').append(a.hp);actors.set(f,a)
}
function free(a){remount(a);a.root.visible=a.busy=a.target.visible=false;a.hp.remove();a.lanes.forEach(o=>o.visible=false)}
function clearAll(){
 road.reset();herd.reset();mountHeight=0;$('steal').hidden=true
 shotEnd=finale=null
 pool.forEach(free);actors.clear();sparks.length=labels.length=0;$('pops').replaceChildren()
 for(let o of [...puffs,...glints,...lines,...orbs,arc,chopArc,sliceArc,dashRing,ribbon])o.visible=false
 hero.animal.rotation.set(0,0,0);hero.animal.position.y=0
}
function event(k,f,n,kind){
 fx(k)
 switch(k){
 case 'spawn':acquire(f);break
 case 'smash':
   road.smash(f);spray(f.x,1,-f.d,0xffc14b,14,1.58)
   if(n)pop(f.x,1.64,-f.d,'+'+n);break
 case 'pileup':pop(f.x,3.74,-f.d,'PILEUP +125','#9ffcff');break
 case 'arrow':flare(f.x+n*1.45,4.1,-f.d,0xffec94,1.9);break
 case 'enemyFire':
   if(f.type==='mammoth')for(let s of [-1,1]){
     flare(f.x+s*1.4,3.58,-f.d+1.3,0xff882c,4.8);spray(f.x+s*1.4,3.52,-f.d+1.3,0xffb630,19,1.1)
   }
   break
 case 'crossing':toastTime=0;break
 case 'bonus':$('toast').textContent='PERFECT LEAP  +300';toastTime=1.18;fx('mounted');break
 case 'vault':
   $('steal').hidden=true
   dust(ride.x,.18,4);spray(ride.x,1.4,.1,0xffda58,17,.7)
   break
 case 'mounted':
   $('toast').textContent=beasts[f].name.toUpperCase()+' · '+beasts[f].action.toUpperCase();toastTime=1.18
   dust(ride.x,.28,6);spray(ride.x,.69,.22,0xffdd66,22,1)
   break
 case 'wave':finale=null;$('toast').textContent=f!==5&&ride?.route>=0?paths[ride.route][0].toUpperCase():['','EMBER PASS','BRIAR WOOD','DEVIL’S BEND','LAST STAND','THE MAMMOTH KING'][f];toastTime=1.7;break
 case 'hit':flare(f.x,2,-f.d,kind==='saber'?0x6cfaff:0xffb627,4.7);spray(f.x,1.84,-f.d,0xffcf3c,17);spray(f.x,1.84,-f.d,0xfffeed,7);if(kind!=='gun')shake=.12;break
 case 'kill':{
 const actor=actors.get(f)
 if(!reduced&&f.state!=='loop')actor.fall=takedown(ride,f,kind)
 spray(f.x,1.7,-f.d,0xff7112,actor.fall?19:32,1.88)
 pop(f.x-(actor.fall?.side||0)*1.1,2.5,-f.d,'+'+n+(ride.combo>1?'  ×'+ride.combo:''))
 break}
 case 'finisher':{
 const fall=actors.get(f).fall
 if(fall){
   fall.delay=min(.112,fall.delay)
   fall.move='finish';fall.duration=.799
   finale={...fall,foe:f,x:f.x,d:f.d}
   shake=0
 }
 break}
 case 'hurt':shake=.23;break
 case 'fire':shotEnd=f?V(f.x,2.1,-f.d):V(ride.x,.9,-40);break
 case 'ricochet':streak(V(f.x,2,-f.d),V(n.x,2,-n.d),0x60fff5);break
 case 'boom':spray(f.x,1,-f.d,0xff4119,50,2.7);break
 case 'pick':choose();break
 case 'lost':case 'won':finish(k==='won');break
 }
}
function effects(dt){
 for(let o of puffs)if(o.visible){
 o.life-=dt;o.position.y+=dt*.6;o.position.z+=o.speed*dt
 o.material.opacity=max(0,o.life*.99);let s=1.24+(.54-o.life)*3.6;o.scale.set(s,s*.73,1)
 if(o.life<=0)o.visible=false
 }
 for(let o of glints)if(o.visible){o.life-=dt;o.material.opacity=min(1,max(0,o.life*7));if(o.life<=0)o.visible=false}
 let j=0
 for(let i=sparks.length-1;i>=0;i--){
 let s=sparks[i];s.t-=dt;if(s.t<=0){sparks.splice(i,1);continue}
 s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.vy-=(s.dust?2:12)*dt
 let u=s.s*(s.t/s.l);dummy.position.set(s.x,s.y,s.z);dummy.scale.set(u,s.dust?u:u*2.6,u);dummy.rotation.z=s.vx;dummy.updateMatrix()
 particle.setMatrixAt(j,dummy.matrix);particle.setColorAt(j++,color.set(s.c))
 }
 particle.count=j;particle.instanceMatrix.needsUpdate=true;if(j)particle.instanceColor.needsUpdate=true
 for(let l of lines)if(l.visible){l.life-=dt;l.scale.x=l.scale.z=max(0,l.life*12);if(l.life<=0)l.visible=false}
 for(let i=labels.length-1;i>=0;i--){
 let l=labels[i];l.t-=dt;l.y+=dt*1.6;place(l.el,l.x,l.y,l.z);l.el.style.opacity=min(1,l.t*3)
 if(l.t<=0){l.el.remove();labels.splice(i,1)}
 }
}
const cache={}
function html(id,txt){if(cache[id]!==txt){$(id).innerHTML=txt;cache[id]=txt}}
function hud(r,dt){
 drawStance()
 html('health','♥'.repeat(r.health)+'<span style="color:#622932">'+'♥'.repeat(r.life-r.health)+'</span>')
 html('ammo',r.ammo?'<i></i>'.repeat(r.ammo):'RELOADING')
 html('wave',r.racing?'PLACE '+r.rank+' / '+r.total:'WAVE '+r.wave+' / 5');html('points',r.racing?Math.floor(r.distance)+'m':String(r.score))
 $('progress').firstElementChild.style.width=(r.done/r.count*100)+'%'
 const runningUp=r.gap!==null&&!r.crossing
 const leapNow=runningUp&&r.edge<14
 if(runningUp){
   const hint=leapNow?'LEAP NOW  +300':'RAVINE AHEAD'
   if($('toast').textContent!==hint)$('toast').textContent=hint
   toastTime=1
 }
 $('dash').classList.toggle('ready',leapNow)
 $('lasso').lastElementChild.textContent=r.rope?'FLING':r.ropeCool>0?r.ropeCool.toFixed(1):'LASSO'
 $('lasso').style.opacity=!r.rope&&r.ropeCool>0?.56:1
 $('dash').style.opacity=r.cool>.001||runningUp&&!leapNow?.64:1
 $('dash').lastElementChild.textContent=r.cool>0?r.cool.toFixed(1):r.beast.action.toUpperCase()
 const choice=r.available,steal=$('steal')
 steal.hidden=!choice
 if(choice){
   const b=beasts[choice.type]
   html('animal','STEAL '+b.name.toUpperCase());html('ability',b.hint)
   $('timer').style.transform='scaleX('+clamp((choice.until-r.time)/stealTime,0,1)+')'
 }
 $('hurt').style.opacity=clamp((r.immune-.85)*2.5,0,1)
 if(r.racing){$('toast').textContent=r.message;toastTime=r.message?1:0;club.labels()}
 toastTime-=dt;$('toast').style.opacity=clamp(toastTime*2.5,0,1)
}
function sceneStep(dt){
 return finale&&mode==='run'?dt*finishRate(ride.time-finale.start):dt
}
function landing({x,z}){
 dust(x,z,1.8);spray(x,.21,z,0xffba64,24,.72,true);fx('land')
}
function chase(dt){
 const r=ride
 let a={move:input.left?-1:input.right?1:move}
 for(let k of Object.keys(control))a[k]=!r.clear&&!!(input[k]||taps[k])
 let remain=dt
 if(r.racing){club.sample(r,dt,a,taps);remain=0}
 while(remain>0&&mode==='run'){let step=min(remain,1/90);r.tick(step,a);remain-=step}
 taps={};travel=r.distance
 let turn=r.v/9,fast=r.dash>0,wind=r.phase,gun=clamp(r.fire*5,0,1)
 let x=r.x
 if(travel>=foot&&!(fast&&r.mount==='bird')){fx('hoof');foot=travel+4.6;dust(x,.86,6);spray(x,.13,.9,0xf9b066,7,.43,true)}
 if(fast&&r.mount!=='bird')spray(x,.9,.3,0xffc235,5,1)
 hero.root.position.x=x;hero.root.rotation.y=-turn*.43-(r.mount==='horse'?.163:.335)*(1-abs(hangWeight))+.038*sin(r.time*1.86)
 hero.animal.rotation.z=-turn*.1
 hero.animal.position.y=0
 const up=!r.leap&&r.stance==='stand'?1:0,off=!r.leap&&r.stance==='hang'?r.flank:0
 standWeight=reduced?up:T.MathUtils.damp(standWeight,up,20,dt)
 hangWeight=reduced?off:T.MathUtils.damp(hangWeight,off,20,dt)
 hero.pose(travel*1.098,turn,wind,r.swing?0:gun,r.stance,Math.sign(hangWeight),abs(standWeight),abs(hangWeight),r.leap?sin(PI*(r.time-r.leap.start)/leapTime):0)
 herd.update(r,turn)
 road.update(r,dt,hero)
 if(gun&&!r.swing&&r.target){
 let a=-Math.atan2(r.target.x-x,max(1,r.target.d))
 hero.torso.rotation.y=clamp(a,-.65,.65)*(hangWeight<-.5?-1:1)
 }
 if(shotEnd){
   const a=hero.gun.visible?hero.gun.localToWorld(V(0,.072,.47)):hero.blade.localToWorld(V())
   flare(a.x,a.y,a.z,0xffb32f,2.6);streak(a,shotEnd);spray(a.x,a.y,a.z,0xffd565,7,.52)
   shotEnd=null
 }
 tracking=T.MathUtils.damp(tracking,x,14,dt);zoom=T.MathUtils.damp(zoom,fast&&!reduced?6:0,11,dt)
 const high=r.mount==='mammoth'?1.17:r.mount==='rhino'?.54:r.mount==='bird'&&fast?1.65:r.mount==='bull'?.18:0
 const vault=r.leap?sin(PI*(r.time-r.leap.start)/leapTime):0
 mountHeight=T.MathUtils.damp(mountHeight,high+vault*.8,10,dt)
 const age=finale?r.time-finale.start:0
 const push=finale?finishWeight(age)*(r.shots.length?.44:1):0
 camera.fov=(portrait?60:51)+zoom
 shake=max(0,shake-dt)
 let jiggle=!reduced?shake*sin(229*clock)*.47:0
 let z=portrait?max(8.3,4.02*H/W):9.2
 camera.position.set(tracking*.91+1.03*(1-abs(hangWeight))+jiggle+hangWeight*1.24,5.65+jiggle+mountHeight*.86+standWeight*.95,z+mountHeight*.85+standWeight*.7+abs(hangWeight)*1.54)
 const focus=V(x*.91-.014+turn*.25+hangWeight*1.34,(portrait?1.87:1.64)+mountHeight*.37+standWeight*.37,-5.8)
 if(push>0){
   const flight=clamp((age-finale.delay)/.555,0,1)
   const aim=finale.x+finale.side*flight*2.35
   const far=T.MathUtils.smoothstep(finale.d,4,17)
   const framing=2*Math.atan(5.1/(z+max(1,finale.d)))*180/PI
   camera.fov=T.MathUtils.lerp(camera.fov,min(portrait?48:41,framing),push)
   focus.lerp(V(aim,2.34+sin(PI*flight)*.89,-max(1,finale.d+2.8*flight)),push*(.84+.16*far))
 }
 camera.lookAt(focus)
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 trail.update(clock,travel,false,camera,r.wave,compact,r.edge)
 swipe.update(wind,travel*1.098,reduced,r.stance)
 arc.visible=chopArc.visible=sliceArc.visible=false
 const reach=r.stance==='stand'?chopArc:r.stance==='hang'?sliceArc:arc
 reach.visible=r.active;reach.position.set(x,.06,0);reach.scale.setScalar(r.radius)
 if(reach===sliceArc)reach.scale.x*=r.flank

 dashRing.visible=fast&&r.mount!=='bird';dashRing.position.set(x,.06,0)
 dashRing.scale.setScalar(r.mount==='mammoth'?1+3*(1-r.dash/r.beast.time):r.mount==='bull'?1.9:1)
 let target=r.target,occupied=[]
 for(let [f,o] of actors){
 o.fort?.(f)
 if(f.hp<=0){
   const fall=o.fall
   if(!fall||r.time-fall.start>=fall.duration||r.clear>=.82){
     free(o);actors.delete(f)
     continue
   }
   // The simulation has already removed this foe. No targeting, contact or warning lane.
   const elapsed=r.time-fall.start
   if(fall.saber&&!fall.flared&&elapsed>=fall.delay){
     fall.flared=true
     const y=2.31*o.scale
     flare(f.x,y,-f.d+.45,0x97efff,fall.move==='finish'?4.6:3.2)
     spray(f.x,y,-f.d+.45,0xfff8ba,18,1.35)
     spray(f.x,y,-f.d+.45,0x63eaff,12,1.41)
   }
   o.hp.hidden=true;o.target.visible=false;o.lanes.forEach(m=>m.visible=false)
   o.root.visible=true
   unseat(scene,o,f,elapsed,fall.delay,fall.side,landing,fall.move,fall.width)
   if((r.offer?.foe===f||r.leap?.foe===f)&&elapsed>=.16)fall.transferred=true
   if(fall.transferred)o.root.visible=false
   continue
 }
 let warn=r.rope?.f!==f&&f.state==='wind',charge=r.rope?.f!==f&&f.state==='charge',visible=f.state!=='loop'&&f.d> -1.04
 o.root.visible=visible;o.hp.hidden=!visible;o.target.visible=visible&&f===target
 o.root.position.set(f.x,0,-f.d)
 o.root.rotation.y=PI+Math.atan2((warn||charge?f.lane:x)-f.x,max(f.d,1))+.19*sin(f.age*1.6)
 o.animal.rotation.z=f.flash*2.14;o.animal.position.y=f.flash*1.37
 if(visible){
 o.pose(f.age*12.64+f.id,0,charge?clamp(.5+f.t*.68,.02,.99):0,0,warn?1-f.t/f.wait:0)
 o.target.position.set(f.x,.046,-f.d);o.target.scale.setScalar(o.scale*1.22)
 place(o.hp,f.x,o.height+.22,-f.d);let px=parseFloat(o.hp.style.left),py=parseFloat(o.hp.style.top)
 for(let pass=0;pass<6;pass++){
 if(occupied.some(([u,v])=>abs(px-u)<43&&abs(py-v)<26))py-=27;else break
 }
 o.hp.style.top=py+'px';occupied.push([px,py])
 o.hp.firstChild.style.width=f.hp/f.life*100+'%'
 o.hp.lastChild.hidden=!warn;o.hp.classList.toggle('steel',f.type==='bull'||f.type==='rhino'||f.type==='mammoth')
 if(Math.random()<dt*8){dust(f.x,-f.d-.55,-3.2);spray(f.x,.21,-f.d-.52,0xeeb069,3,.32,true)}
 }
 o.lanes.forEach((lane,j)=>{
 lane.visible=warn
 if(!warn)return
 let offset=f.type==='mammoth'?(j-1)*2.85:0
 let end=f.lane+offset,dx=end-f.x
 lane.position.set((end+f.x)/2,.022+j*.002,-f.d/2)
 lane.rotation.z=Math.atan2(dx,f.d)
 lane.scale.set((f.type==='bird'||offset?.9:f.reach)*2,hypot(dx,f.d),1)
 lane.material.opacity=.34+.28*(1-f.t/f.wait)
 })
 }
 while(orbs.length<r.shots.length){
 let o=new T.Mesh(new T.IcosahedronGeometry(.235,1),new T.MeshBasicMaterial({color:0xff4312}))
 let core=new T.Mesh(new T.IcosahedronGeometry(.149,1),new T.MeshBasicMaterial({color:0xfffb8f}));core.position.z=.145;o.add(core);orbs.push(o);scene.add(o)
 }
 orbs.forEach((o,i)=>{let b=r.shots[i];o.visible=!!b;if(b){o.position.set(b.x,1.5+(b.start?b.d/b.start*(b.arrow?2.65:b.cannon?2.03:0):0),-b.d)
 o.scale.set(b.arrow?.23:1,b.arrow?.23:1,b.arrow?2:1)
 o.material.color.set(b.arrow?0xffefae:0xff4312)
 o.rotation.y=Math.atan(b.dx);if(dt)spray(b.x,1.5,-b.d-.31,0xff6709,2,.14)}})
 hud(r,dt)
}
let slow=0,stable=0,shadowFrame=0
function frame(now){
 requestAnimationFrame(frame)
 let raw=(now-last)/1000,dt=clamp(raw,0,.1);last=now
 if(document.hidden)return
 if(mode!=='run'&&mode!=='menu'&&mode!=='help')return
 if(raw>.036){slow+=raw>.12?2:1;stable=0}else{stable++;slow=max(0,slow-.4)}
 if(slow>25){
 if(ratio>1.05){ratio=max(1.05,ratio-.25);resize()}
 else if(!compact){compact=true;ratio=.91;resize()}
 else if(raw>.074&&ratio>.79){ratio=.79;resize()}
 slow=0
 }
 if(stable>360&&ratio<1.55){ratio=min(1.55,ratio+.15);if(ratio>=1.2)compact=false;stable=0;resize()}
 dt=sceneStep(dt)
 clock+=dt
 if(mode==='menu'||mode==='help'){
 title()
 if(!reduced&&Math.random()<dt*9){spray(hero.root.position.x-.89,.07,-.27,0xffbd70,3,.27,true);dust(hero.root.position.x-1.02,-.47,-2.2)}
 }else chase(dt)
 effects(dt)
 // Retain contact and attack marks when a device needs a cheaper shadow path.
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=ratio>1||++shadowFrame%2===0
 renderWorld()
}
resize();$('start').disabled=false;$('start').innerText='RIDE OUT'
requestAnimationFrame(frame)
