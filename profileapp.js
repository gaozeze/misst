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

const person=Number(document.body.dataset.person)
const info=content.people[person]
if(info.rg)$('#research-link').innerHTML=external(info.rg,'ResearchGate 学术主页')
const writings=catalog.publications.filter(item=>item.people.includes(person))
const patents=catalog.patentRecords.filter(item=>item.people.includes(person))
const paperTypes=['论文','预印本']
const papers=writings.filter(p=>paperTypes.includes(p.kind))
function section(title,rows,renderRow,limit=0){
  if(!rows.length)return
  const box=document.createElement('section')
  box.innerHTML='<h2>'+title+'</h2>'
  const boundary=limit||rows.length
  box.insertAdjacentHTML('beforeend',rows.slice(0,boundary).map(renderRow).join(''))
  if(rows.length>boundary){
    const extra=document.createElement('div')
    extra.hidden=true
    extra.innerHTML=rows.slice(boundary).map(renderRow).join('')
    const toggle=document.createElement('button')
    toggle.className='reveal'
    const update=()=>{
      toggle.setAttribute('aria-expanded',String(!extra.hidden))
      toggle.textContent=extra.hidden?'展开其余 '+(rows.length-boundary)+' 项　＋':'收起更多内容　−'
    }
    toggle.onclick=()=>{extra.hidden=!extra.hidden;update()}
    update()
    box.append(toggle,extra)
  }
  $('#achievements').append(box)
}
const row=text=>'<p class="line">'+text+'</p>'
const dated=([when,what])=>'<div class="dated"><time>'+when+'</time><div>'+what+'</div></div>'
const lines=s=>s.split('\n').map(t=>t.trim()).filter(Boolean)
const list=s=>lines(s).map(t=>t.includes('｜')?t.split('｜'):['',t])
section('社会兼职与学术服务',list(info.service),dated)
section('工作经历',list(info.career),dated)
section('课程教学',list(info.teaching),dated)
const own=projects.filter(p=>p.leader===person||p.participants.includes(person))
section('科研项目',[...own,...lines(info.otherProjects)],p=>typeof p==='string'?row(p):record([p.date,resultLink(p),(p.leader===person?'主持':'参与')+'　·　'+p.type+(p.code?'　·　'+p.code:'')]))
section('学术与竞赛获奖',lines(info.honors),row)
section('学术专著',writings.filter(p=>p.kind==='专著'),publicationView)
section('学术论文'+(papers.some(p=>p.kind==='预印本')?'与预印本':''),papers,publicationView,6)
section('研究数据集',writings.filter(p=>p.kind==='数据集'),publicationView)
section('团队专利',patents,patentView,5)
section('个人专利与申请',catalog.personalPatents.filter(p=>p.people.includes(person)),patentView,5)
section('软件著作权',catalog.software.filter(p=>p.people.includes(person)),p=>row(resultLink(p)+'　·　'+p.no))
section('科研获奖',awards.filter(p=>p.people.includes(person)),p=>record([p.year,resultLink(p),p.prize]),5)

document.documentElement.dataset.ready="true";
})()