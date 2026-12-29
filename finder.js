// Book cards, and the finder on the books page
{
const $=q=>document.querySelector(q),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const slug=s=>s.toLowerCase().replace(/[’']/g,"").replace(/[^a-z]+/g,"-").replace(/^-|-$/g,""),COL=["#4263d6","#f5c02c","#de4431","#2c8c57"];
const span=a=>{const out=[];for(const[f,t]of a.map(x=>x.split("-").map(Number)).sort((p,q)=>p[0]-q[0])){const l=out.at(-1);l&&f<=l[1]+1?l[1]=Math.max(l[1],t):out.push([f,t])}return out.map(r=>r.join("–")).join(", ")};
const card=b=>{const li=el("li",null,"book"),c=el("div",null,"cover"),d=el("details"),i=BOOKS.indexOf(b);c.style.setProperty("--c",COL[(i*7+(i>>2))%4]+"b0");
 c.append(el("b",b.title,b.title.length>38?"long":""),el("span",b.by));d.append(el("summary","Why it’s here"),el("p",b.about),el("p","Ideas: "+b.ideas.join(", ")+"."));
 li.append(c,el("p",`Ages ${span(b.ages)} · ${b.kind.join(", ")} · ${b.year}`),d);return li};
if($("#shelf"))$("#shelf").replaceChildren(...$("#shelf").dataset.titles.split("|").map(t=>card(BOOKS.find(b=>b.title===t))));
if($("#find")){
 const ideas=[...new Set(BOOKS.flatMap(b=>b.ideas))].sort(),sel=$("#idea"),FIRST=12;let age="",all=false;
 for(const i of ideas){const o=el("option",`${i} (${BOOKS.filter(b=>b.ideas.includes(i)).length})`);o.value=i;sel.append(o)}
 const show=()=>{const words=$("#q").value.toLowerCase().replace(/[’‘]/g,"'").split(/\s+/).filter(Boolean),hit=BOOKS.filter(b=>{const t=[b.title,b.by,b.about,...b.ideas].join(" ").toLowerCase().replace(/[’‘]/g,"'");return(!age||b.ages.includes(age))&&(!sel.value||b.ideas.includes(sel.value))&&words.every(w=>t.includes(w))});
  $("#list").replaceChildren(...(all?hit:hit.slice(0,FIRST)).map(card));$("#n").textContent=hit.length?`${hit.length} ${hit.length===1?"book":"books"}`:"No books match. Try another age, or fewer words.";$("#more").hidden=all||hit.length<=FIRST;$("#more").textContent=`Show all ${hit.length} books`;$("#clear").hidden=!age&&!sel.value&&!words.length;
  for(const c of $("#ages").children)c.setAttribute("aria-pressed",c.dataset.age===age)};
 $("#ages").addEventListener("click",e=>{const c=e.target.closest("button");if(c){age=c.dataset.age;all=false;show()}});
 for(const i of["q","idea"])$("#"+i).addEventListener("input",()=>{all=false;show()});
 $("#find").addEventListener("submit",e=>e.preventDefault());
 $("#more").addEventListener("click",()=>{all=true;show();const n=$("#list").children[FIRST];n.tabIndex=-1;n.focus({preventScroll:true})});
 $("#clear").addEventListener("click",()=>{$("#q").value="";sel.value="";age="";all=false;show();$("#q").focus()});
 // books.html#idea-feedback, #ages-3-5 and #water open the finder with that choice
 const read=()=>{const h=location.hash.slice(1);if(h.startsWith("idea-"))sel.value=ideas.find(i=>slug(i)===h.slice(5))||"";else if(h.startsWith("ages-"))age=h.slice(5);else if(h==="water")$("#q").value="water";else return;show()};
 addEventListener("hashchange",read);show();read()}
if($("#seventeen"))for(const a of document.querySelectorAll("#seventeen div")){const n=a.querySelector("dt").textContent,k=BOOKS.filter(b=>b.ideas.includes(n)).length,l=el("a",`${k} books`);l.href="books.html#idea-"+slug(n);if(!k)throw Error(n);a.querySelector("dd").append(document.createElement("br"),l)}
}
