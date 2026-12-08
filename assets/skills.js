// Neutral cards: highlight the hovered, keyboard-focused, or touched block.
const skillBlocks=[...document.querySelectorAll('.skills>div')];
let skillTouch=null,skillFrame=0;
function clearSkillEmphasis(){for(const block of skillBlocks)block.classList.remove('is-skill-active');}
function updateTouchSkill(){
  skillFrame=0;if(!skillTouch)return;
  const block=document.elementFromPoint(skillTouch.x,skillTouch.y)?.closest('.skills>div');
  for(const candidate of skillBlocks)candidate.classList.toggle('is-skill-active',candidate===block);
}
function trackSkillTouch(event){
  const touch=event.touches[0];if(!touch)return;
  skillTouch={x:touch.clientX,y:touch.clientY};
  if(!skillFrame)skillFrame=requestAnimationFrame(updateTouchSkill);
}
function endSkillTouch(){skillTouch=null;clearSkillEmphasis();}
for(const block of skillBlocks){
  block.tabIndex=0;
  block.setAttribute('role','group');
  block.setAttribute('aria-label',block.querySelector('h4').textContent);
  block.addEventListener('pointerdown',event=>{
    if(event.pointerType==='pen'){clearSkillEmphasis();block.classList.add('is-skill-active');}
  });
  block.addEventListener('pointerup',event=>{if(event.pointerType==='pen')clearSkillEmphasis();});
}
document.addEventListener('touchstart',trackSkillTouch,{passive:true});
document.addEventListener('touchmove',trackSkillTouch,{passive:true});
document.addEventListener('touchend',endSkillTouch,{passive:true});
document.addEventListener('touchcancel',endSkillTouch,{passive:true});
addEventListener('scroll',()=>{if(skillTouch&&!skillFrame)skillFrame=requestAnimationFrame(updateTouchSkill);},{passive:true});
document.addEventListener('keydown',event=>{if(event.key==='Escape')endSkillTouch();});
