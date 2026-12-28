// Keep server updates separate from shader compilation and rendering.
let input={},press={},room,last=0
onmessage=({data})=>{
 if(data.room){room=data.room;sync();return}
 input=data.controls;last=performance.now();Object.assign(press,data.taps)
}
async function sync(){
 const active=performance.now()-last<550
 const controls=active?{...input,...press}:{}
 press={}
 let delay=105
 try{
   const res=await fetch('/api/race',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...room,op:'sync',input:controls}),signal:AbortSignal.timeout(4900)})
   const view=await res.json()
   if(view.error){
     if(res.status===403||res.status===404){postMessage({error:view.error});return}
     delay=230
   }else{
     postMessage({view})
     if(view.winner!=null)return
   }
 }catch{delay=430}
 setTimeout(sync,delay)
}
