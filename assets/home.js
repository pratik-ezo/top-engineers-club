/* Home page pictures: the before-and-after hero, the four "Why join" rank cards and the seminar faces.
   Faces come from assets/faces.js. Everything here is example art, with no real member data. */
(function(){
'use strict';
const T=window.TECF;if(!T)return;
const face=T.face,GREY=T.GREY_DEF,RC=T.RC;
const $=id=>document.getElementById(id);
const RN={1:'Experts',2:'Seniors',3:'Working engineers',4:'Students'};
const TINT={1:'#FFE3DB',2:'#FFF0C7',3:'#EAE4FF',4:'#D2F3E5'};
const INK='#16181F';
let bi=0;const bob=s=>'<g class="fb" style="animation-delay:'+(-((bi++)%7)*.6).toFixed(1)+'s">'+s+'</g>';

/* ---------- hero: the four-rank network (right) and the lonely engineer (left) ---------- */
function clubNet(W){
 const wide=W>=470,R=wide?25:17,lw=wide?112:50,gap=wide?86:66,top=R+16;
 const ys={1:top,2:top+gap,3:top+gap*2,4:top+gap*3},H=ys[4]+R+14;
 const x0=lw+R+6,x1=W-R-8,counts=wide?{1:3,2:4,3:5,4:6}:{1:2,2:3,3:4,4:5};
 const pos={};
 [1,2,3,4].forEach(k=>{const n=counts[k],full=counts[4],shrink=(full-n)/full*(x1-x0)/2*.9;pos[k]=[];
  for(let i=0;i<n;i++)pos[k].push([x0+shrink+(n===1?(x1-x0)/2-shrink:i*((x1-x0)-2*shrink)/(n-1)),ys[k]])});
 let L='';
 [[1,2],[2,3],[3,4]].forEach(([u,d])=>pos[d].forEach(p=>{pos[u].map(q=>[q,Math.hypot(q[0]-p[0],q[1]-p[1])]).sort((a,b)=>a[1]-b[1]).slice(0,2).forEach(([q])=>L+='<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>')}));
 const yi=Math.floor(counts[3]/2),you=pos[3][yi];
 const near=(k,n)=>pos[k].map(q=>[q,Math.abs(q[0]-you[0])]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(a=>a[0]);
 const hw=wide?5:4;let Hl='';
 near(2,2).concat(near(1,1)).forEach(q=>Hl+='<line x1="'+you[0]+'" y1="'+you[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="#FFC233" stroke-width="'+hw+'" stroke-linecap="round"/>');
 near(4,3).forEach(q=>Hl+='<line x1="'+you[0]+'" y1="'+you[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="#35C78E" stroke-width="'+hw+'" stroke-linecap="round"/>');
 let N='',c=0;
 [1,2,3,4].forEach(k=>pos[k].forEach((p,i)=>{if(k===3&&i===yi)return;N+=bob(face(p[0],p[1],R,k,c++))}));
 const yr=R*1.38,tw=wide?52:44;
 N+='<circle cx="'+you[0]+'" cy="'+you[1]+'" r="'+(yr+9)+'" fill="#fff" opacity=".22"/>'+bob(face(you[0],you[1],yr,3,0))
  +'<rect x="'+(you[0]-tw/2)+'" y="'+(you[1]+yr-6)+'" width="'+tw+'" height="'+(wide?24:20)+'" rx="12" fill="#FFC233" stroke="'+INK+'" stroke-width="2"/><text x="'+you[0]+'" y="'+(you[1]+yr+(wide?11:9))+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="'+(wide?13:11)+'" fill="'+INK+'">You</text>';
 let Tx='';
 [1,2,3,4].forEach(k=>{const y=ys[k];
  if(wide)Tx+='<text x="6" y="'+(y-1)+'" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="15" fill="#fff">Rank '+k+'</text><text x="6" y="'+(y+16)+'" font-family="system-ui,sans-serif" font-size="13" fill="#fff" opacity=".85">'+RN[k]+'</text>';
  else Tx+='<text x="2" y="'+(y+4)+'" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="12.5" fill="#fff">Rank '+k+'</text>'});
 return {h:H,svg:'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="A network of four ranks of engineers. Each member is linked to seniors above and juniors below.">'+L+Hl+N+Tx+'</svg>'};
}
function alone(W){
 const wide=W>=300,H=wide?290:230,R=wide?46:38,cx=W/2,cy=H/2,sp=Math.min(W*.36,wide?138:105),qr=wide?16:13;
 let a='';
 [[-.62,-.42],[0,-.6],[.62,-.42],[-.72,.05],[.72,.05],[-.5,.5],[.5,.5]].forEach(([dx,dy])=>{const x=cx+dx*sp,y=cy+dy*sp;
  a+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="#C9CCD4" stroke-width="2" stroke-dasharray="3 8"/><circle cx="'+x+'" cy="'+y+'" r="'+qr+'" fill="#F3F3F3" stroke="#C9CCD4" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#B0B3BC">?</text>'});
 return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="One engineer on their own, with no one to ask.">'+GREY+a+face(cx,cy,R,3,0,{grey:true,sad:true})+'</svg>';
}
function drawHero(){
 const an=$('heroAlone'),nt=$('heroNet');if(!an||!nt)return;
 const wa=Math.round(an.getBoundingClientRect().width),wn=Math.round(nt.getBoundingClientRect().width);
 if(wa>60&&wa!==an._w){an._w=wa;an.innerHTML=alone(wa)}
 if(wn>120&&wn!==nt._w){nt._w=wn;bi=0;nt.innerHTML=clubNet(wn).svg}
}

/* ---------- why join: one card per rank. Left = the pain, right = who in the network helps ---------- */
const WHY={
 4:{name:'Students',who:'College engineers',fi:2,help:[2,3,2,3],
  pains:["Don't know which path to take","Never seen real work life","CV lost in a big pile","Need pocket money, no skill to sell"],
  sols:["Seniors guide you","Learn from people already working","Get a job referral","Earn while you learn"]},
 3:{name:'Working engineers',who:'Early and mid career',fi:1,help:[2,2,1,4],
  pains:["Stuck in one job","Skills getting old","No senior to ask","Want extra income, no idea how"],
  sols:["Get job alerts","Upskill with seminars and seniors","Ask Rank 2 and Rank 1 members","Teach juniors and earn"]},
 2:{name:'Seniors',who:'Experienced professionals',fi:0,help:[1,3,4,2],
  pains:["Career plateau","Hard to find honest engineers","No time or place to mentor","Network stays inside one company"],
  sols:["Talk to Rank 1 experts","Meet engineers we know","Mentor in your own time","Meet people across companies"]},
 1:{name:'Experts',who:'Retired or very senior',fi:3,help:[4,2,3,4],
  pains:["Knowledge, but no one to pass it to","Feel cut off after work life","Experience not seen outside office","Want to stay useful and earn"],
  sols:["Guide the next generation","Stay connected with engineers","Be known as an expert","Teach and earn"]}
};
const W=326,H=456;
function pain(k){const w=WHY[k],C=[163,222],R=40,cw=156,ch=64,bp=[[6,40],[164,40],[6,382],[164,382]];let sv=GREY;
 bp.forEach(([x,y])=>{const cc=[x+cw/2,y+ch/2],d=Math.hypot(cc[0]-C[0],cc[1]-C[1]),u=[(cc[0]-C[0])/d,(cc[1]-C[1])/d];
  const sx=C[0]+u[0]*(R+10),sy=C[1]+u[1]*(R+10),ex=cc[0]-u[0]*Math.min(cw/2/Math.abs(u[0]||1e-6),ch/2/Math.abs(u[1]||1e-6));
  const ey=cc[1]-u[1]*Math.min(cw/2/Math.abs(u[0]||1e-6),ch/2/Math.abs(u[1]||1e-6));
  [[.34,4],[.5,6],[.66,8]].forEach(([t,r])=>{sv+='<circle cx="'+(sx+(ex-sx)*t).toFixed(1)+'" cy="'+(sy+(ey-sy)*t).toFixed(1)+'" r="'+r+'" fill="#F7F7F7" stroke="#A9ACB6" stroke-width="2"/>'})});
 [[40,150],[290,160],[44,300],[286,296],[163,136],[163,318]].forEach(([x,y])=>sv+='<circle cx="'+x+'" cy="'+y+'" r="13" fill="#F7F7F7" stroke="#C3C6CE" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#B0B3BC">?</text>');
 sv+=face(C[0],C[1],R,k,w.fi,{grey:true,sad:true});
 let h='<em class="tg">The pain</em><svg width="'+W+'" height="'+H+'" aria-hidden="true">'+sv+'</svg>';
 bp.forEach(([x,y],j)=>h+='<div class="bub" style="left:'+x+'px;top:'+y+'px;width:'+cw+'px;height:'+ch+'px">'+w.pains[j]+'</div>');
 return h}
function help(k){const w=WHY[k],C=[163,222],R=40,hx=[84,242],hy=[66,346];
 let rv='<circle cx="'+C[0]+'" cy="'+C[1]+'" r="'+(R+14)+'" fill="#fff" opacity=".55"/>',lab='';
 for(let j=0;j<4;j++){const x=hx[j%2],top=j<2,y=top?hy[0]:hy[1],sy=top?y+78:y-30,ang=Math.atan2(C[1]-sy,C[0]-x),ex=C[0]-Math.cos(ang)*(R+10),ey=C[1]-Math.sin(ang)*(R+10);
  rv+='<line x1="'+x+'" y1="'+sy+'" x2="'+ex.toFixed(1)+'" y2="'+ey.toFixed(1)+'" stroke="'+INK+'" stroke-width="3.5" stroke-linecap="round" marker-end="url(#ah)"/>';
  lab+='<div class="lab" style="left:'+(x-76)+'px;top:'+(y+40)+'px;width:152px">'+w.sols[j]+'</div>'}
 for(let j=0;j<4;j++){const x=hx[j%2],y=j<2?hy[0]:hy[1],hr=w.help[j];
  rv+=bob(face(x,y,27,hr,(k+j*2)%6))+'<rect x="'+(x-22)+'" y="'+(y+19)+'" width="44" height="18" rx="9" fill="'+RC[hr]+'" stroke="'+INK+'" stroke-width="2"/><text x="'+x+'" y="'+(y+32)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="'+INK+'">Rank '+hr+'</text>'}
 rv+=bob(face(C[0],C[1],R+2,k,w.fi))+'<rect x="'+(C[0]-26)+'" y="'+(C[1]+R-6)+'" width="52" height="22" rx="11" fill="#fff" stroke="'+INK+'" stroke-width="2"/><text x="'+C[0]+'" y="'+(C[1]+R+10)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="12" fill="'+INK+'">You</text>';
 return '<em class="tg">In the network</em><svg width="'+W+'" height="'+H+'" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+INK+'"/></marker></defs>'+rv+'</svg>'+lab}
function whyCard(k){const w=WHY[k];
 return '<article class="wc" style="--rc:'+RC[k]+';--tint:'+TINT[k]+'" aria-label="Rank '+k+': '+w.name+'"><div class="wh"><b>Rank '+k+'</b><span>'+w.name+' <i>·</i> '+w.who+'</span></div>'
  +'<div class="wb"><div class="hf hfp"><div class="fitin">'+pain(k)+'</div></div><div class="wd"></div><div class="hf hfh"><div class="fitin">'+help(k)+'</div></div></div></article>'}
function fit(){const ph=innerWidth<700,maxH=Math.max(260,innerHeight-(ph?430:440));
 document.querySelectorAll('.whyN .hf').forEach(h=>{const w=h.clientWidth;if(!w)return;const s=Math.max(.5,Math.min(1.12,w/W,maxH/H)),f=h.firstChild;
 f.style.transform='scale('+s+')';f.style.left=Math.max(0,(w-W*s)/2)+'px';h.style.height=Math.round(H*s)+'px'})}
let wk=4;
function whyTabs(){const t=$('wtabs');if(!t)return;
 t.innerHTML=[4,3,2,1].map(k=>'<button type="button" role="tab" data-k="'+k+'" aria-selected="'+(k===wk)+'" style="--rc:'+RC[k]+'"><b>Rank '+k+'</b><span>'+({4:'Students',3:'Working',2:'Seniors',1:'Experts'})[k]+'</span></button>').join('');
 document.querySelectorAll('.whyN .wc').forEach((c,i)=>c.classList.toggle('on',[4,3,2,1][i]===wk));
 const jn=$('whyJoin');if(jn)jn.hidden=false}
function whyEvents(){const t=$('wtabs');if(!t)return;
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wk=+b.dataset.k;whyTabs();fit()});
 const g=$('wtog');if(g)g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('wgrid').dataset.half=b.dataset.h;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fit()})}

/* ---------- seminar card: a few member faces ---------- */
function semFaces(){const e=$('semFaces');if(!e)return;
 e.innerHTML='<svg width="140" height="36" viewBox="0 0 140 36" aria-hidden="true">'+GREY+face(18,18,16,4,2)+face(52,18,16,3,1)+face(86,18,16,2,0)+face(120,18,16,1,3)+'</svg>'}

function init(){
 const g=$('wgrid');if(g)g.innerHTML=[4,3,2,1].map(whyCard).join('');
 whyTabs();whyEvents();semFaces();drawHero();fit();
 let t;const re=()=>{clearTimeout(t);t=setTimeout(()=>{drawHero();fit()},80)};
 if('ResizeObserver' in window){const ro=new ResizeObserver(re);['heroAlone','heroNet'].forEach(id=>{const e=$(id);if(e)ro.observe(e)});const wg=$('wgrid');if(wg)ro.observe(wg)}
 addEventListener('resize',re);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{drawHero();fit()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
