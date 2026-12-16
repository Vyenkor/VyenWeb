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
  star.style.setProperty('--dx',(left-50)*.46+'vw');
  star.style.setProperty('--dy',(top-50)*.46+'vh');
  sketches.append(star);
});
welcome.addEventListener('pointermove',event=>{
  if(reducedMotion.matches || event.pointerType!=='mouse')return;
  const x=(event.clientX/innerWidth-.5)*26;
  const y=(event.clientY/innerHeight-.5)*26;
  sketches.style.transform='translate('+x+'px,'+y+'px)';
});

function showHomepage(animate=false){
  const main=document.querySelector('main');
  if(!animate)welcome.remove();
  main.hidden=false;
  document.querySelector('footer').hidden=false;
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
  if(animate){
    main.querySelectorAll('.card').forEach(card=>card.classList.add('opening'));
    main.classList.add('revealed');
    setTimeout(()=>main.classList.remove('revealed'),1200);
  }
}

// Sample one continuous arc. A single easing curve controls the whole flight.
function landArtwork(node,target,bend,delay){
  const from=node.getBoundingClientRect(), to=target.getBoundingClientRect();
  const dx=to.left+to.width/2-from.left-from.width/2;
  const dy=to.top+to.height/2-from.top-from.height/2;
  const title=target.matches('h1 span');
  const signature=target.matches('.wordmark');
  // A rotated SVG's bounding box includes its slanted corners.
  const startWidth=parseFloat(getComputedStyle(node).width);
  const endWidth=signature?parseFloat(getComputedStyle(target).width):to.width;
  const scale=endWidth/startWidth;
  const startAngle=node.matches('.signature')?-5:0;
  const frames=Array.from({length:33},(_,i)=>{
    const t=i/32, arc=4*t*(1-t);
    const x=dx*t+bend*arc;
    const y=dy*t-Math.min(32,Math.abs(dx)*.09)*arc;
    const s=1+(scale-1)*t;
    const angle=startAngle*(1-t)+(signature?-5*t:0)-arc*3;
    return {transform:'translate('+x+'px,'+y+'px) scale('+s+') rotate('+angle+'deg)'};
  });
  if(title)node.animate([{opacity:1},{opacity:0}],{duration:88,delay:656,fill:'forwards'});
  return node.animate(frames,{
    duration:660,delay,easing:'cubic-bezier(.38,.03,.18,1)',fill:'both'
  });
}

async function enterHomepage(){
  if(reducedMotion.matches || !Element.prototype.animate){
    showHomepage();
    return;
  }
  welcome.style.height=welcome.offsetHeight+'px';
  welcome.classList.add('leaving');
  welcome.inert=true;
  try{
    showHomepage(true);
    const mark=main.querySelector('.identity .wordmark');
    const mobile=!mark.clientWidth;
    const face=landArtwork(welcome.querySelector('.face'),main.querySelector('.identity img'),mobile?16:-10,0);
    const name=landArtwork(welcome.querySelector('.signature'),mobile?main.querySelector('h1 span'):mark,mobile?-12:12,52);
    const portrait=welcome.querySelector('.face img');
    portrait.animate([
      {transform:getComputedStyle(portrait).transform,filter:'invert(0)'},
      {transform:'none',filter:document.body.classList.contains('dark')?'invert(1)':'invert(0)'}
    ],{duration:260,delay:330,fill:'forwards'});
    await Promise.all([face.finished,name.finished]);
  }finally{
    welcome.remove();
  }
}
welcome.addEventListener('click',enterHomepage,{once:true});
