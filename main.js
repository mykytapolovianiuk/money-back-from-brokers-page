document.getElementById('y-ru').textContent=new Date().getFullYear();
(function(){const s=document.getElementById('ru-steps');for(let i=0;i<6;i++){const d=document.createElement('div');d.className='dot'+(i===0?' active':'');s.appendChild(d)}})();

function payload(formEl,lang){
  const fd=new FormData(formEl); const data=Object.fromEntries(fd.entries());
  const p=new URLSearchParams(location.search);
  ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(k=>data[k]=p.get(k)||'');
  data.referer=document.referrer||''; data.page='en'; data.lang=lang; data.ts=new Date().toISOString();
  return data;
}
function toFormData(obj){const fd=new FormData(); for(const [k,v] of Object.entries(obj)) fd.append(k, String(v ?? '')); return fd;}
function postForm(url, dataObj){
  if(!/^https?:\/\//.test(url)) return new Promise(r=>setTimeout(()=>r({ok:true,demo:true}),500));
  return fetch(url, { method:'POST', body: toFormData(dataObj) });
}

const ruForm=document.getElementById('ru-lead'); let ruStep=1; const ruMax=6; const statusRU=document.getElementById('ru-status');
const ZAP_HOOK='https://hooks.zapier.com/hooks/catch/24187476/u6kbmqc/';

function ruShow(s){
  document.querySelectorAll('#ru-lead .q').forEach(q=>q.classList.remove('active'));
  document.querySelector(`#ru-lead .q[data-step="${s}"]`).classList.add('active');
  document.querySelectorAll('#ru-steps .dot').forEach((d,i)=>d.classList.toggle('active',i<s));
}
function ruValid(s){
  const q=document.querySelector(`#ru-lead .q[data-step="${s}"]`);
  for(const el of q.querySelectorAll('[required]')){
    if(el.type==='checkbox'&&!el.checked) return false;
    if(!el.value||el.value.trim()==='') return false;
  } return true;
}

document.getElementById('ru-next').onclick=async()=>{
  statusRU.textContent='';
  if(!ruValid(ruStep)){statusRU.style.color='var(--bad)';statusRU.textContent='Please fill in the required fields';return}
  if(ruStep<ruMax){ruStep++;ruShow(ruStep);return}
  const btn=document.getElementById('ru-next'), back=document.getElementById('ru-back');
  const old=btn.textContent; btn.textContent='Sending…'; btn.disabled=true; back.disabled=true;
  try{
    const r=await postForm(ZAP_HOOK, payload(ruForm,'en'));
    if(!r.ok) throw 0;
    statusRU.style.color='var(--ok)'; statusRU.textContent='Done! We have received your request.';
    ruForm.reset(); ruStep=1; ruShow(ruStep);
  }catch(_){
    statusRU.style.color='var(--bad)'; statusRU.textContent='Submission error. Please try again.';
  }finally{btn.textContent=old; btn.disabled=false; back.disabled=false;}
};
document.getElementById('ru-back').onclick=()=>{statusRU.textContent=''; if(ruStep>1){ruStep--;ruShow(ruStep)}};