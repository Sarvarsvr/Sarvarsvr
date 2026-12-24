'use strict';
const $=q=>document.querySelector(q);
const dialog=$('dialog'), panel=$('#panel'), query=$('#query'), cats=$('#cats');
const icon=(name,size=21)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' <small>so‘m</small>';
const photo=(id,alt='',lazy=true)=>`<img src="assets/p${id}.webp" alt="${alt}" width="418" height="418" ${lazy?'loading="lazy"':''}>`;
const button=(action,label,symbol,cl='plain',id='')=>`<button type="button" class="${cl}" data-do="${action}" data-id="${id}" aria-label="${label}">${icon(symbol)}</button>`;
function read(key,fallback){try{return JSON.parse(localStorage['qars-'+key])??fallback}catch{return fallback}}
function save(key,value){try{localStorage['qars-'+key]=JSON.stringify(value)}catch{}}
let cart=read('cart',{}),liked=read('liked',[]),city=read('city','Toshkent');
if(!Object.prototype.hasOwnProperty.call(cities,city)) city='Toshkent';
let page=0,filter=0,detail=0,qty=1,pickup=false,branch=1,toastTimer;
function notice(message){
 const el=$('#notice');
 el.innerHTML=icon('check',18)+message; el.classList.add('visible');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2200)
}
const compact=matchMedia('(max-width: 660px)');
const visual=$('#visual');
compact.addEventListener('change',hero);
function hero(){
 const [id,a,b,label,note]=slides[page],p=items[id];
 $('#copy').innerHTML=`<div class="enter"><div class="eyebrow">${icon('flame',19)}${label}</div>
 <h1><span>${a}</span> <em>${b}</em></h1><p>${p.desc}</p>
 <div class="buy"><strong>${money(p.price)}</strong><button data-do="add" data-id="${id}" class="primary">${icon('shopping-bag')}Savatga qo‘shish</button></div></div>`;
 // Keep the photo in the text flow on mobile, including in browsers that recolor backgrounds.
 if(compact.matches) $('#copy h1').after(visual);
 else $('.stage').prepend(visual);
 const photoEl=new Image();
 photoEl.alt=p.name;
 photoEl.setAttribute('fetchpriority','high');
 const full=`assets/hero${page}.webp`,small=`assets/mobile${page}.jpg`;
 const alternatives=[compact.matches?full:small,`assets/p${id}.webp`];
 photoEl.onerror=()=>{
  if(alternatives.length) photoEl.src=alternatives.shift();
  else {visual.innerHTML='<span role="status">Rasm yuklanmadi</span><button class="round" data-do="slide" data-id="'+page+'" aria-label="Qayta yuklash">↻</button>'}
 };
 photoEl.src=compact.matches?small:full;
 visual.replaceChildren(photoEl);
 $('#note').innerHTML=`<div class="enter">${note}<svg viewBox="0 0 100 72" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M87 4Q97 57 10 57M28 42L7 57 33 67"/></svg></div>`;
 $('#num').textContent='0'+(page+1);
 $('#track').innerHTML=slides.map((s,i)=>`<button aria-label="${items[s[0]].name}" aria-pressed="${page===i}" data-do="slide" data-id="${i}"></button>`).join('')
}
let touch;
$('#hero').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('#hero').addEventListener('touchend',e=>{
 if(!touch)return;
 let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)){page=(page+(dx>0?2:1))%3;hero()}
 touch=null
},{passive:true});
$('#sparks').innerHTML=Array.from({length:32},(_,i)=>`<i style="left:${i*31.7%100}%;top:${(i*47)%100}%;animation-delay:-${i*.77}s;animation-duration:${5+i%7}s"></i>`).join('');
cats.innerHTML=categories.map(([name,p],i)=>`<button data-do="category" data-id="${i}">${i?photo(p,'',false):icon('layout-grid',19)}${name}</button>`).join('');
function arrows(){
 $('.left').hidden=cats.scrollLeft<=2;
 $('.right').hidden=cats.scrollLeft+cats.clientWidth>=cats.scrollWidth-2
}
cats.onscroll=arrows;
new ResizeObserver(arrows).observe(cats);
document.fonts.ready.then(arrows);
const clean=s=>s.toLowerCase().replace(/['‘’`ʻʼ-]/g,'').trim();
const heart=p=>`<button data-do="like" data-id="${p.id}" class="heart" aria-pressed="${liked.includes(p.id)}" aria-label="${p.name} sevimlilarda">${icon('heart')}</button>`;
function stepper(id,n){
 return `<div class="stepper">${button('minus','Kamaytirish',n===1&&id!==-1?'trash-2':'minus','plain',id)}<b>${n}</b>${button('plus','Ko‘paytirish','plus','plain',id)}</div>`
}
function renderMenu(){
 const term=clean(query.value);
 const list=items.filter(p=>(filter===0||p.cat===filter||filter===-1&&liked.includes(p.id))&&clean(p.name+' '+p.desc+' '+categories[p.cat][0]).includes(term));
 for(const b of cats.children)b.setAttribute('aria-pressed',Number(b.dataset.id)===filter);
 $('#results').innerHTML=filter===-1||term?`<div class="row"><b>${filter===-1?'Sevimlilar':'Qidiruv natijalari'} · ${list.length}</b><button data-do="reset">Barchasini ko‘rish</button></div>`:'';
 $('#grid').innerHTML=list.map(p=>`<article>
 ${p.badge?`<span class="badge b${p.id}">${p.badge==='Hit'||p.badge==='Achchiq'?icon('flame',14):''}${p.badge}</span>`:''}
 ${heart(p)}
 <button class="product" data-do="details" data-id="${p.id}"><span class="dish">${photo(p.id)}</span><strong>${p.name}</strong>
 <span class="desc">${p.desc}</span></button>
 <div class="row cardprice"><div>${p.old?`<s>${money(p.old)}</s>`:''}${money(p.price)}</div>
 <div id="quick${p.id}">${quick(p)}</div></div>
 </article>`).join('')||`<div class="empty">${icon(filter===-1?'heart':'search',40)}<h3>${filter===-1&&!term?'Hali sevimli taomlar yo‘q':'Taom topilmadi'}</h3><p>${filter===-1&&!term?'Saqlash uchun taom yonidagi yurakchani bosing.':'Boshqa nom yoki tarkib bo‘yicha qidiring.'}</p><button class="primary" data-do="reset">Menyuga qaytish</button></div>`;
}
function selectCategory(id){
 filter=id;query.value='';$('#searchbox').hidden=true;
 renderMenu();
 const b=cats.children[Math.max(id,0)];
 cats.scrollTo({left:b.offsetLeft-cats.clientWidth/2+b.clientWidth/2,behavior:'smooth'})
}
function jump(){ $('#menyu').scrollIntoView({block:'start'}) }
function quick(p){return cart[p.id]?stepper(p.id,cart[p.id]):button('add',p.name+'ni savatga qo‘shish','plus','add',p.id)}
function update(){
 save('cart',cart);save('liked',liked);save('city',city);
 $('#count').textContent=Object.values(cart).reduce((n,q)=>n+q,0);
 $('.cart').setAttribute('aria-label','Savat, '+$('#count').textContent+' ta mahsulot');
 $('.likes').classList.toggle('has',!!liked.length);
 $('#cityname').textContent=city;
}
function change(id,n,notify=false){
 const count=(cart[id]||0)+n;
 if(count>99){if(dialog.open){$('#limit').textContent='Har bir taomdan 99 tagacha tanlash mumkin.'}else notice('Har bir taomdan 99 tagacha tanlash mumkin.');return false}
 if(count<=0)delete cart[id];else cart[id]=count;
 update();
 const area=$('#quick'+id);
 if(area)area.innerHTML=quick(items[id]);
 if(notify)notice(items[id].name+' savatga qo‘shildi');
 return true;
}
function show(title,body,type=''){
 dialog.className=type;
 panel.innerHTML=`<div class="row modalhead"><h2 id="title">${title}</h2>${button('close','Yopish','x','round')}</div>${body}<div role="status" id="limit"></div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function details(id){
 const p=items[id];detail=id;qty=1;
 show(p.name,`<div class="detail">${photo(id,p.name,false)}${heart(p)}</div><b class="portion">${p.portion}</b><p>${p.desc}</p>
 <div class="row addrow">${stepper(-1,1)}<button class="primary" data-do="confirm">Qo‘shish <span>${money(p.price)}</span></button></div>`)
}
function totals(){
 let ps=items.filter(p=>cart[p.id]),sum=ps.reduce((n,p)=>n+p.price*cart[p.id],0);
 let shipping=pickup||sum>=150000?0:cities[city][0];
 return {ps,sum,shipping}
}
function summary(){
 const {sum,shipping}=totals();
 return `<div class="summary"><div class="row">Taomlar <b>${money(sum)}</b></div><div class="row">${pickup?'Olib ketish':'Yetkazib berish'} <b>${shipping?money(shipping):'Bepul'}</b></div><div class="row">Jami <b>${money(sum+shipping)}</b></div></div>`
}
function mode(){return `<div class="mode"><button data-do="delivery" aria-pressed="${!pickup}">${icon('bike')}Yetkazish</button><button data-do="pickup" aria-pressed="${pickup}">${icon('store')}Olib ketish</button></div>`}
function basket(keep=false){
 const {ps,sum}=totals(),y=dialog.scrollTop;
 if(!ps.length)return show('Savat',`<div class="empty">${icon('shopping-bag',50)}<h3>Savat hozircha bo‘sh</h3><p>Yoqtirgan taomlaringizni menyudan tanlang.</p><button class="primary" data-do="menu">Menyuni ko‘rish</button></div>`,'drawer');
 show('Savat',`${mode()}<button class="place" data-do="choose">${icon('map-pin',18)}${city}${pickup?' • '+cities[city][branch]:''}${icon('chevron-down',16)}</button>
 ${ps.map(p=>`<div class="line">${photo(p.id,'',false)}<div><b>${p.name}</b><div>${money(p.price*cart[p.id])}</div></div>${stepper(p.id,cart[p.id])}</div>`).join('')}
 ${!pickup&&sum<150000?`<p class="hint">Yana ${money(150000-sum)}ga taom tanlasangiz, yetkazib berish bepul.</p>`:''}
 ${summary()}<button data-do="checkout" class="primary wide">Rasmiylashtirish ${icon('arrow-right')}</button>
 <button data-do="more" class="more">Yana taom tanlash</button>`,'drawer');
 if(keep)dialog.scrollTop=y
}
function checkout(){
 show('Buyurtma',`<p class="hint">Demo rejimi. Haqiqiy ma’lumot kiritmang. To‘lov olinmaydi va buyurtma jo‘natilmaydi.</p>
 <form id="order" autocomplete="off">
 <label>Ism<input name="first" required maxlength="45" pattern=".*\\S.*" placeholder="Masalan, Aziza"></label>
 <label>Telefon raqami<input type="tel" name="phone" required pattern="(?:[+]998 ?)?[0-9]{2} ?[0-9]{3} ?[0-9]{2} ?[0-9]{2}" placeholder="+998 90 000 00 00" title="Masalan, +998 90 000 00 00"></label>
 ${pickup?`<p>Olib ketish • ${city}, ${cities[city][branch]}</p>`:`<label>Yetkazish manzili • ${city}<input name="address" required maxlength="150" pattern=".*\\S.*" placeholder="Ko‘cha, uy va xonadon"></label>`}
 <label>To‘lov turi<select name="type"><option>Naqd pul</option><option>Karta orqali (terminal)</option></select></label>
 <button type="button" class="sample" data-do="sample">Namunaviy ma’lumotlarni kiritish</button>
 ${summary()}<button class="primary wide" type="submit">Sinov buyurtmasini tasdiqlash</button>
 <button type="button" data-do="cart" class="more">Savatga qaytish</button></form>`,'drawer');
 $('#order').onsubmit=e=>{
  e.preventDefault();
  const {sum,shipping}=totals();cart={};update();renderMenu();
  show('Sinov yakunlandi',`<div class="empty">${icon('circle-check',54)}<h3>${money(sum+shipping)}</h3><p>Buyurtma muvaffaqiyatli sinovdan o‘tdi. Restoranga ma’lumot yuborilmadi va pul yechilmadi.</p><button class="primary" data-do="menu">Menyuga qaytish</button></div>`)
 }
}
function locations(inCart=false,all=false){
 show(all?'Filiallar':'Shaharni tanlang',`<p class="hint">Namuna uchun berilgan manzillar. Ish vaqti har kuni 10:00 – 23:00.</p>`+
 Object.entries(cities).map(([name,[fee,...places]],i)=>`<div class="region">
 <button data-do="setcity" data-id="${i}" class="row"><b>${name}</b>${city===name?icon('check'):icon('chevron-right')}</button>
 <p>Yetkazish • ${money(fee)} · 30–45 daqiqa</p>
 ${all||pickup&&inCart?places.map((place,k)=>`<button data-do="branch" data-id="${10*i+k+1}" class="place">${icon('store',17)}${place}${pickup&&city===name&&branch===k+1?icon('check',17):''}</button>`).join(''):''}
 </div>`).join('')+(inCart?'<button data-do="cart" class="more">Savatga qaytish</button>':'')+(all?'<p>Olib ketish uchun filial manzilini bosing.</p>':''),inCart?'inCart':'')
}
function promo(){
 show('Aksiyalar',`<p>150 000 so‘mdan boshlab yetkazib berish bepul. Chegirmalar avtomatik hisoblanadi.</p>
 ${items.filter(p=>p.old).map(p=>`<button data-do="details" data-id="${p.id}" class="line">${photo(p.id)}<div><b>${p.name}</b><div>${money(p.price)} <s>${money(p.old)}</s></div></div>${icon('chevron-right')}</button>`).join('')}
 <button class="primary wide" data-do="combos">Kombolarni ko‘rish</button>`)
}
query.oninput=renderMenu;
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b)return;
 const action=b.dataset.do,id=Number(b.dataset.id);
 switch(action){
 case 'prev':case 'next':case 'slide':
  page=action==='slide'?id:(page+(action==='prev'?2:1))%3;hero();break;
 case 'up':window.scrollTo({top:0,behavior:'smooth'});break;
 case 'left':case 'right':cats.scrollBy({left:(action==='left'?-1:1)*cats.clientWidth*.75,behavior:'smooth'});break;
 case 'category':selectCategory(id);if($('#menyu').getBoundingClientRect().top<$('header').offsetHeight-3)jump();break;
 case 'clear':case 'reset':case 'menu':case 'combos':case 'liked':
  e.preventDefault();dialog.close();selectCategory(action==='liked'?-1:action==='combos'?7:0);jump();break;
 case 'more':dialog.close();jump();break;
 case 'search':dialog.close();selectCategory(0);$('#searchbox').hidden=false;query.focus({preventScroll:true});jump();break;
 case 'like':
  liked=liked.includes(id)?liked.filter(k=>k!==id):[...liked,id];
  update();renderMenu();
  if(dialog.open)b.setAttribute('aria-pressed',liked.includes(id));else $('.heart[data-id="'+id+'"]')?.focus({preventScroll:true});
  break;
 case 'details':details(id);break;
 case 'confirm':if(change(detail,qty,true))dialog.close();break;
 case 'add':change(id,1,true);break;
 case 'plus':case 'minus':{
  let n=action==='plus'?1:-1;
  if(id===-1){qty=Math.min(99,Math.max(1,qty+n));$('dialog .stepper b').textContent=qty;$('.addrow span').innerHTML=money(items[detail].price*qty)}
  else if(change(id,n)&&dialog.open)basket(true);
  break
 }
 case 'cart':basket();break;
 case 'delivery':case 'pickup':pickup=action==='pickup';basket();break;
 case 'choose':case 'city':case 'branches':locations(action==='choose',action==='branches');break;
 case 'setcity':case 'branch':{
  city=Object.keys(cities)[action==='branch'?Math.floor(id/10):id];
  branch=action==='branch'?id%10:1;
  if(action==='branch')pickup=true;
  update();if(dialog.classList.contains('inCart'))basket();else{dialog.close();notice(city+(action==='branch'?' • Olib ketish':' tanlandi'))}break
 }
 case 'checkout':checkout();break;
 case 'sample':{
  const f=$('#order').elements;f.first.value='Aziza';f.phone.value='+998 90 000 00 00';if(f.address)f.address.value='Namuna ko‘chasi, 1-uy';break
 }
 case 'close':dialog.close();break;
 case 'promo':promo();break;
 case 'nav':show('QARS',`<div class="links"><button data-do="city">${icon('map-pin')}${city}</button><button data-do="menu">Menyu</button><button data-do="liked">Sevimlilar</button><button data-do="promo">Aksiyalar</button><button data-do="branches">Filiallar</button><button data-do="about">Biz haqimizda</button></div>`);break;
 case 'about':show('Biz haqimizda',`<div class="about"><img src="assets/hero2.webp" alt="Grill lavash"><p>QARS — SARVEX Digital Studio yaratgan namunaviy fast food do‘koni. Bu yerda 27 xil taom va ichimlikdan o‘zingizga yoqqanlarini tanlab, buyurtma jarayonini sinab ko‘rishingiz mumkin.</p><p>Manzillar, mahsulot tarkibi va narxlar namuna uchun berilgan. Haqiqiy to‘lov va yetkazib berish mavjud emas.</p><button class="primary wide" data-do="menu">Menyuni ko‘rish</button></div>`);break
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!$('#searchbox').hidden)selectCategory(0)});
hero();update();renderMenu();
