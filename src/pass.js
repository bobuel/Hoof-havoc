import {levelCount} from './campaign.js'
import * as T from 'three'
import {group,bake,lump,cyl,rod,box,draw,rng,V,sin,cos,PI,max,min,abs} from './art.js'
export function pass(scene,kit){
 const {hemi,sun,sky,mist}=kit.lighting()
 sky.visible=false;sun.castShadow=true;sun.position.set(-9,9,-14);sun.color.set(0xffda95);sun.intensity=3.1
 sun.target.position.set(0,0,-6);scene.add(sun.target)
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:15,bottom:-15,near:.5,far:46})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00037;sun.shadow.normalBias=.041
 hemi.color.set(0xabc2e6);hemi.groundColor.set(0xb87150);hemi.intensity=.78
 const rim=new T.DirectionalLight(0xb3caff,.77);rim.position.set(6,6,9);scene.add(rim)
 mist.color.set(0xeeceb0);mist.density=.012
 kit.atmosphere('motes',113)
 let dome=new T.Mesh(new T.SphereGeometry(201,36,22),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{sx:{value:-.13},sy:{value:.165},dusk:{value:0},clock:{value:0}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v; uniform float sx,sy,dusk,clock;
 float hsh(vec2 q){vec3 k=fract(q.xyx*vec3(.1031,.103,.0973)); k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),u.x),mix(hsh(i+vec2(0.,1.)),hsh(i+1.),u.x),u.y);}
 void main(){vec3 p=normalize(v);float h=p.y;
 vec3 c=mix(vec3(1.5,.708,.318),vec3(.12,.295,.52),smoothstep(-.01,.42,h));
 c=mix(c,vec3(.029,.078,.196),smoothstep(.28,.84,h));
 c=mix(c,mix(vec3(.831,.191,.079),vec3(.039,.032,.162),smoothstep(.008,.31,h)),dusk);
 vec2 q=p.xy*vec2(4.,11.)+vec2(clock*.013,0.);
 float n=noise(q)*.48+noise(q*2.3)*.26+noise(q*4.9)*.14+noise(q*10.2)*.075+noise(q*22.)*.04;
 c=mix(c,mix(vec3(1.,.716,.581),vec3(.26,.276,.37),smoothstep(.45,.72,n)),smoothstep(.42,.59,n)*.85);
 float d=length(p-normalize(vec3(sx,sy,-1.)));
 c+=vec3(2.6,1.36,.56)*exp(-d*9.)+vec3(6.,3.1,1.2)*exp(-d*35.);
 c+=vec3(8.,7.,4.)*(1.-smoothstep(.045,.048,d));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 scene.add(dome)
 let r=rng(1608),R=(a,b)=>a+r()*(b-a),choice=a=>a[Math.floor(r()*a.length)]
 const land=group(scene),menu=group(scene),horizon=group(scene)
 const pinePalette=[0x355844,0x193e36,0x294235],red=[0xd6440f,0xf37613,0xc6200c,0xffac28],gold=[0xe47707,0xb34c09,0xe8a115,0xffc53b]
 function grove(x,z,h,autumn=true){
 if(autumn)kit.branching(x,-.17,z,h,r()>.48?red:gold)
 else kit.pine(x,-.14,z,h,false)
 }
 function stone(g,x,z,y,w,d,h){
 let o=lump(g,choice([0x585467,0x6b6862,0x453f45,0x514956]),x,y,z,w,h,d,R(-.21,.22),R(-.3,.32));o.rotation.y=R(-.68,.65)
 }
 function spire(g,x,y,z,w,h,tint){
 cyl(g,tint,x,y+h*.5,z,w,w*1.1,h,10)
 for(let k of [.1,.67,.91,1])cyl(g,0x514858,x,y+h*k,z,w*1.16,w*1.12,w*.14,10)
 for(let j=0;j<4;j++){
 let a=(j-1.5)*.628
 box(g,0x201e30,x+sin(a)*w,y+.803*h,z+cos(a)*w,w*.14,h*.134,w*.14)
 box(g,0xeb984d,x+sin(a)*w*1.028,y+.798*h,z+cos(a)*w*1.028,w*.092,h*.093,w*.123)
 }
 cyl(g,0x24344e,x,y+h+w*1.32,z,.028,w*1.34,w*2.71,10)
 rod(g,0x5d3931,[x,y+h+w*2.59,z],[x,y+h+w*3.6,z],.043*w)
 box(g,0xba2022,x+.58*w,y+h+3.31*w,z,1.16*w,.52*w,.034)
 }
 // Snowfields and crags behind the keep. The ridgeline stays independent of the moving verge.
 for(let j=0;j<2;j++){
 let z0=-96-j*37,g=new T.PlaneGeometry(260,48,160,19).rotateX(-PI/2),pos=g.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=pos.getZ(i),n=kit.noise(x*.11,z*.11+j*4),d=kit.noise(x*.31+12,z*.408)
 let y=-6+max(0,1-abs(z)/24)*(18+j*13+6*sin(x*.23+j*5)+10*n+6*d+min(9,abs(x)*.23))
 pos.setXYZ(i,x+R(-.68,.68),y,z0+z)
 let c=new T.Color(y+4*d>23?0xe6e2d7:y>10?0x4c576b:0x193845)
 c.multiplyScalar(1+n*.42);colors.push(...c.toArray())
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));scene.add(m)
 }
 let fortress=group(horizon,-3,0,-68);fortress.scale.setScalar(.87)
 for(let i=0;i<39;i++){
 let x=R(-22,22),y=max(2,9-abs(x)*.41)
 stone(fortress,x,R(-4,4),1.8,R(3,6),R(4,7),y)
 }
 for(let i=-3;i<=3;i++){
 const h=9-abs(i)*1.7
 box(fortress,0x867366,i*3.7,h*.65,-1,3.97,h*1.56,6)
 for(let k=-2;k<=2;k++)box(fortress,0x8b786d,i*3.7+k*.741,h*1.44,2,.49,.77,.86)
 if(i%2)spire(fortress,i*3.79,2,2,1.53,h+2,0x84776f)
 }
 spire(fortress,0,8,0,2.49,11.2,0xb7a18d)
 spire(fortress,-4.3,7,-2.3,1.59,9.52,0xc8a590)
 spire(fortress,4.59,6,-2.5,1.27,11.6,0x947d72)
 spire(fortress,1.3,5.3,4.18,1.18,9.2,0x8b7d78)
 bake(fortress)
 // Layered forest silhouetted beneath the mountains
 let treeline=group(horizon)
 for(let i=0;i<118;i++){
 let x=R(-67,67),h=R(2,12)+min(11,abs(x)*.32),z=R(-66,-43)
 if(abs(x)<7)h*=.46
 let c=choice(pinePalette)
 for(let j=0;j<3;j++)cyl(treeline,c,x,h*(.24+j*.233),z,.04,h*(.24-j*.053),h*.64,6)
 }
 bake(treeline)
 const tile=1024,cv=document.createElement('canvas');cv.width=cv.height=tile
 let cx=cv.getContext('2d'),img=cx.createImageData(tile,tile),rand=rng(420)
 for(let y=0;y<tile;y++)for(let x=0;x<tile;x++){
 let a=2*PI*y/tile,b=2*PI*x/tile
 let n=kit.noise(cos(b)*4+sin(a*2),sin(b)*3+cos(a)*3),raw=rand()
 let dist=abs(abs(x-512+4*sin(a)+5*sin(3*a))-98)
 let rut=dist<9?38:dist<16?-19:0
 let value=166+n*41+sin(a*28+sin(b*7)*2.5+4*n)*7+raw*44-rut
 if(raw<.056)value-=76
 let k=4*(x+tile*y);img.data[k]=value;img.data[k+1]=value;img.data[k+2]=value;img.data[k+3]=255
 }
 cx.putImageData(img,0,0)
 for(let i=0;i<4800;i++){
 let x=r()*tile,y=r()*tile,a=R(.45,4.5)
 cx.fillStyle='rgba(22,15,18,.42)';cx.beginPath();cx.ellipse(x,y+1,a,a*.55,0,0,PI*2);cx.fill()
 cx.fillStyle=choice(['#97989a','#afa698','#e3c999','#867872','#978b84']);cx.beginPath();cx.ellipse(x,y,a,a*.57,R(-.4,.4),0,PI*2);cx.fill()
 }
 const soil=new T.CanvasTexture(cv);soil.colorSpace=T.SRGBColorSpace;soil.wrapS=soil.wrapT=T.RepeatWrapping;soil.repeat.set(9,10);soil.anisotropy=4
 // Split the road plane around a moving ravine. The exposed faces and
 // recessed river are actual geometry, so the view changes through a leap.
 const cut={value:1000},rift=group(land),rockSeed=rng(86)
 for(let s of [-1,1]){
   box(rift,0x322434,0,-6,-4+s*4.5,20,11.7,1.1)
   for(let i=-11;i<=11;i++){
     let x=i*.82,h=5+rockSeed()*3.5
     let c=[0x493740,0x694744,0x895842,0x573d41][Math.floor(rockSeed()*4)]
     cyl(rift,c,x,-h*.5-.07,-4+s*4.15,.56,.91,h,6,0,.02)
     lump(rift,0xa56c48,x,-.105,-4+s*4.24,.69,.19,.59)
   }
   for(let x of [-5.6,5.6]){
     cyl(rift,0x422739,x,.77,-4+s*4.65,.103,.154,1.64)
     for(let j=0;j<3;j++)cyl(rift,0xffc352,x,.92+j*.25,-4+s*4.65,.138,.138,.125)
     box(rift,0xcb3321,x+Math.sign(x)*.39,1.37,-4+s*4.65,.79,.46,.05)
   }
 }
 for(let x of [-8.36,8.36])box(rift,0x392631,x,-5,-4,1,10,9)
 box(rift,0x176376,0,-6.31,-4,20,.15,10)
 for(let i=0;i<78;i++)box(rift,i%4?0x40889a:0xbce2dd,rockSeed()*16-8,-6.2,-1-rockSeed()*6,rockSeed()*2.2+.21,.08,.03+rockSeed()*.13)
 bake(rift);rift.visible=false
 function ground(g,title){
 let mesh=new T.PlaneGeometry(130,150,92,32).rotateX(-PI/2),v=mesh.attributes.position,cols=[]
 for(let i=0;i<v.count;i++){
 let x=v.getX(i),z=v.getZ(i),n=kit.noise(x*.13,z*.131)
 let a=max(0,abs(x)-(title?2.5:5.9))
 v.setY(i,a*.085*(1+n)*.77-.038)
 let color=new T.Color(0xaa7957).lerp(new T.Color(0x71772b),min(1,a*.79))
 color.multiplyScalar(1+n*.22+r()*.07);cols.push(...color.toArray())
 }
 mesh.setAttribute('color',new T.Float32BufferAttribute(cols,3));mesh.computeVertexNormals()
 let tex=title?soil.clone():soil
 const m=new T.Mesh(mesh,new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.039,vertexColors:true,roughness:.81}));m.receiveShadow=true;g.add(m);m.position.z=-46
 if(!title)m.material.onBeforeCompile=shader=>{
   shader.uniforms.edgeZ=cut
   shader.vertexShader='varying vec3 terrainPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrainPos=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='uniform float edgeZ;varying vec3 terrainPos;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(abs(terrainPos.x)<8.&&terrainPos.z<edgeZ&&terrainPos.z>edgeZ-8.)discard;')
 }
 }
 ground(land,false);ground(menu,true)
 function torch(g,x,z,h){
 cyl(g,0x3a3031,x,h*.5,z,.117,.186,h)
 cyl(g,0x1f1d2c,x,h,z,.358,.12,.417)
 for(let a of [.3,.94,1.06])cyl(g,0xb48038,x,h*a,z,a>1?.368:.176,a>1?.368:.176,.083,8)
 }
 function flame(x,z,h){
 kit.put('ball',[x,h+.31,z],[.37,.79,.37],new T.Color(7,2.2,.18),[],'lit')
 kit.glow([x,h+.36,z],0xff7e24,4.1,4.3,.68);kit.glow([x,h+.41,z],0xffb426,1.3,2.16,.88)
 }
 function verge(parent,i,isMenu=false){
 let g=group(parent)
 for(let s of [-1,1]){
 if(i%4===1)spire(g,s*12.29,0,.46,2.12,8.64,0x665a55)
 if(i%3===0){
 for(let j=-2;j<=2;j++)box(g,0x423334,s*7.28,.55,j*3,.18,1.51,.18,0,R(-.12,.1))
 for(let k of [.41,.95])box(g,0x654426,s*7.28,k,0,.12,.149,12.57)
 }
 for(let j=0;j<13;j++){
 let x=R(7.7,16)*s,z=R(-7.4,7.4),h=R(.43,1.95)
 stone(g,x,z,.19,h,.82*h,h*.65)
 }
 if(i%2===0)torch(g,s*6.91,1,2.4)
 if(i%3===2){
 let x=7.48*s
 cyl(g,0x3a2936,x,3.25,1,.068,.13,6.5);cyl(g,0xe09c43,x,6.66,1,.012,.15,.46)
 rod(g,0xc9974a,[x-.93,6.13,1],[x+.93,6.13,1],.058)
 box(g,0x951327,x,4.59,1,1.38,3,.09)
 for(let d of [-1,1])box(g,0xce9b38,x+d*.631,4.59,1.06,.034,2.97,.03)
 box(g,0xf1b345,x,4.77,1.07,.52,.52,.06,0,PI/4);box(g,0x8b1d20,x,4.77,1.12,.32,.32,.03,0,PI/4)
 }
 }
 bake(g).castShadow=true
 let forest=kit.cluster([0,0,0],0,()=>{
 for(let s of [-1,1]){
 let edge=isMenu?3.48:6.3
 if(i%2===0)flame(s*6.91,1,2.4)
 for(let j=0;j<6;j++)grove(s*R(edge+3,edge+14),R(-7.3,7.3),R(6.8,14),false)
 grove(s*(edge+R(.92,2.4)),R(-6,4),R(6.9,10.1))
 for(let j=0;j<54;j++){
 let x=s*R(edge-.46,edge+3.3),z=R(-7.45,7.46),h=R(.19,.76)
 kit.tuft(x,.012,z,h,j%9===0)
 }
 for(let j=0;j<90;j++){
 let x=R(.1,edge+.17)*s,z=R(-7.5,7.5)
 kit.put('leaf',[x,-.004,z],[R(.044,.14),.018,R(.043,.186)],choice([0xc96715,0xe69917,0xb2440c,0x956634,0x8c725f]),[.1,R(-3,3),.1],'plant')
 }
 }})
 kit.flush();g.add(forest);forest.traverse(o=>{if(o.isMesh){
 o.castShadow=false
 o.userData.near=o.isInstancedMesh&&o.count>16&&!o.material.map&&!o.material.bumpMap&&!o.material.alphaTest&&o.material.side===T.DoubleSide&&o.geometry.attributes.position.count<40&&o.geometry.type!=='ConeGeometry'
 }})
 return g
 }
 let chunks=[]
 for(let i=0;i<7;i++)chunks.push(verge(land,i))
 let titleFront=verge(menu,2,true);titleFront.position.z=-3
 for(let j=1;j<=3;j++){let g=verge(menu,j);g.position.z=-14*j-2}
 const motes=new T.InstancedMesh(new T.OctahedronGeometry(1,0),new T.MeshLambertMaterial(),108)
 const dummy=new T.Object3D();motes.frustumCulled=false;scene.add(motes)
 for(let i=0;i<motes.count;i++)motes.setColorAt(i,new T.Color(choice(gold.concat(red))))
 let route=1
 function reset(seed){
 route=seed;r=rng(seed);chunks.sort((a,b)=>a.id-b.id)
 for(let i=chunks.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[chunks[i],chunks[j]]=[chunks[j],chunks[i]]}
 }
 let cell=-1
 function update(t,travel,title,camera,wave=1,low=false,edge=Infinity){
 rift.visible=!title&&Number.isFinite(edge)
 cut.value=rift.visible?-edge:1000
 if(rift.visible)rift.position.z=-edge
 let tint=title?.06:(wave-1)/(levelCount-1)*.92
 if(cell!==tint){
 cell=tint;mist.color.set(0xa4b3c5).lerp(new T.Color(0x624877),tint)
 hemi.color.set(0xbfd4f6).lerp(new T.Color(0x7b94e1),tint)
 sun.color.set(0xffe2a2).lerp(new T.Color(0xff8556),tint);sun.intensity=3.24-1.6*tint
 }
 const u=dome.material.uniforms;u.dusk.value=tint;u.clock.value=t
 menu.visible=title;land.visible=!title;dome.position.copy(camera.position)
 u.sx.value=title?(camera.aspect<1?-.14:.373):-.185;u.sy.value=title?.334:.194-.035*tint
 horizon.position.z=title?6:0;horizon.position.x=title?(camera.aspect>1?0:-6):-4
 for(let i=0;i<chunks.length;i++){
 let obj=chunks[i],distance=travel+(6-i)*15,leg=Math.floor(distance/105)
 obj.position.z=distance%105-89;obj.visible=obj.position.z> (low?-46:-69)&&obj.position.z<15
 obj.children[0].castShadow=obj.position.z> -21
 if(obj.visible) for(let m of obj.children[1].children)if(m.userData.near)m.visible=obj.position.z> (low?-15:-27)
 else if(m.material?.alphaTest)m.visible=!low||obj.position.z> -21
 let rr=rng((leg*4377+i*3321+route)*7163)
 obj.scale.set((rr()>.5?1:-1)*(.995+rr()*.064),.945+rr()*.16,1)
 }
 soil.offset.y=travel/15
 for(let i=0;i<motes.count;i++){
 let j=(i*11.71+t*.81)%8
 dummy.position.set(sin(i*3.19)*9+sin(t+i)*.83,8-j,((i*2.31+travel+t*1.7)%24)-20)
 dummy.rotation.set(j,i+t*2.3,i+t*1.5);dummy.scale.set(.063,.009,.103);dummy.updateMatrix();motes.setMatrixAt(i,dummy.matrix)
 }
 motes.instanceMatrix.needsUpdate=true;kit.update(t)
 }
 return {update,reset}
}
