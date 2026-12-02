(function () {
  "use strict";
  var b = document.querySelector(".burger"), n = document.querySelector(".hdr__nav");
  if (b && n) {
    b.addEventListener("click", function () {
      var o = n.classList.toggle("is-open");
      b.setAttribute("aria-expanded", o ? "true" : "false");
    });
    n.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { n.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); }
    });
  }
  var items = document.querySelectorAll(".fade");
  if (items.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
      items.forEach(function (el) { io.observe(el); });
    } else { items.forEach(function (el) { el.classList.add("in"); }); }
  }
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
