// The moving drawing at the top of the home page: pause, hop, and rest while it is out of view
{
const sky=document.querySelector("#sky"),b=document.querySelector("#still"),guy=sky.querySelector(".guy");
const calm=matchMedia("(prefers-reduced-motion:reduce)");
const set=on=>{sky.classList.toggle("paused",on);b.textContent=on?"Play":"Pause"};
b.addEventListener("click",()=>set(!sky.classList.contains("paused")));
if(calm.matches)set(true);
guy.addEventListener("click",()=>{guy.classList.remove("hop");void guy.offsetWidth;guy.classList.add("hop")});
new IntersectionObserver(e=>sky.classList.toggle("away",!e[0].isIntersecting)).observe(sky);
}
