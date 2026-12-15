const welcome=document.querySelector('#welcome');
const sketches=welcome.querySelector('.sketches');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
sketches.querySelector('.laptop').innerHTML=illustration(1);

const stars=[[8,43,33],[30,37,23],[33,72,38],[65,60,31],[90,48,40],[56,8,24],[72,88,18],[13,85,14],[37,12,16]];
stars.forEach(([left,top,size],index)=>{
  const star=document.createElement('span');
  star.className='spark';
  star.style.left=left+'%';
  star.style.top=top+'%';
  star.style.setProperty('--size',size+'px');
  star.style.setProperty('--offset',-index*.47+'s');
  star.innerHTML='<svg viewBox="0 0 40 40" width="100%" style="width:100%"><path d="M20 2Q22 18 38 20Q22 21 20 38Q18 22 2 20Q18 17 20 2Z"/></svg>';
  sketches.append(star);
});
welcome.addEventListener('pointermove',event=>{
  if(reducedMotion.matches || event.pointerType!=='mouse')return;
  const x=(event.clientX/innerWidth-.5)*26;
  const y=(event.clientY/innerHeight-.5)*26;
  sketches.style.transform='translate('+x+'px,'+y+'px)';
});

function showHomepage(){
  const main=document.querySelector('main');
  welcome.remove();
  // Only this first batch gets the opening animation. Tab changes create new cards.
  main.querySelectorAll('.card').forEach(card=>card.classList.add('opening'));
  main.hidden=false;
  document.querySelector('footer').hidden=false;
  main.classList.add('revealed');
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
  setTimeout(()=>main.classList.remove('revealed'),950);
}

async function enterHomepage(event){
  if(reducedMotion.matches || !Element.prototype.animate){
    showHomepage();
    return;
  }
  welcome.classList.add('leaving');
  const wipe=document.createElement('div');
  wipe.className='wipe';
  document.body.append(wipe);
  const origin=event.detail ? event.clientX+'px '+event.clientY+'px' : '50% 65%';
  const start='circle(0px at '+origin+')';
  const end='circle(150vmax at '+origin+')';
  await wipe.animate({clipPath:[start,end]},{duration:480,easing:'ease-in',fill:'forwards'}).finished;
  showHomepage();
  await wipe.animate({transform:['translateY(0)','translateY(-102%)']},
    {duration:420,easing:'cubic-bezier(.65,0,.25,1)'}).finished;
  wipe.remove();
}
welcome.addEventListener('click',enterHomepage,{once:true});
