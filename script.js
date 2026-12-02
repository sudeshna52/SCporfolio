// Animated role text
const roleWords = ["Power BI Developer", "Business Intelligence Enthusiast", "Data Storyteller"];
let roleIndex = 0, letterIndex = 0, deleting = false;
const typedRole = document.getElementById("typedRole");
function typeRole(){
  if(!typedRole) return;
  const word = roleWords[roleIndex];
  typedRole.textContent = word.slice(0, letterIndex);
  if(!deleting && letterIndex < word.length){ letterIndex++; setTimeout(typeRole, 85); }
  else if(!deleting){ deleting = true; setTimeout(typeRole, 1300); }
  else if(letterIndex > 0){ letterIndex--; setTimeout(typeRole, 38); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roleWords.length; setTimeout(typeRole, 250); }
}
typeRole();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));

// Project category filters
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const matches = selected === "all" || card.dataset.type === selected;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Draw a gently animated data-network orb on canvas
const canvas = document.getElementById("orbCanvas");
const ctx = canvas.getContext("2d");
let points = [];
function setupCanvas(){
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  points = Array.from({length:62}, (_,i) => {
    const a = Math.random()*Math.PI*2, r = 55 + Math.random()*105;
    return {x:rect.width/2+Math.cos(a)*r,y:rect.height/2+Math.sin(a)*r,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:1.5+Math.random()*2.2,hue:i%3===0?285:(i%3===1?185:195)};
  });
}
function drawOrb(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  ctx.clearRect(0,0,w,h);
  const cx=w/2,cy=h/2;
  const gradient=ctx.createRadialGradient(cx,cy,15,cx,cy,Math.min(w,h)*.43);
  gradient.addColorStop(0,"rgba(90,45,180,.13)");gradient.addColorStop(1,"rgba(0,190,220,0)");
  ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
  points.forEach((p,i)=>{
    p.x+=p.vx;p.y+=p.vy;
    const dx=p.x-cx,dy=p.y-cy;
    if(Math.hypot(dx,dy)>Math.min(w,h)*.39){p.vx-=dx*.00012;p.vy-=dy*.00012;}
    if(p.x<20||p.x>w-20)p.vx*=-1;if(p.y<20||p.y>h-20)p.vy*=-1;
    for(let j=i+1;j<points.length;j++){
      const q=points[j],dist=Math.hypot(p.x-q.x,p.y-q.y);
      if(dist<95){ctx.strokeStyle=`rgba(${p.hue===285?"160,75,255":"0,205,225"},${(1-dist/95)*.48})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
    }
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=p.hue===285?"#c45cff":"#42d6e6";ctx.shadowBlur=10;ctx.shadowColor=ctx.fillStyle;ctx.fill();ctx.shadowBlur=0;
  });
  requestAnimationFrame(drawOrb);
}
setupCanvas(); drawOrb();
window.addEventListener("resize", setupCanvas);

// Contact form: prepare an email in the visitor's mail app (no backend required)
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(data.get("subject"));
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:sudeshnachakraborty8552@gmail.com?subject=${subject}&body=${body}`;
});
