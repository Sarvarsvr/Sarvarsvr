import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const box=document.querySelector('#viewer'),canvas=box.querySelector('canvas'),slider=box.querySelector('input'),section=document.querySelector('#discover')
function start(){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl){section.classList.add('flat');return}
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
 const world=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.05,75),device=new T.Group(),lid=new T.Group()
 world.add(device);device.add(lid)
 const mat=(color,metalness=.45,roughness=.38)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const black=mat(0x16171a), graphite=mat(0x505055,.7),gold=mat(0xe9bd74,.67,.23),dark=mat(0x060607,.1),silver=mat(0x67666b)
 function mesh(parent,geometry,material,x,y,z){
  const m=new T.Mesh(geometry,material);parent.add(m);m.position.set(x,y,z);return m
 }
 function block(parent,material,w,h,d,x,y,z,r=.02){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,2,r),material,x,y,z)
 }
 block(device,graphite,3.64,.116,2.32,0,0,0,.055)
 block(device,gold,3.635,.009,2.305,0,.028,0,.004)
 block(device,black,3.14,.018,1.09,0,.056,-.386,.008)
 block(device,silver,1.37,.01,.74,0,.06,.637)
 block(device,graphite,1.351,.011,.721,0,.061,.637)
 block(device,dark,.54,.021,.022,0,.022,1.151)
 for(let s of [-1,1]){
  for(let z of [-.85,-.52])block(device,dark,.023,.042,.176,1.814*s,.002,z)
  for(let j=0;j<28;j++)block(device,black,.093,.005,.011,1.69*s,.059,-.9+j*.038)
 }
 const keyboard=document.createElement('canvas');keyboard.width=1536;keyboard.height=540;
 const pen=keyboard.getContext('2d');pen.fillStyle='#121214';pen.fillRect(0,0,1536,540)
 const rows=['esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 del','~ 1 2 3 4 5 6 7 8 9 0 - + ←','tab Q W E R T Y U I O P [ ]','caps A S D F G H J K L : " enter','shift Z X C V B N M , . / shift','fn ctrl alt cmd _ alt ctrl ◀ ▲ ▼ ▶']
 let keys=[]
 rows.forEach((text,i)=>{
  const list=text.split(' '),widths=list.map(k=>k==='_'?6:k.length>3?1.7:1),unit=1520/widths.reduce((a,b)=>a+b,0)
  let x=8
  list.forEach((key,j)=>{
   let w=unit*widths[j]-8
   pen.beginPath();pen.roundRect(x,i*89+6,w,76,8);pen.fillStyle='#27272a';pen.fill();pen.lineWidth=2;pen.strokeStyle='#525256';pen.stroke();
   pen.font='21px sans-serif';pen.textAlign='center';pen.fillStyle='#efefeb';pen.fillText(key==='_'?'':key,x+w*.5,i*89+51)
   keys.push([w/1536*3.12,(x+w/2-768)/1536*3.12,-.91+i*.178+.075])
   x+=unit*widths[j]
  })
 })
 const keyTex=new T.CanvasTexture(keyboard);keyTex.colorSpace=T.SRGBColorSpace;keyTex.anisotropy=4
 const kb=mesh(device,new T.PlaneGeometry(3.12,1.06),new T.MeshBasicMaterial({map:keyTex}),0,.078,-.386);kb.rotation.x=-Math.PI/2
 const hinge=mesh(device,new T.CylinderGeometry(.062,.062,3.26,28),black,0,.087,-1.092);hinge.rotation.z=Math.PI/2
 lid.position.set(0,.105,-1.092)
 block(lid,graphite,3.64,2.25,.076,0,1.133,0,.037)
 block(lid,gold,3.642,2.234,.012,0,1.133,.02,.005)
 block(lid,dark,3.603,2.206,.016,0,1.13,.037,.008)
 const face=mesh(lid,new T.PlaneGeometry(3.49,2.075),new T.MeshBasicMaterial({color:0xffffff}),0,1.15,.049)
 const loader=new T.TextureLoader()
 face.material.map=loader.load('assets/screen.webp',()=>draw());face.material.map.colorSpace=T.SRGBColorSpace
 const badge=mesh(lid,new T.PlaneGeometry(.44,.39),new T.MeshBasicMaterial({transparent:true,map:loader.load('assets/a.svg',()=>draw())}),0,1.13,-.042)
 badge.material.map.colorSpace=T.SRGBColorSpace;badge.rotation.y=Math.PI
 mesh(lid,new T.SphereGeometry(.013,12,8),silver,0,2.21,.048)
 world.add(new T.HemisphereLight(0xfff7ee,0xa0a0b1,1.4))
 function light(color,x,y,z,power){let l=new T.DirectionalLight(color,power);l.position.set(x,y,z);world.add(l)}
 light(0xfffaf2,2,6,4,3);light(0xffce85,-4,2,-4,5);light(0xd6e4ff,-4,3,5,1.9)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let w=0,h=0,p=1,user=0,active=false,pending=false
 function draw(){
  pending=false;if(!active)return
  const bounds=section.getBoundingClientRect(),bar=document.querySelector('header').offsetHeight
  p=reduce||bounds.height<innerHeight?1:T.MathUtils.clamp((innerHeight*.72-bounds.top)/(bounds.height-innerHeight*.48),0,1)
  const open=T.MathUtils.smoothstep(p,0,.78)
  lid.rotation.x=1.565-1.82*open
  device.rotation.y=-1.22+1.67*p+user
  device.position.y=-.24-.45*open
  cam.position.set(0,3.75-2.15*open,6.7)
  cam.lookAt(0,0,0)
  if(box.clientWidth!==w||box.clientHeight!==h){
   w=box.clientWidth;h=box.clientHeight;
   renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio));renderer.setSize(w,h,false)
   cam.aspect=w/h;cam.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(1.95,2.55/cam.aspect)/6.7));cam.updateProjectionMatrix()
  }
  renderer.render(world,cam);document.querySelector('#still').hidden=true
 }
 const update=()=>{if(!pending){pending=true;requestAnimationFrame(draw)}}
 const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)update()})
 observer.observe(box)
 window.addEventListener('scroll',update,{passive:true});new ResizeObserver(update).observe(box)
 const adjust=()=>{user=+slider.value*Math.PI/180;update()}
 slider.oninput=adjust
 let last=null
 canvas.onpointerdown=e=>{last=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(last===null)return;slider.value=((+slider.value+(e.clientX-last)*.6+540)%360)-180;last=e.clientX;adjust()}
 canvas.onlostpointercapture=()=>last=null
 canvas.onwebglcontextlost=()=>{active=false;observer.disconnect();section.classList.add('flat');document.querySelector('#still').hidden=false;box.querySelector('.rotate').hidden=true}
 canvas.style.cursor='grab';box.querySelector('.rotate').hidden=false
}
const init=new IntersectionObserver(v=>{if(v[0].isIntersecting){init.disconnect();try{start()}catch(e){console.warn('3D',e)}}},{rootMargin:'700px'});init.observe(box)
