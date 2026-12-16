(function () {
  var nav = document.getElementById("nav");
  var button = document.getElementById("burger");
  if (!nav || !button) return;

  function closeMenu() {
    nav.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Открыть меню");
    document.body.style.overflow = "";
  }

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
})();