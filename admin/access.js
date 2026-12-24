const remoteEditor=(()=>{
 const service='https://whut-misst.ruddyreed128.chatgpt.site'
 const el=id=>document.getElementById(id)
 const home=new URL('../',location.href).href
 let password='',timeout,lastActivity=Date.now()
 if(window.top!==window.self){document.body.replaceChildren();throw Error('请直接打开管理页面')}
 const logout=()=>{
  password=''
  clearTimeout(timeout)
  el('password').value=''
  el('reset').reset()
  document.body.classList.add('locked')
  location.reload()
 }
 function active(){
  lastActivity=Date.now()
  clearTimeout(timeout)
  timeout=setTimeout(()=>{if(!busy&&!dirty)logout();else lock()},30*60*1000)
 }
 function lock(){
  clearTimeout(timeout)
  password=''
  el('change').close()
  el('reset').reset()
  document.body.classList.add('locked')
  el('error').textContent='请重新登录，未保存的输入仍在本页。'
 }
 for(const event of ['keydown','pointerdown','input'])document.addEventListener(event,()=>{if(password)active()})
 window.addEventListener('pageshow',e=>{if(e.persisted)lock()})
 window.addEventListener('pagehide',()=>{password='';el('password').value='';el('reset').reset();document.body.classList.add('locked')})
 document.addEventListener('visibilitychange',()=>{if(password&&Date.now()-lastActivity>=1800000)lock()})
 async function api(path,body={}){
  if(!password)throw Error('请先登录')
  let res
  try{
   res=await fetch(service+'/'+path,{method:'POST',redirect:'error',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...body,password}),signal:AbortSignal.timeout(45000)})
  }catch{throw Error('无法连接云端，请检查网络后重试。若刚刚保存，请先确认官网是否已经更新。')}
  const result=await res.json()
  if(!res.ok){
   if(res.status===401&&path!=='login')lock()
   throw Error(result.error||'请求未完成')
  }
  if(result.revision)result.publish={phase:'live',enabled:true,version:result.revision,message:'已同步到团队官网',url:home}
  if(path==='restore'||path==='save')window.openedRevision=result.revision
  return result
 }
 function init(start){
  el('auth').onsubmit=async e=>{
   e.preventDefault()
   el('enter').disabled=true
   password=el('password').value
   el('password').value=''
   el('error').textContent='正在登录…'
   try{
    const result=await api('login')
    if(!dirty)start(result)
    document.body.classList.remove('locked')
    active()
    el('error').textContent=''
    if(result.initial)el('change').showModal()
   }catch(err){password='';el('error').textContent=err.message}
   finally{el('enter').disabled=false}
  }
  el('modify').onclick=()=>el('change').showModal()
  el('cancel').onclick=()=>el('change').close()
  el('change').onclose=()=>{el('reset').reset();el('notice').textContent=''}
  el('reset').onsubmit=async e=>{
   e.preventDefault()
   const next=el('newpass').value
   if(next!==el('repeat').value){el('notice').textContent='两次输入的密码不一致';return}
   el('reset').querySelector('button').disabled=true
   try{await api('password',{next});password=next;el('change').close();status('管理员密码已更新')}
   catch(err){el('notice').textContent=err.message}
   finally{el('reset').querySelector('button').disabled=false}
  }
  el('logout').onclick=()=>{
   if(busy||dirty&&!confirm('放弃未保存的内容并退出？'))return
   dirty=false;logout()
  }
  el('password').focus()
 }
 return {api,init,image:name=>name.startsWith('web-')?service+'/images/'+name:'../assets/'+name}
})()