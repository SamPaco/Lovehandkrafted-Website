const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* User-draggable, looping creation galleries with a 2-second resume delay */
document.querySelectorAll(".creation-marquee").forEach((gallery) => {
  const track = gallery.querySelector(".creation-track");
  if (!track || !track.children.length) return;
  const originalItems = Array.from(track.children);
  originalItems.forEach((item) => track.appendChild(item.cloneNode(true)));
  const direction = gallery.dataset.direction === "left" ? 1 : -1;
  let pausedUntil = 0;
  let lastTime = 0;
  let dragging = false;
  let pointerStart = 0;
  let scrollStart = 0;
  let moved = false;
  const speed = 22;
  const halfWidth = () => track.scrollWidth / 2;
  const normalize = () => {
    const half = halfWidth();
    if (half <= 0) return;
    if (direction < 0 && gallery.scrollLeft <= 0) gallery.scrollLeft += half;
    if (direction > 0 && gallery.scrollLeft >= half) gallery.scrollLeft -= half;
  };
  if (direction < 0) gallery.scrollLeft = halfWidth();
  const pause = () => { pausedUntil = performance.now() + 2000; };
  gallery.addEventListener("pointerdown", (event) => {
    dragging = true;
    moved = false;
    pointerStart = event.clientX;
    scrollStart = gallery.scrollLeft;
    gallery.classList.add("is-dragging");
    pause();
  });
  window.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const delta = event.clientX - pointerStart;
    if (Math.abs(delta) > 4) moved = true;
    gallery.scrollLeft = scrollStart - delta;
    pause();
  });
  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    gallery.classList.remove("is-dragging");
    pause();
  });
  gallery.addEventListener("pointercancel", () => {
    dragging = false;
    gallery.classList.remove("is-dragging");
    pause();
  });
  gallery.addEventListener("click", (event) => {
    if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; }
  }, true);
  gallery.addEventListener("wheel", pause, {passive:true});
  gallery.addEventListener("touchstart", pause, {passive:true});
  gallery.addEventListener("touchmove", pause, {passive:true});
  gallery.addEventListener("scroll", () => { normalize(); pause(); }, {passive:true});
  const animate = (time) => {
    if (lastTime && !dragging && time >= pausedUntil) {
      const elapsed = Math.min((time - lastTime) / 1000, 0.05);
      gallery.scrollLeft += direction * speed * elapsed;
      normalize();
    }
    lastTime = time;
    requestAnimationFrame(animate);
  };
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(animate);
});
