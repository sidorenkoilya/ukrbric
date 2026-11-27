const menuButton=document.querySelector('.menu');
const nav=document.querySelector('nav');
menuButton?.addEventListener('click',()=>{
  nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false');
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));

// Reveal sections and product cards as they enter the viewport.
const revealTargets=document.querySelectorAll('.hero-copy,.hero-visual,.section-head,.product,.choose-grid article,.delivery-copy,.truck-card,footer>div');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add('visible'));

// Product buttons carry the chosen product into the delivery call action.
const orderLinks=document.querySelectorAll('.order-link');
const deliveryTitle=document.querySelector('.delivery-copy h2');
const deliveryText=document.querySelector('.delivery-copy>p:not(.eyebrow)');
orderLinks.forEach(link=>link.addEventListener('click',()=>{
  const product=link.dataset.product;
  if(deliveryTitle) deliveryTitle.innerHTML='ЗАМОВИТИ<br><em>'+product.toUpperCase()+'</em>';
  if(deliveryText) deliveryText.textContent='Ви обрали '+product+'. Оберіть зручний спосіб зв’язку нижче — повідомлення вже міститиме назву товару.';
  const msg=encodeURIComponent('Вітаю! Хочу замовити: '+product+'. Підкажіть, будь ласка, ціну, фасування та доставку по Україні.');
  document.querySelector('.messenger.tg')?.setAttribute('href','https://t.me/share/url?url=&text='+msg);
  document.querySelector('.messenger.vb')?.setAttribute('href','viber://forward?text='+msg);
  document.querySelector('.messenger.wa')?.setAttribute('href','https://wa.me/380672221220?text='+msg);
}));

// Subtle pointer tilt for product cards; disabled on touch devices.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.product').forEach(card => {
    card.addEventListener('pointermove', event => {
      const r = card.getBoundingClientRect();
      const x = (event.clientX-r.left)/r.width-.5;
      const y = (event.clientY-r.top)/r.height-.5;
      card.style.setProperty('--tilt-x', `${-y*2}deg`);
      card.style.setProperty('--tilt-y', `${x*2.5}deg`);
      card.style.transform = `translateY(-11px) perspective(900px) rotateX(${-y*2}deg) rotateY(${x*2.5}deg)`;
    });
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
}
