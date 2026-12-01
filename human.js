/* Lightweight vanilla JS for interactive controls & gentle animations */
(function () {
  // Ensure warm light mode is active
  var root = document.documentElement;
  root.classList.remove("dark");
  root.classList.add("light");
  root.style.colorScheme = "light";
  try {
    localStorage.setItem("theme", "light");
  } catch (e) {}

  // Gentle scroll-reveal animations for sections and cards with subtle stagger
  var revealTargets = document.querySelectorAll(
    "main section:not(#hero) > div, .industry-photo-tile, .fz-card-3d, .fz-panel-dark"
  );
  if ("IntersectionObserver" in window && revealTargets.length) {
    revealTargets.forEach(function (el, idx) {
      el.classList.add("human-reveal");
      if (el.classList.contains("industry-photo-tile") || el.classList.contains("fz-card-3d")) {
        el.style.transitionDelay = ((idx % 4) * 60) + "ms";
      }
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
    // Safety fallback: ensure everything is visible after 1.5s even if observer didn't fire
    setTimeout(function () {
      revealTargets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.2) {
          el.classList.add("is-visible");
        }
      });
    }, 800);
  }

  // Missed-call ROI calculator (#cost)
  var costSection = document.getElementById("cost");
  if (costSection) {
    var missedInput = document.getElementById("calc-missed");
    var rateInput = document.getElementById("calc-rate");
    var valueInput = document.getElementById("calc-value");
    var liveBox = costSection.querySelector('[aria-live="polite"]');
    var currency = "USD";

    var fmt = function (n) {
      return (currency === "CAD" ? "CA$" : "US$") + Math.round(n).toLocaleString("en-US");
    };

    var updateCalc = function () {
      if (!missedInput || !rateInput || !valueInput || !liveBox) return;
      var missed = Number(missedInput.value) || 0;
      var rate = Number(rateInput.value) || 0;
      var val = Number(valueInput.value) || 0;

      var labels = costSection.querySelectorAll("label");
      labels.forEach(function (lbl) {
        var forId = lbl.getAttribute("for");
        var readout = lbl.parentElement && lbl.parentElement.querySelector(".tabular-nums");
        if (!readout) return;
        if (forId === "calc-missed") readout.textContent = missed;
        if (forId === "calc-rate") readout.textContent = rate + "%";
        if (forId === "calc-value") readout.textContent = fmt(val);
      });

      var clientsPerMonth = missed * 4.333 * (rate / 100);
      var monthlyLoss = clientsPerMonth * val;
      var annualLoss = monthlyLoss * 12;
      var planPrice = currency === "CAD" ? 279 : 197;
      var breakEven = Math.max(1, Math.ceil(planPrice / Math.max(1, val)));

      var bigNum = liveBox.querySelector(".text-5xl, .md\\:text-6xl");
      if (bigNum) bigNum.textContent = fmt(monthlyLoss);

      var paragraphs = liveBox.querySelectorAll("p");
      if (paragraphs[0]) {
        paragraphs[0].textContent =
          "About " +
          Math.round(clientsPerMonth) +
          " clients a month, or " +
          fmt(annualLoss) +
          " a year, going to whoever picked up instead.";
      }
      var planPriceEl = liveBox.querySelector(".text-lg");
      if (planPriceEl) {
        planPriceEl.textContent = fmt(planPrice) + "/mo";
      }
      if (paragraphs[1]) {
        paragraphs[1].innerHTML =
          "It pays for itself after <b>" +
          breakEven +
          " booked " +
          (breakEven === 1 ? "client" : "clients") +
          "</b> a month. If it books fewer than 5 in your first 60 days, your next month is free.";
      }
    };

    [missedInput, rateInput, valueInput].forEach(function (el) {
      if (el) el.addEventListener("input", updateCalc);
    });

    costSection.querySelectorAll("button").forEach(function (btn) {
      var txt = btn.textContent.trim();
      if (txt === "CAD" || txt === "USD") {
        btn.addEventListener("click", function () {
          currency = txt;
          costSection.querySelectorAll("button").forEach(function (b) {
            var t = b.textContent.trim();
            if (t === "CAD" || t === "USD") {
              b.setAttribute("aria-pressed", t === currency ? "true" : "false");
            }
          });
          updateCalc();
        });
      }
    });

    updateCalc();
  }

  // Tabs in #start
  var startSection = document.getElementById("start");
  if (startSection) {
    var tabs = startSection.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var targetId = tab.getAttribute("aria-controls");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.classList.toggle("bg-ink", active);
          t.classList.toggle("text-background", active);
          t.classList.toggle("border-ink", active);
        });
        startSection.querySelectorAll('[role="tabpanel"]').forEach(function (panel) {
          if (panel.id === targetId) {
            panel.removeAttribute("hidden");
          } else {
            panel.setAttribute("hidden", "");
          }
        });
      });
    });
  }

  // Mobile nav toggle if present
  var header = document.querySelector("header");
  if (header) {
    var menuBtn = header.querySelector('button[aria-label*="menu" i], button[aria-expanded]');
    var mobileDrawer = header.querySelector("[data-mobile-menu], nav + div");
    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener("click", function () {
        var expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        mobileDrawer.classList.toggle("hidden");
      });
    }
  }
})();
