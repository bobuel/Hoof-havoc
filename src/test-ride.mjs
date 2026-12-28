// Run with node src/test-ride.mjs. Input and combat use the same fixed time step as the browser.
import { Ride } from './ride.js'
import assert from 'node:assert/strict'
const step=1/90
function simulate(seed,controls){
 const log=[]
 const ride=new Ride(seed,(event,f)=>{if(event==='spawn')log.push(f.type);if(event==='wave')log.push(f)})
 for(let frame=0;frame<90*300;frame++){
  if(ride.mode==='pick'){ride.choose(0);continue}
  if(ride.mode!=='run')break
  ride.tick(step,controls(ride))
  assert(Math.abs(ride.x)<=5.43 && ride.ammo>=0 && ride.ammo<=6)
  assert(ride.health>=0 && ride.health<=ride.life)
 }
 assert(['won','lost'].includes(ride.mode))
 return {log,outcome:ride.mode,kills:ride.kills,score:ride.score}
}
const mixed=r=>{let f=r.target,close=f&&f.d<4.7;return {shoot:true,move:f&&Math.abs(f.x-r.x)>.42?Math.sign(f.x-r.x):0,swing:close,dash:close}}
assert.deepEqual(simulate(57431,mixed),simulate(57431,mixed))
let configurations=[()=>({}),()=>({shoot:true}),mixed]
for(let controls of configurations){
 let wins=0
 for(let seed=1;seed<=100;seed++){
  let result=simulate(seed,controls)
  if(result.outcome==='won'){wins++;assert.equal(result.kills,81)}
 }
 console.log(wins,'wins in 100 trials')
 if(controls===mixed)assert(wins>80)
 else assert(wins<20)
}
let r=new Ride(12345,()=>{});r.queue=[];r.spawn({type:'bull',x:0,d:5.55})
r.tick(step,{})
assert.equal(r.foes[0].state,'wind')
for(let i=0;i<126;i++)r.tick(step,{move:1})
assert.equal(r.health,5)
r=new Ride(12345,()=>{});r.queue=[];r.spawn({type:'boar',x:0,d:3.7})
for(let i=0;i<8;i++)r.tick(step,{swing:true})
assert.equal(r.kills,0)
for(let i=0;i<8;i++)r.tick(step,{swing:true})
assert.equal(r.kills,1)
console.log('Deterministic replay, outcomes, dodge, wind-up and active strike passed')

// Only the last fall closes the level and the mount-stealing window.
for(const kind of ['gun','saber','dash','blast']){
 const captures=[]
 const run=new Ride(42,(name,v,pts,k)=>{if(name==='finisher')captures.push([v.id,k])})
 run.queue=[];run.count=2
 run.spawn({type:'boar',x:1,d:3})
 run.spawn({type:'boar',x:2,d:3})
 run.damage(run.foes[0],42,kind)
 assert.equal(captures.length,0)
 run.damage(run.foes[1],42,kind)
 run.damage(run.foes[1],42,kind)
 assert.deepEqual(captures,[[1,kind]])
}
const clears=[]
const chain=new Ride(12,name=>{if(name==='finisher')clears.push(name)})
chain.queue=[];chain.count=2;chain.perks.blast=true
chain.spawn({type:'boar',x:1,d:3});chain.spawn({type:'boar',x:2,d:3})
chain.damage(chain.foes[0],7,'saber')
assert.equal(clears.length,1)
console.log('Finisher timing across weapon types and chain kills passed')

// Finish the current move before picking up another style, including held attacks.
function trial(stance,x=0,d=3,type='mammoth'){
 const r=new Ride(72,()=>{})
 r.queue=[];r.count=1;r.spawn({type,x,d});r.changeStance(stance)
 return r
}
for(let [style,damage,frames] of [['sit',7,24],['stand',13,40],['hang',6,16]]){
 const r=trial(style)
 r.tick(step,{swing:true})
 r.changeStance(style==='sit'?'hang':'sit')
 assert.equal(r.stance,style)
 for(let i=1;i<frames;i++)r.tick(step,{swing:true})
 assert.equal(r.foes[0].hp,30-damage)
 while(r.stance===style&&r.time<1.1)r.tick(step,{swing:true})
 assert.equal(r.stance,r.requested)
 assert.equal(r.foes[0].hp,30-damage)
}
const high=trial('stand'),normal=trial('sit'),low=trial('hang',-2)
assert.equal(low.flank,-1)
assert(low.inReach({x:-4,d:2}))
assert(!low.inReach({x:4,d:2}))
assert(!low.inReach({x:-1,d:4}))
assert(high.inReach({x:1,d:6}))
assert(!normal.inReach({x:1,d:6}))
assert(!high.inReach({x:2,d:3}))
assert(normal.inReach({x:2,d:3}))
for(const r of [normal,high,low])r.tick(step,{shoot:true})
assert.equal(high.foes[0].hp,29)
assert.equal(low.foes[0].hp,29.5)
assert(low.fire<normal.fire&&normal.fire<high.fire)
console.log('Stance switching, attack windows, reach, armor and fire rates passed')

// A temporary offer, a protected jump, and a persistent change of mount.
const advance=(r,n,button={})=>{for(let i=0;i<n;i++)r.tick(step,button)}
for(const type of ['boar','bird','bull','rhino','mammoth']){
 const r=trial('stand',1,3,type)
 r.count=2;r.queue=[{at:6,type:'bull',x:1,d:15}]
 r.damage(r.foes[0],100,'saber')
 assert(!r.steal())
 advance(r,62)
 assert.equal(r.available.type,type)
 assert(r.steal());assert(!r.steal())
 r.hurt();assert.equal(r.health,5)
 advance(r,24,{swing:true,dash:true,shoot:true})
 assert(r.leap&&!r.swing&&!r.dash&&r.ammo===6)
 advance(r,25)
 assert.equal(r.mount,type);assert.equal(r.steals,1);assert.equal(r.stance,'stand')
 assert(!r.available&&!r.leap)
 r.next()
 assert.equal(r.mount,type)
}
const expired=trial('sit')
expired.count=2;expired.queue=[{at:9,x:0,d:12,type:'bird'}]
expired.damage(expired.foes[0],99,'gun');advance(expired,310)
assert(!expired.available&&!expired.offer&&!expired.steal())
assert.equal(expired.mount,'horse')
const chainOffer=trial('sit',1,3,'boar')
chainOffer.count=3;chainOffer.spawn({type:'bird',x:-1,d:3})
chainOffer.spawn({type:'rhino',x:1,d:18})
chainOffer.damage(chainOffer.foes[0],99,'gun')
chainOffer.damage(chainOffer.foes[1],99,'gun')
advance(chainOffer,55);assert.equal(chainOffer.available.type,'boar')
chainOffer.damage(chainOffer.foes[0],99,'gun')
assert(!chainOffer.available)
for(const manual of [true,false]){
 const r=new Ride(71,()=>{});r.mount='bird';r.next()
 advance(r,145)
 assert(r.edge>2.7&&r.edge<14)
 r.tick(step,{dash:manual})
 advance(r,169)
 assert.equal(r.score,manual?300:0)
 assert.equal(r.crossing,'landed')
 assert.equal(r.health,5)
}
for(let seed=1;seed<=20;seed++){
 const r=new Ride(seed,()=>{});r.mount='rhino';r.next()
 advance(r,32)
 r.tick(step,{dash:true});advance(r,85)
 assert.equal(r.kills,3)
}
console.log('Five transfers, offer expiry, chain priority, auto and manual ravine jumps, and formation charges passed')

// Roping and physical chain hits are independent of the Firestorm perk.
const duel=trial('sit',0,6,'bull')
duel.count=3;duel.spawn({type:'boar',x:1,d:8});duel.queue=[{type:'boar',x:1,d:14,at:10}]
advance(duel,28,{lasso:true,move:1})
assert(duel.rope&&duel.rope.f.x>.3)
advance(duel,80)
assert(!duel.rope&&duel.kills>=1)
const pile=trial('sit',0,3,'boar')
pile.spawn({type:'bull',x:.35,d:5.5});pile.count=2
pile.damage(pile.foes[0],10,'saber');advance(pile,60)
assert.equal(pile.kills,2)
assert.equal(pile.score,425)
const market=trial('sit')
market.next(1);market.foes=[]
market.queue=[{at:15,type:'bird',d:21,x:1}]
advance(market,200)
assert(market.props.some(p=>p.kind==='cart'))
market.x=market.props[0].x;advance(market,330)
assert(market.score>=250)
const fort=trial('sit',1,16)
advance(fort,105)
assert(fort.shots.some(s=>s.arrow))
advance(fort,190)
assert(fort.shots.some(s=>s.cannon))
console.log('Rope pulls, thrown riders, market loot, arrow and cannon volleys passed')

// Every path must reach level ten with a full choice of new perks at all nine stops.
for(const route of [0,1,2]){
 const order=[],killed=new Set(),bosses=[]
 const r=new Ride(47192,(event,f)=>{
   if(event==='wave')order.push(f)
   if(event==='kill'){assert(!killed.has(f.id));killed.add(f.id)}
   if(event==='spawn'&&f.type==='mammoth')bosses.push([r.wave,f.life])
 })
 for(let w=1;w<=10;w++){
   assert.equal(r.wave,w)
   assert(r.queue.every((f,i)=>f.at>=0&&(!i||f.at>=r.queue[i-1].at)))
   for(let frame=0;frame<90*45&&r.mode==='run';frame++){
     r.tick(step,{})
     for(const f of r.foes)r.damage(f,100,'gun')
   }
   if(w<10){
     assert.equal(r.mode,'pick')
     assert.equal(new Set(r.choices.map(c=>c[2])).size,3)
     assert(r.choices.every(c=>!r.perks[c[2]]))
     r.choose(route,route)
   }
 }
 assert.deepEqual(order,[1,2,3,4,5,6,7,8,9,10])
 assert.deepEqual(bosses,[[5,30],[10,48]])
 assert.equal(killed.size,81)
 assert.equal(r.mode,'won')
}
const pack=trial('sit',1.4,3,'boar')
pack.count=3;pack.spawn({type:'bull',x:-2.2,d:5})
pack.spawn({type:'boar',x:1,d:-3});pack.foes[2].state='loop'
for(const f of pack.foes)pack.damage(f,100,'blast')
assert.equal(pack.kills,2)
const [right,left]=pack.flying
assert(right.f.x+right.dx>left.f.x+left.dx+2)
console.log('All three routes, 81 knockoffs, two sieges, nine perk stops and level ten victory passed')
