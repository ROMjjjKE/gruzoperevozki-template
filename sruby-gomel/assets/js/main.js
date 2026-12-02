(function () {
  var b = document.querySelector('.burger');
  var d = document.querySelector('.drawer');
  if (b && d) {
    b.addEventListener('click', function () {
      var open = d.classList.toggle('is-open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    d.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { d.classList.remove('is-open'); });
    });
  }
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
