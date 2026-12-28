// Each string in packs is one group of riders. Entries in one pack arrive
// together, from alternating sides. The seed picks their spread and distance.
export const levels=[
 {name:'Ember Pass', count:4},
 {name:'Briar Wood', count:6},
 {name:'Devil’s Bend', count:8},
 {name:'Broken Gate', count:10},
 {name:'Siege Crossing', siege:true, packs:['m','a','b'], interval:3},
 {name:'Hawkwind Ridge', packs:['aa','b','aa','t','aab'], interval:2.45},
 {name:'Horn Valley', packs:['rt','br','tt','rb','tr'], interval:2.65},
 {name:'Stampede Run', packs:['bbb','bab','bbb','brb'], interval:2.85},
 {name:'The Iron Guard', packs:['ra','tr','aa','rt','ab','rr'], interval:2.22},
 {name:'The Mammoth King', siege:true, packs:['ta','rb','m','aa'], interval:2.58}
]
export const levelCount=levels.length
const animal={a:'bird',b:'boar',r:'rhino',t:'bull',m:'mammoth'}
export function lineup(w,random){
 const level=levels[w-1],queue=[]
 if(level.packs){
   const flank=random()<.5?1:-1
   level.packs.forEach((pack,index)=>{
     const side=index%2?flank:-flank
     for(let j=0;j<pack.length;j++){
       const type=animal[pack[j]],boss=type==='mammoth'
       const lane=pack.length===1?1:j-(pack.length-1)/2
       const x=boss?0:side*lane*((pack.length===2?4.4:2.5)+random()*.83)
       queue.push({at:index*level.interval+j*.14,type,x,d:boss?19:18+random()*4+j*.9})
     }
   })
 }else{
   const s=random()>.5?1:-1
   for(let i=0;i<level.count;i++){
     const a=random()
     let type=i===0&&w===1?'boar':i===1?'bird':i===2?'bull':a<.33?'bird':a<.67?'bull':'boar'
     if(w>=2&&i===3)type='rhino'
     queue.push({at:i*(2.65-.36*w)-(w>1&&i%2?.8:0),type,x:s*(i%2?1:-1)*(.84+random()*2.14),d:i===0?16:19+random()*5})
   }
 }
 return queue
}
