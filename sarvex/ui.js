const menu=document.querySelector('#menu'),nav=document.querySelector('nav'),head=document.querySelector('header')
function change(open){
 menu.setAttribute('aria-expanded',open)
 head.classList.toggle('show',open)
}
menu.onclick=()=>change(!head.classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))change(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('show')){change(false);menu.focus()}})
const links=[...nav.querySelectorAll('a')],sections=[...document.querySelectorAll('section')]
const cards=[...document.querySelectorAll(".screen")]
const ticker=document.querySelector('.ticker')
ticker.append(ticker.firstChild.cloneNode(true))
function scrollUpdate(){
 const y=window.scrollY
 head.classList.toggle('stuck',y>20)
 const current=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.36).pop()
 links.forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 cards.forEach((el,i)=>{const d=el.parentNode.getBoundingClientRect().top;el.style.setProperty("--enter",Math.max(0,Math.min(1,(d/innerHeight-.53)*2.2)))})
 ticker.style.transform='translateX('+(-y*.13)+'px)'
 document.querySelector('.art').style.setProperty('--move',Math.min(y*.26,innerHeight*.23)+'px')
 }
}
addEventListener('scroll',scrollUpdate,{passive:true})
scrollUpdate()
