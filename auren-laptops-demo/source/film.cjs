const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
const w=1600,h=900,c=createCanvas(w,h),ctx=c.getContext('2d'),{sin,cos,PI}=Math
const A=[[[0,90],[44,0],[56,0],[16,90]],[[60,4],[102,90],[82,90],[51,25]],[[37,61],[63,47],[69,60],[30,76]]]
const clamp=a=>Math.max(0,Math.min(1,a)),ease=a=>1-(1-clamp(a))**4
let seed=9271;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const dust=Array.from({length:340},()=>[rand()*w,rand()*h,rand(),rand()*6])
function glow(x,y,r,hex,a){ctx.save();ctx.translate(x,y);let g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,hex);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.globalAlpha=a;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore()}
function frame(f){
 const t=f/30, a=ease(t/2.4),b=ease((t-1.05)/1.4), size=2.1+(1-a)*4.6-.085*t,rot=(1-a)*-2.75+.15-.04*t,xr=-.43*(1-a)-.042,sc=Math.sin(t*1.2)
 ctx.globalAlpha=1;ctx.fillStyle='#040403';ctx.fillRect(0,0,w,h)
 glow(815,415,628,'#79481a',.22+.09*sc)
 for(let j=0;j<2;j++){
  for(let i=0;i<47;i++){
   ctx.beginPath()
   for(let x=-5;x<=w+10;x+=8){
    let y=700+65*j+sin(x*.004+1.45*t+i*.015+j*2)*88+cos(x*.007+t*.8+j)*24+i*1.7
    ctx.lineTo(x,y)
   }
   ctx.globalAlpha=(.025+.12*((i%7)/7)**5);ctx.lineWidth=i%12?1:1.7;ctx.strokeStyle='#ffcc73';ctx.stroke()
  }
 }
 ctx.fillStyle='#f5c47b'
 for(let [x,y,r,u] of dust){x+=sin(u+t)*22;y=(y-28*t*(.35+r)+900)%900;ctx.globalAlpha=(.14+.35*(1+sin(t*2+u)))*r;ctx.beginPath();ctx.arc(x,y,r**3*1.5+.35,0,7);ctx.fill()}
 ctx.globalAlpha=1
 let faces=[]
 A.forEach((poly,j)=>{
  let q=ease((t-.085*j)/1.74),ry=rot+(j-1)*(1-q)*1.4
  function proj([X,Y],z){
   let x=X-51+(j===1?78:-70)*(1-q),y=Y-45+[-35,57,120][j]*(1-q)
   let xx=cos(ry)*x+sin(ry)*z,zz=cos(ry)*z-sin(ry)*x,yy=y*cos(xr)-zz*sin(xr)
   zz=sin(xr)*y+cos(xr)*zz
   let p=size*490/(490-zz)
   return [800+p*xx,450-60*b+p*yy,zz]
  }
  let front=poly.map(p=>proj(p,5)),back=poly.map(p=>proj(p,-5))
  function face(v,k){faces.push({v,k,j,d:v.reduce((s,p)=>s+p[2],0)/4})}
  face(front,0);face(back,1)
  for(let k=0;k<4;k++){let n=(k+1)%4;face([front[k],front[n],back[n],back[k]],k+2)}
 })
 for(let {v,k,j} of faces.sort((a,b)=>a.d-b.d)){
  ctx.beginPath();v.forEach(p=>ctx.lineTo(...p.slice(0,2)));ctx.closePath()
  const x=690+65*sin(2*t+j*.3),g=ctx.createLinearGradient(x,315,x+237,483)
  const colors=k>1?['#30200c','#ffdc8d','#95602b','#412010','#d8a155','#72421c']:['#9c6124','#f4c877','#fff4c7','#bb8136','#ffe4a4','#ac762e']
  colors.forEach((c,i)=>g.addColorStop(i/5,c))
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#ffe6b0';ctx.lineWidth=.98;ctx.stroke()
 }
 const flare=Math.exp(-(((t-1.55)/.26)**2));glow(800+260*(t-1.55),395,125,'#ffe8a9',flare*.85)
 ctx.save();ctx.translate(800,395);ctx.scale(1,.015);glow(0,0,740,'#fff6cc',flare*.82);ctx.restore()
 let track=24+21*(1-b)
 ctx.font='500 54px "DejaVu Sans"';ctx.fillStyle='#f9e3b9';ctx.textAlign='center'
 for(let i=0;i<5;i++){
  const q=ease((t-1.04-i*.093)/1.18)
  ctx.globalAlpha=q;ctx.fillText('AUREN'[i],800+(i-2)*(39+track),574+30*(1-q))
 }
 ctx.globalAlpha=1
 ctx.fillStyle='rgba(0,0,0,'+Math.max(.62*(1-clamp(t*3)),clamp((t-3.4)*2.5))+')';ctx.fillRect(0,0,w,h)
 if([8,30,80].includes(f))fs.writeFileSync('f'+f+'.png',c.toBuffer('image/png'))
}
async function main(){for(let f=0;f<115;f++){frame(f);if(!process.stdout.write(c.data()))await new Promise(r=>process.stdout.once('drain',r))}}
main()
