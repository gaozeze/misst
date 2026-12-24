const {news,scenes,topics}=content
function render(selector,items,template){
  $(selector).innerHTML=items.map(template).join('')
}
render('.members',members,([name,file,role,focus,bio],i)=>`
  <a class="member" href="${memberURL(i)}" aria-label="${name}的个人主页">
  <img src="assets/${file}" alt="${name}">
  <div><h3>${name} <em>${role}</em></h3><strong>${focus}</strong><p>${bio}</p>
  <span class="visit">个人主页　→</span></div></a>`)
render('.portraits',members,([name,file],i)=>`
  <a href="${memberURL(i)}"><img src="assets/${file}" alt="">${name}</a>`)
render('#news',news,({date,title,body:text,image:pic})=>`
  <details><summary><time>${date}</time><span>${title}</span></summary>
  <p>${text}</p>${pic?'<img src="assets/'+pic+'" alt="项目路演">':''}</details>`)
render('#ongoing',projects.filter(p=>p.ongoing),p=>
  `<article><div>${p.type}　·　${p.date}</div><h3>${p.title}</h3><span>${p.code?'项目编号 '+p.code+'　　':''}${projectInfo(p)}</span></article>`)
render('.records',projects,p=>record([p.date,p.title,p.type+(p.code?'　·　'+p.code:'')+'　　'+projectInfo(p)]))
render('.patents',catalog.patentRecords,patentView)
render('.awards',awards,p=>record([p.year,p.title,p.prize]))
render('.topics',topics,({title,body:text,image:file,caption})=>`<article class="topic">
  <div><h3>${title}</h3><p>${text}</p></div>
  <details><summary>${caption}</summary><img loading="lazy" src="assets/${file}" alt="${caption}"></details></article>`)
let scene=0
function cycle(step){
  scene=(scene+step+scenes.length)%scenes.length
  const {image:file,caption}=scenes[scene]
  $('#scene').src='assets/'+file
  $('#scene').alt=caption
  $('figcaption span').textContent=caption
  $('#count').textContent=(scene+1)+' / '+scenes.length
}
$('#next').onclick=()=>cycle(1)
$('#prev').onclick=()=>cycle(-1)
function displayTab(id){
  const tab=document.querySelector('nav [data-tab="'+id+'"]')
  if(!tab)return
  for(const button of $('nav').children)button.setAttribute('aria-pressed',button===tab)
  for(const section of $('main').children)section.hidden=section.id!==id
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
