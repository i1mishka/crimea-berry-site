(function () {
  var nav = document.getElementById("nav");
  var button = document.getElementById("burger");
  var navPlaceholder = nav && document.createComment("mobile menu location");
  if (nav && button && nav.parentNode) {
    nav.parentNode.insertBefore(navPlaceholder, nav);
    function restoreMenu() {
      if (nav.parentNode === document.body && navPlaceholder.parentNode) {
        nav.classList.remove("mobile-nav-portal");
        navPlaceholder.parentNode.insertBefore(nav, navPlaceholder.nextSibling);
      }
    }
    function closeMenu() {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Открыть меню");
      document.body.classList.remove("mobile-menu-open");
      document.body.style.overflow = "";
      restoreMenu();
    }
    var currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    nav.querySelectorAll("a").forEach(function (link) {
      var linkPath = new URL(link.href, window.location.href).pathname.replace(/\/+$/, "") || "/";
      if (linkPath === currentPath) link.setAttribute("aria-current", "page");
      link.addEventListener("click", closeMenu);
    });
    button.addEventListener("click", function (event) {
      event.preventDefault();
      var isOpen = !nav.classList.contains("open");
      if (isOpen && window.innerWidth <= 900 && nav.parentNode !== document.body) {
        nav.classList.add("mobile-nav-portal");
        document.body.appendChild(nav);
      }
      nav.classList.toggle("open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
      document.body.classList.toggle("mobile-menu-open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (!isOpen) restoreMenu();
    });
    nav.addEventListener("click", function (event) {
      if (event.target === nav) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) closeMenu();
    });
    window.addEventListener("pageshow", closeMenu);
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && nav.classList.contains("open")) closeMenu();
    });
  }

  function moveSeoPhoto(frame, step) {
    var slides = Array.prototype.slice.call(frame.querySelectorAll(".seo-photo"));
    var length = slides.length;
    if (length < 2) return;
    var current = parseInt(frame.getAttribute("data-photo-index"), 10);
    if (!isFinite(current)) current = 0;
    var next = ((current + step) % length + length) % length;
    slides.forEach(function (slide, index) {
      var active = index === next;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    frame.setAttribute("data-photo-index", String(next));
  }

  document.addEventListener("click", function (event) {
    var target = event.target && event.target.closest ? event.target : event.target && event.target.parentElement;
    var arrow = target && target.closest ? target.closest("[data-photo-step]") : null;
    if (!arrow) return;
    var frame = arrow.closest("[data-photo-switcher]");
    if (!frame) return;
    event.preventDefault();
    moveSeoPhoto(frame, Number(arrow.getAttribute("data-photo-step")) || 1);
  });

  document.querySelectorAll("[data-photo-switcher]").forEach(function (frame) {
    var startX = 0, startY = 0;
    frame.addEventListener("touchstart", function (event) {
      if (!event.changedTouches.length) return;
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    }, { passive: true });
    frame.addEventListener("touchend", function (event) {
      if (!event.changedTouches.length) return;
      var dx = event.changedTouches[0].clientX - startX;
      var dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) moveSeoPhoto(frame, dx < 0 ? 1 : -1);
    }, { passive: true });
  });
})();