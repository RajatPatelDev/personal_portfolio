// Featured project strip: cycle through truthful portfolio destinations without autoplay.
export function initHeroShowcase() {
  const strip=document.querySelector(".hero-project-strip");
  if(!strip)return;
  const cards=[...strip.querySelectorAll("[data-featured-project]")];
  const previous=strip.querySelector("[data-project-prev]");
  const next=strip.querySelector("[data-project-next]");
  if(cards.length<2||!previous||!next)return;
  let active=Math.max(0,cards.findIndex(card=>card.classList.contains("is-featured")));
  const render=()=>{
    cards.forEach((card,index)=>{
      const selected=index===active;
      card.classList.toggle("is-featured",selected);
      card.setAttribute("aria-current",selected?"true":"false");
    });
  };
  previous.addEventListener("click",()=>{active=(active-1+cards.length)%cards.length;render();});
  next.addEventListener("click",()=>{active=(active+1)%cards.length;render();});
  render();
}
