// если картинки нет, убираем её и показываем подпись-заглушку
document.querySelectorAll('img').forEach(i=>{if(i.complete&&!i.naturalWidth)i.remove();else i.onerror=()=>i.remove()});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=v=>Math.max(0,Math.min(1,v));
const box=document.querySelector('#tiles'),tiles=[];
for(let y=0;y<8;y++)for(let x=0;x<6;x++){const el=box.appendChild(document.createElement('i'));
 el.style.backgroundPosition=`${x*20}% ${y*100/7}%,0 0`;
 tiles.push({el,dx:(x-2.5)*90,dy:(y-3.5)*60,delay:(7-y)/8+Math.abs(x-2.5)/20});}
const morph=document.querySelector('#morph'),scan=document.querySelector('#scan'),phase=document.querySelector('#phase'),bar=document.querySelector('#bar');
let last='',wait=false;
function draw(){wait=false;
 const r=morph.getBoundingClientRect(),p=still?1:clamp((60-r.top)/(r.height-innerHeight+60));
 for(const t of tiles){const k=clamp((p*1.3-t.delay)/.3),j=1-k;
  t.el.style.opacity=k;t.el.style.transform=`translate(${t.dx*j}px,${t.dy*j}px) rotate(${t.dx*j/2}deg) scale(${1+j})`;}
 scan.style.top=(1-p)*100+'%';scan.style.opacity=p>0&&p<1?1:0;
 const text=p<.05?'Листайте вниз, чтобы надеть броню':p<.5?'Сборка брони: ноги и корпус':p<.95?'Сборка брони: плечи и шлем':'Железный человек готов';
 if(text!==last)phase.textContent=last=text;
 bar.style.transform=`scaleX(${clamp(scrollY/(document.documentElement.scrollHeight-innerHeight))})`;}
addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(draw)}},{passive:true});
addEventListener('resize',draw);draw();
if(!still&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));
 document.querySelectorAll('section h2,.time li,.grid .pic,dt,dd').forEach(el=>{el.classList.add('rv');io.observe(el);
  el.addEventListener('transitionend',()=>el.classList.remove('rv','on'),{once:true})});}

const menu=document.querySelector('#menu'),burger=document.querySelector('#burger');
const toggle=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!menu.classList.contains('open'));
menu.onclick=()=>toggle(false);
const form=document.querySelector('#form'),status=document.querySelector('#status');
// отправка формы через Formspree
form.onsubmit=async e=>{e.preventDefault();
 const btn=form.querySelector('button');
 const say=(t,bad)=>{status.textContent=t;status.classList.toggle('err',!!bad)};
 if(form.action.includes('YOUR_FORM_ID')){say('Форма ещё не подключена: укажите свой ID Formspree в index.html.',true);return}
 btn.disabled=true;say('Отправляем…');
 try{
  const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
  if(!r.ok)throw new Error('fail');
  form.reset();say('Сообщение отправлено. Спасибо!');
 }catch{say('Не удалось отправить. Проверьте интернет и попробуйте ещё раз.',true)}
 finally{btn.disabled=false}};

// жидкое стекло: фон, преломление, блик и наклон за курсором
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="liquid"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="60" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
if(navigator.userAgentData)document.documentElement.classList.add('refract'); // только Chrome и Edge
document.querySelectorAll('header,.hero>div,.time li,.grid .pic,dl,form,footer,#links').forEach(el=>{
 const tilt=el.matches('.pic')&&!still;
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty('--x',x*100+'%');el.style.setProperty('--y',y*100+'%');
  if(tilt)el.style.transform=`perspective(700px) rotateX(${(.5-y)*12}deg) rotateY(${(x-.5)*12}deg)`;});
 el.addEventListener('pointerleave',()=>{if(tilt)el.style.transform=''});
});


/* V5 intro */
const starkIntro = document.querySelector('#stark-intro');
const enterSite = document.querySelector('#enter-site');

const introVideo = document.querySelector('#intro-video');
if(introVideo){ if(still) introVideo.pause(); else introVideo.play().catch(()=>{}); }

function closeStarkIntro(){
  if(!starkIntro || starkIntro.classList.contains('hide')) return;
  starkIntro.classList.add('hide');
  if(introVideo) setTimeout(()=>introVideo.pause(),700); // после закрытия заставки видео не грузит процессор
  setTimeout(()=>{ if(starkIntro) starkIntro.style.display='none'; },700);
}

enterSite?.addEventListener('click', ()=>{
  closeStarkIntro();
  setTimeout(()=>document.querySelector('#dossier')?.scrollIntoView({behavior: still ? 'auto' : 'smooth', block:'start'}),720);
});

let introWheelLocked = false;
addEventListener('wheel', (e)=>{
  if(!starkIntro || starkIntro.classList.contains('hide') || introWheelLocked) return;
  if(e.deltaY > 8){
    introWheelLocked = true;
    closeStarkIntro();
    setTimeout(()=>introWheelLocked=false,800);
  }
},{passive:true});
