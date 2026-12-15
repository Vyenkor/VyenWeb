const github='https://github.com/Vyenkor/';
const sections={
  projects:[
    ['WorkPack','在 Windows 上管理项目交付资料。把文件模板、待办和历史版本放在一起，随时查看哪些文件待复核、哪些还在等签字。','WorkPack','previews/workpack.png'],
    ['TIA Portal Siemens Library','为博途 V21 整理的 PLC 控制块库，涵盖流程控制、运动控制和单电控气缸。提供可导入的全局库、XML 程序块和 UDT 源文件。','TIA-Portal-SiemensLibrary'],
    ['TIA Portal V21 MCP','基于 tiaportal-mcp 适配博途 V21。通过 MCP 浏览工程结构、查看 PLC 变量表、导入导出程序块并编译 PLC 软件。','TIA-Portal-V21MCP'],
    ['TIA Export Fb2Xml','用 PowerShell 和 WinForms 做的程序块导入导出工具。通过 TIA Openness 将 FB、FC 和 OB 导出为 XML，也可以批量导入到指定程序组。','TIA-Export-Fb2Xml']
  ],
  works:[
    ['Emotionball 桌面宠物','基于 emotion-ball 开发的 Windows 桌面宠物。它会跟随 Codex 的工作状态和当前使用的应用切换表情，还能用气泡提示任务进度。','Emotionball-Deskpet','previews/deskpet.png'],
    ['Codex Sidebar Chat','在 Obsidian 侧边栏里与 Codex 对话。可以把当前笔记作为上下文，也能接着本地已有的会话继续聊。','obsidian-codex-chat','previews/codex.jpg'],
    ['Wiki2Markdown','输入维基百科词条名或链接，就能将正文和配图保存到本地。生成的 Markdown 可直接在 Obsidian 中阅读，参考文献保留原始链接。','Wiki2Markdown','previews/wiki.png'],
    ['Vyen Web','这个个人网站用原生 HTML、CSS 和 JavaScript 搭建。手写签名、滚动收起的资料栏和昼夜切换动画都在浏览器里完成。','VyenWeb']
  ],
  blog:[]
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
  // 项目、作品的第四项是可选预览图，博客从第三项开始存放正文段落。
  sections[page].forEach(([title,description,target,detail],index)=>{
    const card=document.createElement('a');
    card.className='card';
    card.innerHTML='<div><h2></h2><p></p></div>';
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
    }else card.href='#'+page+'/'+target;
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
    ...sections.projects.map(([title,description])=>title+'　'+description)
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
