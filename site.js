const {news,scenes,topics}=content
function render(selector,items,template){
  $(selector).innerHTML=items.map(template).join('')
}
render('.members',members,([name,file,role,focus,bio],i)=>`
  <a class="member" href="${memberURL(i)}" aria-label="${name}的个人主页">
  <img src="${siteImage(file)}" alt="${name}">
  <div><h3>${name} <em>${role}</em></h3><strong>${focus}</strong><p>${bio}</p>
  <span class="visit">个人主页　→</span></div></a>`)
render('.portraits',members,([name,file],i)=>`
  <a href="${memberURL(i)}"><img src="${siteImage(file)}" alt="">${name}</a>`)
render('#news',news,({date,title,uid,body:text,image:pic})=>`
  <details><summary><time>${date}</time><span>${title}</span></summary>
  <p>${text}</p><a class="result-more" href="${detailURL(uid)}">查看详情</a>${pic?'<img src="'+siteImage(pic)+'" alt="项目路演">':''}</details>`)
render('#ongoing',projects.filter(p=>p.ongoing),p=>
  `<article><div>${p.type}　·　${p.date}</div><h3>${resultLink(p)}</h3><span>${p.code?'项目编号 '+p.code+'　　':''}${projectInfo(p)}</span></article>`)
render('.records',projects,p=>record([p.date,resultLink(p),p.type+(p.code?'　·　'+p.code:'')+'　　'+projectInfo(p)]))
render('.patents',catalog.patentRecords,patentView)
render('.awards',awards,p=>record([p.year,resultLink(p),p.prize]))
render('.topics',topics,({title,uid,body:text,image:file,caption})=>`<article class="topic">
  <div><h3>${resultLink({title,uid})}</h3><p>${text}</p><a class="result-more" href="${detailURL(uid)}">查看研究成果</a></div>
  <details><summary>${caption}</summary><img loading="lazy" src="${siteImage(file)}" alt="${caption}"></details></article>`)
let scene=0
function cycle(step){
  scene=(scene+step+scenes.length)%scenes.length
  const {image:file,caption}=scenes[scene]
  $('#scene').src=siteImage(file)
  $('#scene').alt=caption
  $('figcaption span').textContent=caption
  $('#count').textContent=(scene+1)+' / '+scenes.length
}
const slideBox=$('.opening figure'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let hovered=false,slideTimer
function schedule(){
  clearTimeout(slideTimer)
  if(document.body.classList.contains('standalone'))return
  const stopped=motion.matches||hovered||slideBox.querySelector(':focus-visible')||
     document.hidden||$('#home').hidden||scenes.length<2
  $('figcaption span').setAttribute('aria-live',stopped?'polite':'off')
  if(!stopped)slideTimer=setTimeout(()=>{cycle(1);schedule()},3000)
}
$('#next').onclick=()=>{cycle(1);schedule()}
$('#prev').onclick=()=>{cycle(-1);schedule()}
slideBox.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
slideBox.addEventListener('pointerleave',()=>{hovered=false;schedule()})
for(const name of ['focusin','focusout'])slideBox.addEventListener(name,()=>queueMicrotask(schedule))
document.addEventListener('visibilitychange',schedule)
motion.addEventListener('change',schedule)
schedule()
function displayTab(id){
  const tab=document.querySelector('nav [data-tab="'+id+'"]')
  if(!tab)return
  for(const button of $('nav').children)button.setAttribute('aria-pressed',button===tab)
  for(const section of $('main').children)section.hidden=section.id!==id
  schedule()
  if(id==='search')$('#search input').focus({preventScroll:true})
}
$('nav').onclick=event=>{
  const tab=event.target.closest('button')
  if(!tab)return
  const id=tab.dataset.tab
  displayTab(id)
  history.replaceState({tab:id},'',location.protocol==='file:'?location.href:'?tab='+id)
}
const startTab=history.state?.tab || new URLSearchParams(location.search).get('tab')
if([...$('nav').children].some(b=>b.dataset.tab===startTab))displayTab(startTab)
$('.latest').hidden=!news.length&&!projects.some(p=>p.ongoing)
$('#ongoing').parentElement.hidden=!projects.some(p=>p.ongoing)
$('#news').parentElement.hidden=!news.length
$('.controls').hidden=scenes.length<2
setupLibrary()
const entries=[...document.querySelectorAll('.members>.member,.records>.record,.awards>.record,.topic,.application,.papers>.publication,.patents>.patent,#news details,.address')]
$('#search input').oninput=event=>{
  const query=event.target.value.trim().toLowerCase()
  const list=$('.matches')
  list.replaceChildren()
  if(!query)return
  for(const item of entries){
    if(!item.textContent.toLowerCase().includes(query))continue
    const copy=item.cloneNode(true)
    copy.hidden=false
    if(copy.matches('details'))copy.open=true
    list.append(copy)
  }
  if(!list.childElementCount)list.textContent='未找到相关资料，请尝试其他关键词。'
}


function card(item,compact=false){
 const file=item.cover||item.demo||item.image
 return '<a class="showcase-link" href="'+detailURL(item.uid)+'">'+
  (file?'<div class="illustration"><img loading="lazy" src="'+siteImage(file)+'" alt="'+escapeText(item.captionDetail||item.caption||item.title)+'"></div>':'')+
  '<div class="blurb">'+(item.partner?'<span>'+escapeText(item.partner)+'</span>':'')+
  '<h3>'+escapeText(item.title)+'</h3>'+(compact?'':'<p>'+escapeText(item.body||'')+'</p><span class="read-entry">查看详情</span>')+'</div></a>'
}
let selectGroup
function renderWork(){
 const apps=content.applications
 
 render('.spotlights',topics.slice(0,5),o=>card(o,true))
 const sets=[['研究成果',topics],['应用案例',apps.filter(o=>!o.demo&&o.section!=='试用系统')],['试用系统',apps.filter(o=>o.demo||o.section==='试用系统')]]
 const select=(index,update)=>{
  const choice=sets[index]||sets[0]
  for(const [i,b] of Array.from($('.result-tabs').children).entries())b.setAttribute('aria-pressed',String(index===i))
  render('.result-cards',choice[1],o=>card(o))
  if(update)history.replaceState({tab:'showcase',group:index},'',location.protocol==='file:'?location.href:'?tab=showcase&group='+index)
 }
 for(const [i,[label,items]] of sets.entries()){
  const b=document.createElement('button')
  b.textContent=label+'（'+items.length+'）'
  b.onclick=()=>select(i,true);$('.result-tabs').append(b)
 }
 const group=Number(history.state?.group??new URLSearchParams(location.search).get('group'))
 selectGroup=select
 select([0,1,2].includes(group)?group:0,false)
 document.querySelectorAll('.application').forEach((section,i)=>{
  const item=apps[i]
  section.innerHTML=card(item,true)
 })
}
renderWork()
function renderDetail(box,p,groups){
 const figures=[{image:p.cover||p.demo||p.image,caption:p.captionDetail||p.caption},...(p.gallery||[])].filter(pic=>pic.image)
 const open=(i)=>{
  const dialog=document.createElement('dialog')
  dialog.className='zoom-view'
  dialog.innerHTML='<div class="zoom-tools"><button aria-label="上一张">‹</button><span></span><button aria-label="下一张">›</button><button class="close" aria-label="关闭">关闭</button></div><div class="zoom-stage"><img alt=""></div><p></p>'
  const frame=dialog.querySelector('img'),actions=dialog.querySelectorAll('button')
  const show=(index)=>{
   i=(index+figures.length)%figures.length
   const pic=figures[i]
   frame.className=pic.image==='result-09-00.png'?'turn':''
   frame.src=siteImage(pic.image);frame.alt=pic.caption||p.title
   dialog.querySelector('p').textContent=frame.alt
   dialog.querySelector('span').textContent=(i+1)+' / '+figures.length
  }
  frame.onclick=()=>frame.classList.toggle('full-size')
  actions[0].onclick=()=>show(i-1)
  actions[1].onclick=()=>show(i+1)
  if(figures.length===1)actions[0].hidden=actions[1].hidden=true
  actions[2].onclick=()=>dialog.close()
  dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)}
  dialog.onclick=e=>{if(e.target===dialog||e.target.className==='zoom-stage')dialog.close()}
  dialog.onclose=()=>{dialog.remove();document.body.classList.remove('viewing')}
  show(i);document.body.append(dialog);document.body.classList.add('viewing');dialog.showModal()
 }
 const illustration=i=>{
  const pic=figures[i],b=document.createElement('button'),img=document.createElement('img'),cap=document.createElement('span')
  b.className='study-image';b.onclick=()=>open(i)
  b.setAttribute('aria-label','放大查看 · '+(pic.caption||p.title))
  img.src=siteImage(pic.image);img.alt=pic.caption||p.title
  if(i)img.loading='lazy'
  if(pic.image==='result-09-00.png')img.className='turn'
  cap.textContent=pic.caption||p.title
  b.append(img,cap);return b
 }
 const text=(tag,line)=>{const node=document.createElement(tag);node.textContent=line;box.append(node)}
 for(const line of (p.body||'').split('\n').filter(Boolean))text('p',line)
 if(figures.length)box.append(illustration(0))
 for(const line of (p.detail||'').split('\n').filter(Boolean)){
  if(/^【.+】$/.test(line))text('h3',line.slice(1,-1))
  else text('p',line)
 }
 if(figures.length>1){
  text('h3','研究图示')
  const gallery=document.createElement('div')
  gallery.className='study-gallery'
  for(let i=1;i<figures.length;i++)gallery.append(illustration(i))
  box.append(gallery)
 }
 const linked=(p.related||[]).map(uid=>groups.flatMap(([rows,label])=>rows.filter(o=>o.uid===uid).map(o=>[o,label]))[0]).filter(Boolean)
 if(linked.length){
  text('h3','相关成果')
  const refs=document.createElement('div');refs.className='references'
  for(const [item,label] of linked){
   const link=document.createElement('a'),kind=document.createElement('span')
   link.href=detailURL(item.uid);kind.textContent=label
   link.append(kind,item.title);refs.append(link)
  }
  box.append(refs)
 }
}
// Each entry keeps a shareable URL. Reuse the loaded records for navigation within the site.
const fullList=$('main'),listNav=$('nav').onclick
function visitPage(){
 const route=new URL(location.href)
 document.querySelector('.zoom-view')?.close()
 if(route.pathname.endsWith('/result.html')){
  const detail=document.createElement('main')
  detail.className='wrap'
  document.body.classList.add('standalone')
  $('main').replaceWith(detail)
  showDetail()
 }else{
  if($('main')!==fullList)$('main').replaceWith(fullList)
  document.title=content.settings.title
  document.body.classList.remove('standalone')
  $('nav').onclick=listNav
  const tab=route.searchParams.get('tab')||'home'
  if(tab==='showcase'){
   const i=Number(route.searchParams.get('group'))
   selectGroup([1,2].includes(i)?i:0,false)
  }
  displayTab(tab)
  hovered=false;schedule()
 }
}
function navigate(target){
 if(location.protocol==='file:'){location.href=target;return}
 history.pushState({},'',target)
 visitPage()
 window.scrollTo(0,0)
}
if(location.protocol!=='file:'){
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  const link=event.target.closest('a[href]')
  if(!link||link.target||link.hasAttribute('download'))return
  const path=link.getAttribute('href')
  if(!/^(result\.html\?id=|index\.html\?tab=|\?tab=showcase)/.test(path))return
  event.preventDefault();navigate(path)
 })
 window.addEventListener('popstate',visitPage)
}
if(document.body.classList.contains('standalone'))visitPage()
function showDetail(){
 const id=new URLSearchParams(location.search).get('id')
 const groups=[
  [content.applications,'应用案例','showcase'],[topics,'研究成果','showcase'],
  [projects,'科研项目','projects'],[awards,'科研获奖','honors'],
  [catalog.publications,'论文著作','pubs'],[catalog.patentRecords,'团队专利','honors'],
  [catalog.personalPatents,'个人专利与申请','honors'],[catalog.software,'软件著作权','honors'],
  [news,'团队动态','home']]
 const [rows,label,tab]=groups.find(([rows])=>rows.some(p=>p.uid===id))||[[],'成果详情','home']
 const item=rows.find(p=>p.uid===id),main=$('main')
 clearTimeout(slideTimer)
 for(const btn of $('nav').children)btn.setAttribute('aria-pressed',btn.dataset.tab===tab)
 $('nav').onclick=e=>{
  const b=e.target.closest('button')
  if(b)navigate('index.html?tab='+b.dataset.tab)
 }
 const back='index.html?tab='+tab+(rows===content.applications?'&group='+(item?.section==='试用系统'?2:1):'')
 main.innerHTML='<div class="result-trail"><a href="index.html">首页</a> / <a href="'+back+'">'+label+'</a> / 详情</div>'
 if(!item){main.insertAdjacentHTML('beforeend','<p>该条目已更新或移除。请返回栏目查看最新成果。</p>');return}
 const p=item,title=escapeText(p.title),siblings=rows===content.applications?rows.filter(o=>(o.section==='试用系统')===(p.section==='试用系统')):rows,index=siblings.indexOf(item)
 document.title=p.title+' | '+content.settings.short
 const box=document.createElement('article')
 box.className='result-body'
 const part=(key,value)=>value?'<dt>'+key+'</dt><dd>'+value+'</dd>':''
 const list=(p.people||[]).map(i=>'<a class="name-link" href="'+memberURL(i)+'">'+members[i][0]+'</a>').join('、')
 let meta='',extra=''
 if(rows===catalog.publications){
  meta=part('作者',authorNames(p))+part('出版年份',p.year)+part('期刊或出版社',escapeText(p.journal))+part('类型',p.kind)+part('DOI',p.url.startsWith('https://doi.org/')?escapeText(p.url.slice(16)):'')
  extra=publicationView(p)
 }else if(rows===catalog.patentRecords||rows===catalog.personalPatents){
  meta=part('专利号',escapeText(p.no))+part('公告号',p.number)+part('发明人',p.authors?authorNames(p):'')+part('专利权人',p.unit)+part('状态',p.status)
  extra=patentView(p)
 }else if(rows===projects){
  meta=part('项目类别',p.type)+part('研究期限',p.date)+part('项目编号',p.code)+part('团队成员',projectInfo(p))
 }else if(rows===awards)meta=part('获奖年份',p.year)+part('奖项',p.prize)+part('获奖成员',list)
 else if(rows===catalog.software)meta=part('登记号',p.no)+part('关联成员',list)
 else if(rows===content.applications)meta=part('应用单位',p.partner)+part('应用时间',p.period)+part('系统状态',p.section==='试用系统'?'试用':'')
 else if(p.date)meta=part('时间',p.date)
 box.innerHTML='<div class="result-type">'+(p.section==='试用系统'?'试用系统':label)+'</div><h1>'+title+'</h1>'+(meta?'<dl>'+meta+'</dl>':'')
 if(extra){
  const temp=document.createElement('div');temp.innerHTML=extra
  for(const el of temp.querySelectorAll('.outlets,.stat'))box.append(el)
 }
 renderDetail(box,p,groups)
 const next=siblings[(index+1)%siblings.length]
 box.insertAdjacentHTML('beforeend','<div class="result-foot"><a href="'+back+'">返回'+label+'</a>'+(next!==p?'<div>下一项　'+resultLink(next)+'</div>':'')+'</div>')
 main.append(box)
}
