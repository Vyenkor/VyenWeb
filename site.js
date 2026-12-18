const github='https://github.com/Vyenkor/';
const resumeSummaries={
  "WorkPack": "在 Windows 上管理项目交付资料。把文件模板、待办和历史版本放在一起，随时查看哪些文件待复核、哪些还在等签字。",
  "TIA-Portal-SiemensLibrary": "为博途 V21 整理的 PLC 控制块库，涵盖流程控制、运动控制和单电控气缸。提供可导入的全局库、XML 程序块和 UDT 源文件。",
  "TIA-Portal-V21MCP": "基于 tiaportal-mcp 适配博途 V21。通过 MCP 浏览工程结构、查看 PLC 变量表、导入导出程序块并编译 PLC 软件。",
  "TIA-Export-Fb2Xml": "用 PowerShell 和 WinForms 做的程序块导入导出工具。通过 TIA Openness 将 FB、FC 和 OB 导出为 XML，也可以批量导入到指定程序组。"
};
const sections={
  projects:[
    ['WorkPack','WorkPack 是一款用 Electron、Vue 3 和 TypeScript 开发的 Windows 项目资料管理软件。项目经理和主管可以按项目或经办人跟进复核、签字和归档进度，现场实施人员可以用模板编写交付清单和验收记录。软件内置 Git 版本控制，既能导出旧稿，也能从任意历史版本接着修改，保留每次交付的记录。','WorkPack','previews/workpack.png'],
    ['TIA Portal Siemens Library','这套西门子 PLC 控制块库面向使用博途 V21 的电气工程师，收录了用梯形图和 SCL 编写的流程控制、运动控制及单电控气缸模块。搭建新设备程序时，可以直接导入全局库，选用需要的控制块。维护旧工程时，可以对照各版 XML 程序块和 UDT 源文件，查看接口和数据结构改了哪些地方。','TIA-Portal-SiemensLibrary'],
    ['TIA Portal V21 MCP','基于开源项目 tiaportal-mcp 适配博途 V21，用 C# 和 TIA Openness 把 PLC 工程接入支持 MCP 的 AI 助手。自动化工程师可以在对话中查询变量表、定位程序块，再按需导入或导出 XML、编译 PLC 程序。电脑上同时开着多个博途窗口时，服务会优先连接已打开工程的实例。','TIA-Portal-V21MCP'],
    ['TIA Export Fb2Xml','现场交接只涉及几个程序块时，电气工程师可以用这款 Windows 工具单独导出 FB、FC 和 OB，按交付范围整理成 XML 文件。工具用 PowerShell 和 WinForms 开发，通过 TIA Openness 读写博途工程。批量导入时，可以选择目标程序组，决定是否覆盖同名块，以及导入后是否保存工程。','TIA-Export-Fb2Xml']
  ],
  works:[
    ['Emotionball 桌面宠物','给经常在多个窗口间切换的 Codex 用户做的 Windows 桌宠。它基于 emotion-ball 开发，用 C# 和 WebView2 把小球放在桌面上。你在别的窗口工作时，气泡会显示 Codex 正在处理的任务，提醒你什么时候需要回复。空闲时，小球会根据当前应用切换表情，双击还能切换置顶状态。','Emotionball-Deskpet','previews/deskpet.png'],
    ['Wiki2Markdown','为用 Obsidian 整理资料的人开发的维基百科词条导出工具，用 Python 和 Tkinter 编写。输入词条名或网址，工具会去掉导航和编辑按钮，把正文保存为 Markdown，配图下载到本地。断网后仍能读图文，联网时可以沿着脚注和参考文献链接回到原始资料。也支持从命令行调用。','Wiki2Markdown','previews/wiki.png'],
    ['Vyen Web','我用原生 HTML、CSS 和 JavaScript 搭建了这个个人网站，托管在 GitHub Pages。想了解我做过哪些自动化项目、开发过哪些桌面工具，可以从列表进入详情，查看使用场景、技术栈和最近提交。网站把手绘头像、交互动效和文章内容打包进首页，网络较慢时，预览图还没加载完也能先读正文。','VyenWeb']
  ],
  blog:[],
  awards:[]
};
const feed=document.querySelector('.feed');
const content=document.querySelector('#content');
const feedWindow=feed.parentElement;
function updateEdges(){
  const visible=content.childElementCount>0 && feed.clientHeight>0;
  feedWindow.classList.toggle('more-above',visible && feed.scrollTop>1);
  feedWindow.classList.toggle('more-below',visible && feed.scrollHeight-feed.clientHeight-feed.scrollTop>1);
}
if(window.ResizeObserver){
  const edgeObserver=new ResizeObserver(updateEdges);
  edgeObserver.observe(feed);
  edgeObserver.observe(content);
}else{
  window.addEventListener('resize',updateEdges);
  window.addEventListener('load',updateEdges);
}
feed.addEventListener('scroll',updateEdges,{passive:true});

const dialog=document.querySelector('dialog');
const article=dialog.querySelector('article');
function openArticle(title,paragraphs){
  article.textContent='';
  const heading=document.createElement('h2');
  heading.textContent=title;
  article.append(heading);
  paragraphs.forEach(text=>{
    const p=document.createElement('p');
    p.textContent=text;
    article.append(p);
  });
  dialog.showModal();
}
// Keep the original icon first so theme switching only animates the icon.
function addInkFrame(control,wide=false){
  const edge=wide
    ? 'M13 3Q53 4 107 2Q118 2 117 13L118 32Q118 41 107 41Q68 40 13 42Q2 42 3 32L2 14Q2 3 13 3Z'
    : 'M13 3L32 2Q42 2 41 13L42 31Q42 41 32 41L13 42Q2 42 3 31L2 14Q2 3 13 3Z';
  const trace=wide
    ? 'M16 40Q2 42 2 31L3 12Q3 2 14 2Q74 1 107 4Q119 4 118 14L117 32Q117 43 106 42Q60 43 12 40'
    : 'M15 40Q1 42 2 30L3 12Q3 1 14 2L32 3Q43 4 42 14L41 32Q41 43 30 42L12 40';
  control.classList.add('ink-control');
  control.insertAdjacentHTML('beforeend',`
    <svg class="ink-frame" aria-hidden="true" viewBox="0 0 ${wide?120:44} 44" preserveAspectRatio="none">
      <path d="${edge}"/>
      <path class="ink-trace" pathLength="1" d="${trace}"/>
    </svg>`);
}
document.querySelectorAll('.actions > *,#resume,#reader .source').forEach(control=>{
  addInkFrame(control,control.id==='resume'||control.classList.contains('source'));
});

function render(){
  const hash=location.hash.slice(1).split('/')[0];
  const page=Object.prototype.hasOwnProperty.call(sections,hash)?hash:'projects';
  if(content.dataset.page===page)return;
  content.dataset.page=page;
  document.querySelectorAll('nav button').forEach(button=>{
    if(button.dataset.page===page)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  feed.scrollTop=0;
  content.textContent='';
  if(page==='awards'){
    renderAwards(content,feed);
    updateEdges();
    return;
  }
  // 项目、作品的第四项是可选预览图，博客从第三项开始存放正文段落。
  sections[page].forEach(([title,description,target,detail],index)=>{
    const card=document.createElement('a');
    card.className='card';
    card.innerHTML='<div><div class="card-heading"><h2></h2></div><p></p></div>';
    const preview=document.createElement('div');
    preview.className='preview';
    if(page!=='blog' && detail){
      const image=new Image();
      image.alt='';
      preview.innerHTML=repositoryArt(target);
      image.onload=()=>{
        preview.textContent='';
        preview.append(image);
      };
      image.src=detail;
    }else{
      preview.innerHTML=page==='blog' ? illustration(index%3) : repositoryArt(target);
    }
    card.append(preview);
    card.querySelector('h2').textContent=title;
    card.querySelector('p').textContent=description;
    if(page==='blog'){
      card.href='#blog';
      card.onclick=event=>{
        event.preventDefault();
        openArticle(title,[target,detail].filter(Boolean));
      };
    }else{
      card.href='#'+page+'/'+target;
      card.querySelector('.card-heading').insertAdjacentHTML('beforeend',`
        <span class="detail-cue">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M5 3Q10 2 15 2L20 7Q20 15 19 22L4 21Z" fill="var(--card)"/>
            <path d="M15 2L14.8 7.5 20 7" fill="#91bbef"/>
            <path d="M8 11L16 10.7M8 15L13.5 14.8"/>
          </svg>查看详情
        </span>`);
      addInkFrame(card.querySelector('.detail-cue'),true);
    }
    content.append(card);
  });
  updateEdges();
}
document.querySelectorAll('nav button').forEach(button=>{
  button.onclick=()=>location.hash=button.dataset.page;
});
function normalizeWorkLink(){
  if(location.hash==='#works/Vyen-Web')history.replaceState(history.state,'','#works/VyenWeb');
}
normalizeWorkLink();
window.addEventListener('hashchange',normalizeWorkLink);
window.addEventListener('hashchange',render);
render();
document.querySelector('#resume').onclick=()=>{
  openArticle('Vyen · 自动化工程师',[
    '工业自动化与软件开发',
    '专注西门子 PLC 控制系统，熟悉 TIA Portal、WinCC、HMI 画面、工业通信与现场调试。平时用 Python 和 Web 技术开发工程辅助工具。',
    ...(sections.projects.length ? ['代表项目'] : []),
    ...sections.projects.map(([title,,repo])=>title+'　'+resumeSummaries[repo])
  ]);
  const link=document.createElement('a');
  link.href=github;
  link.textContent='github.com/Vyenkor';
  const printButton=document.createElement('button');
  printButton.textContent='打印或保存为 PDF';
  printButton.onclick=()=>window.print();
  article.append(document.createElement('br'),link,printButton);
};
dialog.onclick=event=>{
  if(event.target===dialog)dialog.close();
};
const theme=document.querySelector('#theme');
function setTheme(dark){
  document.body.classList.toggle('dark',dark);
  theme.setAttribute('aria-pressed',String(dark));
  theme.querySelector('path').setAttribute('d',dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M20.8 14a9 9 0 0 1-11-11A9.2 9.2 0 1 0 20.8 14Z');
}
let darkMode=systemTheme.matches;
watchTheme(syncTheme,false);
function followSystem(){
  darkMode=systemTheme.matches;
  setTheme(darkMode);
}
watchTheme(followSystem);
setTheme(darkMode);

theme.onclick=()=>{
  darkMode=!darkMode;
  watchTheme(followSystem,false);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    setTheme(darkMode);
    return;
  }

  const root=document.documentElement;
  if(!document.startViewTransition){
    root.classList.add('theme-fade');
    setTheme(darkMode);
    return;
  }

  const bounds=theme.getBoundingClientRect();
  const x=bounds.left+bounds.width/2;
  const y=bounds.top+bounds.height/2;
  const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  root.style.setProperty('--theme-origin',x+'px '+y+'px');
  root.style.setProperty('--theme-radius',Math.ceil(radius)+'px');
  const transition=document.startViewTransition(()=>setTheme(darkMode));
  transition.ready.then(()=>{
    const angle=darkMode ? -150 : 150;
    theme.querySelector('svg').animate([
      {transform:'rotate('+angle+'deg) scale(.5)'},
      {transform:'rotate(0deg) scale(1)'}
    ],{duration:550,easing:'cubic-bezier(.2,.8,.25,1.2)'});
  },()=>{}); // A subsequent click can skip the pending transition.
};

const hero=document.querySelector('.hero');
const profile=document.querySelector('#profile');
const brand=hero.querySelector('.compact-brand');

function compactProfile(compact){
  if(hero.classList.contains('compact')===compact || dialog.open || !hero.getClientRects().length)return;
  hero.classList.toggle('compact',compact);
  profile.inert=compact;
  brand.inert=!compact;
}

// Only a new upward gesture starting at the top may expand the profile.
function shouldToggle(direction,atTop){
  return direction>0 ? !profile.inert : profile.inert && atTop;
}

function scrollingProfile(event){
  return !profile.inert && event.target.closest('.profile-clip') &&
    getComputedStyle(profile).overflowY==='auto' && profile.scrollHeight>profile.clientHeight;
}

const main=document.querySelector('main');
let lastWheel=0;
let lastDirection=0;
let consumeGesture=false;
main.addEventListener('wheel',event=>{
  if(dialog.open || event.ctrlKey || event.shiftKey || Math.abs(event.deltaY)<=Math.abs(event.deltaX))return;
  if(scrollingProfile(event))return;
  const direction=Math.sign(event.deltaY);
  // Group small trackpad deltas to keep momentum from opening the header.
  const newGesture=direction!==lastDirection || event.timeStamp-lastWheel>110 || event.deltaMode!==0;
  if(newGesture){
    consumeGesture=shouldToggle(direction,feed.scrollTop<=0);
    if(consumeGesture)compactProfile(direction>0);
  }
  lastDirection=direction;
  lastWheel=event.timeStamp;
  if(consumeGesture){
    event.preventDefault();
  }else if(!feed.contains(event.target)){
    event.preventDefault();
    const unit=event.deltaMode===1 ? 18 : event.deltaMode===2 ? feed.clientHeight : 1;
    feed.scrollTop+=event.deltaY*unit;
  }
},{passive:false});

let swipe;
main.addEventListener('touchstart',event=>{
  swipe=null;
  if(dialog.open || event.touches.length!==1)return;
  if(scrollingProfile(event))return;
  const finger=event.touches[0];
  swipe={x:finger.clientX,y:finger.clientY,atTop:feed.scrollTop<=0};
},{passive:true});
main.addEventListener('touchmove',event=>{
  if(!swipe || event.touches.length!==1)return;
  const finger=event.touches[0];
  const dy=swipe.y-finger.clientY;
  if(swipe.handled===undefined){
    if(Math.abs(dy)<=Math.abs(finger.clientX-swipe.x))return;
    const toggle=shouldToggle(dy,swipe.atTop);
    if(Math.abs(dy)<18){
      if(toggle && event.cancelable)event.preventDefault();
      return;
    }
    swipe.handled=toggle;
    if(toggle)compactProfile(dy>0);
  }
  if(swipe.handled && event.cancelable)event.preventDefault();
},{passive:false});

hero.addEventListener('click',event=>{
  if(!profile.inert || event.target.closest('.actions'))return;
  compactProfile(false);
  if(event.detail===0)document.querySelector('#resume').focus({preventScroll:true});
});
