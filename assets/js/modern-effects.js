/* Effets progressifs non intrusifs — sans modifier les liens ni les traductions */
(()=>{'use strict';
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const targets=[...document.querySelectorAll('main section .section-head, main section .section-header, main section .project-card, main section .service-card, main section .featured-video-card, main section .event-card')];
if('IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
targets.forEach(el=>{el.classList.add('modern-reveal');observer.observe(el)});
}
if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
document.querySelectorAll('main .project-card, main .service-card, main .featured-video-card').forEach((card,i)=>{
if(i>=18)return;
card.classList.add('modern-tilt','modern-glow');let frame=0;
card.addEventListener('pointermove',event=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;const r=card.getBoundingClientRect();const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;card.style.setProperty('--tilt-x',((.5-y)*3).toFixed(2)+'deg');card.style.setProperty('--tilt-y',((x-.5)*3).toFixed(2)+'deg');card.style.setProperty('--glow-x',(x*100).toFixed(1)+'%');card.style.setProperty('--glow-y',(y*100).toFixed(1)+'%')})},{passive:true});
card.addEventListener('pointerleave',()=>{if(frame)cancelAnimationFrame(frame);frame=0;card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y')});
});
})();
