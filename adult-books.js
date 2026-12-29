// The adult version of the books page: figures, search, and charts. The list and shared helpers come from finder.js (TOOLS), which also reads the sheet.
{
const {el,plain,slug,people,decade,span,cover}=TOOLS,$=id=>document.getElementById("a-"+id),FIRST=8,num=s=>parseInt(s,10)||0,last=s=>s.split(" ").pop();
const count=(n,one)=>`${n} ${one}${n===1?"":"s"}`,ages=s=>"Ages "+s.replace("-","–");
const GET={concept:b=>b.ideas,age:b=>b.ages,format:b=>b.format,genre:b=>b.genre,author:people,year:b=>[decade(b)].filter(Boolean)};
const ORDER={age:(a,b)=>num(a)-num(b),author:(a,b)=>last(a).localeCompare(last(b))||a.localeCompare(b),year:(a,b)=>num(b)-num(a)};
const tally=get=>{const n=new Map();for(const b of BOOKS)for(const t of get(b))n.set(t,(n.get(t)||0)+1);return[...n]};
let hits=[],all=false;

const item=b=>{const li=el("li",null,"a-book"),t=el("div"),d=el("dl");
 t.append(el("h3",b.title),el("p",b.by,"a-by"),el("p",[b.publisher,b.year].filter(Boolean).join(" · "),"a-pub"),el("p",b.about,"a-about"));
 for(const[k,v]of[["Concepts",b.ideas.join(", ")],["Ages",span(b.ages)],["Format",b.format.join(", ")],["Genre",b.genre.join(", ")]])if(v)d.append(el("dt",k),el("dd",v));
 t.append(d);li.append(cover(b),t);return li};
const search=()=>{
 const words=plain($("q").value).split(/\s+/).filter(Boolean),on=Object.keys(GET).filter(k=>$(k).value);
 // Nothing is listed until the visitor types a word or picks a filter
 $("results").hidden=!(words.length||on.length);if($("results").hidden)return $("list").replaceChildren();
 hits=BOOKS.filter(b=>{const t=plain([b.title,b.by,b.publisher,b.year,b.about,...b.ideas,...b.ages.map(a=>"Ages "+a),...b.format,...b.genre].join(" "));return words.every(w=>t.includes(w))&&on.every(k=>GET[k](b).includes($(k).value))});
 $("count").textContent=hits.length?hits.length===BOOKS.length?`All ${hits.length} books`:`${count(hits.length,"book")} found`:"No books found";
 $("list").replaceChildren(...(hits.length?(all?hits:hits.slice(0,FIRST)).map(item):[el("li","Try fewer words or clear a filter.")]));
 $("more").hidden=all||hits.length<=FIRST;$("more").textContent=`Show all ${hits.length} books`};
const bars=(id,rows)=>{const max=Math.max(...rows.map(r=>r[1]));$(id).replaceChildren(...rows.map(([t,v])=>{const row=el("div",null,"a-row"),b=el("div",null,"a-b"),i=el("i");i.style.width=`calc((100% - 34px)*${v/max})`;b.append(i,el("em",v));row.append(el("span",t),b);return row}))};

const fill=()=>{
 for(const[k,get]of Object.entries(GET)){const s=$(k),was=s.value,v=tally(get).map(r=>r[0]).sort(ORDER[k]);s.replaceChildren(s.options[0],...v.map(t=>new Option(k==="age"?ages(t):t,t)));s.value=v.includes(was)?was:""}
 const ideas=tally(GET.concept).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])),fiction=BOOKS.filter(b=>b.genre.includes("Fiction")).length,years=BOOKS.map(b=>num(b.year)).filter(Boolean);
 bars("ideas",ideas);bars("ages",tally(GET.age).sort((a,b)=>num(a[0])-num(b[0])).map(([t,v])=>[ages(t),v]));
 $("headline").replaceChildren(el("mark",`${BOOKS.length} children’s ${BOOKS.length===1?"book":"books"}`),` covering ${count(ideas.length,"complexity concept")}`);
 $("kpis").replaceChildren(...[["Books",BOOKS.length,`${fiction} fiction and ${BOOKS.length-fiction} nonfiction`],["Concepts",ideas.length,"used to tag the books"],["Authors",tally(people).length,"with at least one book"],["Most common concept",ideas[0][1],`books tagged “${ideas[0][0]}”`]].map(([l,v,n])=>{const k=el("div");k.append(el("div",l,"a-l"),el("div",v,"a-v"),el("div",n,"a-n"));return k}));
 $("coverage").textContent=`The database lists ${count(BOOKS.length,"book")} in editions published between ${Math.min(...years)} and ${Math.max(...years)}.`;
 $("status").textContent=TOOLS.live?"This page shows the live list from the program’s Google Sheet.":"This page shows the list as of December 26, 2026.";
 search()};

$("form").addEventListener("input",()=>{all=false;search()});
$("form").addEventListener("submit",e=>{e.preventDefault();if(!$("results").hidden)$("results").scrollIntoView()});
$("more").addEventListener("click",()=>{all=true;search();const n=$("list").children[FIRST];n.tabIndex=-1;n.focus({preventScroll:true})});
$("clear").addEventListener("click",()=>{$("form").reset();all=false;search();$("q").focus()});
// The same links as in the other versions: books.html#idea-feedback, #ages-3-5 and #water
const read=()=>{const h=location.hash.slice(1);if(!/^(idea-|ages-|water$)/.test(h))return;
 $("form").reset();if(h==="water")$("q").value=h;else if(h.startsWith("ages-"))$("age").value=h.slice(5);else $("concept").value=[...$("concept").options].map(o=>o.value).find(v=>slug(v)===h.slice(5))||"";
 all=false;search();if(!$("results").hidden)$("results").scrollIntoView()};
addEventListener("hashchange",read);addEventListener("books",fill);fill();read();
}
