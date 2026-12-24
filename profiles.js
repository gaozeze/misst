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
