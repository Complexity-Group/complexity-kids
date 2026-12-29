// The network at the top of the home page for ages 9 to 12. Pull on one circle and the ones it is connected to follow.
{
const box=document.querySelector("#web"),NS="http://www.w3.org/2000/svg",C={b:"#4263d6",r:"#de4431",g:"#2c8c57",y:"#f5c02c",w:"#fff"};
// name, color, and place on a wide and on a tall screen, from 0 to 1
const N=[["sun","y",.1,.2,.15,.53],["rain","b",.27,.12,.45,.51],["river","b",.13,.48,.3,.65],["ocean","b",.06,.82,.13,.9],["forest","g",.24,.7,.36,.78],["soil","g",.44,.92,.34,.93],["bees","y",.62,.92,.6,.79],["farms","g",.77,.86,.6,.93],["food","r",.89,.62,.86,.88],["people","r",.9,.32,.84,.75],["cities","r",.75,.12,.86,.62],["weather","b",.5,.07,.79,.5]].map(([name,c,x,y,tx,ty])=>({name,c,x,y,tx,ty}));
const E=[["sun","rain"],["sun","ocean"],["rain","river"],["river","ocean"],["rain","weather"],["ocean","soil"],["river","forest"],["forest","soil"],["soil","bees"],["bees","farms"],["bees","food"],["farms","food"],["food","people"],["people","cities"],["cities","weather"]].map(e=>e.map(n=>N.find(o=>o.name===n)));
const make=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const svg=make("svg",{},box);let w=0,h=0,held=null,busy=0;
for(const e of E)e.line=make("line",{},svg);
for(const n of N){n.g=make("g",{},svg);make("circle",{fill:C[n.c]},n.g);make("text",{fill:n.c==="y"?"#1d1d1b":"#fff"},n.g).textContent=n.name;
 n.g.addEventListener("pointerdown",e=>{held=n;n.g.setPointerCapture(e.pointerId);light(n);run()});
 n.g.addEventListener("pointermove",e=>{if(held!==n)return;const r=svg.getBoundingClientRect();n.px=Math.min(w-n.r,Math.max(n.r,e.clientX-r.left));n.py=Math.min(h-n.r,Math.max(n.r,e.clientY-r.top));n.vx=n.vy=0;run()});
 for(const s of["pointerup","pointercancel"])n.g.addEventListener(s,()=>{held=null;light(null);run()});
 n.g.addEventListener("pointerenter",()=>{if(!held)light(n)});n.g.addEventListener("pointerleave",()=>{if(!held)light(null)})}
const near=(a,b)=>a===b||E.some(e=>e.includes(a)&&e.includes(b));
const light=n=>{svg.classList.toggle("lit",!!n);for(const o of N)o.g.classList.toggle("on",!!n&&near(n,o));for(const e of E)e.line.classList.toggle("on",e.includes(n))};
const put=()=>{for(const n of N)n.g.setAttribute("transform",`translate(${n.px.toFixed(1)} ${n.py.toFixed(1)})`);for(const{line,0:a,1:b}of E){line.setAttribute("x1",a.px);line.setAttribute("y1",a.py);line.setAttribute("x2",b.px);line.setAttribute("y2",b.py)}};
// Each circle is tied to its own place and, more loosely, to its neighbors
const step=()=>{let move=0;
 for(const e of E){const[a,b]=e,dx=b.px-a.px-e.dx,dy=b.py-a.py-e.dy;if(a!==held){a.vx+=dx*.035;a.vy+=dy*.035}if(b!==held){b.vx-=dx*.035;b.vy-=dy*.035}}
 for(const n of N)if(n!==held){n.vx=(n.vx+(n.hx-n.px)*.02)*.86;n.vy=(n.vy+(n.hy-n.py)*.02)*.86;n.px+=n.vx;n.py+=n.vy;move+=Math.abs(n.vx)+Math.abs(n.vy)}
 put();busy=held||move>.3?requestAnimationFrame(step):0};
const run=()=>{if(!busy)busy=requestAnimationFrame(step)};
const size=()=>{const r=box.getBoundingClientRect();if(!r.width||r.width===w&&r.height===h)return;w=r.width;h=r.height;const tall=w<760,R=tall?33:Math.min(56,w*.038);svg.setAttribute("viewBox",`0 0 ${w} ${h}`);
 for(const n of N){n.r=R;n.hx=n.px=Math.max(R+4,Math.min(w-R-4,(tall?n.tx:n.x)*w));n.hy=n.py=Math.max(R+4,Math.min(h-R-4,tall?h-405+(n.ty-.5)*860:n.y*h));n.vx=n.vy=0;n.g.firstChild.setAttribute("r",R)}
 svg.style.setProperty("--f",`${R*.41}px`);for(const e of E){e.dx=e[1].hx-e[0].hx;e.dy=e[1].hy-e[0].hy}put()};
new ResizeObserver(size).observe(box);size();
}
