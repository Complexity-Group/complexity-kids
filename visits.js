// The book list is at /books: take .html out of the address bar for visitors who arrive by an old link
if(location.pathname.endsWith("/books.html"))history.replaceState(null,"",location.pathname.slice(0,-5)+location.search+location.hash);

// Counts visits with Google Analytics, with limits that suit a site for children.
// ID is the Measurement ID of this site's own data stream. While it is empty, nothing is loaded or stored.
// Never counted: the typing game, visitors in Europe, browsers that ask not to be tracked across sites
// (Global Privacy Control), and anyone who turned counting off on the page For grown-ups.
{
const ID="G-5L855VW52Y",HOST="complexitykids.org",KEY="visits-off";
let zone="",off=false;
try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
try{off=localStorage.getItem(KEY)==="1"}catch(e){}
// The time zone of the device stands in for the country
const europe=/^(Europe\/|Arctic\/|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|Africa\/Ceuta|Asia\/(Nicosia|Famagusta)|America\/(Cayenne|Guadeloupe|Martinique|Marigot)|Indian\/(Reunion|Mayotte))/.test(zone);
const ready=/^G-[A-Z0-9]+$/.test(ID)&&location.hostname===HOST,may=ready&&!europe&&!navigator.globalPrivacyControl;
if(may&&!off){
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
 // The address goes without what follows the "?", so that a chosen age group is never sent
 gtag("js",new Date());
 gtag("config",ID,{page_location:location.origin+location.pathname,page_referrer:document.referrer.split("?")[0],allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:0});
 const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.append(s);
}
// The switch on the page For grown-ups
const box=document.querySelector("#visits"),say=()=>{const on=may&&!off;
 box.querySelector("p").textContent=on?"Visits from this browser are counted.":"Visits from this browser are not counted.";
 box.querySelector("button").textContent=on?"Stop counting":"Count again";box.querySelector("button").hidden=!may};
if(box&&ready){box.hidden=false;say();box.querySelector("button").addEventListener("click",()=>{off=!off;
 try{off?localStorage.setItem(KEY,"1"):localStorage.removeItem(KEY)}catch(e){}
 if(off)for(const c of document.cookie.split("; ")){const n=c.split("=")[0];if(n.startsWith("_ga"))for(const d of["","; domain="+HOST,"; domain=."+HOST])document.cookie=n+"=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"+d}
 location.reload()})}
}
