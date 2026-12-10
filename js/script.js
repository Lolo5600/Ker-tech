const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));}const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();





const gallery = document.querySelector(".gallery-viewport");

// Activation uniquement sur ordinateur avec une vraie souris
const isDesktop = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (gallery && isDesktop) {

  let direction = 0;
  let animation = null;

  const edgeSize = 90;
  const speed = 5;

  function scrollGallery() {
    if (direction === 0) {
      animation = null;
      return;
    }

    gallery.scrollLeft += direction * speed;
    animation = requestAnimationFrame(scrollGallery);
  }

  gallery.addEventListener("pointermove", (event) => {

    if (event.pointerType !== "mouse") return;

    const rect = gallery.getBoundingClientRect();
    const position = event.clientX - rect.left;

    let newDirection = 0;

    if (position > rect.width - edgeSize) {
      newDirection = 1;
    } 
    else if (position < edgeSize) {
      newDirection = -1;
    }

    direction = newDirection;

    if (direction !== 0 && animation === null) {
      animation = requestAnimationFrame(scrollGallery);
    }

    if (direction === 0 && animation !== null) {
      cancelAnimationFrame(animation);
      animation = null;
    }
  });

  gallery.addEventListener("pointerleave", () => {
    direction = 0;

    if (animation !== null) {
      cancelAnimationFrame(animation);
      animation = null;
    }
  });

  window.addEventListener("blur", () => {
    direction = 0;

    if (animation !== null) {
      cancelAnimationFrame(animation);
      animation = null;
    }
  });
}
