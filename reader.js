const reader=document.querySelector('#reader');
const findInReader=selector=>reader.querySelector(selector);
const readerScroll=findInReader('.reader-scroll');
const homepageTitle=document.title;
const dates=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',dateStyle:'long'});
const formatDate=value=>dates.format(new Date(value));
const palette=['#5789c7','#49958f','#9281bf','#bf7985','#78bace','#b18cac','#809b78','#8993a1'];
let activeStory;
let request;

function showChanges(repo,commits){
  const list=findInReader('#changes ol');
  list.textContent='';
  for(const {sha,date,title} of commits){
    const item=document.createElement('li');
    item.innerHTML='<a target="_blank" rel="noopener"><time></time><code></code><p></p></a>';
    item.querySelector('a').href=github+repo+'/commit/'+sha;
    const time=item.querySelector('time');
    time.dateTime=date;
    time.textContent=formatDate(date);
    item.querySelector('code').textContent=sha.slice(0,7);
    item.querySelector('p').textContent=title;
    list.append(item);
  }
  findInReader('.dates').textContent='建库于 '+formatDate(stories[repo].created)+'　·　最近提交 '+formatDate(commits[0].date);
}

function showChart(values,files=false){
  const rows=Object.entries(values).sort((a,b)=>b[1]-a[1]);
  const total=rows.reduce((sum,row)=>sum+row[1],0);
  if(!total)return;
  const bars=findInReader('.bars');
  const chart=findInReader('.chart');
  const unit=files?'文件':'语言';
  bars.textContent='';
  const segments=[];
  let offset=0;
  rows.forEach(([label,value],index)=>{
    const share=value/total*100;
    const color=palette[index%palette.length];
    segments.push(color+' '+offset+'% '+(offset+share)+'%');
    offset+=share;
    const row=document.createElement('div');
    row.innerHTML='<span></span><b></b><i></i>';
    row.querySelector('span').textContent=label;
    row.querySelector('b').textContent=files?value+' 个':share<.1?'<0.1%':Number(share.toFixed(1))+'%';
    row.style.setProperty('--portion',share+'%');
    row.style.setProperty('--tint',color);
    bars.append(row);
  });
  chart.style.background='conic-gradient('+segments.join(',')+')';
  chart.innerHTML='<div><strong>'+(files?total:rows.length)+'</strong>'+(files?'个':'种')+unit+'</div>';
}

// Show the bundled snapshot first, including when GitHub is unreachable.
async function refreshStory(repo,signal){
  const base='https://api.github.com/repos/Vyenkor/'+repo;
  async function read(path){
    const response=await fetch(base+path,{signal});
    if(!response.ok)throw Error(response.status);
    return response.json();
  }
  const story=stories[repo];
  const updates=read('/commits?per_page=3').then(data=>{
    if(signal.aborted || !data.length || data[0].sha===story.commits[0].sha)return;
    const commits=data.map(({sha,commit})=>({
      sha,date:commit.committer.date,
      title:story.commits.find(item=>item.sha===sha)?.title || commit.message.split('\n')[0]
    }));
    showChanges(repo,commits);
    protectArticleLinks();
  });
  const languages=story.formats?null:read('/languages').then(data=>{
    if(!signal.aborted && JSON.stringify(data)!==JSON.stringify(story.languages))showChart(data);
  });
  await Promise.allSettled([updates,languages]);
}

function showCover(repo,src){
  const cover=findInReader('.cover');
  cover.innerHTML=repositoryArt(repo);
  if(!src)return;
  const image=new Image();
  image.alt=stories[repo].caption;
  image.onload=()=>{
    if(activeStory===repo){
      cover.textContent='';
      cover.append(image);
    }
  };
  image.src=src;
}

function routeStory(){
  const [page,repo]=location.hash.slice(1).split('/');
  const items=Object.prototype.hasOwnProperty.call(sections,page)?sections[page]:[];
  const index=items.findIndex(item=>item[2]===repo);
  request?.abort();
  if(index<0 || !Object.prototype.hasOwnProperty.call(stories,repo)){
    // A browser can reopen the return link as a fresh document.
    if(main.hidden && (location.hash==='#projects' || location.hash==='#works' || location.hash==='#awards'))showHomepage();
    if(!activeStory)return;
    reader.hidden=true;
    main.inert=false;
    document.querySelector('.actions').append(theme);
    document.title=homepageTitle;
    content.querySelector('a[href$="/'+activeStory+'"]')?.focus({preventScroll:true});
    activeStory=null;
    return;
  }
  const [title,,,src]=items[index];
  const story=stories[repo];
  const category=page==='works'?'作品':'项目';
  if(main.hidden)showHomepage();
  main.inert=true;
  activeStory=repo;
  document.title=story.headline.replace('\n',' ')+' · '+title;
  findInReader('.reader-tools').append(theme);
  findInReader('.back').href='#'+page;
  findInReader('#return-label').textContent='返回'+category;
  const source=findInReader('.source');
  source.href=github+repo;
  source.setAttribute('aria-label','在 GitHub 打开 '+title+' 仓库（新标签页）');
  findInReader('.history').href=github+repo+'/commits/main/';
  findInReader('.readme').href=github+repo+'#readme';
  findInReader('.folio strong').textContent=category;
  findInReader('.folio span').textContent=title;
  findInReader('h1').textContent=story.headline;
  findInReader('.lead').textContent=story.lead;
  findInReader('figcaption').textContent=story.caption;
  showCover(repo,src);
  const copy=findInReader('.copy');
  copy.textContent='';
  for(const [heading,paragraph] of story.body){
    const h=document.createElement('h2');
    const p=document.createElement('p');
    h.textContent=heading;
    p.textContent=paragraph;
    copy.append(h,p);
  }
  findInReader('.stack').textContent=story.stack;
  showChanges(repo,story.commits);
  showChart(story.formats || story.languages,Boolean(story.formats));
  const next=items[(index+1)%items.length];
  findInReader('.next-story').href='#'+page+'/'+next[2];
  findInReader('.next-story strong').textContent=next[0];
  reader.hidden=false;
  readerScroll.scrollTop=0;
  findInReader('h1').focus({preventScroll:true});
  updateReadingProgress();
  request=new AbortController();
  refreshStory(repo,request.signal);
}

// Keep each floating control in place. Let article links take priority when
// they pass underneath, including newly fetched commit links.
const narrowReader=matchMedia('(max-width:1370px)');
function protectArticleLinks(){
  const controls=reader.querySelectorAll('.source,.return-flight');
  const links=narrowReader.matches
    ? Array.from(readerScroll.querySelectorAll('.spread a,.spread button'),el=>el.getBoundingClientRect())
    : [];
  for(const control of controls){
    const {offsetLeft:x,offsetTop:y,offsetWidth:w,offsetHeight:h}=control;
    const blocked=links.some(link=>link.width && link.left<x+w+4 && link.right>x-4 &&
      link.top<y+h+4 && link.bottom>y-4);
    control.classList.toggle('yield-link',blocked);
  }
}

function updateReadingProgress(){
  if(!reader.hidden)protectArticleLinks();
  const range=readerScroll.scrollHeight-readerScroll.clientHeight;
  findInReader('.progress').style.transform='scaleX('+(range?readerScroll.scrollTop/range:0)+')';
}
readerScroll.addEventListener('scroll',updateReadingProgress,{passive:true});
if(window.ResizeObserver){
  const readingSize=new ResizeObserver(updateReadingProgress);
  readingSize.observe(findInReader('.spread'));
  readingSize.observe(readerScroll);
  const column=findInReader('.aside-content');
  const changes=findInReader('#changes');
  const technology=findInReader('#technology');
  const sidebarSize=new ResizeObserver(()=>{
    const gap=parseFloat(getComputedStyle(technology).marginTop);
    const reserve=narrowReader.matches?86:26;
    column.classList.toggle('tall',changes.offsetHeight+gap+technology.offsetHeight+reserve+96>readerScroll.clientHeight);
    column.style.setProperty('--stack-height',technology.offsetHeight+'px');
  });
  [changes,technology,readerScroll].forEach(el=>sidebarSize.observe(el));
}
else window.addEventListener('resize',updateReadingProgress);
reader.querySelectorAll('[data-to]').forEach(button=>{
  button.onclick=()=>document.getElementById(button.dataset.to).scrollIntoView({
    behavior:reducedMotion.matches?'instant':'smooth',block:'start'
  });
});
findInReader('.back').addEventListener('click',event=>{
  if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  event.preventDefault();
  location.hash=event.currentTarget.hash;
});
reader.addEventListener('keydown',event=>{
  if(event.key==='Escape')findInReader('.back').click();
});
window.addEventListener('hashchange',routeStory);
routeStory();
