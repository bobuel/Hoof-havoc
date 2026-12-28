import {setupRoad,encounter,fling,fortress} from './encounters.js'
const {min,max,abs,sin,cos,hypot,exp}=Math
const limit=(x,a,b)=>max(a,min(b,x))
export const stats={
 boar:{hp:3,speed:5.5,reach:1.15},
 bird:{hp:3,speed:4.5,reach:.93},
 bull:{hp:7,speed:4.3,reach:1.43},
 rhino:{hp:8,speed:5.1,reach:1.62},
 mammoth:{hp:30,speed:3.9,reach:2.2}
}
// The right thumb always triggers the current animal's special.
export const beasts={
 horse:{name:'Horse',action:'Dash',hint:'Dash through riders',speed:8.3,cool:4.4,time:.48,power:8,width:2.85,range:5},
 boar:{name:'Boar',action:'Rush',hint:'Rapid repeat rush',speed:9.6,cool:2.05,time:.39,power:8,width:2.55,range:5},
 bird:{name:'Ostrich',action:'Leap',hint:'Vault over danger',speed:10.5,cool:3.1,time:.84,power:9,width:2.8,range:5},
 bull:{name:'Bull',action:'Gore',hint:'Wide horn sweep',speed:8,cool:3.7,time:.57,power:11,width:4.6,range:5.2},
 rhino:{name:'Rhino',action:'Ram',hint:'Plow through a line',speed:7.3,cool:4.6,time:.95,power:17,width:3.15,range:6.5},
 mammoth:{name:'Mammoth',action:'Stomp',hint:'Crush nearby riders',speed:6.8,cool:4.9,time:.69,power:20,width:7.2,range:10}
}
export const leapTime=.52, stealTime=2.25
export const upgrades=[
 ['Ricochet','Shots bounce to a second rider.','bounce'],
 ['Sun blade','Swing farther and hit twice as hard.','saber'],
 ['Thunder hooves','Dash twice as often and do double damage.','thunder'],
 ['Twin barrels','Every shot deals double damage.','twin'],
 ['Quick draw','Faster fire and half the reload time.','quick'],
 ['Firestorm','A takedown blasts nearby riders.','blast'],
 ['Trail doctor','Add a heart and restore all health.','heal'],
 ['Whirlwind','Your saber deflects incoming shots.','guard']
]
export const styles={
 sit:{label:'SWING',duration:.64,begin:.12,end:.45,power:7,radius:4.5,fire:1},
 stand:{label:'CHOP',duration:.87,begin:.335,end:.59,power:13,radius:6.3,fire:1.21},
 hang:{label:'SLICE',duration:.48,begin:.10,end:.348,power:6,radius:5.35,fire:.71}
}
export class Ride{
 constructor(seed,emit){
 this.seed=seed;this.emit=emit;this.r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 Object.assign(this,{mount:"horse",offer:null,leap:null,steals:0,x:0,v:0,time:0,distance:0,health:5,life:5,score:0,wave:0,kills:0,ammo:6,fire:0,reload:0,swing:0,stance:"sit",requested:"sit",flank:1,dash:0,cool:0,immune:0,foes:[],shots:[],perks:{},combo:0,chain:0,uid:0})
 this.next()
 }
 next(route=-1){
 this.offer=this.leap=null
 this.wave++;this.mode='run';this.elapsed=0;this.clear=0;this.queue=[]
 const w=this.wave
 this.ammo=6;this.reload=this.fire=this.cool=this.dash=this.immune=this.swing=0
 this.health=min(this.life,this.health+(w>1?1:0))
 let schedule=(at,type,x,d)=>this.queue.push({at,type,x,d})
 if(w===5){
 schedule(0,'mammoth',0,19);schedule(3,'bird',2.7,22);schedule(6,'boar',-2.5,23)
 }else{
 let n=[0,4,6,8,10][w],s=this.r()>.5?1:-1
 for(let i=0;i<n;i++){
 let a=this.r(),type=i===0&&w===1?'boar':i===1?'bird':i===2?'bull':a<.33?'bird':a<.67?'bull':'boar'
 if(w>=2&&i===3)type='rhino'
 schedule(i*(2.65-.36*w)-(w>1&&i%2?.8:0),type,s*(i%2?1:-1)*(.84+this.r()*2.14),i===0?16:19+this.r()*5)
 }
 }
 // A stolen animal can change the next encounter without adding another menu.
 this.gap=this.mount==='bird'?this.distance+31:null
 this.crossing=null
 if(this.gap)for(const entry of this.queue)entry.at+=3.6
 if(this.mount==='rhino'&&w<5){
   for(let i=0;i<3;i++){
     Object.assign(this.queue[i],{at:0,x:limit(this.x+(i-1)*1.25,-5,5),d:10+i*4.25})
   }
 }
 setupRoad(this,route)
 this.count=this.queue.length;this.done=0
 this.emit('wave',w)
 }
 spawn({type,x,d}){
 const s=stats[type],hp=s.hp+(this.wave>=4&&type!=='mammoth'?1:0)
 let f={id:this.uid++,x,d,type,hp,life:hp,state:'approach',t:0,age:0,cool:0,flash:0,lane:x,side:Math.sign(x)||1,...{reach:s.reach}}
 this.foes.push(f);this.emit('spawn',f)
 }
 hurt(){
 if(this.leap||this.immune>0||this.dash>0||this.mode!=='run')return
 this.health--;this.immune=1.25;this.combo=0;this.emit('hurt')
 if(this.health<=0){this.mode='lost';this.emit('lost')}
 }
 damage(f,n,kind){
 if(f.hp<=0)return
 f.hp-=n;f.flash=.115;this.emit('hit',f,n,kind)
 if(f.hp<=0){
 this.done++;this.kills++;this.combo=this.chain>0?min(this.combo+1,5):1;this.chain=3.1
 let pts=(f.type==='mammoth'?1000:100)*this.combo
 if(this.route===2&&(f.type==='rhino'||f.type==='bull'))pts*=2
 if(this.rope?.f===f)this.rope=null
 fling(this,f,kind)
 this.score+=pts;this.emit('kill',f,pts,kind)
 if(this.done===this.count&&!this.queue.length){
   this.offer=null
   this.emit('finisher',f,pts,kind)
 }else if(f.state!=='loop'&&f.type!==this.mount&&!this.leap){
   // Preserve the first choice during a chain. A later hit must not silently
   // change the animal under a player's thumb.
   if(!this.offer||this.time>=this.offer.until){
     const side=abs(this.x)>3.8?-Math.sign(this.x):Math.sign(f.x-this.x)||1
     const ready=this.time+limit(.36+f.d*.023,.38,.88)
     this.offer={foe:f,type:f.type,side,start:this.time,ready,until:ready+stealTime}
   }
 }
 if(this.perks.blast){this.emit('boom',f);for(let o of this.foes)if(hypot(o.x-f.x,o.d-f.d)<6.8)this.damage(o,3,'blast')}
 }
 }
 get style(){return styles[this.stance]}
 get radius(){return this.style.radius*(this.perks.saber?1.3:1)}
 get active(){
 const t=this.style.duration-this.swing
 return t>this.style.begin&&t<this.style.end
 }
 get phase(){return this.swing?1-this.swing/this.style.duration:0}
 inReach(f){
 let dx=f.x-this.x
 if(this.stance==='stand'&&abs(dx)>1.64)return false
 if(this.stance==='hang'&&(dx*this.flank<-.92||f.d>3.5))return false
 return hypot(dx,f.d)<this.radius&&f.d>-.95
 }
 changeStance(next){
 if(!Object.hasOwn(styles,next)||this.clear||this.mode!=='run')return
 this.requested=next
 if(!this.swing)this.settle()
 }
 settle(){
 this.stance=this.requested
 if(this.stance==='hang'){
   let nearest=null,best=Infinity
   for(let f of this.foes){
     if(f.hp<=0||f.d<-.95||f.state==='loop')continue
     let d=hypot(f.x-this.x,f.d)
     if(d<best){nearest=f;best=d}
   }
   if(nearest&&abs(nearest.x-this.x)>.32)this.flank=Math.sign(nearest.x-this.x)
 }
 }
 get beast(){return beasts[this.mount]}
 get edge(){return this.gap===null?Infinity:this.gap-this.distance}
 get duration(){return this.beast.cool*(this.perks.thunder?.5:1)}
 get available(){
   return this.mode==='run'&&!this.clear&&this.offer&&this.time>=this.offer.ready&&this.time<this.offer.until?this.offer:null
 }
 steal(){
   const choice=this.available
   if(!choice)return false
   this.leap={...choice,from:this.mount,start:this.time}
   this.offer=null
   this.dash=this.swing=this.fire=0
   this.emit('vault',choice)
   return true
 }
 get target(){
 let best=null,m=Infinity
 for(let f of this.foes)if(f.hp>0&&f.d>=-.55&&f.d<=22){
 let rank=hypot(f.d,2*(f.x-this.x))-(f.state==='wind'?3:0)
 if(rank<m){m=rank;best=f}
 }
 return best
 }
 fireGun(){
 this.fire=(this.perks.quick?.23:.363)*this.style.fire
 this.ammo--;if(!this.ammo)this.reload=this.perks.quick?.92:1.84
 let f=this.target
 this.emit('fire',f)
 if(!f)return
 let armored=f.type==='bull'||f.type==='mammoth'||f.type==='rhino'
 this.damage(f,(armored&&this.stance!=='stand'?.5:1)*(this.perks.twin?2:1),'gun')
 if(this.perks.bounce){
 let o=this.foes.find(o=>o!==f&&o.hp>0&&o.d>-.5&&hypot(o.d-f.d,o.x-f.x)<14)
 if(o){this.emit('ricochet',f,o);this.damage(o,1,'gun')}
 }
 }
 startWind(f){
 f.state='wind';f.t=f.wait=f.type==='mammoth'?1.16:f.type==='bird'?1.04:.94-.05*this.wave
 f.lane=this.x;this.emit('warn',f)
 }
 tick(dt,input){
 if(this.mode!=='run')return
 this.time+=dt;this.elapsed+=dt
 let p=this.perks
 if(this.offer&&this.time>=this.offer.until+.38)this.offer=null
 if(this.leap&&this.time-this.leap.start>=leapTime){
   this.mount=this.leap.type;this.steals++
   this.leap=null;this.cool=0;this.immune=max(this.immune,.36)
   this.emit('mounted',this.mount)
 }
 while(this.queue.length&&this.elapsed>=this.queue[0].at)this.spawn(this.queue.shift())
 for(let k of ['immune','cool','fire','dash','chain'])this[k]=max(0,this[k]-dt)
 if(this.reload>0&&(this.reload-=dt)<=0){this.ammo=6;this.emit('load')}
 let v=(input.move||0)*(this.dash>0?12:this.beast.speed)
 this.v+=(v-this.v)*(1-exp(-15*dt));this.x=limit(this.x+this.v*dt,-5.43,5.43)
 const atGap=this.gap!==null&&!this.crossing
 if(atGap&&this.edge<14){
   if(this.edge<=2.7||input.dash){
     const bonus=this.edge>2.7&&input.dash
     this.crossing=bonus?'manual':'auto'
     this.emit('crossing',bonus)
   }
 }
 if((atGap?this.crossing:input.dash)&&!this.cool&&!this.leap){
 this.dash=this.beast.time;this.cool=this.duration;this.emit('dash')
 for(let f of this.foes)f.rammed=false
 }
 this.distance+=(this.dash>0?30:12)*dt
 if(this.crossing&&this.edge< -8&&this.crossing!=='landed'&&!this.dash){
   if(this.crossing==='manual'){
     this.score+=300;this.emit('bonus',300)
   }
   this.crossing='landed';this.cool=0
 }
 if(this.crossing==='landed'&&this.edge < -22)this.gap=null
 if(this.swing>0)this.swing=max(0,this.swing-dt)
 if(!this.swing)this.settle()
 if(input.swing&&!this.swing&&!this.leap){
 this.swing=this.style.duration;this.emit('swing')
 for(let f of this.foes)f.cut=false
 }
 if(input.shoot&&!this.leap&&!this.fire&&this.ammo>0&&(!this.swing||this.swing<.15))this.fireGun()
 encounter(this,dt,input)
 const active=this.active
 for(let f of this.foes){
 if(f.hp<=0)continue
 let bird=f.type==='bird',boss=f.type==='mammoth'
 f.age+=dt;f.t-=dt;f.flash=max(0,f.flash-dt)
 if(this.rope?.f===f)continue
 if(boss)fortress(this,f,dt)
 if(f.state==='approach'){
 f.d-=dt*(stats[f.type].speed+this.wave*.34)
 if(boss&&f.d>9)f.x=3.35*sin(f.age*1.42)
 let dx=limit(this.x+f.side*(bird?2.3:1.26)*sin(f.age*1.4+f.id)-f.x,-3,3)
 // Give each approaching animal a flank. Never move a warning after committing.
 let spacing=0
 for(let g of this.foes)if(g!==f&&g.hp>0&&g.state!=='loop'){
 let gap=f.x-g.x,dz=abs(f.d-g.d)
 if(abs(gap)<2.84&&dz<6.3)spacing+=(Math.sign(gap)||(g.id>f.id?-1:1))*(2.84-abs(gap))*(1-dz/6.3)*2.56
 }
 f.x=limit(f.x+dt*limit(dx+spacing,-4,4),-5.5,5.5)
 if(f.d<=(bird?10.8:boss?7.8:5.55))this.startWind(f)
 }else if(f.state==='wind'){
 if(f.t<=0){
 f.state='charge';f.start=f.d;f.startX=f.x;f.t=0
 if(bird||boss){
 for(let offset of (boss?[-2.85,0,2.85]:[0])){
   const x=f.x+Math.sign(offset)*(boss?1.31:0)
   this.shots.push({x,d:f.d,dx:(f.lane+offset-x)/max(.1,f.d),cannon:boss,start:f.d})
 }
 this.emit('enemyFire',f)
 }
 }
 }else if(f.state==='charge'){
 f.d-=dt*(bird?10:boss?9:12)
 f.x=f.lane+(f.startX-f.lane)*max(0,f.d/f.start)

 if(f.d< -2.7){f.state='loop';f.t=.88}
 }else if(f.t<=0){
 f.x=limit(this.x+f.side*3.5,-5.4,5.4);f.d=17+this.r()*3;f.state='approach'
 }
 if(f.hp>0&&this.dash>0&&f.state!=='loop'){
 // A charging rhino keeps closing on enemies who stop to line up a shot.
   if(this.mount==='rhino'&&(f.state==='approach'||f.state==='wind'))f.d-=dt*21
   else if(f.state==='approach')f.d-=dt*15
 const stomp=this.mount==='mammoth'
   if(!f.rammed&&f.d<this.beast.range&&f.d>-2&&abs(f.x-this.x)<this.beast.width&&(!stomp||this.dash<.39)){
     f.rammed=true;this.damage(f,this.beast.power*(p.thunder?2:1),'dash')
   }
 }
 if(f.hp>0&&active&&!f.cut&&this.inReach(f)){
 f.cut=true;this.damage(f,this.style.power*(p.saber?2:1),'saber')
 if(f.hp>0&&f.d>0){f.d+=boss?2.1:3.4;f.state='approach';this.emit('stun',f)}
 }
 if(f.hp>0&&f.state==='charge'&&f.d<1.15&&f.d>-.79&&abs(this.x-f.lane)<f.reach)this.hurt()
 }
 this.foes=this.foes.filter(f=>f.hp>0)
 for(let b of this.shots){
 b.d-=dt*13;b.x+=dt*13*b.dx
 if(active&&p.guard&&b.d<this.radius&&abs(b.x-this.x)<3){b.d=-3;this.emit('parry',b)}
 if(b.d<.66&&b.d>-.3&&abs(b.x-this.x)<.9){this.hurt();b.d=-3}
 }
 this.shots=this.shots.filter(b=>b.d>-.5)
 if(this.mode==='run'&&!this.foes.length&&!this.queue.length&&(this.clear+=dt)>.83){
 this.shots=[];this.mode=this.wave===5?'won':'pick'
 let pool=upgrades.filter(a=>!this.perks[a[2]])
 this.choices=[];while(pool.length&&this.choices.length<3)this.choices.push(pool.splice(Math.floor(this.r()*pool.length),1)[0])
 this.emit(this.mode)
 }
 }
 choose(i,route=-1){
 if(this.mode!=='pick'||!this.choices[i])return
 let key=this.choices[i][2];this.perks[key]=true
 if(key==='heal'){this.life++;this.health=this.life}
 this.next(route)
 }
}
