// The month calendar and the list beside it on the home page. The adventures are in events.js.
{
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const now=new Date(),thisMonth=now.getFullYear()*12+now.getMonth(),today=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
const num=s=>s.slice(0,4)*12+ +s.slice(5,7)-1; // a month as one number
const name=(m,o={month:"long",year:"numeric"})=>new Date(Math.floor(m/12),m%12,1).toLocaleDateString("en-US",o);
// "February 8 and 22, March 1 and 8"
const list=days=>{const by=new Map();for(const d of days){const m=num(d);by.set(m,[...by.get(m)||[],+d.slice(8)])}return[...by].map(([m,n])=>name(m,{month:"long"})+" "+(n.length>1?n.slice(0,-1).join(", ")+" and "+n.at(-1):n[0])).join(", ")};
// The text for each age group, of which looks.css shows one. LOOKS is in age.js
const words=e=>Object.entries(LOOKS).map(([age,look])=>`<span class="for ${look}">${esc(e.ages?.[age]||e.text)}</span>`).join("");
const color=e=>`--c:var(--${["sun","blue","green","red"].includes(e.color)?e.color:"sun"})`;

const coming=EVENTS.map((e,i)=>{const days=[...e.days||[]].sort();return{...e,id:"adventure-"+(i+1),days,next:days.find(d=>d>=today)||(!days.length&&e.month>=today.slice(0,7)?e.month:"")}})
  .filter(e=>e.next).sort((a,b)=>a.next<b.next?-1:1);
const last=Math.max(thisMonth+11,...coming.map(e=>num(e.days.at(-1)||e.month)));
let shown=coming.length?num(coming[0].next):thisMonth;

$("#coming").innerHTML=coming.map(e=>`<li id="${e.id}" tabindex="-1" style="${color(e)}"><p class="when">${e.days.length?list(e.days.filter(d=>d>=today)):name(num(e.month))+"<span>days not set yet</span>"}</p><h4>${esc(e.title)}</h4>${e.time||e.place?`<p>${esc([e.time,e.place].filter(Boolean).join(", "))}</p>`:""}<p>${words(e)}</p>${e.links?`<div class="acts">${e.links.map(([t,h],i)=>`<a class="btn${i?" plain":""}" href="${esc(h)}">${esc(t)}</a>`).join("")}</div>`:""}</li>`).join("")
  ||"<li><p>We are planning the next adventure. Come back soon.</p></li>";

const draw=()=>{
  const y=Math.floor(shown/12),m=shown%12,first=new Date(y,m,1).getDay(),count=new Date(y,m+1,0).getDate();
  $("#month").textContent=name(shown);
  $("#before").disabled=shown<=thisMonth;$("#after").disabled=shown>=last;
  const all=coming.filter(e=>!e.days.length&&num(e.month)===shown);
  const any=all.length||coming.some(e=>e.days.some(d=>num(d)===shown));
  $("#whole").innerHTML=all.map(e=>`<a class="whole" href="#${e.id}" style="${color(e)}"><i>${art("guy")}</i><span><b>Sometime in ${name(shown,{month:"long"})}</b>${esc(e.title)}</span></a>`).join("")||(any?"":`<p class="none">No adventures in ${name(shown,{month:"long"})} yet.</p>`);
  let rows="";
  for(let c=0;c<first+count;c+=7){
    rows+="<tr>";
    for(let k=c;k<c+7;k++){
      const n=k-first+1;
      if(n<1||n>count){rows+="<td class=\"off\"></td>";continue}
      const d=`${y}-${pad(m+1)}-${pad(n)}`,on=coming.filter(e=>e.days.includes(d));
      rows+=`<td${d===today?' class="now" aria-current="date"':""}><span class="d">${n}</span>${on.map(e=>`<a href="#${e.id}" style="${color(e)}" title="${esc(e.title)}"><span>${esc((e.label||e.title)+(e.label&&e.days.length>1?" "+(e.days.indexOf(d)+1):""))}</span></a>`).join("")}</td>`;
    }
    rows+="</tr>";
  }
  $("#days").innerHTML=rows;
};
$("#before").addEventListener("click",()=>{shown--;draw()});
$("#after").addEventListener("click",()=>{shown++;draw()});
draw();$("#cal").hidden=false;
}
