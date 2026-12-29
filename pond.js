// The pond game. Numbers are how many of each are drawn.
{
const $=q=>document.querySelector(q),scene=$("#scene"),START={sun:1,plants:4,bugs:4,frogs:2,fish:3,heron:1};
const NAME={sun:"the sun",plants:"the water plants",bugs:"the bugs",frogs:"the frogs",fish:"the fish",heron:"the heron"};
const SPR={sun:["sun",[[0,0,100]]],plants:["weed",[[4,0,9],[28,0,11],[54,0,9],[84,0,11]]],heron:["heron",[[0,0,100]]],
bugs:["bug",[[4,30,19],[34,4,19],[62,34,19],[36,58,19],[78,4,17],[8,2,16],[80,66,16],[14,72,16],[58,8,14]]],
frogs:["frog",[[2,16,36],[56,28,36],[31,-4,28]]],
fish:["fish",[[4,8,27],[42,34,27],[72,2,25],[14,56,22],[70,56,22]]]};
// From helps to
const LINKS=[["sun","plants"],["plants","bugs"],["plants","fish"],["bugs","frogs"],["bugs","fish"],["frogs","heron"],["fish","heron"]];
const SAY={sun:"Water plants catch sunlight and use it to grow.",plants:"They need the sun. Bugs eat them and hide in them. They also put oxygen in the water for the fish.",bugs:"They nibble the plants. Frogs snap them up from above, and fish gulp them from below.",frogs:"They eat bugs. And the heron would love to eat them.",fish:"They eat bugs, breathe oxygen from the water, and try not to meet the heron.",heron:"The heron stands very still, then grabs a fish or a frog."};
const GONE={
sun:[["No light! The plants can’t make their food.",{plants:1}],["With fewer plants to eat, there are fewer bugs.",{bugs:1}],["Frogs and fish get hungry. So does the heron, and it flies away.",{frogs:1,fish:1,heron:0}]],
plants:[["The bugs lose their food and their hiding places.",{bugs:1}],["The fish get less oxygen, and there are fewer bugs for everyone.",{fish:1,frogs:1}],["There is not much left for the heron. It flies away.",{heron:0}]],
bugs:[["The frogs have nothing to snap up.",{frogs:1}],["The fish are hungry too.",{fish:1}],["Fewer frogs and fish? The heron flies off to look for another pond.",{heron:0}]],
frogs:[["Fewer mouths are snapping at the bugs. More bugs!",{bugs:7}],["The heron can’t find a frog, so it catches more fish.",{fish:1}],["Fish eat bugs too. With fewer fish, there are even more bugs!",{bugs:9}]],
fish:[["Nobody is gulping bugs from below. More bugs!",{bugs:7}],["The heron can’t find a fish, so it catches more frogs.",{frogs:1}],["Frogs eat bugs too. With fewer frogs, there are even more bugs!",{bugs:9}]],
heron:[["Phew! More fish and more frogs stay safe.",{fish:5,frogs:3}],["More fish and frogs eat a lot more bugs.",{bugs:1}],["Uh-oh. Too many mouths, not enough bugs. Now the fish and frogs are hungry.",{fish:2,frogs:1}]]};
let now={...START},pick=null,step=-1;
$("#back").innerHTML='<svg viewBox="0 0 1000 340" preserveAspectRatio="none" aria-hidden="true"><path filter="url(#grain)" fill="#4263d6" d="M6 14C160 -4 300 26 480 14S820 0 996 16V326C700 338 300 320 6 334Z"/><path class="ink" filter="url(#rough)" vector-effect="non-scaling-stroke" d="M0 8C160 -10 300 20 480 8S820 -6 992 10V322C700 332 300 314 0 328Z"/></svg>';
for(const id in SPR){const[a,list]=SPR[id],b=document.createElement("button");b.type="button";b.className="zone";b.id=id;b.innerHTML=list.map(([x,y,w])=>`<span class="s" style="left:${x}%;${id==="plants"?"":`top:${y}%;`}width:${w}%">${art(a)}</span>`).join("")+`<em>${id==="heron"?"heron":id}</em>`;b.addEventListener("click",()=>{if(step>=0)reset();pick=id;draw()});scene.append(b)}
scene.insertAdjacentHTML("beforeend",'<svg id="lines" aria-hidden="true"></svg>');
function reset(){now={...START};step=-1}
function btn(t,cls,fn){const b=document.createElement("button");b.type="button";b.className="btn "+cls;b.textContent=t;b.addEventListener("click",()=>{fn();draw();$("#acts button")?.focus({preventScroll:true})});$("#acts").append(b)}
function draw(){
 const near=pick&&step<0?new Set(LINKS.filter(l=>l.includes(pick)).flat()):null;
 for(const id in SPR){const z=$("#"+id);z.setAttribute("aria-pressed",pick===id);z.classList.toggle("dim",!!near&&!near.has(id));if(id==="sun")z.classList.toggle("dark",!now.sun);else z.querySelectorAll(".s").forEach((s,i)=>s.classList.toggle("off",i>=now[id]))}
 $("#acts").replaceChildren();
 if(!pick){$("#who").textContent="Who lives here?";$("#what").textContent="Tap anyone in the pond to see who they are connected to."}
 else if(step<0){$("#who").textContent=NAME[pick];$("#what").textContent=SAY[pick];btn(pick==="sun"?"What if the sun stopped shining?":`What if ${NAME[pick]} disappeared?`,"",()=>{step=0;now={...START,[pick]:0}})}
 else{const G=GONE[pick];$("#who").textContent=step===0?(pick==="sun"?"The sun stopped shining!":`${NAME[pick][0].toUpperCase()+NAME[pick].slice(1)} ${pick==="heron"?"is":"are"} gone!`):step<4?"And then…":"What do you think?";
  $("#what").textContent=step===0?"What could happen to everyone else? Make a guess first.":step<4?G[step-1][0]:"What might happen next? Nobody can be completely sure. Real ponds are full of surprises.";
  if(step<4)btn(step===0?"See what happens":"Then what?","",()=>{step++;if(step<4)now={...now,...G[step-1][1]}});
  btn(pick==="sun"?"Bring back the sun":`Put ${NAME[pick]} back`,step<4?"plain":"",()=>{reset()})}
 lines(near)}
function lines(near){const s=$("#lines"),R=scene.getBoundingClientRect();s.innerHTML="";if(!near)return;
 const mid=id=>{const r=$("#"+id+" em").getBoundingClientRect();return[r.left-R.left+r.width/2,r.top-R.top+r.height/2]};
 s.innerHTML='<defs><marker id="tip" viewBox="0 0 12 12" refX="9" refY="6" markerUnits="userSpaceOnUse" markerWidth="22" markerHeight="22" orient="auto"><path d="M2 1L10 6L2 11" fill="none" stroke="#1d1d1b" stroke-width="2.4"/></marker></defs>'+LINKS.filter(l=>l.includes(pick)).map(([a,b])=>{const[x,y]=mid(a),[X,Y]=mid(b),cx=(x+X)/2+(Y-y)*.18,cy=(y+Y)/2-(X-x)*.18,t=Math.min(.35,26/Math.hypot(X-x,Y-y)),q=(p,c,P,u)=>(1-u)*(1-u)*p+2*u*(1-u)*c+u*u*P,A=[q(x,cx,X,t),q(y,cy,Y,t)],B=[q(x,cx,X,1-t),q(y,cy,Y,1-t)],M=[2*q(x,cx,X,.5)-(A[0]+B[0])/2,2*q(y,cy,Y,.5)-(A[1]+B[1])/2],d=`M${A}Q${M} ${B}`;return`<path d="${d}" stroke="#eae8e1" stroke-width="9"/><path d="${d}" stroke="#1d1d1b" stroke-width="3.4" stroke-dasharray="3 9" /><path d="${d}" stroke="none" marker-end="url(#tip)"/>`}).join("")}
draw();
const ro=new ResizeObserver(()=>draw());ro.observe(scene);
}
