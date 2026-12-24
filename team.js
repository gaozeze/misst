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
