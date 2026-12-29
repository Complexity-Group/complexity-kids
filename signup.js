// Sign-up on the water course page. Each lesson's button opens a list of the lessons, and the choices go into one email.
{
const box=document.querySelector("#sign"),go=box.querySelector("#write"),hint=box.querySelector("#pick"),pad=n=>String(n).padStart(2,"0"),d=new Date(),today=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const lessons=[...document.querySelectorAll(".lessons>li")].map((li,i)=>({n:i+1,day:li.querySelector("time").dateTime,when:li.querySelector("time").textContent,title:li.querySelector("h3").lastChild.textContent,link:li.querySelector(".sign")}));
const write=()=>{const on=lessons.filter(l=>l.box?.checked);
 hint.textContent=on.length?`${on.length} ${on.length===1?"lesson":"lessons"} chosen`:"Choose at least one lesson.";
 go.hidden=!on.length;
 go.href="mailto:info@complexitykids.org?subject="+encodeURIComponent("Water course sign-up")+"&body="+encodeURIComponent(`Please sign us up for:\r\n${on.map(l=>`- Lesson ${l.n}, ${l.when}: ${l.title}`).join("\r\n")}\r\n\r\nParent's name: \r\nNumber of children: \r\nTheir grades: \r\n`)};
for(const l of lessons){
 if(l.day<today){l.link.replaceWith("This lesson has taken place.");continue}
 const label=document.createElement("label"),c=document.createElement("input"),s=document.createElement("span"),b=document.createElement("b");
 c.type="checkbox";b.textContent=`${l.n}. ${l.title}`;s.append(b,l.when);label.append(c,s);box.querySelector("#choose").append(label);l.box=c;
 l.link.addEventListener("click",e=>{e.preventDefault();for(const o of lessons)if(o.box)o.box.checked=o===l;write();box.showModal()});
}
box.querySelector("#choose").addEventListener("change",write);
box.querySelector("#shut").addEventListener("click",()=>box.close());
box.addEventListener("click",e=>{if(e.target===box)box.close()});
}
