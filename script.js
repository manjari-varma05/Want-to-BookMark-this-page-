const abmbtn=document.getElementById('add-bm')
const bml=document.getElementById('bm-list')
const bmni=document.getElementById('bm-name')
const bmurlinp=document.getElementById('bm-url')
document.addEventListener('DOMContentLoaded',loadbm)
abmbtn.addEventListener('click',function(){
  const name=bmni.value.trim()
  const url=bmurlinp.value.trim()
  if(!name||!url){
    alert("Please enter name and url")
    return
  }else{
    if(!url.startsWith('http://')&& !url.startsWith('https://'))
    {
      alert('Please enter a valid url starting with http:// or https://')
    }
    addbm(name,url);
    savebm(name,url);
    bmni.value=''
    bmurlinp.value=''
  }
});

function addbm(name,url){
  const li=document.createElement('li');
  const link=document.createElement('a');
  link.href=url
  link.textContent=name
  link.target='_blank'
  const rembtn=document.createElement('button');
  rembtn.textContent='Remove'
  rembtn.addEventListener('click',function(){
    bml.removeChild(li)
    rembmS(name,url)
  });
  li.appendChild(link)
  li.appendChild(rembtn)
  bml.appendChild(li)

}
function getbm(){
  const bms=localStorage.getItem('bms')
  return bms? JSON.parse(bms):[]
}
function savebm(name,url){
  const bms=getbm()
  bms.push({name,url})
  localStorage.setItem('bms',JSON.stringify(bms))
}

function loadbm(){
  const bms=getbm()
  bms.forEach((bm)=>addbm(bm.name,bm.url))
}
function rembmS(name,url){
   const bms=getbm()
   bms=bms.filter((bm)=>bm.name!==name || bm.url!==url)
   localStorage.setItem('bms',JSON.stringify(bms))
}
