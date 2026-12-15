// Skills and footage share one hover/focus/press-and-drag interaction.
(()=>{
 const selector='.skills>div,.films>a',cards=[...document.querySelectorAll(selector)];if(!cards.length)return;
 let point=null,origin=null,frame=0,suppressClick=false;
 const clear=()=>cards.forEach(card=>card.classList.remove('is-interaction-active'));
 function paint(){frame=0;if(!point)return;const card=document.elementFromPoint(point.x,point.y)?.closest(selector);for(const item of cards)item.classList.toggle('is-interaction-active',item===card);}
 function track(x,y){point={x,y};if(origin&&Math.hypot(x-origin.x,y-origin.y)>8)suppressClick=true;if(!frame)frame=requestAnimationFrame(paint);}
 function end(){point=null;origin=null;clear();}
 for(const card of cards){
  card.draggable=false;card.addEventListener('dragstart',event=>event.preventDefault());
  if(card.tagName!=='A'){card.tabIndex=0;card.setAttribute('role','group');card.setAttribute('aria-label',card.querySelector('h4')?.textContent||'Skill group');}
  card.addEventListener('pointerdown',e=>{suppressClick=false;origin={x:e.clientX,y:e.clientY};track(e.clientX,e.clientY);});
 }
 document.addEventListener('pointermove',e=>{if(point)track(e.clientX,e.clientY);},{passive:true});
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',event=>{if(event.pointerType!=='touch')end();});
 document.addEventListener('touchstart',e=>{const touch=e.touches[0];if(touch&&e.target.closest(selector)){suppressClick=false;origin={x:touch.clientX,y:touch.clientY};track(touch.clientX,touch.clientY);}},{passive:true});
 document.addEventListener('touchmove',e=>{const touch=e.touches[0];if(point&&touch)track(touch.clientX,touch.clientY);},{passive:true});
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
 document.addEventListener('click',e=>{if(e.detail>0&&suppressClick&&e.target.closest(selector)){e.preventDefault();suppressClick=false;}},true);
 addEventListener('scroll',()=>{if(point&&!frame)frame=requestAnimationFrame(paint);},{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')end();});
})();
