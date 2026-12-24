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
