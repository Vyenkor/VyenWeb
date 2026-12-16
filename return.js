// Each scroll surface owns its button, including the modal in the top layer.
function addReturnFlight(scroller, host, focusTarget) {
  const button=document.createElement('button');
  button.type='button';
  button.className='return-flight';
  button.setAttribute('aria-label','回到顶部');
  button.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">
    <path fill="var(--card)" stroke="var(--line)" d="M33 2C72 3 71 61 32 62C-7 62-9 2 33 2Z"/>
    <path class="flight-meter" pathLength="1" d="M33 3C71 4 70 60 32 61C-6 61-8 3 33 3Z"/>
    <path class="flight-limit" d="M21 13Q31 11 43 12"/>
    <path class="flight-trail" d="M27 42l-2 6m7-9-1 13m6-10 1 5"/>
    <g class="flight-fold">
      <path fill="#ffdf69" d="M16 41Q23 29 33 17L48 41 32 35Z"/>
      <path fill="var(--card)" d="M33 17L30 36 16 41Q23 29 33 17Z"/>
      <path fill="currentColor" d="M30 36L33 17 35 36 31 41Z"/>
    </g>
  </svg>`;
  host.append(button);
  const meter=button.querySelector('.flight-meter');
  let settleTimer;
  function resetFlight(){
    clearTimeout(settleTimer);
    settleTimer=undefined;
    button.classList.remove('launching');
    update();
  }
  // A long smooth scroll can outlast the plane. Re-arm after it stops,
  // including when the user interrupts the return gesture.
  function settleFlight(){
    clearTimeout(settleTimer);
    if(scroller.scrollTop<=0)resetFlight();
    else settleTimer=setTimeout(resetFlight,150);
  }
  function update(){
    const range=scroller.scrollHeight-scroller.clientHeight;
    const offset=scroller.scrollTop;
    const show=!button.classList.contains('launching') && range>1 && offset>=Math.min(120,range*.65,scroller.clientHeight*.3);
    button.classList.toggle('ready',show);
    button.inert=!show;
    meter.style.strokeDashoffset=range>0 ? 1-Math.min(1,Math.max(0,offset/range)) : 1;
  }
  button.addEventListener('click',()=>{
    if(button.inert)return;
    focusTarget.focus({preventScroll:true});
    if(!reducedMotion.matches){
      button.classList.add('launching');
      update();
    }
    scroller.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'});
  });
  function finishFlight(event){
    if(event.animationName==='return-launch')settleFlight();
  }
  button.addEventListener('animationend',finishFlight);
  button.addEventListener('animationcancel',finishFlight);
  scroller.addEventListener('scroll',()=>{
    if(settleTimer!==undefined)settleFlight();
    update();
  },{passive:true});
  if(window.ResizeObserver){
    const resize=new ResizeObserver(update);
    resize.observe(scroller);
    resize.observe(scroller.querySelector('#content,.spread,article,.profile-body'));
  }else window.addEventListener('resize',update);
  update();
}

addReturnFlight(feed,main,feed);
addReturnFlight(readerScroll,reader,findInReader('h1'));
addReturnFlight(dialog,dialog,dialog.querySelector('form button'));
addReturnFlight(profile,profile,document.querySelector('#resume'));
