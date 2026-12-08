// Pointer and keyboard emphasis, without changing the neutral card background.
const skillBlocks=[...document.querySelectorAll('.skills>div')];
function clearSkillEmphasis(){for(const block of skillBlocks)block.classList.remove('is-skill-active');}
for(const block of skillBlocks){
  block.tabIndex=0;
  block.setAttribute('role','group');
  block.setAttribute('aria-label',block.querySelector('h4').textContent);
  block.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='mouse'){clearSkillEmphasis();block.classList.add('is-skill-active');}
  });
}
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.skills'))clearSkillEmphasis();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')clearSkillEmphasis();});
