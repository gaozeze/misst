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
  <div><h3>${resultLink({title,uid})}</h3><p>${text}</p></div>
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
let paused=motion.matches,hovered=false,slideTimer
const rotate=document.createElement('button')
rotate.id='rotate'
$('.controls').prepend(rotate)
function schedule(){
  clearTimeout(slideTimer)
  if(document.body.classList.contains('standalone'))return
  rotate.textContent=paused?'播放':'暂停'
  rotate.setAttribute('aria-label',paused?'开始自动轮播':'暂停自动轮播')
  const stopped=paused||hovered||slideBox.querySelector(':focus-visible')||
     document.hidden||$('#home').hidden||scenes.length<2
  $('figcaption span').setAttribute('aria-live',stopped?'polite':'off')
  if(!stopped)slideTimer=setTimeout(()=>{cycle(1);schedule()},3000)
}
rotate.onclick=()=>{paused=!paused;schedule()}
$('#next').onclick=()=>{cycle(1);schedule()}
$('#prev').onclick=()=>{cycle(-1);schedule()}
slideBox.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
slideBox.addEventListener('pointerleave',()=>{hovered=false;schedule()})
for(const name of ['focusin','focusout'])slideBox.addEventListener(name,()=>queueMicrotask(schedule))
document.addEventListener('visibilitychange',schedule)
motion.addEventListener('change',()=>{paused=motion.matches;schedule()})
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
  history.replaceState({tab:id},'')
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


document.querySelectorAll('.application').forEach((section,i)=>{
 const item=content.applications[i]
 section.querySelector('h3').innerHTML=resultLink(item)
 const a=document.createElement('a')
 a.className='result-more';a.href=detailURL(item.uid);a.textContent='查看成果详情'
 section.append(a)
})
if(document.body.classList.contains('standalone'))showDetail()
function showDetail(){
 const id=new URLSearchParams(location.search).get('id')
 const groups=[
  [content.applications,'成果应用','research'],[topics,'研究方向','research'],
  [projects,'科研项目','projects'],[awards,'科研获奖','honors'],
  [catalog.publications,'论文著作','pubs'],[catalog.patentRecords,'团队专利','honors'],
  [catalog.personalPatents,'个人专利与申请','honors'],[catalog.software,'软件著作权','honors'],
  [news,'团队动态','home']]
 const [rows,label,tab]=groups.find(([rows])=>rows.some(p=>p.uid===id))||[[],'成果详情','home']
 const item=rows.find(p=>p.uid===id),main=$('main')
 clearTimeout(slideTimer)
 document.removeEventListener('visibilitychange',schedule)
 for(const btn of $('nav').children)btn.setAttribute('aria-pressed',btn.dataset.tab===tab)
 $('nav').onclick=e=>{
  const b=e.target.closest('button')
  if(b)location.href='index.html?tab='+b.dataset.tab
 }
 const back='index.html?tab='+tab
 main.innerHTML='<div class="result-trail"><a href="index.html">首页</a> / <a href="'+back+'">'+label+'</a> / 详情</div>'
 if(!item){main.insertAdjacentHTML('beforeend','<p>该条目已更新或移除。请返回栏目查看最新成果。</p>');return}
 const p=item,title=escapeText(p.title),index=rows.indexOf(item)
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
 else if(p.date)meta=part('时间',p.date)
 box.innerHTML='<div class="result-type">'+label+'</div><h1>'+title+'</h1>'+(meta?'<dl>'+meta+'</dl>':'')
 if(extra){
  const temp=document.createElement('div');temp.innerHTML=extra
  for(const el of temp.querySelectorAll('.outlets,.stat'))box.append(el)
 }
 for(const s of [p.body,p.detail])if(s)for(const line of s.split('\n').filter(t=>t.trim())){
  const text=document.createElement('p');text.textContent=line;box.append(text)
 }
 const file=p.cover||p.image
 if(file){
  const figure=document.createElement('div'),pic=document.createElement('img')
  figure.className='result-image'
  pic.src=siteImage(file);pic.alt=p.captionDetail||p.caption||p.title;figure.append(pic)
  const caption=p.cover?p.captionDetail:p.caption
  if(caption)figure.append(document.createTextNode(caption))
  box.append(figure)
 }
 const next=rows[(index+1)%rows.length]
 box.insertAdjacentHTML('beforeend','<div class="result-foot"><a href="'+back+'">返回'+label+'</a>'+(next!==p?'<div>下一项　'+resultLink(next)+'</div>':'')+'</div>')
 main.append(box)
}
