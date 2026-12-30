const welcome = document.getElementById('welcome');
const site = document.getElementById('site');
const enter = document.getElementById('enterButton');
const pages = [...document.querySelectorAll('.page')];
const mobileMenu = document.getElementById('mobileMenu');
const modal = document.getElementById('experienceModal');
const modalTitle = document.getElementById('modalTitle');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalContent = document.getElementById('modalContent');
const modalTags = document.getElementById('modalTags');
let lastTrigger = null;
let bookPage = 0;
let reportTimer = null;

function showPage(name) {
  pages.forEach(page => {
    const active = page.id === `page-${name}`;
    page.classList.toggle('active', active);
    page.setAttribute('aria-hidden', String(!active));
  });
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.page === name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
  if (mobileMenu) {
    mobileMenu.setAttribute('aria-expanded', 'false');
    mobileMenu.textContent = '☰';
  }
  document.body.classList.remove('mobile-nav-open');
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function enterSite() {
  welcome.style.display = 'none';
  site.classList.add('visible');
  site.setAttribute('aria-hidden', 'false');
  showPage('home');
}
function returnToWelcome() {
  closeModal();
  site.classList.remove('visible');
  site.setAttribute('aria-hidden', 'true');
  welcome.style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'instant' });
}
enter?.addEventListener('click', enterSite);
document.getElementById('backToStart')?.addEventListener('click', returnToWelcome);
document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
if (mobileMenu) mobileMenu.addEventListener('click', () => {
  const open = mobileMenu.getAttribute('aria-expanded') === 'true';
  mobileMenu.setAttribute('aria-expanded', String(!open));
  mobileMenu.textContent = open ? '☰' : '×';
  document.body.classList.toggle('mobile-nav-open', !open);
});

const experienceDetails = {
  battery: { eyebrow:'INTERNSHIP · 2026', title:'换电业务项目跟进与运营支持', subtitle:'北京时代电服科技有限公司', paragraphs:['跟进换电站落站项目进度，维护项目台账并更新关键节点信息。','整理高速服务区及停车区资料，使用数据透视表支持周度、月度进度统计。','参与员工培训手册撰写、周会材料整理及会议主持。'], tags:['项目跟进','数据管理','运营支持'] },
  research: { eyebrow:'ACADEMIC RESEARCH · 2025—2026', title:'企业客户人工智能领先程度与供应商创新', subtitle:'国际商务硕士学位论文', paragraphs:['从供应链知识溢出视角，研究企业客户人工智能水平的行业领先程度对供应商企业创新的影响。','构建客户人工智能水平行业领先程度指标，使用上市公司及客户匹配数据开展实证检验。','研究工作包括文献梳理、变量构建、数据清理、基准回归、稳健性检验及异质性分析。'], tags:['知识溢出','人工智能','企业创新','Stata'] }
};
const reportSamples = [
  {label:'01 / INDUSTRY OVERVIEW',title:'行业背景与发展趋势',text:'围绕行业发展阶段、产业链结构与市场变化梳理核心信息。此处为试阅版内容，后续可替换为正式报告节选。'},
  {label:'02 / POLICY & MARKET',title:'政策环境与市场分析',text:'结合政策文件、行业数据及企业公开信息，归纳影响行业发展的关键因素。此处预留图表、数据与来源说明。'},
  {label:'03 / INSIGHT & OUTLOOK',title:'风险、机遇与趋势判断',text:'从市场需求、竞争格局和外部环境出发，提炼主要风险与潜在机会。后续可加入报告原文截图或图表。'}
];
// Add images you own or have permission to use to this folder, using these filenames.
const xhsImages = ['assets/images/xhs/work-01.jpg','assets/images/xhs/work-02.jpg','assets/images/xhs/work-03.jpg','assets/images/xhs/work-04.jpg','assets/images/xhs/work-05.jpg','assets/images/xhs/work-06.jpg'];
const bookPages = [
  {title:'内容创作',note:'选题、记录与表达'},
  {title:'作品摘录',note:'将日常灵感整理成可分享的内容'},
  {title:'短视频',note:'剪辑与视觉节奏练习'},
  {title:'灵感收藏',note:'持续更新中'}
];
const lightbulbDetails = {
  drawing:{eyebrow:'LIGHT-BULB / DRAWING',title:'Drawing',subtitle:'绘画作品',custom:'book',bookPages:[{title:'Drawing',note:'绘画作品与练习记录。'},{title:'Studies',note:'临摹、色彩与构图练习。'},{title:'Selected Works',note:'精选作品持续更新。'}],tags:['绘画','作品集']},
  notes:{eyebrow:'LIGHT-BULB / NOTES',title:'Notes',subtitle:'随记',custom:'book',bookPages:[{title:'Notes',note:'日常观察与片段记录。'},{title:'Reading Notes',note:'阅读摘录与阶段性想法。'},{title:'Fragments',note:'持续收集值得记下的瞬间。'}],tags:['随笔','记录']},
  ideas:{eyebrow:'LIGHT-BULB / IDEAS',title:'Ideas',subtitle:'灵感收集',custom:'book',bookPages:[{title:'Ideas',note:'灵感与创意收集。'},{title:'Culture',note:'电影、游戏与数字文化。'},{title:'Inspiration',note:'值得保存的图像、文字与链接。'}],tags:['灵感','收藏']}
};
function addTags(tags) {
  modalTags.replaceChildren();
  (tags || []).forEach(tag => { const span=document.createElement('span'); span.textContent=tag; modalTags.appendChild(span); });
}
function addParagraphs(container, paragraphs) {
  (paragraphs || []).forEach(text => { const p=document.createElement('p'); p.textContent=text; container.appendChild(p); });
}
function openModal(detail, trigger) {
  if (!modal || !detail) return;
  lastTrigger=trigger || null;
  modalEyebrow.textContent=detail.eyebrow || 'DETAILS';
  modalTitle.textContent=detail.title || '';
  modalSubtitle.textContent=detail.subtitle || '';
  modalContent.replaceChildren();
  if (detail.custom==='report') buildReportPreview();
  else if (detail.custom==='book') buildBookPreview(detail);
  else addParagraphs(modalContent,detail.paragraphs);
  addTags(detail.tags);
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
  modal.querySelector('.modal-close')?.focus();
}
function closeModal() {
  if (!modal?.classList.contains('open')) return;
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); stopReportAuto();
  if (lastTrigger?.focus) lastTrigger.focus();
}
function buildReportPreview() {
  const shell=document.createElement('div'); shell.className='report-preview-shell';
  const grid=document.createElement('div'); grid.className='report-preview-grid'; shell.appendChild(grid);
  reportSamples.forEach((sample,index)=>{
    const card=document.createElement('article'); card.className='report-sample';
    card.innerHTML='<div class="report-sample-head"><span class="report-sample-label"></span><span class="report-progress"></span></div><div class="report-scroll-area" tabindex="0"><h3></h3><p class="report-intro"></p><div class="report-sample-lines"><i></i><i></i><i></i></div><p class="report-body"></p><p class="report-body"></p><p class="report-body"></p><div class="report-sample-chart"><i></i><i></i><i></i><i></i><i></i></div><p class="report-body"></p><p class="report-end">END OF PREVIEW</p></div>';
    card.querySelector('.report-sample-label').textContent=sample.label;
    card.querySelector('h3').textContent=sample.title;
    card.querySelector('.report-intro').textContent=sample.text;
    const bodies=card.querySelectorAll('.report-body');
    const sampleText=[
      '本节从行业发展阶段、产业链构成与市场需求变化入手，梳理行业发展的基本脉络。通过对公开资料和行业信息进行归纳，识别影响行业演进的主要因素，并进一步观察上下游环节之间的关联。',
      '在政策与市场层面，重点关注政策导向、市场规模、参与主体及竞争格局。结合公开数据和企业资料，对关键变化进行交叉核对，避免仅凭单一信息来源作出判断。',
      '在形成判断时，综合考虑需求变化、竞争环境、技术发展与外部不确定性，区分短期扰动和长期趋势。此处为阅读交互样例，正式报告内容可在后续替换。'
    ];
    bodies.forEach((p,i)=>p.textContent=sampleText[(index+i)%sampleText.length]);
    grid.appendChild(card);
    const area=card.querySelector('.report-scroll-area');
    const progress=card.querySelector('.report-progress');
    let timer=null, paused=false, lastPointerY=null;
    const updateProgress=()=>{const max=area.scrollHeight-area.clientHeight;progress.textContent=max>0?`${Math.round(area.scrollTop/max*100)}%`:'100%';};
    const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
    const start=()=>{stop();if(paused)return;timer=setInterval(()=>{const max=area.scrollHeight-area.clientHeight;if(max<=0||area.scrollTop>=max-1){stop();updateProgress();return;}area.scrollTop=Math.min(max,area.scrollTop+.55);updateProgress();},22);};
    area.addEventListener('pointerenter',()=>{paused=true;stop();});
    area.addEventListener('pointerleave',()=>{paused=false;lastPointerY=null;start();});
    area.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse')return;
      const rect=area.getBoundingClientRect();
      const ratio=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
      const max=area.scrollHeight-area.clientHeight;
      if(max>0)area.scrollTop=ratio*max;
      lastPointerY=event.clientY;updateProgress();
    });
    area.addEventListener('wheel',()=>{paused=true;stop();updateProgress();},{passive:true});
    area.addEventListener('scroll',updateProgress,{passive:true});
    start();updateProgress();
  });
  modalContent.appendChild(shell);
}
function buildBookPreview(detail) {
  bookPage=0;
  const pagesForBook=detail.bookPages || [
    {title:'内容创作',note:'选题、记录与表达'},
    {title:'作品摘录',note:'将日常灵感整理成可分享的内容'},
    {title:'短视频',note:'剪辑与视觉节奏练习'},
    {title:'灵感收藏',note:'持续更新中'}
  ];
  const book=document.createElement('div'); book.className='portfolio-book';
  book.innerHTML='<div class="book-spine"></div><div class="book-page-sheet"><div class="book-image-wrap"><span class="book-placeholder">IMAGE / TO BE ADDED</span><img class="book-image" alt="作品图片" hidden></div><div class="book-page-copy"><span class="book-page-number"></span><h3></h3><p></p></div></div><div class="book-controls"><button type="button" class="book-prev" aria-label="上一页">←</button><span class="book-counter"></span><button type="button" class="book-next" aria-label="下一页">→</button></div>';
  modalContent.appendChild(book);
  book.querySelector('.book-prev').addEventListener('click',()=>{bookPage=Math.max(0,bookPage-1);refreshBook(book,pagesForBook,detail.imagePool||xhsImages);});
  book.querySelector('.book-next').addEventListener('click',()=>{bookPage=Math.min(pagesForBook.length-1,bookPage+1);refreshBook(book,pagesForBook,detail.imagePool||xhsImages);});
  refreshBook(book,pagesForBook,detail.imagePool||xhsImages);
}
function refreshBook(book,pagesForBook,imagePool) {
  book.classList.remove('turning');void book.offsetWidth;book.classList.add('turning');
  const img=book.querySelector('.book-image'),placeholder=book.querySelector('.book-placeholder');
  img.hidden=true;placeholder.hidden=false;
  img.onload=()=>{img.hidden=false;placeholder.hidden=true;}; img.onerror=()=>{img.hidden=true;placeholder.hidden=false;};
  if(imagePool && imagePool.length) img.src=imagePool[Math.floor(Math.random()*imagePool.length)];
  else {img.removeAttribute('src');}
  const page=pagesForBook[bookPage];
  book.querySelector('.book-page-number').textContent=`VICKY'S ARCHIVE · ${String(bookPage+1).padStart(2,'0')}`;
  book.querySelector('.book-counter').textContent=`${bookPage+1} / ${pagesForBook.length}`;
  book.querySelector('.book-page-copy h3').textContent=page.title;book.querySelector('.book-page-copy p').textContent=page.note;
  book.querySelector('.book-prev').disabled=bookPage===0;book.querySelector('.book-next').disabled=bookPage===pagesForBook.length-1;
}
const reportDetail={eyebrow:'CONSULTING RESEARCH · 2025—2026',title:'行业研究与咨询报告',subtitle:'三篇报告节选 · 独立纵向阅读',custom:'report',tags:['行业分析','资料检索','报告撰写']};
const bookDetail={eyebrow:'CONTENT & CREATIVE · ONGOING',title:'内容运营与短视频创作',subtitle:'翻阅作品记录',custom:'book',tags:['内容策划','账号运营','视频剪辑']};
document.querySelectorAll('.experience-card[data-detail]').forEach(card=>{
  const activate=()=>{const key=card.dataset.detail;openModal(key==='consulting'?reportDetail:key==='content'?bookDetail:experienceDetails[key],card);};
  card.addEventListener('click',activate);card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}});
});
document.querySelectorAll('.journal-tile[data-lightbulb]').forEach(tile=>{
  const activate=()=>openModal(lightbulbDetails[tile.dataset.lightbulb],tile);
  tile.addEventListener('click',activate);tile.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}});
});
document.querySelectorAll('[data-close-modal]').forEach(button=>button.addEventListener('click',closeModal));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal();});

const cursor=document.getElementById('customCursor');
if(cursor&&window.matchMedia('(pointer:fine)').matches){
  document.addEventListener('mousemove',event=>{cursor.style.left=`${event.clientX}px`;cursor.style.top=`${event.clientY}px`;cursor.classList.add('visible');});
  document.addEventListener('mouseleave',()=>cursor.classList.remove('visible'));
  document.addEventListener('mouseover',event=>{cursor.classList.toggle('hover',!!event.target.closest('button,a,[role="button"]'));});
}
document.querySelectorAll('.copy-contact').forEach(button=>button.addEventListener('click',async()=>{
  const value=button.dataset.copy||'',hint=button.querySelector('.copy-hint');
  try{await navigator.clipboard.writeText(value);if(hint){hint.textContent='已复制';setTimeout(()=>hint.textContent='复制',1400);}}
  catch{if(hint){hint.textContent='请手动复制';setTimeout(()=>hint.textContent='复制',1800);}}
}));
document.getElementById('randomButton')?.addEventListener('click',()=>{
  const options=['about','experience','journal'],current=document.querySelector('.page.active')?.id.replace('page-',''),available=options.filter(item=>item!==current);
  showPage(available[Math.floor(Math.random()*available.length)]);
});
const sidebar=document.querySelector('.sidebar');
if(sidebar&&window.matchMedia('(pointer:fine)').matches){
  document.addEventListener('mousemove',event=>{const edge=sidebar.getBoundingClientRect().right;document.body.classList.toggle('divider-near',Math.abs(event.clientX-edge)<34);});
  document.addEventListener('mouseleave',()=>document.body.classList.remove('divider-near'));
}
