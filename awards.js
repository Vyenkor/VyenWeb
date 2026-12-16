function renderAwards(host,scrollArea){
  const contests=[
    ['2025','network','河北省职业技能大赛','工业网络智能控制与维护','二等奖 · 第一名'],
    ['2025','medal','世界职业院校技能大赛','智能装备应用 · 争夺赛','铜奖（替补）'],
    ['2025','arm','世界职业院校技能大赛','智能装备应用 · 选拔赛','三等奖'],
    ['2024','bulb','河北省大学生挑战杯','大学生创新创业','三等奖'],
    ['2022','bot','河北省邯郸市职业院校大赛','机器人赛项','三等奖']
  ];
  const drawings={
    network:'<path d="M32 29v10M12 46v-7l40-1v7"/><path class="wash" d="M5 45h15v11H5zM25 45h14v11H25zM45 45h14v11H45z"/><path class="paper" d="M13 8l38-1 1 23-38 1Z"/><path d="M19 20h6l3-7 6 12 4-8 3 3h5"/>',
    medal:'<path class="wash" d="M11 4h13l9 16L41 4h13L40 30H25Z"/><path d="M33 20l-5 8"/><circle class="paper" cx="32" cy="41" r="18"/><path class="wash" d="M32 29l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1Z"/>',
    arm:'<path class="wash" d="M10 48h24l4 9H6ZM16 46l-5-18 10-2 6 20M17 23L39 8l6 9-24 15Z"/><path d="M44 15l8 11m-6 14-2-8 11-8 6 7"/><circle class="paper" cx="17" cy="28" r="8"/><circle class="paper" cx="42" cy="13" r="6"/><path d="M16 28h2M45 48h11v10H45Z"/>',
    bulb:'<path class="wash" d="M24 45C23 38 13 35 14 23 16 1 50 2 50 24 50 34 40 39 40 45Z"/><path d="M25 51l14-1m-11 7h8M32 44V31l-6-6m6 6 6-7M3 21l5 1M7 7l5 5m41 0 5-6m-2 16 5-2"/>',
    bot:'<path class="wash" d="M11 24H4v14h7m42-14h7v14h-7"/><path class="paper" d="M10 23q0-6 7-6l29-1q8 0 8 7v20q0 7-8 7l-30 1q-6 0-6-7Z"/><path d="M31 16V9M21 28v5m22-5v5M26 40q6 5 12 0"/><circle class="wash" cx="31" cy="6" r="4"/>',
    diploma:'<path class="paper" d="M6 10l49-2 2 34-50 2Z"/><path d="M15 20l29-1M15 27h16m-16 7h8"/><path class="wash" d="M38 42l-2 15 8-5 7 5-2-16Z"/><circle class="wash" cx="44" cy="38" r="10"/><path d="M40 38l3 3 5-6"/>'
  };
  const icon=id=>`<svg class="prize-icon" viewBox="0 0 64 64" aria-hidden="true">${drawings[id]}</svg>`;
  host.innerHTML=`<section class="prizes" aria-label="竞赛奖项">
    <div class="prize-feature">
      <button class="prize-replay" aria-label="重播奖杯庆祝动画" type="button">
      <svg class="prize-cup" viewBox="0 0 240 170" aria-hidden="true">
        <path class="ground" d="M42 151q76-4 157 0m-97 8h38"/>
        <g class="cup-body">
          <path class="paper" d="M85 43Q38 28 57 68q10 20 41 19m59-44q46-16 28 23-10 20-43 21"/>
          <path d="M82 52q-20-6-15 7 5 13 22 17m68-24q22-8 17 6-4 13-23 18"/>
          <path class="wash" d="M112 100q3 20-16 27l48-1q-17-6-17-27Z"/>
          <path class="paper" d="M78 32l85-2q-4 73-42 75-38 1-43-73Z"/>
          <path class="wash" d="M75 25q46-4 91-2v13l-90 2ZM90 128l60-2 4 20-69 1Z"/>
          <path class="wash" d="M120 47l7 14 16 2-12 12 3 14-14-7-14 8 3-16-12-10 16-3Z"/>
          <path d="M100 137l37-1M88 47q0 10 4 16"/>
        </g>
        <g class="prize-stars"><path class="wash" d="M37 76q0 15 14 17-14 3-14 16-3-13-15-16 13-3 15-17ZM195 9q2 12 13 14-12 2-13 14-2-12-14-14 12-2 14-14Z"/>
        <path d="M53 23l-10-9m21 4-3-10m128 89 13-9m-8 19 14 2M22 49l10 4m178 3 6-6"/></g>
        <path class="laurel" d="M76 134q-25-6-31-26m18 21q-17 1-23-7m29 9-6-15m102 17q21-6 27-22m-17 18q15 1 22-5m-26 7 6-16"/>
      </svg></button>
      <div><time>2025</time><h2>中国机器人大赛暨 RoboCup 机器人世界杯中国赛区</h2><strong>全国二等奖</strong></div>
    </div>
    <ul>${contests.map(([year,id,title,event,rank])=>`<li class="prize-row">${icon(id)}<time>${year}</time><div><h3>${title}</h3><p>${event}</p></div><strong>${rank}</strong></li>`).join('')}</ul>
    <section class="prize-skills"><h2>职业技能证书</h2>${['工业机器人应用编程','可编程逻辑控制器'].map(name=>`<div class="prize-cert">${icon('diploma')}<div><h3>${name}</h3><p>职业技能中级证书</p></div></div>`).join('')}</section>
  </section>`;
  const cup=host.querySelector('.prize-replay');
  cup.disabled=reducedMotion.matches || !Element.prototype.animate;
  if(!cup.disabled){
    cup.addEventListener('click',()=>{
      if(reducedMotion.matches)return;
      cup.querySelector('.cup-body').animate([
        {transform:'rotate(0)'},{transform:'translateY(-10px) rotate(-9deg)'},
        {transform:'rotate(6deg)'},{transform:'rotate(0)'}
      ],{duration:580,easing:'ease-out'});
      celebrate();
    });
    function celebrate(){
      if(cup.querySelector('.prize-fleck'))return;
      for(let i=0;i<16;i++){
        const fleck=document.createElement('i');
        fleck.className='prize-fleck';
        const angle=(i/15-.5)*Math.PI*1.14;
        const x=Math.sin(angle)*(i%2?64:49);
        const y=-Math.cos(angle)*(i%2?73:59);
        cup.append(fleck);
        const flight=fleck.animate([
          {left:'50%',top:'45%',opacity:0,transform:'scale(.2)'},
          {opacity:1,offset:.18},
          {left:(50+x)+'%',top:(45+y)+'%',opacity:1,offset:.62},
          {left:(50+x*1.13)+'%',top:(72+y)+'%',opacity:0,transform:'rotate(300deg)'}
        ],{duration:700+i%4*60,easing:'ease-out'});
        flight.onfinish=flight.oncancel=()=>fleck.remove();
      }
    }
  }
  if(reducedMotion.matches || !window.IntersectionObserver)return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.classList.add('ink-in');
      observer.unobserve(entry.target);
    }
  },{root:scrollArea,threshold:.12});
  host.querySelectorAll('.prize-row,.prize-cert').forEach(item=>observer.observe(item));
  window.addEventListener('hashchange',()=>observer.disconnect(),{once:true});
}
