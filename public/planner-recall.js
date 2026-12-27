var PlannerRecall=(function(){
 var root=document.getElementById('v'),days=new Map(),active,revisions,firstLoad;
 var morningMinutes=10;

 function topics(day,tasks,studiedOnly){
  return tasks.flatMap(function(task){
   if(!['c','q','r','e','g','i'].includes(task.id)||(studiedOnly&&!S.done[task.key]))return [];
   var prefix=task.origin===day?'':String(task.origin);
   var rows=[{id:prefix+task.id,subject:NM[task.id]||'Interview',title:task.rc.h,notes:task.rc.p}];
   if(task.id==='e')rows.push({id:prefix+'english',subject:'English routine',title:'Editorial / Perfection Class',notes:[ENGLISH_ROUTINE]});
   if(task.id==='g')rows.push({id:prefix+'affairs',subject:'Current Affairs',title:'Daily news & banking updates',notes:['Apne notes ya quiz se 3 zaroori facts check karo.']});
   return rows;
  });
 }

 function card(slot,day,tasks){
  var isMorning=slot==='yesterday';
  var title=isMorning?'Kal kya padha?':'Aaj ke topics recall karo';
  var sourceDay=isMorning?day-1:day;
  var rows=sourceDay?topics(sourceDay,tasks,isMorning):[];
  var label=isMorning?'Subah ka recall':'Raat ka recall';
  var heading='<div class="recall-head"><div><p class="eyebrow section-kicker">'+label+'</p><h2 id="recall-'+slot+'">'+title+'</h2></div>';
  if(rows.length)heading+='<span class="pill recall-count" data-recall-count aria-live="polite"></span>';
  heading+='</div>';
  var html='<section class="card recall-card" aria-labelledby="recall-'+slot+'"'+(rows.length?' data-recall-list="'+slot+'"':'')+'>'+heading;
  if(!rows.length)return html+'<p class="sub">'+(sourceDay?'Pichhle din koi study topic complete mark nahi hai.':'Din 1 hai, isliye kal ka recall nahi hai. Aaj ke topics raat ko recall karo.')+'</p></section>';
  html+='<p class="sub recall-steps"><b>'+(isMorning?'Din '+sourceDay+' · '+morningMinutes+' min':'Din '+sourceDay+' · 15 min')+'</b> — Bina notes dekhe har topic ka main rule, fact ya ek example yaad karo. Phir notes se milao aur har topic ko alag tick karo.</p>';
  html+='<ul class="recall-list">';
  rows.forEach(function(topic){
   html+='<li class="recall-topic"><label><input type="checkbox" data-recall-item="'+slot+':'+topic.id+'" disabled><span><small>'+esc(topic.subject)+'</small><b>'+esc(topic.title)+'</b></span></label>';
   html+='<details class="recall-notes"'+(RecallNotes.editing(slot,topic.title)?' open':'')+'><summary>Notes se check karo</summary>'+RecallNotes.html(slot,topic.title,topic.notes)+'</details></li>';
  });
  return html+'</ul><p class="sub recall-status" data-recall-status role="status"></p><button class="btn btn-secondary recall-retry" type="button" data-recall-retry hidden>Dobara load karo</button></section>';
 }

 function draw(state){
  if(state===revisions){PlannerRevisions.draw(state);return;}
  if(state!==active)return;
  root.querySelectorAll('[data-recall-list]').forEach(function(panel){
   var slot=panel.dataset.recallList,items=panel.querySelectorAll('[data-recall-item]'),count=0,saving=false;
   items.forEach(function(input){
    var key=input.dataset.recallItem,pending=active.pending.has(key);
    input.checked=active.pending.get(key)??active.checked.has(key);
    input.disabled=active.status!=='ready';
    if(pending){input.setAttribute('aria-disabled','true');saving=true;}
    else input.removeAttribute('aria-disabled');
    if(input.checked)count++;
   });
   panel.querySelector('[data-recall-count]').textContent=active.status==='ready'?count+' / '+items.length+' recalled':'';
   panel.querySelector('[data-recall-status]').textContent=active.status==='loading'?'Recall ticks load ho rahe hain…':
    active.status==='error'?'Recall ticks load nahi hue.':saving?'Tick save ho raha hai…':active.errors.has(slot)?'Tick save nahi hua. Dobara try karo.':'';
   panel.querySelector('[data-recall-retry]').hidden=active.status!=='error';
  });
 }

 async function load(state,ready){
  state.status='loading';
  draw(state);
  try{
   await ready;
   var response=await fetch(state.url,{headers:state.headers,signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw new Error();
   var items=await response.json();
   if(!Array.isArray(items))throw new Error();
   state.checked=new Set(items);
   state.status='ready';
  }catch{
   state.status='error';
  }
  draw(state);
 }

 function stateFor(start,day){
  var query=new URLSearchParams({start:start,day:day}).toString();
  var state=days.get(query);
  if(state)return state;
  state={url:'/api/planner-recall?'+query,headers:{'X-Study-Owner':owner},query:query,checked:new Set(),pending:new Map(),errors:new Set()};
  days.set(query,state);
  // The first read can establish the guest cookie used by both checklists.
  if(firstLoad)load(state,firstLoad);
  else firstLoad=load(state);
  return state;
 }

 function mount(start,day,hasRevisions){
  active=stateFor(start,day);
  revisions=hasRevisions?stateFor(start,0):null;
  draw(active);
  if(revisions)draw(revisions);
 }

 function clear(){
  days.clear();
  active=null;
  revisions=null;
  firstLoad=null;
 }

 var owner='guest';
 function setOwner(accountId){
  var next=accountId||'guest';
  if(next===owner)return;
  owner=next;
  clear();
 }

 async function importBrowser(accountId){
  var response=await fetch('/api/planner-recall',{method:'POST',headers:{'X-Study-Owner':accountId},signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw new Error();
  var query=active&&new URLSearchParams(active.query);
  var hasRevisions=Boolean(revisions);
  clear();
  if(query)mount(query.get('start'),query.get('day'),hasRevisions);
 }

 root.addEventListener('click',function(event){
  var retry=event.target.closest('[data-recall-retry]');
  if(!retry)return;
  var state=retry.closest('.revision-log')?revisions:active;
  if(state?.status==='error')load(state);
 });

 root.addEventListener('change',async function(event){
  var input=event.target,key=input.dataset.recallItem,state=key?.startsWith('revision:')?revisions:active;
  if(!key||state?.status!=='ready')return;
  if(state.pending.has(key)){draw(state);return;}
  var checked=input.checked,slot=key.split(':')[0];
  state.errors.delete(slot);
  state.pending.set(key,checked);
  draw(state);
  try{
   var response=await fetch(state.url+'&item='+encodeURIComponent(key),{method:checked?'PUT':'DELETE',headers:state.headers,signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw new Error();
   if(checked)state.checked.add(key);
   else state.checked.delete(key);
  }catch{
   state.errors.add(slot);
  }finally{
   state.pending.delete(key);
   draw(state);
  }
 });

 return {card:card,mount:mount,morningMinutes:morningMinutes,setOwner:setOwner,importBrowser:importBrowser};
})();
