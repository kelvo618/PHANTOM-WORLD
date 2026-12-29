const modules = [
  {id:"social",name:"PHANTOM SOCIAL",icon:"◎",desc:"A home for your people, ideas and moments.",detail:"Connect with people, build communities and share what matters.",features:["Member profiles","Posts, photos and comments","Groups and communities","Likes, shares and notifications"]},
  {id:"ai",name:"PHANTOM AI",icon:"✳",desc:"An intelligent space for ideas and discovery.",detail:"A future-ready AI workspace for research, writing and everyday problem-solving.",features:["AI conversations","Research assistant","Writing and brainstorming","Document and image analysis"]},
  {id:"arena",name:"PHANTOM ARENA",icon:"⌁",desc:"Competition begins beyond this point.",detail:"A gaming hub for players, challenges and competitive events.",features:["Game library","Player profiles","Tournaments and brackets","Leaderboards"]},
  {id:"market",name:"PHANTOM MARKET",icon:"◇",desc:"Discover products, creators and digital goods.",detail:"A marketplace concept connecting buyers, sellers and digital creators.",features:["Product discovery","Seller storefronts","Shopping cart and orders","Digital products"]},
  {id:"studio",name:"PHANTOM STUDIO",icon:"▧",desc:"Bring your creative ideas to life.",detail:"A creative workspace for building visual identities and content.",features:["Design workspace","Brand and logo tools","Poster and social content","Creative project library"]},
  {id:"vault",name:"PHANTOM VAULT",icon:"▣",desc:"Your personal space for important things.",detail:"A private area for organising personal notes and files. Secure cloud storage will require backend setup.",features:["Private notes","Document organisation","Personal file library","Account privacy controls"]},
  {id:"connect",name:"PHANTOM CONNECT",icon:"⌘",desc:"Keep your conversations moving.",detail:"A communication centre designed for messaging and real-time connection.",features:["Direct messaging","Group conversations","Voice notes","Voice and video calling"]}
];
const $ = s => document.querySelector(s);
const intro=$("#intro"), app=$("#app"), toast=$("#toast");
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function enter(){intro.classList.add("hidden");app.classList.remove("hidden");localStorage.setItem("pw-entered","yes")}
$("#enterBtn").addEventListener("click",enter);
if(localStorage.getItem("pw-entered")==="yes"){intro.classList.add("hidden");app.classList.remove("hidden")}
$("#year").textContent=new Date().getFullYear();
$("#moduleGrid").innerHTML=modules.map(m=>`<article class="module-card" data-open="${m.id}"><span class="card-arrow">↗</span><div class="module-icon">${m.icon}</div><h4>${m.name}</h4><p>${m.desc}</p></article>`).join("");
function showView(id){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active-view"));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===id));
  $("#sidebar").classList.remove("open");
  if(id==="overview"){$("#overviewView").classList.add("active-view");$("#currentSection").textContent="OVERVIEW"}
  else if(id==="settings"){$("#settingsView").classList.add("active-view");$("#currentSection").textContent="CONTROL CENTRE"}
  else{
    const m=modules.find(x=>x.id===id);if(!m)return;
    $("#moduleView").classList.add("active-view");$("#currentSection").textContent=m.name;
    $("#moduleEyebrow").textContent="PHANTOM DIVISION / "+String(modules.indexOf(m)+1).padStart(2,"0");
    $("#moduleTitle").textContent=m.name;$("#moduleDescription").textContent=m.detail;
    $("#moduleWorkspace").innerHTML=`<h3 class="workspace-title">${m.name} // WORKSPACE</h3><p class="workspace-copy">${m.detail}</p><div class="feature-list">${m.features.map(f=>`<div class="feature">${f}</div>`).join("")}</div><div class="demo-note"><b>FOUNDATION PREVIEW:</b> This division's interface is in place. Its live services—such as accounts, posts, AI responses, payments, cloud files and real-time calls—must be connected to secure backend services before public launch.</div>`;
  }
}
$("#mainNav").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)showView(b.dataset.view)});
document.addEventListener("click",e=>{const card=e.target.closest("[data-open]");if(card)showView(card.dataset.open);const jump=e.target.closest("[data-jump]");if(jump)showView(jump.dataset.jump)});
$("#settingsBtn").addEventListener("click",()=>showView("settings"));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#searchBtn").addEventListener("click",()=>notify("Universe search is planned for the next build."));
$("#noticeBtn").addEventListener("click",()=>notify("You're all caught up."));
$("#profileBtn").addEventListener("click",()=>notify("PHANTOM ID account sign-in will be connected in the next build."));
const savedName=localStorage.getItem("pw-name")||"Guest";
$("#profileName").textContent=savedName;$("#displayNameInput").value=savedName==="Guest"?"":savedName;
const accent=localStorage.getItem("pw-accent")||"blue";$("#accentSelect").value=accent;if(accent!=="blue")document.body.classList.add("accent-"+accent);
$("#saveSettings").addEventListener("click",()=>{const name=$("#displayNameInput").value.trim()||"Guest";const colour=$("#accentSelect").value;localStorage.setItem("pw-name",name);localStorage.setItem("pw-accent",colour);$("#profileName").textContent=name;document.body.classList.remove("accent-ice","accent-violet");if(colour!=="blue")document.body.classList.add("accent-"+colour);notify("Preferences saved on this device.")});
