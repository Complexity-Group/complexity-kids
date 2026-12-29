// The menu button on small screens
{
const b=document.querySelector(".open"),n=document.querySelector("#menu"),set=on=>{n.classList.toggle("on",on);b.setAttribute("aria-expanded",on);b.textContent=on?"Close":"Menu"};
b.addEventListener("click",()=>set(!n.classList.contains("on")));
n.addEventListener("click",()=>set(false));
addEventListener("keydown",e=>{if(e.key==="Escape"&&n.classList.contains("on")){set(false);b.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest(".top"))set(false)});
}
