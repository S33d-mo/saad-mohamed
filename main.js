
/* =========================
   😈 Legendary Effects Pack
========================= */

// ✍️ Typing Effect
const typingText = "Web Developer obsessed with motion, interaction, and digital storytelling. I design interfaces that feel alive — blending performance, accessibility, and bold visual effects to create memorable user experiences.";
let ti = 0;
const typingEl = document.getElementById("typing");

function typeEffect(){
  if(!typingEl) return;
  if(ti < typingText.length){
    typingEl.textContent += typingText.charAt(ti);
    ti++;
    setTimeout(typeEffect, 60);
  }
}
typeEffect();

// 🕶️ Reveal on Scroll
const revealEls = document.querySelectorAll(".card, .skill, h2");
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0) scale(1)";
    }
  });
},{ threshold: 0.2 });

revealEls.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(30px) scale(0.98)";
  el.style.transition = "0.7s ease";
  revealObserver.observe(el);
});

// 🧲 3D Tilt on Cards (Desktop Only)
const isMobile = /Mobi|Android/i.test(navigator.userAgent);
if(!isMobile){
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y / rect.height) - 0.5) * -10;
      const rotateY = ((x / rect.width) - 0.5) * 10;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
  });
}

// 🌌 Parallax Header
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  const sc = window.scrollY;
  if(header){
    header.style.transform = `translateY(${sc * 0.2}px)`;
  }
});

// ✨ Ripple Effect on Click
document.addEventListener("click", e => {
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  document.body.appendChild(ripple);

  setTimeout(() => ripple.remove(), 700);
});

// 🖱️ Cursor Glow (Desktop Only)
if(!isMobile){
  const cursor = document.querySelector(".cursor");
  if(cursor){
    document.addEventListener("mousemove", e => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
  }
}

// ⚡ Subtle Screen Shake on Big Scroll
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const now = window.scrollY;
  if(Math.abs(now - lastScroll) > 300){
    document.body.style.transform = "translateX(1px)";
    setTimeout(()=> document.body.style.transform = "translateX(0)", 80);
  }
  lastScroll = now;
});

// 🎵 Sound Effect (اختياري – عطّله لو مش عايزه)
// const audio = new Audio("hover.mp3");
// document.querySelectorAll(".card").forEach(c=>{
//   c.addEventListener("mouseenter", ()=> audio.play());
// });
