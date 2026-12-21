// Navigation configuration: page sections that can activate the site and hero rails.
const SECTION_IDS = ["home", "about", "expertise", "projects", "experience", "contact"];

export function initNavigation() {
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector("#site-nav");
  if(toggle&&nav){
    const setOpen=(open)=>{
      nav.classList.toggle("open",open);
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    };
    toggle.addEventListener("click",()=>setOpen(toggle.getAttribute("aria-expanded")!=="true"));
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setOpen(false)));
    document.addEventListener("keydown",event=>{if(event.key==="Escape")setOpen(false);});
  }

  const links=[...document.querySelectorAll('#site-nav a[href^="#"], .rail-nav a[href^="#"]')];
  const sections=SECTION_IDS.map(id=>document.getElementById(id)).filter(Boolean);
  const setActive=(id)=>{
    links.forEach(link=>{
      const active=link.getAttribute("href")===`#${id}`;
      if(active){link.setAttribute("aria-current","location");}
      else link.removeAttribute("aria-current");
      if(link.closest(".rail-nav"))link.classList.toggle("is-active",active);
    });
  };
  if("IntersectionObserver"in window&&sections.length){
    const ratios=new Map();
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>ratios.set(entry.target.id,entry.isIntersecting?entry.intersectionRatio:0));
      const active=[...ratios.entries()].sort((a,b)=>b[1]-a[1])[0];
      if(active&&active[1]>0)setActive(active[0]);
    },{rootMargin:"-18% 0px -58% 0px",threshold:[0,.1,.25,.45,.65]});
    sections.forEach(section=>observer.observe(section));

    const hero=document.querySelector("#home");
    const rail=document.querySelector(".hero-rail");
    if(hero){
      // Set the initial home state synchronously so the legacy sticky header never flashes above the hero.
      const setHeroState=(active)=>{
        document.body.classList.toggle("hero-active",active);
        rail?.classList.toggle("is-outside-hero",!active);
      };
      const initialRect=hero.getBoundingClientRect();
      setHeroState(initialRect.bottom>0 && initialRect.top<window.innerHeight);
      const heroObserver=new IntersectionObserver(([entry])=>{
        setHeroState(entry.isIntersecting);
      },{threshold:.08});
      heroObserver.observe(hero);
    }
  } else {
    const current=SECTION_IDS.find(id=>location.hash===`#${id}`)||"home";
    setActive(current);
  }
}
