const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
const themeToggle=document.getElementById("themeToggle");
const savedTheme=localStorage.getItem("avishek-theme");
if(savedTheme==="light"){document.documentElement.dataset.theme="light";themeToggle.textContent="☾";}
themeToggle.addEventListener("click",()=>{const light=document.documentElement.dataset.theme!=="light";if(light){document.documentElement.dataset.theme="light";themeToggle.textContent="☾";localStorage.setItem("avishek-theme","light");}else{delete document.documentElement.dataset.theme;themeToggle.textContent="☼";localStorage.setItem("avishek-theme","dark");}});
document.getElementById("year").textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
