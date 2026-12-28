const {abs,hypot,sign,min,max,sin}=Math
const clamp=(n,lo,hi)=>max(lo,min(n,hi))
export const paths=[
 ['King’s Cut','Tight packs · faster attacks'],
 ['Silk Market','Treasure wagons · smash for gold'],
 ['Iron Hills','Armored riders · double bounty']
]

export function setupRoad(r,route){
 r.route=route
 r.rope=null;r.ropeCool=0;r.flying=[];r.props=[]
 r.nextProp=r.distance+(r.mount==='bird'?77:25)
 r.propNumber=0
 // Keep road clutter independent of the perk and wave random streams.
 let k=(r.seed+313*r.wave+977*route)>>>0
 r.roadRandom=()=>((k=(Math.imul(1664525,k)+1013904223)>>>0)/4294967296)
 if(route===0)for(const entry of r.queue){const lead=r.gap?3.6:0;entry.at=lead+(entry.at-lead)*.67}
 if(route===2)for(const [i,entry] of r.queue.entries())if(i%2&&entry.type!=='mammoth')entry.type=i%4===1?'bull':'rhino'
}

export function shatter(r,p){
 if(p.broken)return
 p.broken=true
 const points=p.kind==='cart'?250:p.kind==='stall'?90:40
 r.score+=points;r.emit('smash',p,points)
}
export function fling(r,f,kind){
 // Aim for the nearest rider behind the victim when one is in throwing distance.
 const aim=r.foes.filter(g=>g!==f&&g.hp>0&&g.state!=='loop'&&g.d>=f.d-.65&&hypot(g.x-f.x,g.d-f.d)<6.5)
   .sort((a,b)=>hypot(a.x-f.x,a.d-f.d)-hypot(b.x-f.x,b.d-f.d))[0]
 if(aim){
   f.throwX=clamp(aim.x-f.x,-5.6,5.6)
   f.throwD=clamp(aim.d-f.d,1,6.3)
 }
 if(kind==='lasso'&&!aim){f.throwX=sign(f.x-r.x||1)*2.6;f.throwD=2}
 r.flying.push({f,age:0,dx:f.throwX??(sign(f.x-r.x)||1)*2,dz:f.throwD??(kind==='dash'?5:2.7)})
 // A sweep can unseat an entire rank at once. Keep their order across
 // the road so their bodies don't converge on the same point in midair.
 const pack=r.flying.filter(a=>a.age===0)
 if(pack.length>1){
   pack.sort((a,b)=>a.f.x-b.f.x||a.f.id-b.f.id)
   const center=pack.reduce((sum,a)=>sum+a.f.x,0)/pack.length
   const spacing=Math.min(2.45,7.6/(pack.length-1))
   pack.forEach((a,i)=>{
     const lane=center+(i-(pack.length-1)/2)*spacing
     a.dx=a.f.throwX=clamp(lane-a.f.x,-3.5,3.5)
   })
 }
}

function yank(r,f){
 const dx=f.x-r.x
 const nearest=r.props.find(p=>!p.broken&&abs(p.d-f.d)<3.3&&abs(p.x-f.x)<4.4)
 if(nearest){
   f.x=nearest.x;f.d=nearest.d;shatter(r,nearest)
 }
 r.rope=null
 r.emit('snap',f)
 r.damage(f,f.type==='mammoth'?5:9,'lasso')
 if(f.hp>0){
    f.state='approach';f.d=max(4,f.d+1.6);f.x=clamp(f.x+sign(dx||1)*1.5,-5,5)
 }
}
export function encounter(r,dt,input){
 r.ropeCool=max(0,r.ropeCool-dt)
 if(r.distance>=r.nextProp&&!r.clear){
   const n=r.propNumber++,roll=r.roadRandom(),lane=(n%2?-1:1)*(r.roadRandom()>.5?1:-1)
   const kind=r.route===1&&n%2===0?'cart':roll<.45?'fence':'stall'
   r.props.push({x:lane*(kind==='cart'?1.6:2.68+r.roadRandom()*1.74),at:r.distance+34,d:34,kind,width:kind==='fence'?1.6:1.35})
   r.nextProp=r.distance+(r.route===1?14:21)+r.roadRandom()*10
 }
 for(const p of r.props){
   if(p.kind==='cart')p.at+=dt*3
   p.d=p.at-r.distance
   if(p.broken||p.d< -1)continue
   if(r.active&&r.inReach(p)||p.d<1.6&&abs(p.x-r.x)<p.width+.49&&!(r.mount==='bird'&&r.dash)){
     shatter(r,p)
   }
 }
 r.props=r.props.filter(p=>!p.broken&&p.d> -5)
 if(input.lasso&&!r.rope&&!r.ropeCool&&!r.leap){
   const f=r.target
   if(f&&f.d<=15){
     r.rope={f,age:0,x:f.x,d:f.d};r.ropeCool=r.perks.rope?1.675:3.35;r.emit('rope',f)
   }
 }
 const rope=r.rope
 if(rope){
   const f=rope.f
   if(f.hp<=0||r.leap||f.state==='loop')r.rope=null
   else{
     rope.age+=dt
     const targetX=r.x+clamp(r.v*.52,-4.4,4.4)
     if(rope.age>.14){
       f.x+=clamp(targetX-f.x,-2.4,2.4)*dt*5
       f.x=clamp(f.x,-5.5,5.5)
       f.d+=(3.5-f.d)*dt*4
       if(r.props.some(p=>abs(p.d-f.d)<1.4&&abs(p.x-f.x)<p.width)||rope.age>=1.48||(!input.lasso&&rope.age>.44))yank(r,f)
     }
   }
 }
 const airborne=r.flying
 r.flying=[]
 for(const a of airborne){
   a.age+=dt
   const u=min(1,a.age/.54),x=a.f.x+a.dx*u,d=a.f.d+a.dz*u
   if(a.age<.19){r.flying.push(a);continue}
   let g=r.foes.find(g=>g.hp>0&&g.state!=='loop'&&hypot(g.x-x,g.d-d)<1.68)
   if(g){
     r.score+=125;r.emit('pileup',g)
     r.damage(g,9,'collision')
     continue
   }
   const p=r.props.find(p=>!p.broken&&abs(p.x-x)<p.width&&abs(p.d-d)<1.3)
   if(p)shatter(r,p)
   else if(a.age<.6)r.flying.push(a)
 }
}

// Two independent archers and a paired cannon volley. Crew are lost as the armor breaks.
export function fortress(r,f,dt){
 if(f.state==='loop'||f.state==='charge'||f.d<4)return
 f.volley=(f.volley??1.08)-dt
 if(f.volley>0)return
 const side=f.archer===1?-1:1
 f.archer=side;f.volley=f.hp>15?1.47:1.95
 if(f.hp<=8||side<0&&f.hp<=15)return
 const x=f.x+side*1.53
 r.shots.push({x,d:f.d,dx:(r.x-x)/f.d,arrow:true,start:f.d})
 r.emit('arrow',f,side)
}
