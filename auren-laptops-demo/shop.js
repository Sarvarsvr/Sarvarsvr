'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ico=(s,n=22)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linejoin="round" stroke-linecap="round">${symbols[s]}</svg>`;
$$('[data-i]').forEach(i=>i.outerHTML=ico(i.dataset.i));
const items=[
 ['Pro',16,'Grafit','Intel Core Ultra 9','3.2K OLED · 120 Hz',32,1024,'1,79',18,24990000,'Kuch va nafislik uyg‘unligi.','Murakkab hisob-kitoblar, kod yozish va yuqori aniqlikdagi video montaj uchun.'],
 ['Air',14,'Shampan','Intel Core Ultra 5','2.8K OLED · 90 Hz',16,512,'1,12',20,13990000,'Harakat uchun yaratilgan.','Safarda ishlash, taqdimot o‘tkazish va dars uchun ixcham, yengil korpus.'],
 ['Studio',16,'Tun ko‘ki','Intel Core Ultra 7','4K OLED · 120 Hz',32,1024,'1,87',15,21990000,'Ranglarni yangidan kashf eting.','Dizayn, foto va videolar bilan ishlash uchun 4K OLED ekran.'],
 ['Core',14,'Kumush','Intel Core i5','Full HD IPS · 60 Hz',16,512,'1,38',14,9990000,'Kundalik hamrohingiz.','O‘qish, hujjatlar, uchrashuvlar va kundalik ishlar uchun.']
].map(([series,size,color,cpu,screen,ram,disk,weight,hours,price,tag,desc],id)=>({id,series,size,color,cpu,screen,ram,disk,weight,hours,price,tag,desc,name:'AUREN '+series+' '+size}));
const services=[
 ['truck','Bepul yetkazib berish','O‘zbekiston bo‘ylab','Manzilni buyurtma vaqtida tanlang. Namunaviy yetkazish muddati Toshkentda 1–2 ish kuni, viloyatlarda 3–5 ish kuni. Savatdagi narxga yetkazish haqi qo‘shilmaydi.'],
 ['shield-check','Rasmiy kafolat','2 yil davomida','Kafolat ishlab chiqarish bilan bog‘liq nosozliklarni qoplaydi. Qurilmaning seriya raqami va xarid hujjatini saqlang. Suv tegishi va mexanik shikastlanish kafolatga kirmaydi.'],
 ['headset','Texnik yordam','24/7 qo‘llab-quvvatlash','Quyidagi savollardan birini tanlang.'],
 ['package-check','Oson qaytarish','14 kun ichida','Butun to‘plamni, qutini va xarid hujjatini saqlang. Namuna shartlariga ko‘ra, ishlatilmagan qurilmani 14 kun ichida qaytarish mumkin.']
];
const modal=$('#modal'),panel=$('#panel'),film=$('#cinema'),video=$('video');
const money=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' so‘m',ssd=n=>n>=1024?n/1024+' TB':n+' GB';
const read=k=>{try{return JSON.parse(localStorage.getItem('auren-'+k))||[]}catch{return[]}};
let cart=read('bag'),compare=read('compare'),slide=0,timer,current,option,from,watchdog;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){clearTimeout(watchdog);video.pause();film.close()}
function play(){
 if(film.open)return;
 video.currentTime=0;video.muted=true;film.showModal();
 watchdog=setTimeout(finish,8500);
 video.play().catch(finish);
}
video.onended=finish;video.onerror=finish;film.oncancel=finish;
if(!reduce&&!location.hash)play();
function hint(text){
 const e=$('#toast');e.textContent=text;e.classList.add('open');clearTimeout(timer);
 timer=setTimeout(()=>e.classList.remove('open'),2300)
}
function sync(){
 try{localStorage.setItem('auren-bag',JSON.stringify(cart));localStorage.setItem('auren-compare',JSON.stringify(compare))}catch{}
 for(const [id,n] of [['#nc',compare.length],['#nb',cart.reduce((s,x)=>s+x.n,0)]]){
  $(id).textContent=n;$(id).hidden=!n;
 }
 $$('[data-a="toggle"]').forEach(b=>b.setAttribute('aria-pressed',compare.includes(+b.dataset.id)));
 $('#compareLink').innerHTML=ico('scale')+'Modellarni solishtirish'+(compare.length?' ('+compare.length+')':'')
}
function hero(){
 const p=items[slide];
 $('#headline').innerHTML=`<div class="appear"><div class="tag">Yangi avlod</div>
 <h1>AUREN <em>${p.series} ${p.size}</em></h1>
 <p>${p.tag}</p>
 <div class="ctas"><button class="gold" data-a="model" data-id="${slide}">Xarid qilish ${ico('arrow-right',19)}</button><button class="watch" data-a="film">${ico('play',16)}Filmni ko‘rish</button></div></div>`;
 const img=$('#landscape img');
 if(img.alt!==p.name){
  const n=new Image();n.src='assets/scene'+slide+'.webp';n.alt=p.name;img.replaceWith(n)
 }
 $('#number').textContent='0'+(slide+1);
 $('#timeline').innerHTML=items.slice(0,3).map(p=>`<button data-a="slide" aria-label="${p.name}" data-id="${p.id}" aria-pressed="${p.id===slide}"></button>`).join('')
}
let point;
$('#hero').addEventListener('touchstart',e=>point=e.touches[0],{passive:true});
$('#hero').addEventListener('touchend',e=>{
 if(!point)return;let d=e.changedTouches[0],dx=d.clientX-point.clientX;
 if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(d.clientY-point.clientY)){slide=(slide+(dx<0?1:2))%3;hero()}point=null
},{passive:true});
$('#serviceList').innerHTML=services.map(([icon,title,sub],i)=>`<button data-a="service" data-id="${i}">${ico(icon,33)}<span><b>${title}</b><small>${sub}</small></span></button>`).join('');
const image=p=>`<img src="assets/model${p.id}.webp" alt="${p.name}">`;
function products(size=0){
 $$('.filter button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===size));
 $('#products').innerHTML=items.filter(p=>!size||p.size===size).map(p=>`<article>
 <button class="comp" data-a="toggle" data-id="${p.id}" aria-label="${p.name}ni solishtirish" title="Solishtirish">${ico('scale',20)}</button>
 <button data-a="model" data-id="${p.id}" class="tile">${image(p)}<strong>${p.name}</strong>
 <span>${p.cpu} · ${p.ram} GB</span><span>${p.screen}</span>
 <div class="row"><b>${money(p.price)}</b>${ico('arrow-up-right')}</div></button></article>`).join('');
 sync()
}
function show(title,html,type=''){
 modal.className=type;panel.innerHTML=`<div class="row top"><h2 id="title">${title}</h2><button class="round" data-a="close" aria-label="Yopish">${ico('x',19)}</button></div>`+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function service(i){
 const [icon,title,sub,text]=services[i];
 show(title,`<div class="highlight">${ico(icon,36)}${sub}</div><p>${text}</p>`+(i===2?[
 ['Qaysi modelni tanlay?', 'Yengil model uchun Air, kundalik vazifalar uchun Core, og‘ir dasturlar uchun Pro, rang va tasvir bilan ishlash uchun Studio mos keladi.'],
 ['Noutbuk quvvat olmayapti','Quvvat adapteri va rozetkani tekshiring. Kabel shikastlangan bo‘lsa, undan foydalanmang. Muammo davom etsa, rasmiy servisga murojaat qiling.'],
 ['Savatdagi xotirani qanday o‘zgartiraman?', 'Avvalgi variantni savatdan o‘chiring. Modelni qayta ochib, kerakli xotira va SSD hajmini tanlang.']
 ].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''):'')+`<p class="demo">Namunaviy xizmat. Haqiqiy xizmat ko‘rsatilmaydi.</p><button class="gold wide" data-a="catalog">Noutbuklarni ko‘rish</button>`)
}
const variants=p=>[[p.ram,p.disk,0],[p.ram*2,p.disk*2,p.ram===32?4200000:2400000]];
const config=(p,o)=>{const [ram,disk]=variants(p)[o];return ram+' GB RAM · '+ssd(disk)+' SSD'};
const price=(p,o)=>p.price+variants(p)[o][2];
function details(id,o=0){
 const p=items[id];current=id;option=o;
 show(p.name,`<div class="spec"><div class="photo">${image(p)}<span>${p.color} · ${p.weight} kg</span></div><div>
 <p>${p.desc}</p><ul><li>${ico('cpu')}${p.cpu}</li><li>${ico('monitor')}${p.size}″ ${p.screen}</li><li>${ico('battery-full')}${p.hours} soatgacha</li></ul>
 <b>Xotirani tanlang</b><div class="opts">${variants(p).map((v,j)=>`<button data-a="opt" data-id="${j}" aria-pressed="${o===j}">${config(p,j)}${j===o?ico('check',17):''}</button>`).join('')}</div>
 <h3>${money(price(p,o))}</h3><button class="gold wide" data-a="add">${ico('shopping-bag',19)}Savatga qo‘shish</button></div></div>`,'large')
}
function compareView(){
 const ps=compare.map(i=>items[i]);
 show('Modellarni solishtirish',`<div class="choices">${items.map(p=>`<button data-a="toggle" data-id="${p.id}">${p.series} ${p.size}</button>`).join('')}</div>
 ${ps.length<2?'<p>Taqqoslash uchun kamida ikkita modelni tanlang.</p>':`<div class="tablebox"><table><thead><tr><th></th>${ps.map(p=>`<th>${image(p)}${p.series} ${p.size}</th>`).join('')}</tr></thead><tbody>${[['Protsessor',p=>p.cpu],['Displey',p=>p.size+'″ '+p.screen],['Xotira',p=>config(p,0)],['Vazn',p=>p.weight+' kg'],['Batareya',p=>p.hours+' soatgacha'],['Narx',p=>money(p.price)],['',p=>`<button data-a="model" data-id="${p.id}">Tanlash ${ico('arrow-right',16)}</button>`]].map(([key,v])=>`<tr><th>${key}</th>${ps.map(p=>`<td>${v(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}`,'compare');sync()
}
function search(){
 show('Qidiruv',`<input id="query" type="search" placeholder="Model, protsessor yoki ekran" aria-label="Noutbuk qidirish"><div id="matches"></div>`);
 const q=$('#query');q.oninput=()=>{
  const term=q.value.toLowerCase().trim();
  $('#matches').innerHTML=items.filter(p=>[p.name,p.screen,p.cpu,p.color,config(p,0)].join(' ').toLowerCase().includes(term)).map(p=>`<button data-a="model" data-id="${p.id}" class="match">${image(p)}<span>${p.name}<small>${money(p.price)}</small></span>${ico('chevron-right')}</button>`).join('')||'<p>Hech narsa topilmadi. Masalan, “Air” deb yozib ko‘ring.</p>'
 };q.oninput();q.focus()
}
const total=()=>cart.reduce((s,{id,o,n})=>s+price(items[id],o)*n,0);
function bag(){
 show('Savat',cart.length?cart.map(({id,o,n},idx)=>{
 const p=items[id];
 return `<div class="line">${image(p)}<div><b>${p.name}</b><small>${config(p,o)}</small><div class="row"><div class="step"><button data-a="dec" data-id="${idx}" aria-label="Kamaytirish">${ico(n===1?'trash-2':'minus',16)}</button>${n}<button data-a="inc" data-id="${idx}" aria-label="Ko‘paytirish" ${n>=10?'disabled':''}>${ico('plus',16)}</button></div>${money(price(p,o)*n)}</div></div></div>`
 }).join('')+`<div class="row fee">Yetkazib berish <b>Bepul</b></div><div class="row total">Jami <b>${money(total())}</b></div><button class="gold wide" data-a="order">Rasmiylashtirish ${ico('arrow-right',18)}</button><button class="more" data-a="catalog">Xaridni davom ettirish</button>`:`<div class="empty">${ico('shopping-bag',44)}<h3>Savat bo‘sh</h3><p>Noutbukni tanlab, kerakli xotira hajmini belgilang.</p><button class="gold" data-a="catalog">Katalogga o‘tish</button></div>`,'drawer')
}
function order(){
 show('Buyurtma',`<p class="demo">Bu sinov do‘koni. Shaxsiy ma’lumot kiritmang. Pul yechilmaydi va buyurtma jo‘natilmaydi.</p>
 <form autocomplete="off"><label>Ism<input name="first" placeholder="Aziza" required maxlength="50" pattern=".*\\S.*"></label>
 <label>Telefon raqami<input type="tel" name="tel" required pattern="(?:[+]998 ?)?[0-9]{2} ?[0-9]{3} ?[0-9]{2} ?[0-9]{2}" placeholder="+998 90 000 00 00"></label>
 <label>Yetkazish manzili<input name="address" required maxlength="140" pattern=".*\\S.*" placeholder="Shahar, ko‘cha, uy"></label>
 <label>To‘lov turi<select><option>Yetkazilganda naqd</option><option>Yetkazilganda karta orqali</option></select></label>
 <button type="button" data-a="sample">Namuna bilan to‘ldirish</button>
 <div class="row total">Jami <b>${money(total())}</b></div>
 <button type="submit" class="gold wide">Sinov buyurtmasini tasdiqlash</button>
 <button type="button" class="more" data-a="cart">Savatga qaytish</button></form>`,'drawer');
 $('form').onsubmit=e=>{e.preventDefault();show('Sinov yakunlandi',`<div class="empty">${ico('circle-check',52)}<h3>${money(total())}</h3><p>Buyurtma sinovdan o‘tdi. Ma’lumotlar jo‘natilmadi va to‘lov olinmadi.</p><button class="gold" data-a="close">Yopish</button></div>`);cart=[];sync()}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;let a=b.dataset.a,i=+b.dataset.id;
 switch(a){
  case 'prev':case 'next':case 'slide':slide=a==='slide'?i:(slide+(a==='next'?1:2))%3;hero();break;
  case 'film':modal.close();play();break;
  case 'skip':finish();break;
  case 'close':modal.close();break;
  case 'service':service(i);break;
  case 'filter':products(i);break;
  case 'model':details(i);break;
  case 'opt':const prevY=modal.scrollTop;details(current,i);modal.scrollTop=prevY;$('.opts [aria-pressed=true]').focus({preventScroll:true});break;
  case 'toggle':
   compare=compare.includes(i)?compare.filter(x=>x!==i):[...compare,i];sync();
   if(modal.open)compareView();else hint(compare.includes(i)?'Solishtirishga qo‘shildi':'Solishtirishdan olib tashlandi');break;
  case 'search':search();break;
  case 'compare':compareView();break;
  case 'cart':bag();break;
  case 'add':{
   let x=cart.find(p=>p.id===current&&p.o===option);
   if(x)x.n=Math.min(x.n+1,10);else cart.push({id:current,o:option,n:1});
   sync();bag();break}
  case 'inc':case 'dec':{
   const y=modal.scrollTop;cart[i].n+=a==='inc'?1:-1;if(!cart[i].n)cart.splice(i,1);
   sync();bag();modal.scrollTop=y;break}
  case 'catalog':modal.close();$('#catalog').scrollIntoView();break;
  case 'order':order();break;
  case 'sample':{
   let f=$('form').elements;f.first.value='Aziza';f.tel.value='+998 90 000 00 00';f.address.value='Toshkent, Namuna ko‘chasi, 1-uy';break}
  case 'nav':show('AUREN','<div class="links">'+$('nav').innerHTML+'</div>');$$('.links a').forEach(x=>x.onclick=()=>modal.close());break
 }
});
function currentNav(){
 const y=innerHeight*.3;
 let name=$('#about').getBoundingClientRect().top<=y||Math.ceil(innerHeight+scrollY)>=document.documentElement.scrollHeight-2?'about':$('#catalog').getBoundingClientRect().top<=y?'catalog':$('#services').getBoundingClientRect().top<=y?'services':'home';
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+name))
}
addEventListener('scroll',currentNav,{passive:true});
hero();products();currentNav()
