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
      // Use the hero's lower edge as a stable hand-off point. IntersectionObserver
      // can oscillate around its threshold during fast scrolls and briefly show both navs.
      let heroActive = true;
      let scheduled = false;
      const updateHeroNavigation = () => {
        const bottom = hero.getBoundingClientRect().bottom;
        const nextActive = heroActive ? bottom > 76 : bottom > 104;
        if (nextActive !== heroActive) {
          heroActive = nextActive;
          document.body.classList.toggle("hero-active", heroActive);
          rail?.classList.toggle("is-outside-hero", !heroActive);
        }
        scheduled = false;
      };
      const onScroll = () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(updateHeroNavigation);
      };
      heroActive = hero.getBoundingClientRect().bottom > 104;
      document.body.classList.toggle("hero-active", heroActive);
      rail?.classList.toggle("is-outside-hero", !heroActive);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }
  } else {
    const current=SECTION_IDS.find(id=>location.hash===`#${id}`)||"home";
    setActive(current);
  }
}
