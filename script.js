const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.querySelector('span').textContent=open?'－':'＋';});
const buttons=document.querySelectorAll('.filter'),projects=document.querySelectorAll('.project'),message=document.querySelector('#filter-message');const copy={all:'A selected project from my interactive media practice.',interactive:'Interactive media: explore the experience and make decisions as part of the story.',story:'Storytelling: follow the clues and discover how the mystery unfolds.'};
buttons.forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.filter;buttons.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});projects.forEach(item=>{item.hidden=!(key==='all'||item.dataset.tags.split(' ').includes(key));if(window.gsap&&!item.hidden)gsap.fromTo(item,{opacity:.3,y:16},{opacity:1,y:0,duration:.45,ease:'power2.out'});});message.textContent=copy[key];}));
if(window.gsap&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.from('.hero-center > *',{opacity:0,y:18,stagger:.12,duration:.8,ease:'power2.out'});}


/* A tiny, soft sparkle trail follows the pointer on desktop. */
if(window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const sparkleColors=['#a48b66','#b6c2b3','#c98f91','#e8c98f','#f2e7d7'];
 let lastSparkle=0;
 document.addEventListener('pointermove',event=>{
  const now=performance.now();
  if(now-lastSparkle<38)return;
  lastSparkle=now;
  const sparkle=document.createElement('span');
  sparkle.className='cursor-sparkle';
  sparkle.style.left=event.clientX+'px';
  sparkle.style.top=event.clientY+'px';
  sparkle.style.color=sparkleColors[Math.floor(Math.random()*sparkleColors.length)];
  sparkle.style.background='currentColor';
  sparkle.style.setProperty('--drift-x',(Math.random()*24-12)+'px');
  sparkle.style.setProperty('--drift-y',(Math.random()*24-12)+'px');
  document.body.appendChild(sparkle);
  sparkle.addEventListener('animationend',()=>sparkle.remove(),{once:true});
 });
}
