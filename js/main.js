(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var panel = document.querySelector("[data-indicator]");
  if (!panel) return;
  var samples = [
    { item: "Paper sheet (95% confidence)", verdict: "Recycle — clean, dry paper bin" },
    { item: "Corrugated cardboard (89% confidence)", verdict: "Recycle — flatten & keep dry" },
    { item: "Aluminum beverage can (91% confidence)", verdict: "Recycle — rinse & place in metal bin" }
  ];
  var i = 0;
  function show(n) {
    var s = samples[n];
    ["item", "verdict"].forEach(function (k) {
      var el = panel.querySelector('[data-f="' + k + '"]');
      if (el) el.textContent = s[k];
    });
  }
  var nextBtn = panel.querySelector("[data-next]");
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      i = (i + 1) % samples.length;
      show(i);
    });
  }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    setInterval(function () { i = (i + 1) % samples.length; show(i); }, 4000);
  }
})();
