(function () {
  var nav = document.getElementById("nav");
  var button = document.getElementById("burger");
  function closeMenu() {
    if (!nav || !button) return;
    nav.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Открыть меню");
    document.body.style.overflow = "";
  }

  if (nav && button) {
  var currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  nav.querySelectorAll("a").forEach(function (link) {
    var linkPath = new URL(link.href, window.location.href).pathname.replace(/\/+$/, "") || "/";
    if (linkPath === currentPath) link.setAttribute("aria-current", "page");
    link.addEventListener("click", closeMenu);
  });

  button.addEventListener("click", function () {
    var isOpen = !nav.classList.contains("open");
    nav.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("pageshow", closeMenu);
  }


  document.addEventListener("click", function (event) {
    var arrow = event.target.closest("[data-photo-step]");
    if (!arrow) return;
    var frame = arrow.closest("[data-photo-switcher]");
    if (!frame) return;
    var slides = Array.prototype.slice.call(frame.querySelectorAll(".seo-photo"));
    var current = Number(frame.getAttribute("data-photo-index")) || 0;
    var step = Number(arrow.getAttribute("data-photo-step")) || 1;
    var next = (current + step + slides.length) % slides.length;
    slides.forEach(function (slide, index) {
      var active = index === next;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    frame.setAttribute("data-photo-index", String(next));
  });
})();