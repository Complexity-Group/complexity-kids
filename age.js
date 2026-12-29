// The visitor's age group, chosen on the home page, decides which look the site has. It loads in the head, so that a page never shows the wrong look first.
// Visitors who arrive from anywhere else see a plain page that asks for the age group first. Links that end in ?age= skip it.
// The question lies over the page instead of replacing it, so that search engines can still read the page.
// The choice is kept in the visitor's own browser. A link such as index.html?age=9-12 also sets it.
const LOOKS={__proto__:null,"0-5":"crayon","6-8":"badge","9-12":"network","13-18":"poster",adult:"classic"};
{
const root=document.documentElement,group=a=>a==="0-2"||a==="3-5"?"0-5":a,asked=group(new URLSearchParams(location.search).get("age"));let age=null,keeps=true; // 0-2 and 3-5 were separate at first
try{if(LOOKS[asked]){localStorage.setItem("age",asked);
 // The address drops it once it is kept, so that going back to the page does not undo a later choice
 const u=new URL(location.href);u.searchParams.delete("age");try{history.replaceState(null,"",u.href)}catch(e){}}
age=group(localStorage.getItem("age"))}catch(e){keeps=false;age=asked}
// Has the visitor come from another page of this site, or gone back to one or reloaded it, after choosing?
let ask=!LOOKS[asked];
try{const how=performance.getEntriesByType("navigation")[0]?.type,host=u=>new URL(u).hostname.replace(/^www\./,""),went=sessionStorage.getItem("went");sessionStorage.removeItem("went");
 if(LOOKS[asked])sessionStorage.setItem("chose","1");
 if(LOOKS[age]&&(went||(document.referrer&&host(document.referrer)===host(location.href))||(how!=="navigate"&&sessionStorage.getItem("chose"))))ask=false}catch(e){}
if(ask){age=null;root.dataset.ask=""}
addEventListener("click",e=>{const a=e.target.closest?.("a[href]");if(a&&a.origin===location.origin&&!root.hasAttribute("data-ask"))try{sessionStorage.setItem("went","1")}catch(e){}});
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
 const choose=e=>{const b=e.target.closest("[data-age]");if(!b)return;
  const first=root.hasAttribute("data-ask"),url=new URL(location.href);if(!first)url.hash="";
  if(keeps){localStorage.setItem("age",b.dataset.age);url.searchParams.delete("age")}else url.searchParams.set("age",b.dataset.age);
  try{history.replaceState(null,"",url.href)}catch(e){}
  try{sessionStorage.setItem("chose","1")}catch(e){}
  if(first){delete root.dataset.ask;document.querySelector("#first").remove();for(const e of document.body.children)e.inert=false}
  wear(b.dataset.age);carry();neurons();dispatchEvent(new Event("resize"));
  if(first){const m=document.querySelector("#main");m.tabIndex=-1;m.focus({preventScroll:true});
   // An address such as #calendar still leads to its part of the page
   const to=location.hash&&document.getElementById(location.hash.slice(1));to?to.scrollIntoView({behavior:"instant"}):location.hash?dispatchEvent(new Event("hashchange")):scrollTo({top:0,behavior:"instant"})}};
 document.querySelector("#ages")?.addEventListener("click",choose);
 if(ask){document.body.insertAdjacentHTML("afterbegin",'<div id="first" role="dialog" aria-modal="true" aria-labelledby="first-t" tabindex="-1" data-nosnippet><div class="who"><img src="marks/plain.svg" alt="" width="72" height="72"><span>Complexity Kids</span></div><p class="q" id="first-t">For age-tailored viewing, how old is the visitor?</p><div class="pick" role="group" aria-labelledby="first-t">'+Object.keys(LOOKS).map(a=>`<button type="button" data-age="${a}">${a==="adult"?"Adult":a.replace("-","–")}</button>`).join("")+"</div></div>");const f=document.querySelector("#first");f.addEventListener("click",choose);f.focus({preventScroll:true});for(const e of document.body.children)if(e!==f)e.inert=true}});
}
