const $=q=>document.querySelector(q)
const schema={
 settings:['网站设置','title:中文全称 short:缩写 english:英文全称 unit:所在单位 leaderText:负责人职称与资格 email:团队邮箱 about:团队简介:long'],
 people:['团队成员','name:姓名 role:职称或身份 photo:个人照片:image focus:研究方向 summary:名录简介:long bio:个人简介:long service:社会兼职与学术服务:lines career:工作经历:lines teaching:课程教学:lines otherProjects:个人其他项目:lines honors:个人获奖:lines rg:ResearchGate地址 email:公开邮箱 english:英文署名 slug:个人网址标识'],
 projects:['科研项目','title:项目名称 type:项目类型 date:研究期限 code:项目编号 leader:主持人:person participants:参与人:multi ongoing:首页在研项目:check'],
 publications:['论文著作','title:题名:long kind:类型:论文|专著|预印本|数据集 lang:语言:zh|en year:年份:int journal:期刊或出版社 authors:原始作者署名:long people:关联成员:multi url:DOI或原文链接 publisher:出版方页面'],
 patentRecords:['团队专利','no:专利号 title:专利名称:long authors:发明人 unit:专利权人 status:状态 number:公告号 official:官方详情链接 people:关联成员:multi'],
 personalPatents:['个人专利','no:申请号 title:名称:long authors:发明人 unit:权利人 status:状态 number:公告号 official:官方详情链接 people:关联成员:multi'],
 software:['软件著作权','title:名称 no:登记号 people:关联成员:multi'],
 awards:['科研获奖','title:成果名称 year:年份 prize:奖项 people:获奖成员:multi'],
 news:['团队动态','date:日期或分类 title:标题 body:内容:long image:配图:image'],
 topics:['研究方向','title:研究方向 body:内容:long caption:图注 image:配图:image'],
 applications:['成果应用','title:名称 section:分类:工程与培训|试用系统|应用概览 partner:应用单位 period:应用时间 body:内容:long'],
 scenes:['首页轮播','caption:图注 image:照片:image'],
 backups:['历史备份','']
}
const cloudMode=typeof remoteEditor!=='undefined'
const imgSrc=name=>cloudMode?remoteEditor.image(name):'/assets/'+name
const detailed=['publications','patentRecords','personalPatents','software','awards','projects','topics','applications','news']
for(const key of detailed)schema[key][1]+=' detail:详情正文:long cover:详情配图:image captionDetail:配图说明'
let state,active='people',selected=0,dirty=false,busy=false
const create=(tag,text,cls)=>{
 const node=document.createElement(tag)
 if(text!==undefined)node.textContent=text
 if(cls)node.className=cls
 return node
}
const fields=()=>schema[active][1].split(' ').map(s=>s.split(':'))
const data=()=>state.data
function rows(id=active){
 if(id==='backups')return state.backups
 return id==='settings'?[data().content.settings]:data().content[id]??data().catalog[id]
}
function status(s){$('#status').textContent=s}
let timer
function publishing(p){
 clearTimeout(timer)
 state.publish=p
 $('#online').hidden=!p.enabled
 if(p.enabled)$('#online').href=p.url
 $('#save').textContent=p.enabled?'保存并发布':'保存更改'
 $('#retry').hidden=!p.enabled||!['failed','pending'].includes(p.phase)
 $('#retry').disabled=dirty||busy
 $('#status').title=p.message
 if(!dirty&&!busy)status(p.phase==='live'?'已上线 · '+p.version.slice(0,7):
   p.phase==='failed'?'本机已保存 · '+p.message.slice(0,42):p.message)
 if(p.enabled&&['sent','sending'].includes(p.phase)){
  const current=state
  timer=setTimeout(async()=>{
   try{
    const update=await api('publish-status')
    if(current===state)publishing(update)
   }catch{if(!dirty&&!busy)status('连接中断，请刷新查看发布结果')}
  },3000)
 }
}
function change(){
 $('#retry').disabled=true
 dirty=true;$('#save').disabled=busy;status('有未保存的修改')
}
function button(text,fn,cls){
 const el=create('button',text,cls)
 el.onclick=fn
 return el
}
async function api(url,body){
 if(cloudMode)return remoteEditor.api(url,body)
 const res=await fetch('/'+url,body?{method:'POST',headers:{'Content-Type':'application/json','X-Editor':state.token},body:JSON.stringify(body)}:{})
 if(!res.ok)throw new Error((await res.json()).error||'连接中断，请刷新')
 return res.json()
}
function menu(){
 $('#categories').replaceChildren()
 for(const [id,[title]] of Object.entries(schema)){
  const b=button(title,()=>{active=id;selected=0;$('#find').value='';draw()},active===id?'active':'')
  if(id!=='settings')b.append(create('small',rows(id).length))
  $('#categories').append(b)
 }
}
function list(){
 const which=$('#find').value.trim().toLowerCase()
 const view=$('#list')
 view.replaceChildren()
 rows().forEach((r,i)=>{
  if(which&&!JSON.stringify(r).toLowerCase().includes(which))return
  const b=button('',()=>{selected=i;list();editor()},i===selected?'active':'')
  b.append(create('span',typeof r==='string'?r:r.name||r.title||r.caption||'新建条目'))
  const sub=r.role||r.year||r.no||r.date
  if(sub)b.append(create('small',sub))
  view.append(b)
 })
 if(!view.childElementCount)view.append(create('p','暂无匹配记录'))
}
function box(type,attrs={}){
 const input=create('input')
 input.type=type
 Object.assign(input,attrs)
 return input
}
function field(row,[k,label,type='text'],form,after=()=>{}){
 const update=v=>{row[k]=v;after();change();if(['name','title','caption','role','year'].includes(k))list()}
 const members=data().content.people
 if(type==='multi'){
  const line=create('div',undefined,'checks')
  form.append(create('b',label),line)
  members.forEach((p,i)=>{
   const el=create('label'),c=box('checkbox',{checked:row[k].includes(i)})
   c.onchange=()=>update(c.checked?[...row[k],i]:row[k].filter(n=>n!==i))
   el.append(c,p.name);line.append(el)
  })
  return
 }
 const wrap=create('label',label,'field')
 form.append(wrap)
 let el
 if(type==='image'){
  const img=create('img')
  if(row[k]){img.src=imgSrc(row[k]);wrap.append(img)}
  el=box('file',{accept:'image/png,image/jpeg'})
  el.onchange=async()=>{
   const file=el.files[0]
   if(!file)return
   if(file.size>=9*1024*1024){alert('图片请小于 9 MB');return}
   const reader=new FileReader()
   reader.onload=async()=>{
    try{
     const result=await api('image',{data:reader.result.split(',')[1]})
     update(result.file);img.src=imgSrc(result.file);wrap.prepend(img)
    }catch(err){alert(err.message)}
   }
   reader.readAsDataURL(file)
  }
  wrap.append(el)
  if(k==='cover')wrap.append(button('清除配图',e=>{e.preventDefault();el.value='';img.remove();update('')},'remove'))
  return
 }
 if(type==='check'){
  el=box('checkbox',{checked:!!row[k]})
  el.onchange=()=>update(el.checked)
 }else if(type.includes('|')||type==='person'){
  el=create('select')
  if(type==='person'){
   el.add(new Option('未列主持人',''))
   members.forEach((m,i)=>el.add(new Option(m.name,i)))
  }else type.split('|').forEach(v=>el.add(new Option(({zh:'中文',en:'英文'})[v]||v,v)))
  el.value=row[k]??''
  el.onchange=()=>update(type==='person'&&el.value!==''?Number(el.value):el.value)
 }else{
  if(type==='long'||type==='lines'){
   el=create('textarea')
   el.rows=k==='bio'?7:type==='lines'?Math.min(9,Math.max(3,(row[k]||'').split('\n').length)):3
   el.placeholder=type==='lines'?'每项一行，分类和正文可用全角 ｜ 分隔':'可以分段输入'
  }else el=box(type==='int'?'number':'text')
  if(type==='int'){el.min='0';el.step='1'}
  el.value=row[k]??''
  if(k==='slug'){el.readOnly=!row.isNew;el.placeholder='例如 wang-ming，首次保存后固定'}
  el.oninput=()=>update(type==='int'&&el.value!==''?Number(el.value):el.value)
 }
 el.name=k
 wrap.append(el)
}
function editor(){
 $('article').scrollTop=0
 const form=$('#form'),head=$('#heading'),item=rows()[selected]
 const h=create('h1',schema[active][0])
 head.replaceChildren(h);form.replaceChildren()
 if(!item){form.append(create('p','这里暂无记录。'));return}
 if(active==='backups'){
  form.append(create('p','每次保存前会备份全部网站数据。恢复将覆盖当前内容，恢复前也会自动备份。'),button('恢复 '+item,()=>{if(confirm(state.publish.enabled?'恢复并发布此版本，放弃未保存的输入？':'恢复此版本并放弃未保存的输入？'))submit('restore',{backup:item})},'action'))
  return
 }
 if(active==='people'&&!item.isNew){
  const a=create('a','查看个人页');a.href=cloudMode?'../members/zheng-yuanzhou.html?person='+item.slug:'/members/'+item.slug+'.html';a.target='_blank';a.rel='noopener';h.prepend(a)
 }
 if(active==='projects')form.append(create('p','在研项目只展示郑元洲老师，保留主持或参与身份。'))
 for(const f of fields())field(item,f,form)
 if(detailed.includes(active)){
  if(item.uid){
   const link=create('a','查看详情')
   link.href=(cloudMode?'../':'/')+'result.html?id='+encodeURIComponent(item.uid)
   link.target='_blank';link.rel='noopener';h.prepend(link)
  }
  form.append(create('p','在正文中将小标题单独写为【小标题】。配图可以点击放大。'))
  if(item.demo){
   const pic=create('img')
   pic.src=imgSrc(item.demo);form.append(pic,button('移除演示图',()=>{delete item.demo;editor();change()},'remove'))
  }
  if(!item.gallery)item.gallery=[]
  for(const [i,pic] of item.gallery.entries()){
   const panel=create('div')
   panel.append(create('h2','附图 '+(i+1)))
   field(pic,['image','选择图片','image'],panel)
   field(pic,['caption','图片说明'],panel)
   panel.append(button('移除附图',()=>{item.gallery.splice(i,1);editor();change()},'remove'))
   form.append(panel)
  }
  form.append(button('添加附图',()=>{item.gallery.push({image:'',caption:''});editor();change();document.querySelector('#form h2:last-of-type')?.scrollIntoView({block:'center'})},'action'))
 }
 if(active==='publications'){
  const met=data().metrics[item.key]||{}
  form.append(create('h2','下载量与被引量'),create('p','空白表示缺少数据。0 表示确认为零。请填写真实统计来源与采集日期。'))
  if(item.reference)form.append(create('p','独立参考记录　OpenAlex 被引 '+item.reference.count+' 次，采集于 '+item.reference.date+'。'))
  for(const f of ['downloads:下载量:int','more:下载量为下限:check','downloadSource:下载量来源','cited:被引量:int','source:被引量来源','date:统计日期']){
   field(met,f.split(':'),form,()=>{
    for(const k of ['downloads','cited'])if(met[k]==='')delete met[k]
    if(met.downloads==null&&met.cited==null)delete data().metrics[item.key]
    else data().metrics[item.key]=met
   })
  }
 }
 if(!['people','settings'].includes(active)||item.isNew&&selected===rows().length-1){
  form.append(button('删除此条',()=>{
   if(!confirm('从本次编辑中移除该记录？保存后才会生效。'))return
   if(active==='publications')delete data().metrics[item.key]
   rows().splice(selected,1);selected=0;draw();change()
  },'remove'))
 }
}
function draw(){
 menu();list();editor()
 $('#add').hidden=['settings','backups'].includes(active)
}
$('#find').oninput=list
$('#add').onclick=()=>{
 const item={}
 for(const [k,,t=''] of fields())item[k]=t==='multi'?[]:t==='check'?false:t.includes('|')?t.split('|')[0]:''
 if(active==='people')item.isNew=true
 if(detailed.includes(active))item.uid=crypto.randomUUID()
 if(active==='publications'){item.key=crypto.randomUUID();item.year=new Date().getFullYear()}
 if(active==='people'||active==='scenes'){rows().push(item);selected=rows().length-1}
 else{rows().unshift(item);selected=0}
 $('#find').value='';draw();change();$('#form input,#form textarea')?.focus()
}
async function submit(route,body){
 if(busy)return
 busy=true
 clearTimeout(timer)
 $('#retry').disabled=true
 document.querySelector('main').inert=true
 $('#save').disabled=true;status('正在保存…')
 try{
  state=await api(route,{revision:state.revision,...body})
  dirty=false;draw()
 }catch(err){alert(err.message);status('操作未完成，请检查输入或网络');return}
 finally{busy=false;document.querySelector('main').inert=false;$('#save').disabled=!dirty;$('#retry').disabled=dirty}
 publishing(state.publish)
}
$('#retry').onclick=()=>{if(!dirty)submit('publish',{})}
$('#save').onclick=()=>{
 const copy=structuredClone(data())
 for(const m of copy.content.people)delete m.isNew
 submit('save',{data:copy})
}
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}}
function startEditor(res){state=res;draw();publishing(state.publish)}
if(cloudMode)remoteEditor.init(startEditor)
else api('api').then(startEditor).catch(err=>status(err.message))
