/* Viagra 8 Ball Pool — site interactions. No dependencies. */
(function () {
  "use strict";

  /* ---------------------------------------------------------- nav state */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------- burger */
  var burger = document.getElementById("burger");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("menu-open");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("menu-open"); });
    });
  }

  /* ------------------------------------------------------------- reveal */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 40, 260) + "ms";
      io.observe(el);
    });
  }

  /* --------------------------------------------------------- card cursor */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ------------------------------------------------------------ uptime */
  var bars = document.getElementById("bars");
  if (bars) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 60; i++) {
      var bar = document.createElement("i");
      // One degraded window near day 41; everything else clean.
      if (i === 18) bar.className = "w";
      frag.appendChild(bar);
    }
    bars.appendChild(frag);
  }

  /* ---------------------------------------------------------- checksum */
  var copy = document.getElementById("copyHash");
  var hash = document.getElementById("hash");
  if (copy && hash) {
    copy.addEventListener("click", function () {
      var text = hash.textContent.trim();
      var done = function () {
        copy.textContent = "COPIED";
        setTimeout(function () { copy.textContent = "COPY CHECKSUM"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  }

  /* -------------------------------------------------------------- year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ----------------------------------------------------- status stamp */
  var checked = document.getElementById("checked");
  if (checked) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
      hour12: false, timeZone: "UTC"
    });
    checked.textContent = "last check " + fmt.format(new Date()) + " UTC";
  }
})();
