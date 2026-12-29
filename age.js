// The visitor's age group, chosen on the home page, decides which look the site has. It loads in the head, so that a page never shows the wrong look first.
// The choice is kept in the visitor's own browser. A link such as index.html?age=9-12 also sets it.
const LOOKS={"0-5":"crayon","6-8":"badge","9-12":"network","13-18":"poster",adult:"classic"};
{
const root=document.documentElement,group=a=>a==="0-2"||a==="3-5"?"0-5":a,asked=group(new URLSearchParams(location.search).get("age"));let age=null,keeps=true; // 0-2 and 3-5 were separate at first
try{if(LOOKS[asked]){localStorage.setItem("age",asked);
 // The address drops it once it is kept, so that going back to the page does not undo a later choice
 const u=new URL(location.href);u.searchParams.delete("age");try{history.replaceState(null,"",u.href)}catch(e){}}
age=group(localStorage.getItem("age"))}catch(e){keeps=false;age=asked}
const wear=a=>{age=LOOKS[a]?a:null;root.dataset.look=LOOKS[age]||"crayon";for(const b of document.querySelectorAll("[data-age]"))b.setAttribute("aria-pressed",b.dataset.age===age)};
wear(age);
// Where a browser keeps nothing, the links carry the choice along
const carry=()=>{if(!keeps&&age)for(const a of document.querySelectorAll('a[href*=".html"]')){const u=new URL(a.getAttribute("href"),location.href);if(u.origin===location.origin){u.searchParams.set("age",age);a.href=u.href}}};
const add=(...files)=>files.reduce((p,f)=>p.then(()=>new Promise(r=>{const s=document.createElement("script");s.src=f;s.onload=r;document.body.append(s)})),Promise.resolve());
// The network of terms behind the headline, for adults only
const neurons=()=>{const sky=document.querySelector("#sky");if(!sky||root.dataset.look!=="classic"||document.querySelector("#net"))return;
 sky.insertAdjacentHTML("afterbegin",'<canvas id="net" tabindex="0" role="img" aria-label="Moving network. Complexity science terms, shown as neurons. Use the arrow keys to turn it, or choose a term from the menu."></canvas>');
 sky.insertAdjacentHTML("beforeend",'<div id="groups" role="group" aria-label="View one category of terms"></div><div id="tools" role="group" aria-label="Network controls"><select id="go" aria-label="Choose a term"></select><button type="button" id="way">Find a path</button><button type="button" id="out" aria-label="Zoom out">−</button><button type="button" id="in" aria-label="Zoom in">+</button><button type="button" id="pause">Pause</button><button type="button" id="reset">Reset</button></div><section id="panel" aria-label="Details" hidden></section>');
 add("neurons-terms.js","neurons.js")};
document.addEventListener("DOMContentLoaded",()=>{wear(age);carry();neurons();for(const y of document.querySelectorAll(".year"))y.textContent=new Date().getFullYear();
 document.querySelector("#ages")?.addEventListener("click",e=>{const b=e.target.closest("[data-age]");if(!b)return;
  const url=new URL(location.href);url.hash="";
  if(keeps){localStorage.setItem("age",b.dataset.age);url.searchParams.delete("age")}else url.searchParams.set("age",b.dataset.age);
  try{history.replaceState(null,"",url.href)}catch(e){}
  wear(b.dataset.age);carry();neurons();dispatchEvent(new Event("resize"))})});
}
