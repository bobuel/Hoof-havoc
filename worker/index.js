export default {
 async fetch(request,env){
   const path=new URL(request.url).pathname
   if(path==='/api/race')return arena(request,env.DB)
   const asset=files[path==='/'?'/index.html':path]
   if(!Array.isArray(asset))return new Response('Not found',{status:404})
   return new Response(Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{'content-type':asset[0],'cache-control':'no-cache'}})
 }
}
