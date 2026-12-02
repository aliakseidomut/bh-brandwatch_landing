(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('#motion-toggle');
  const toggles = [toggle, ...document.querySelectorAll('[data-motion-extra]')];
  const running = new Set();
  let paused = reduced.matches;
  const allowed = () => !paused && !reduced.matches && !document.hidden;
  function animate(element, frames, options = {}) {
    if (!element || !allowed() || typeof element.animate !== 'function') return;
    const animation = element.animate(frames, {duration:700,easing:'cubic-bezier(.16,1,.3,1)',...options});
    running.add(animation);
    animation.finished.then(() => running.delete(animation), () => running.delete(animation));
    return animation;
  }
  function syncMotion() {
    document.documentElement.classList.toggle('motion-paused', !allowed());
    toggles.forEach(control => {
      control.setAttribute('aria-pressed', String(!paused && !reduced.matches));
      control.textContent = reduced.matches ? 'Движение уменьшено' : paused ? 'Включить анимацию' : 'Приостановить анимацию';
      control.disabled = reduced.matches;
    });
    if (!allowed()) {
      running.forEach(animation => animation.cancel()); running.clear();
      document.querySelectorAll('.tilt-surface').forEach(element => element.style.transform = '');
    }
  }
  toggles.forEach(control => control.addEventListener('click', () => {paused = !paused;syncMotion();}));
  reduced.addEventListener('change', () => {paused = reduced.matches;syncMotion();});
  document.addEventListener('visibilitychange',syncMotion);
  syncMotion();

  document.querySelectorAll('.hero-copy > *').forEach((element,index) => animate(element,[{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}],{delay:index*85,duration:850}));
  animate(document.querySelector('.hero-cycle'),[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{delay:200,duration:1000});

  if('IntersectionObserver' in window){
    const flowObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('flow-on-screen',entry.isIntersecting)),{threshold:0,rootMargin:'150px'});
    flowObserver.observe(document.querySelector('.collection-stage'));
    const cycleObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('cycle-offscreen',!entry.isIntersecting)),{threshold:0,rootMargin:'150px'});
    cycleObserver.observe(document.querySelector('.hero-cycle'));
    const ambientObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('ambient-in-view',entry.isIntersecting)),{threshold:0,rootMargin:'150px'});
    document.querySelectorAll('.ambient-host').forEach(section=>ambientObserver.observe(section));
  }

  for(const selector of ['#feature-panel','#stream-result']){
    const element=document.querySelector(selector);let scheduled=false;
    const observer=new MutationObserver(()=>{
      if(scheduled)return;scheduled=true;
      requestAnimationFrame(()=>{scheduled=false;
        animate(element,[{opacity:.45,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:380});
        element.querySelectorAll('.feed-item,.stream-quotes p,.problem-row').forEach((row,index)=>animate(row,[{opacity:0,transform:'translateX(12px)'},{opacity:1,transform:'translateX(0)'}],{duration:450,delay:60+index*65}));
      });
    });
    observer.observe(element,{childList:true,subtree:true,characterData:true});
  }
  document.querySelectorAll('.faq-list details').forEach(details=>details.addEventListener('toggle',()=>{
    if(details.open)animate(details.querySelector('p'),[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});
  }));
  const progress=document.querySelector('.reading-progress');let scrollFrame=0;
  function updateProgress(){scrollFrame=0;const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,window.scrollY/max)):0})`;}
  window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateProgress);},{passive:true});
  window.addEventListener('resize',updateProgress);updateProgress();
})();
