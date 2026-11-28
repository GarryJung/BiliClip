(() => {
  'use strict';
  const tabs=[...document.querySelectorAll('.welcome-tabs [role=tab]')];
  const panels=[...document.querySelectorAll('.welcome-panel')];
  const show=index=>tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>show(i));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      show(next);tabs[next].focus();
    });
  });
  const field=document.querySelector('.confetti-field');
  if(!field||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const colors=['#00aeec','#f38bb4'];
  for(let i=0;i<12;i++){
    const piece=document.createElement('i');piece.className='confetti';
    piece.style.cssText=`--x:${(i*29+7)%100}%;--color:${colors[i%2]};--r:${i*43}deg;--delay:${i%4*.05}s`;
    field.append(piece);
  }
  field.addEventListener('animationend',event=>event.target.remove());
})();
