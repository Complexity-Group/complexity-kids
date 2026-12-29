// The list of books, its search and filters, and the ideas on the books page, for every age group but adults.
// adult-books.js draws the adult version, with the helpers in TOOLS. The event "books" says that the sheet was read.
const TOOLS={live:false};
{
const SHEET="https://docs.google.com/spreadsheets/d/e/2PACX-1vQa4jwN85ZFxUo312YKLjdP7ijcNw96pUTxkiCgNWlrZhAClo6oV7aq5v3XoD4BwH9kJELtM1lslrh5/pub?gid=1676386569&single=true&output=csv";
const FIRST=10,COL=["#4263d6","#f5c02c","#de4431","#2c8c57"];
const $=q=>document.querySelector(q),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const plain=s=>s.toLowerCase().replace(/[’‘]/g,"'"),slug=s=>plain(s).replace(/'/g,"").replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"");
const clean=s=>(s||"").replace(/\s+/g," ").trim(),sortKey=s=>s.replace(/^(The|A|An) /,"");
const people=b=>b.by.split(/\s*&\s*/).filter(a=>a&&!/^(nursery rhyme|traditional|anonymous|unknown)$/i.test(a));
const decade=b=>{const n=parseInt(b.year,10);return!n?"":n<2000?"Before 2000":`${n-n%10}–${n-n%10+9}`};
// Ages that follow each other are joined: 0-2, 3-5 becomes 0–5
const span=a=>{const out=[];for(const[f,t]of a.map(x=>x.split("-").map(Number)).sort((p,q)=>p[0]-q[0])){const l=out.at(-1);l&&f<=l[1]+1?l[1]=Math.max(l[1],t):out.push([f,t])}return out.map(r=>r.join("–")).join(", ")};

const last=s=>s.split(" ").pop(),num=s=>parseInt(s,10)||0;
const FILTERS={age:[b=>b.ages,(a,b)=>num(a)-num(b),s=>"Ages "+s.replace("-","–")],idea:[b=>b.ideas],format:[b=>b.format],genre:[b=>b.genre],author:[people,(a,b)=>last(a).localeCompare(last(b))||a.localeCompare(b)],year:[b=>[decade(b)].filter(Boolean),(a,b)=>num(b)-num(a)]};
const picks=Object.keys(FILTERS);let all=false;

const drawn=b=>{const c=el("div",null,"cover");c.setAttribute("aria-hidden","true");c.style.setProperty("--c",COL[b.title.length%4]+"b0");c.append(el("b",b.title,b.title.length>38?"long":""));return c};
const cover=b=>{if(!b.cover)return drawn(b);
 const i=el("img",null,"real");i.alt=`Cover of ${b.title}`;i.loading="lazy";i.referrerPolicy="no-referrer";
 // A cover that is not saved in covers/ yet comes from the sheet's Google Drive link
 const from=[`covers/${b.cover}.jpg`,`https://drive.google.com/thumbnail?id=${b.cover}&sz=w300`];
 i.addEventListener("error",()=>{from.length?i.src=from.shift():i.replaceWith(drawn(b))});i.src=from.shift();return i};
Object.assign(TOOLS,{el,plain,slug,people,decade,span,cover});
const card=b=>{const li=el("li",null,"book"),t=el("div"),d=el("dl");
 t.append(el("h3",b.title),el("p",b.by,"by"),el("p",[b.publisher,b.year].filter(Boolean).join(", "),"pub"),el("p",b.about,"about"));
 for(const[k,v]of[["Ages",span(b.ages)],["Ideas",b.ideas.join(", ")],["Format",[...b.format,...b.genre].join(", ")]])if(v){const r=el("div");r.append(el("dt",k),el("dd",v));d.append(r)}
 t.append(d);li.append(cover(b),t);return li};

const show=()=>{
 const words=plain($("#q").value).split(/\s+/).filter(Boolean),on=picks.filter(k=>$("#"+k).value);
 const hit=BOOKS.filter(b=>{const t=plain([b.title,b.by,b.publisher,b.year,b.about,...b.ideas,...b.format,...b.genre].join(" "));return words.every(w=>t.includes(w))&&on.every(k=>FILTERS[k][0](b).includes($("#"+k).value))});
 $("#list").replaceChildren(...(all?hit:hit.slice(0,FIRST)).map(card));
 $("#n").textContent=hit.length?`${hit.length} ${hit.length===1?"book":"books"}`:"No books match. Try fewer words, or clear a filter.";
 $("#more").hidden=all||hit.length<=FIRST;$("#more").textContent=`Show all ${hit.length} books`;$("#clear").hidden=!words.length&&!on.length};

// Fills the filters and the counts from the list
const fill=()=>{
 for(const[k,[get,by,label=s=>s]]of Object.entries(FILTERS)){const s=$("#"+k),was=s.value,n=new Map();for(const b of BOOKS)for(const v of get(b))n.set(v,(n.get(v)||0)+1);
  s.replaceChildren(s.options[0],...[...n.keys()].sort(by).map(v=>new Option(k==="author"?v:`${label(v)} (${n.get(v)})`,v)));s.value=n.has(was)?was:""}
 $("#total").textContent=BOOKS.length;
 for(const a of document.querySelectorAll("#seventeen div")){const name=a.querySelector("dt").textContent,n=BOOKS.filter(b=>b.ideas.includes(name)).length;let l=a.querySelector("a");if(!l){l=el("a");l.href="#idea-"+slug(name);a.querySelector("dd").append(el("br"),l)}l.textContent=`${n} ${n===1?"book":"books"}`}
 show()};

// The sheet, as rows of cells that can hold commas and line breaks
const parse=text=>{const rows=[];let row=[],cell="",q=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(q){if(c!=='"')cell+=c;else if(text[i+1]==='"'){cell+='"';i++}else q=false}else if(c==='"')q=true;else if(c===","){row.push(cell);cell=""}else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell=""}else if(c!=="\r")cell+=c}
 if(cell||row.length){row.push(cell);rows.push(row)}
 const head=rows.shift().map(clean);
 return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,clean(r[i])]))).filter(r=>r["Book Title"]).map(r=>{
  const yes=g=>head.filter(h=>h.startsWith(g+":")&&/^(true|yes|1)$/i.test(r[h])).map(h=>h.slice(g.length+1).trim());
  return{title:r["Book Title"],by:r.Author||"",publisher:r.Publisher||"",year:r.Year||"",about:r.Description||"",ideas:yes("Concept"),ages:yes("Audience").map(a=>a.replace(/^Ages /,"")).filter(a=>/^\d+-\d+$/.test(a)),format:yes("Format").map(s=>s[0]+s.slice(1).toLowerCase()),genre:yes("Genre"),cover:((r["Book Cover Link"]||"").match(/\/file\/d\/([\w-]+)/)||[])[1]||""}})
  .sort((a,b)=>sortKey(a.title).localeCompare(sortKey(b.title),"en",{numeric:true}))};

$("#find").addEventListener("input",()=>{all=false;show()});
$("#find").addEventListener("submit",e=>e.preventDefault());
$("#more").addEventListener("click",()=>{all=true;show();const n=$("#list").children[FIRST];n.tabIndex=-1;n.focus({preventScroll:true})});
$("#clear").addEventListener("click",()=>{$("#find").reset();all=false;show();$("#q").focus()});
// books.html#idea-feedback, #ages-3-5 and #water open the list with that choice
const read=()=>{const h=location.hash.slice(1),idea=h.startsWith("idea-"),age=h.startsWith("ages-");if(!idea&&!age&&h!=="water")return;
 $("#find").reset();if(idea)$("#idea").value=[...$("#idea").options].map(o=>o.value).find(v=>slug(v)===h.slice(5))||"";else if(age)$("#age").value=h.slice(5);else $("#q").value="water";all=false;show();$("#books").scrollIntoView()};
addEventListener("hashchange",read);fill();read();

(async()=>{try{const r=await fetch(SHEET,{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8000)});if(!r.ok)return;
 const now=parse(await r.text()),key=l=>JSON.stringify(l.map(b=>Object.values(b)).sort());
 if(!now.length)return;if(key(now)!==key(BOOKS)){BOOKS=now;fill()}TOOLS.live=true;dispatchEvent(new Event("books"))}catch(e){}})(); // Without the sheet, the saved list stays
}
