const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));}const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();






const gallery = document.querySelector(".gallery-viewport");

if (gallery) {
  let animation;

  gallery.addEventListener("mousemove", (event) => {
    const rect = gallery.getBoundingClientRect();
    const position = event.clientX - rect.left;
    const edgeSize = 90;

    cancelAnimationFrame(animation);

    let direction = 0;

    if (position > rect.width - edgeSize) {
      direction = 1;
    } else if (position < edgeSize) {
      direction = -1;
    }

    function scrollGallery() {
      if (direction === 0) return;

      gallery.scrollLeft += direction * 5;

      animation = requestAnimationFrame(scrollGallery);
    }

    if (direction !== 0) {
      scrollGallery();
    }
  });

  gallery.addEventListener("mouseleave", () => {
    cancelAnimationFrame(animation);
  });
}
