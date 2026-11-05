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
    { item: "Aluminum soda can", verdict: "Recyclable", led: "g" },
    { item: "Chip bag", verdict: "Not recyclable", led: "r" },
    { item: "Crumpled receipt", verdict: "Unsure", led: "y" }
  ];
  var i = 0;
  function show(n) {
    var s = samples[n];
    ["item", "verdict"].forEach(function (k) {
      panel.querySelector('[data-f="' + k + '"]').textContent = s[k];
    });
    ["g", "r", "y"].forEach(function (c) {
      panel.querySelector(".panel-leds ." + c).classList.toggle("on", c === s.led);
    });
  }
  panel.querySelector("[data-next]").addEventListener("click", function () {
    i = (i + 1) % samples.length;
    show(i);
  });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    setInterval(function () { i = (i + 1) % samples.length; show(i); }, 4000);
  }
})();
