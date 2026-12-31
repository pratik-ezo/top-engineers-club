/* Mentor plan, on Home (onboarding.html) and Seminars: what a mentor does for the club, speaker slots and introductions.
   Home for mentors (tasks.js) reads DESK. Speaker slots show on Seminars (seminars.html).
   Saved per account: talks tec-talks-<acct>, introductions tec-intro-<acct>.
   1-to-1s given come from meetup.js (tec-give, tec-meet) and courses from earn.js (tec-teach). */
const DESK=MENTOR?{}:null;
if(MENTOR){
const TKEY='tec-talks-'+ACCT,IKEY='tec-intro-'+ACCT,REPLY='We reply on WhatsApp within 2 working days';
let talks=load(TKEY,[]),intros=load(IKEY,[]);
/* a mentor speaks to their own rank and the ranks below */
const SLOTS=SAMPLE.talks.filter(s=>s.aud>=r&&s.d>=TODAY).sort((a,b)=>a.d<b.d?-1:1);
const give=()=>Object.assign({open:false,slots:[],req:{},up:[]},load('tec-give-'+ACCT,{})),meet=()=>Object.assign({offers:{},mentored:[]},load('tec-meet-'+ACCT,{}));
Object.assign(DESK,{give,given:()=>meet().mentored.length,offers:()=>Object.keys(meet().offers).length,
  waiting:()=>{const q=give().req;return (SAMPLE.asks[r]||[]).filter(id=>!q[id]&&byId(id)).map(byId)},
  /* members to guide: your branch first, then the nearest rank */
  mentees:()=>PEOPLE.filter(p=>canGuide(p)&&p.ask).sort((a,b)=>sameBranch(b)-sameBranch(a)||a.rank-b.rank),
  courses:()=>load('tec-teach-'+ACCT,[]),talks:()=>talks,intros:()=>intros,openSlots:()=>SLOTS.filter(s=>!talks.some(t=>t.id===s.id)).length});

/* ---------- speaker slots, on Seminars ---------- */
document.body.insertAdjacentHTML('beforeend','<dialog id="spD" aria-labelledby="spT"><form class="dlg" id="spF" novalidate><button type="button" class="x" data-close aria-label="Close">×</button><h2 id="spT">Take a speaker slot</h2><p class="mute" id="spW"></p>'
 +'<div><label for="spTopic">What will you talk about?</label><input id="spTopic" maxlength="80" placeholder="For example: my first year on a site"><p class="err" id="e-spTopic"></p></div>'
 +'<div><label for="spTake">What will people learn? <span class="mute">(optional)</span></label><textarea id="spTake" rows="3" maxlength="300" placeholder="For example: how to plan a week of site work"></textarea></div>'
 +'<button class="btn b" type="submit">Send to the club team</button><p class="hint">'+REPLY+'.</p></form></dialog>'
 +'<dialog id="inD" aria-labelledby="inT"><form class="dlg" id="inF" novalidate><button type="button" class="x" data-close aria-label="Close">×</button><h2 id="inT">Ask for an introduction</h2><p class="mute">Mentors go first. Tell us who you want to meet, and the club team looks for the right person.</p>'
 +'<div><label for="inKind">Who do you want to meet?</label><select id="inKind"><option>A company that is hiring</option><option>A company that needs a consultant or trainer</option><option>A senior engineer</option></select></div>'
 +'<div><label for="inWho">Which field or company?</label><input id="inWho" maxlength="80" placeholder="For example: an auto parts company in Pune"><p class="err" id="e-inWho"></p></div>'
 +'<div><label for="inWhy">Why do you want to meet them? <span class="mute">(optional)</span></label><textarea id="inWhy" rows="3" maxlength="300" placeholder="For example: I want to run a training for their plant team"></textarea></div>'
 +'<button class="btn b" type="submit">Ask for an introduction</button><p class="hint">'+REPLY+'. We can’t promise that every person will agree to meet.</p>'
 +'<div id="inL"></div></form></dialog>');
let slot=null;
const drawTalks=()=>{const el=$('speak');if(!el)return;el.hidden=false;
  el.innerHTML='<div class="sh"><h2>Speaker slots</h2></div><p class="mute">Comes with your Mentor plan. Pick a date, tell us your topic, and members learn from you.</p><ul class="list">'
   +(SLOTS.map(s=>{const t=talks.find(x=>x.id===s.id);return '<li><span class="dt"><b>'+asDate(s.d).getDate()+'</b>'+asDate(s.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>'+esc(t?t.topic:s.t)+'</b><small>'+esc(s.place)+' · for '+levels(s.aud)+'</small>'+(t?'<em class="state">'+ic('clock')+' Asked. We reply within 2 working days</em>':'')+'</div>'
     +(t?'<button type="button" class="btn sm" data-untalk="'+s.id+'" aria-label="Cancel your talk: '+esc(t.topic)+'">Cancel</button>':'<button type="button" class="btn sm b" data-talk="'+s.id+'" aria-label="Take this slot: '+esc(s.t)+', '+dayF(s.d)+'">Take this slot</button>')+'</li>'}).join('')||'<li class="empty">No open slots right now. New dates come every month.</li>')+'</ul>'};
if($('speak'))$('speak').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.untalk){talks=talks.filter(t=>t.id!==b.dataset.untalk);save(TKEY,talks);drawTalks();HUB.refresh();return toast('Talk cancelled.')}
  slot=SLOTS.find(s=>s.id===b.dataset.talk);if(!slot)return;$('spF').reset();$('e-spTopic').textContent='';$('spW').textContent=slot.t+' · '+dayF(slot.d)+' · '+slot.place;openD($('spD'))});
$('spF').addEventListener('submit',e=>{e.preventDefault();const topic=$('spTopic').value.trim();if(topic.length<4){$('e-spTopic').textContent='Add a short topic, like “My first year on a site”';return $('spTopic').focus()}
  talks=talks.concat([{id:slot.id,topic,take:$('spTake').value.trim(),at:Date.now()}]);save(TKEY,talks);$('spD').close();drawTalks();HUB.refresh();
  noteAdd('mic','Speaker slot asked: '+topic,dayF(slot.d)+' · '+slot.place,'seminars.html'+QS+'#speak');
  done('Sent to the club team','“'+topic+'”, '+dayF(slot.d)+'.',[REPLY,'Once we agree, your talk shows under Upcoming seminars','You can cancel it here any time before that'])});
drawTalks();

/* ---------- introductions ---------- */
const drawIntros=()=>{$('inL').innerHTML=intros.length?'<h3>What you asked for</h3><ul class="list">'+intros.map((x,i)=>'<li><div class="tx"><b>'+esc(x.who)+'</b><small>'+esc(x.kind)+' · asked '+ago(x.at)+'</small></div><button type="button" class="btn sm" data-unin="'+i+'" aria-label="Cancel: '+esc(x.who)+'">Cancel</button></li>').join('')+'</ul>':''};
DESK.askIntro=()=>{$('inF').reset();$('e-inWho').textContent='';drawIntros();openD($('inD'))};
$('inL').addEventListener('click',e=>{const b=e.target.closest('[data-unin]');if(!b)return;intros.splice(+b.dataset.unin,1);save(IKEY,intros);drawIntros();HUB.refresh()});
$('inF').addEventListener('submit',e=>{e.preventDefault();const who=$('inWho').value.trim();if(who.length<3){$('e-inWho').textContent='Tell us the field or company, like “auto parts, Pune”';return $('inWho').focus()}
  intros.unshift({kind:$('inKind').value,who,why:$('inWhy').value.trim(),at:Date.now()});save(IKEY,intros);$('inD').close();HUB.refresh();
  noteAdd('star','Introduction asked: '+who,REPLY+'.','onboarding.html'+QS+'#home');
  done('Request sent','We’ll look for the right person: '+who+'.',[REPLY,'We share your number only when both of you agree'])});
}
