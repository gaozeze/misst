(async function(){
// Applied to GitHub Pages. A local snapshot remains available when the network is down.
const apiHost='https://whut-misst.ruddyreed128.chatgpt.site'
const knownSlugs=new Set(content.people.map(p=>p.slug))
function cloudPersonURL(slug){
 return knownSlugs.has(slug)?slug+'.html':'zheng-yuanzhou.html?person='+encodeURIComponent(slug)
}
async function loadMISST(){
 const $=s=>document.querySelector(s),params=new URLSearchParams(location.search)
 const member=document.body.dataset.person!==undefined
 const localSlug=member?content.people[Number(document.body.dataset.person)].slug:null
 let revision='seed'
 try{
  const response=await fetch(apiHost+'/public',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(5000)})
  if(!response.ok)throw Error()
  const current=await response.json()
  revision=current.revision
  if(current.data){
   for(const [name,record] of Object.entries({content,catalog,metrics})){
    for(const key of Object.keys(record))delete record[key]
    Object.assign(record,current.data[name])
   }
  }
 }catch{document.documentElement.dataset.offline='true'}
 document.documentElement.dataset.revision=revision
 const {people,settings:s,scenes,applications}=content
 const leader=people[0]
 const paragraphs=(element,text)=>{
  for(const t of text.split('\n').filter(t=>t.trim())){
   const p=document.createElement('p')
   p.textContent=t;element.append(p)
  }
 }
 const brand=$('.titles > :first-child')
 brand.replaceChildren()
 if(s.title.startsWith(s.unit)){
  const unit=document.createElement('span');unit.textContent=s.unit
  brand.append(unit,s.title.slice(s.unit.length))
 }else brand.textContent=s.title
 $('.english').textContent=s.english
 $('.en').textContent=s.short
 $('footer .wrap').textContent=s.title
 if(!member){
  document.title=s.title
  const scene=scenes[0]
  $('#scene').src=siteImage(scene.image)
  $('#scene').alt=scene.caption
  $('figcaption span').textContent=scene.caption
  $('#count').textContent='1 / '+scenes.length
  for(const el of document.querySelectorAll('.about>p'))el.remove()
  const tmp=document.createDocumentFragment();paragraphs(tmp,s.about)
  $('.leader').before(tmp)
  for(const el of document.querySelectorAll('.leader .name-link,.address .name-link'))el.textContent=leader.name
  for(const el of document.querySelectorAll('.photo-link img')){el.src=siteImage(leader.photo);el.alt=leader.name}
  const heading=$('.leader h3')
  heading.nextSibling.textContent=s.leaderText
  $('.address p').textContent=s.title
  for(const el of document.querySelectorAll('.application'))el.remove()
  for(const a of applications){
   const section=document.createElement('article'),title=document.createElement('h3')
   title.textContent=a.title;section.className='application';section.append(title);paragraphs(section,a.body)
   $('#research').append(section)
  }
 }else{
  const id=people.findIndex(p=>p.slug===(params.get('person')||localSlug))
  if(id<0){location.replace('../index.html?tab=team');return}
  document.body.dataset.person=id
  const p=people[id],mail=id?p.email:s.email
  document.title=p.name+' | '+s.short+' · '+s.title
  $('.crumbs span').textContent=p.name
  $('.identity h1').textContent=p.name
  $('.identity img').src=siteImage(p.photo,'../')
  $('.identity img').alt=p.name
  $('.identity .role').textContent=(id?'':'团队负责人 · ')+p.role
  const dl=$('.identity dl');dl.replaceChildren()
  for(const [label,text] of [['所在单位',s.unit],['研究方向',p.focus],['电子邮箱',mail]]){
   if(!text)continue
   const dt=document.createElement('dt'),dd=document.createElement('dd'),value=document.createElement('span')
   dt.textContent=label;value.textContent=text;if(label==='电子邮箱')value.className='mail'
   dd.append(value);dl.append(dt,dd)
  }
  $('.bio').replaceChildren($('.bio h2'));paragraphs($('.bio'),p.bio)
  $('.people-list').replaceChildren()
  people.forEach((other,i)=>{
   const a=document.createElement('a')
   a.href=cloudPersonURL(other.slug);a.textContent=other.name
   if(i===id)a.setAttribute('aria-current','page')
   $('.people-list').append(a)
  })
  const next=people[(id+1)%people.length]
  $('.return a:last-child').href=cloudPersonURL(next.slug)
  $('.return a:last-child').textContent='下一位　'+next.name+' →'
 }
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
await loadMISST();
function escapeText(text){
  return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
function external(url,label){
  return '<a href="'+escapeText(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>'
}
const englishNames=content.people.map(p=>p.english)
function authorNames(p){
  const current=document.body.dataset.person
  const prefix=current===undefined?'':'../'
  return p.authors.split(/([,、;；])/).map(part=>{
    const name=part.trim().replace(/等$/,'').replaceAll('-',' ')
    const id=p.people.find(i=>members[i][0]===name||englishNames[i]===name)
    if(id===undefined)return escapeText(part)
    const label=escapeText(part.trim().replace(/等$/,''))
    const entry=String(id)===current?'<b>'+label+'</b>':
      '<a class="name-link" href="'+prefix+memberURL(id)+'" title="'+members[id][0]+'的个人主页">'+label+'</a>'
    return (part.startsWith(' ')?' ':'')+entry+(part.endsWith('等')?'等':'')
  }).join('')
}
function statistics(p,metric,provider){
  const ref=p.reference
  const count=x=>Number.isInteger(x)?x.toLocaleString('zh-CN'):'—'
  const cite=metric.cited??ref?.count
  const origin=metric.source||provider
  const dataSource=metric.cited!=null?origin:ref?'OpenAlex':''
  const date=metric.cited!=null?metric.date:ref?.date
  const downloadSource=metric.downloads!=null?metric.downloadSource||origin:''
  const note=[downloadSource,dataSource].filter((s,i,a)=>s&&a.indexOf(s)===i).join(' / ')
  const label=(name,n,source,date,more)=>'<div title="'+escapeText(source?source+' '+(date||''):'暂无可核实的数据')+'"><span>'+name+'</span><b>'+count(n)+(more?'+':'')+'</b></div>'
  const sourceText=escapeText(note+(note&&date?' · '+date:''))
  const source=ref&&metric.cited==null?'<a href="'+escapeText(ref.link)+'" target="_blank" rel="noopener noreferrer">'+sourceText+'</a>':sourceText
  return '<div class="stat" lang="zh-CN">'+label('下载量',metric.downloads,downloadSource,metric.date,metric.more)+label('被引量',cite,dataSource,date)+'<small>'+source+'</small></div>'
}
function publicationView(p){
  const china=p.lang==='zh'
  const isArticle=p.kind==='论文'||p.kind==='预印本'
  const provider=china?'知网':'Google Scholar'
  const lookup=china?'https://kns.cnki.net/kns8s/defaultresult/index?kw='+encodeURIComponent(p.title):
    'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"')
  const metric=metrics[p.key]
  const isCnkI=p.url.includes('cnki.net')
  const link=p.url?external(p.publisher||p.url,isCnkI?'知网条目':p.kind==='数据集'?'数据出版页':p.kind==='预印本'?'预印本':'出版方原文'):''
  const numbers=isArticle?statistics(p,metric||{},provider):''
  return `<article class="publication" lang="${p.lang}"><div class="citation">
    <div class="source">${p.year}　${escapeText(p.journal)}${p.kind!=='论文'?'　·　'+p.kind:''}</div>
    <h3>${resultLink(p)}</h3><p>${authorNames(p)}</p>
    <div class="outlets">${link}${p.publisher&&p.url.startsWith('https://doi.org/')?external(p.url,'DOI'):''}${isArticle&&!isCnkI?external(lookup,provider+' 检索'):''}</div>
    </div>${numbers}
    </article>`
}
function patentView(p){
  const us=p.no.startsWith('US')
  const no=p.no.replace(/^ZL/,'')
  const entry=p.official?external(p.official,'官方详情'):us?external('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/'+p.no.replace(/B2$/,'').replace(/[^0-9]/g,''),'美国专利商标局原文'):
    external('https://epub.cnipa.gov.cn/','国家知识产权局检索入口')
  return `<article class="patent">
    <div class="source">${p.no}　·　${p.status}${p.number&&!us?'　·　'+p.number:''}</div>
    <h3>${resultLink(p)}</h3>
    ${p.authors?'<p>发明人　'+authorNames(p)+'</p><p>专利权人　'+p.unit+'</p>':''}
    <div class="outlets">${p.number?external('https://patents.google.com/patent/'+p.number+'/'+(us?'en':'zh'),'Google Patents '+(p.number.endsWith('A')?'申请公开页':'专利详情')):''}
    ${!us?'<button class="copy-id" data-id="'+no+'">复制申请号</button>':''}${entry}</div>
    </article>`
}
document.addEventListener('click',async e=>{
  if(!e.target.matches('.copy-id'))return
  const btn=e.target
  try{
    await navigator.clipboard.writeText(btn.dataset.id)
    btn.textContent='申请号已复制'
  }catch{btn.textContent=btn.dataset.id}
  setTimeout(()=>btn.textContent='复制申请号',2400)
})
function setupLibrary(){
  const list=catalog.publications
  const types=['全部','中文论文','英文论文','专著','预印本','数据集']
  render('.papers',list,publicationView)
  render('.filters',types,(label,i)=>'<button aria-pressed="'+(!i)+'">'+label+'</button>')
  $('#who').innerHTML='<option value="">全部成员</option>'+members.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')
  function filter(){
    const q=$('#paper-search').value.toLowerCase().trim()
    const id=$('#who').value
    const type=$('.filters [aria-pressed=true]').textContent
    let count=0
    list.forEach((p,i)=>{
      const label=p.kind==='论文'?(p.lang==='zh'?'中文':'英文')+'论文':p.kind
      const show=(id===''||p.people.includes(Number(id))) && (type==='全部'||type===label) &&
        [p.title,p.authors,p.journal,p.url,p.year,...p.people.map(n=>members[n][0])].join(' ').toLowerCase().includes(q)
      $('.papers').children[i].hidden=!show
      if(show)count++
    })
    $('#total').textContent='已收录 '+count+' 条'
    $('#empty').hidden=count!==0
  }
  $('.papers').insertAdjacentHTML('afterend','<p id="empty" hidden>当前条件下暂无已核实的条目。</p>')
  $('.filters').onclick=e=>{
    if(!e.target.matches('button'))return
    for(const b of $('.filters').children)b.setAttribute('aria-pressed',b===e.target)
    filter()
  }
  $('#who').onchange=filter
  $('#paper-search').oninput=filter
  filter()
}

function siteImage(file,prefix=''){
 return file.startsWith('web-')?'https://whut-misst.ruddyreed128.chatgpt.site/images/'+file:prefix+'assets/'+file
}
function detailURL(uid){
 return (document.body.dataset.person===undefined?'':'../')+'result.html?id='+encodeURIComponent(uid)
}
function resultLink(item){
 return '<a class="result-title" href="'+detailURL(item.uid)+'">'+escapeText(item.title)+'</a>'
}

const $=sel=>document.querySelector(sel)
const members=content.people.map(p=>[p.name,p.photo,p.role,p.focus,p.summary])
const {awards}=content
// 在研项目仅在郑元洲老师名下展示，保留原始主持或参与身份。
const zheng=content.people.findIndex(p=>p.slug==='zheng-yuanzhou')
const projects=content.projects
  .filter(p=>!p.ongoing||p.leader===zheng||p.participants.includes(zheng))
  .map(p=>p.ongoing?{...p,leader:p.leader===zheng?zheng:'',participants:p.participants.filter(id=>id===zheng)}:p)
function projectInfo(p){
  const ids=[...(p.leader===''?[]:[p.leader]), ...p.participants]
  return ids.map(id=>(id===p.leader?'主持':'参与')+' · <a class="name-link" href="'+memberURL(id)+'">'+members[id][0]+'</a>').join('　')
}
function record([date,title,subtitle]){
  return `<article class="record"><time>${date}</time><div><h3>${title}</h3><p>${subtitle}</p></div></article>`
}
for(const mail of document.querySelectorAll('.mail')){
  mail.innerHTML='<span>'+escapeText(mail.textContent.trim()||content.settings.email)+'</span><button aria-live="polite">复制邮箱</button>'
}
document.addEventListener('click',async e=>{
  if(!e.target.matches('.mail button'))return
  const button=e.target
  const address=button.previousElementSibling
  try{
    await navigator.clipboard.writeText(address.textContent)
    button.textContent='已复制'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(address)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    button.textContent='请手动复制'
  }
  setTimeout(()=>button.textContent='复制邮箱',2000)
})

function memberURL(index){
  const slug=content.people[index].slug
  return 'members/'+(typeof cloudPersonURL==='function'?cloudPersonURL(slug):slug+'.html')
}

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

document.documentElement.dataset.ready="true";
})()