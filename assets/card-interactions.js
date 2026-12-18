// One interaction model for skill groups, footage links, and dynamically rendered apps.
(()=>{
 const selector='.skills>div,.films>a,.card,.engineering-grid article';
 const all=()=>[...document.querySelectorAll(selector)];
 const nearest=target=>target instanceof Element?target.closest(selector):null;
 let point=null,origin=null,frame=0,suppressClick=false;
 const clear=()=>all().forEach(card=>card.classList.remove('is-interaction-active'));
 function paint(){frame=0;if(!point)return;const card=nearest(document.elementFromPoint(point.x,point.y));for(const item of all())item.classList.toggle('is-interaction-active',item===card);}
 function track(x,y){point={x,y};if(origin&&Math.hypot(x-origin.x,y-origin.y)>8)suppressClick=true;if(!frame)frame=requestAnimationFrame(paint);}
 function end(){point=null;origin=null;clear();}
 for(const card of document.querySelectorAll('.skills>div')){card.tabIndex=0;card.setAttribute('role','group');card.setAttribute('aria-label',card.querySelector('h4')?.textContent||'Skill group');}
 document.addEventListener('dragstart',e=>{if(nearest(e.target))e.preventDefault();});
 document.addEventListener('pointerdown',e=>{if(nearest(e.target)){suppressClick=false;origin={x:e.clientX,y:e.clientY};track(e.clientX,e.clientY);}});
 document.addEventListener('pointermove',e=>{if(point)track(e.clientX,e.clientY);},{passive:true});
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')end();});
 document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&nearest(e.target)){suppressClick=false;origin={x:t.clientX,y:t.clientY};track(t.clientX,t.clientY);}},{passive:true});
 document.addEventListener('touchmove',e=>{const t=e.touches[0];if(point&&t)track(t.clientX,t.clientY);},{passive:true});
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
 document.addEventListener('click',e=>{if(e.detail>0&&suppressClick&&nearest(e.target)){e.preventDefault();e.stopPropagation();suppressClick=false;}},true);
 addEventListener('scroll',()=>{if(point&&!frame)frame=requestAnimationFrame(paint);},{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')end();});
})();
