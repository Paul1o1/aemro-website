/* Full interactive controls for Aemro static build (dropdowns, hero dock, #start tabs, #cost calculator, #plans toggle, theme toggle) */
(function () {
  function initAll() {
    // 1. Header Dropdowns (Features, AI, Businesses) & Theme Toggle
    var header = document.querySelector("header");
    if (header) {
      var dropdownData = {
        Features: [
          { label: "Unified Inbox", href: "/features/inbox/" },
          { label: "Calendar & Booking", href: "/features/calendar/" },
          { label: "Payments & Invoicing", href: "/features/payments/" },
          { label: "CRM & Customers", href: "/features/crm/" },
          { label: "Reputation & Reviews", href: "/features/reputation/" },
          { label: "Automations & Reminders", href: "/features/automations/" }
        ],
        AI: [
          { label: "AI Overview", href: "/ai/" },
          { label: "AI Voice Receptionist", href: "/ai/voice/" },
          { label: "AI Conversation", href: "/ai/conversation/" },
          { label: "AI Reviews", href: "/ai/reviews/" },
          { label: "AI Content", href: "/ai/content/" }
        ],
        Businesses: [
          { label: "All Industries", href: "/industries/" },
          { label: "Dental & Clinics", href: "/dental/" },
          { label: "Auto Repair & Collision", href: "/auto-repair/" },
          { label: "Salons & Spas", href: "/salons-spas/" },
          { label: "Cleaning Services", href: "/cleaning/" },
          { label: "Law & Accounting", href: "/law/" }
        ]
      };

      var openMenu = null;
      var closeMenus = function () {
        if (openMenu) {
          openMenu.remove();
          openMenu = null;
        }
        header.querySelectorAll("button[aria-expanded]").forEach(function (b) {
          b.setAttribute("aria-expanded", "false");
        });
      };

      header.querySelectorAll("button").forEach(function (btn) {
        var txt = btn.textContent.trim();
        if (dropdownData[txt]) {
          btn.addEventListener("click", function (e) {
            e.stopPropagation();
            var wasOpen = btn.getAttribute("aria-expanded") === "true";
            closeMenus();
            if (wasOpen) return;

            btn.setAttribute("aria-expanded", "true");
            var menu = document.createElement("div");
            menu.className =
              "absolute top-full mt-2 w-60 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1f1014] shadow-2xl p-2 z-50";
            var rect = btn.getBoundingClientRect();
            menu.style.left = Math.max(12, rect.left) + "px";
            menu.style.position = "fixed";
            menu.style.top = rect.bottom + 8 + "px";

            dropdownData[txt].forEach(function (item) {
              var a = document.createElement("a");
              a.href = item.href;
              a.textContent = item.label;
              a.className =
                "block px-3.5 py-2 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors";
              menu.appendChild(a);
            });

            document.body.appendChild(menu);
            openMenu = menu;
          });
        } else if (
          btn.getAttribute("aria-label") === "Toggle theme" ||
          txt === "Toggle theme"
        ) {
          btn.addEventListener("click", function () {
            var root = document.documentElement;
            var isDark = root.classList.contains("dark");
            root.classList.toggle("dark", !isDark);
            root.classList.toggle("light", isDark);
            root.style.colorScheme = isDark ? "light" : "dark";
            try {
              localStorage.setItem("theme", isDark ? "light" : "dark");
            } catch (e) {}
          });
        }
      });

      document.addEventListener("click", closeMenus);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenus();
      });
    }

    // 2. #hero buttons & dock interaction
    var hero = document.getElementById("hero");
    if (hero) {
      var dockLog = hero.querySelector('ul[aria-live="polite"]');
      var dockCount = 0;
      var dockMessages = {
        Capture: "Missed call from (416) 555-0148 — instant text-back sent in 4 seconds.",
        Nurture: "2-day follow-up sent to Alex R. with your booking calendar link.",
        Close: "Booked Sarah M. for Tuesday at 2:00 PM · $120 deposit collected.",
        Reactivate: "Sent 90-day check-in to 14 past clients — 3 replies received.",
        Referrals: "Thank-you referral link sent to David K. after his 5-star review.",
        "AI Tools": "AI Voice Receptionist answered 2 after-hours calls and booked both."
      };

      hero.querySelectorAll("button").forEach(function (btn) {
        var label = btn.textContent.trim().split(/\s+/)[0];
        if (btn.textContent.indexOf("AI Tools") !== -1) label = "AI Tools";
        if (dockMessages[label]) {
          btn.addEventListener("click", function () {
            dockCount++;
            var counterEl = hero.querySelector(".tabular-nums");
            if (counterEl) counterEl.textContent = String(dockCount);
            if (dockLog) {
              var li = document.createElement("li");
              li.className =
                "text-[13px] px-3 py-1 rounded-full bg-copper/15 text-copper dark:text-[#A9CDE3] whitespace-nowrap shrink-0 font-medium";
              li.textContent = label + ": " + dockMessages[label];
              dockLog.innerHTML = "";
              dockLog.appendChild(li);
            }
          });
        }
      });

      hero.querySelectorAll("a, button").forEach(function (el) {
        var t = el.textContent.trim();
        if (t.indexOf("I'm starting something") !== -1) {
          el.addEventListener("click", function (e) {
            var target = document.getElementById("sc-tab-gig");
            if (target) {
              e.preventDefault();
              target.click();
              document.getElementById("start").scrollIntoView({ behavior: "smooth" });
            }
          });
        } else if (t.indexOf("My business is already running") !== -1) {
          el.addEventListener("click", function (e) {
            var target = document.getElementById("sc-tab-running");
            if (target) {
              e.preventDefault();
              target.click();
              document.getElementById("start").scrollIntoView({ behavior: "smooth" });
            }
          });
        }
      });
    }

    // 3. #start Scenario Tabs ("Starting an online store", "Starting a cleaning side gig", "A business that is already running")
    var startSec = document.getElementById("start");
    if (startSec) {
      var tabs = Array.prototype.slice.call(startSec.querySelectorAll('[role="tab"]'));
      var panel = startSec.querySelector('[role="tabpanel"]') || startSec.querySelector("ol, ul, .grid");

      // Capture original 5 step texts from "Starting an online store"
      var storeSteps = [];
      if (panel) {
        panel.querySelectorAll("p, li").forEach(function (el) {
          var txt = el.textContent.trim();
          if (txt.length > 15 && storeSteps.length < 5 && !/^\d+$/.test(txt)) {
            storeSteps.push(txt);
          }
        });
      }
      if (storeSteps.length < 5) {
        storeSteps = [
          "Subscribe and get an e-commerce account that is already built.",
          "Launch the store website and set up social media accounts.",
          "Take payments from day one.",
          "Complete the full training on running an online business.",
          "Run ads, content and follow-up to bring in customers, alone or with an Aemro agent."
        ];
      }

      var scenarios = {
        "sc-tab-store": storeSteps,
        "sc-tab-gig": [
          "Pick the cleaning service setup — pricing, service areas, and booking rules ready.",
          "Get a local business phone number and a simple booking page live in days.",
          "Every missed call gets an instant text-back so leads book instead of calling the next cleaner.",
          "Collect deposits up front and send automatic reminders before every appointment.",
          "Follow up after each job for 5-star Google reviews and recurring weekly clients."
        ],
        "sc-tab-running": [
          "Keep your existing phone number, website, and calendar — nothing gets disrupted.",
          "Forward missed or after-hours calls so Aemro answers 24/7 and books straight into your schedule.",
          "Import your past clients and turn on automatic win-back texts and emails.",
          "See every call, text, Instagram DM, and email in one shared inbox.",
          "Let our Canadian team tune your scripts and follow-ups every month as you grow."
        ]
      };

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) {
            var active = t === tab;
            t.setAttribute("aria-selected", active ? "true" : "false");
            if (active) {
              t.classList.add("bg-ink", "text-background", "border-ink");
              t.classList.remove("border-line", "text-ink");
            } else {
              t.classList.remove("bg-ink", "text-background", "border-ink");
              t.classList.add("border-line", "text-ink");
            }
          });

          var steps = scenarios[tab.id];
          if (steps && panel) {
            // Find the 5 step text paragraphs inside the 5 cards
            var cards = panel.querySelectorAll(".fz-card-3d, li");
            if (cards.length >= 5) {
              for (var i = 0; i < 5; i++) {
                var p = cards[i].querySelector("p:last-of-type") || cards[i].querySelector("p");
                if (p) {
                  p.style.opacity = "0";
                  (function (el, text) {
                    setTimeout(function () {
                      el.textContent = text;
                      el.style.transition = "opacity 0.25s ease";
                      el.style.opacity = "1";
                    }, 120);
                  })(p, steps[i]);
                }
              }
            }
          }
        });
      });
    }

    // 4. #cost Missed-Call Calculator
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

        costSection.querySelectorAll("label").forEach(function (lbl) {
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
        if (planPriceEl) planPriceEl.textContent = fmt(planPrice) + "/mo";
        if (paragraphs[1]) {
          paragraphs[1].innerHTML =
            "It pays for itself after <b class='text-white'>" +
            breakEven +
            " booked " +
            (breakEven === 1 ? "client" : "clients") +
            "</b> a month. If it books fewer than 5 in your first 60 days, your next month is free.";
        }

        var leadAmountEl = liveBox.querySelector(".aemro-lead-amount");
        if (leadAmountEl) {
          leadAmountEl.textContent = fmt(monthlyLoss) + "/mo";
        }
      };

      // Inject email lead magnet inside #cost result card
      if (liveBox && !liveBox.querySelector(".aemro-lead-box")) {
        var ctaRow = liveBox.querySelector(".mt-auto");
        var leadBox = document.createElement("div");
        leadBox.className = "aemro-lead-box";
        leadBox.innerHTML =
          '<p class="text-xs font-semibold uppercase tracking-wider text-[#A9CDE3]">Free custom breakdown</p>' +
          '<p class="mt-1 text-sm text-white font-semibold">Get your <span class="aemro-lead-amount">US$3,120/mo</span> recovery plan sent to your inbox</p>' +
          '<p class="mt-1 text-xs text-slate-300 leading-relaxed">See how many calls you can win back, the exact text-back script for your business, and how fast it pays for itself.</p>' +
          '<form class="aemro-lead-form" novalidate>' +
          '  <input type="email" required placeholder="you@yourbusiness.com" aria-label="Business email" class="aemro-lead-input"/>' +
          '  <button type="submit" class="aemro-lead-btn">Send my report</button>' +
          "</form>" +
          '<p class="aemro-lead-error text-xs text-rose-300 mt-1.5 hidden"></p>' +
          '<p class="text-[11px] text-slate-400 mt-2">Takes 5 seconds · No spam · Includes a link to hear Aemro live</p>';

        if (ctaRow && ctaRow.parentElement) {
          ctaRow.parentElement.insertBefore(leadBox, ctaRow);
        } else {
          liveBox.appendChild(leadBox);
        }

        var form = leadBox.querySelector(".aemro-lead-form");
        var emailInput = leadBox.querySelector(".aemro-lead-input");
        var errEl = leadBox.querySelector(".aemro-lead-error");

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var email = (emailInput.value || "").trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errEl.textContent = "Please enter a valid email address so we know where to send your breakdown.";
            errEl.classList.remove("hidden");
            emailInput.focus();
            return;
          }
          errEl.classList.add("hidden");

          var missed = Number(missedInput && missedInput.value) || 8;
          var rate = Number(rateInput && rateInput.value) || 30;
          var val = Number(valueInput && valueInput.value) || 300;
          var clientsPerMonth = Math.round(missed * 4.333 * (rate / 100));
          var monthlyLoss = missed * 4.333 * (rate / 100) * val;
          var annualLoss = monthlyLoss * 12;
          var planPrice = currency === "CAD" ? 279 : 197;
          var roiMultiple = Math.max(1, Math.round(monthlyLoss / planPrice));

          try {
            var saved = JSON.parse(localStorage.getItem("aemro_lead_captures") || "[]");
            saved.push({
              email: email,
              missedPerWeek: missed,
              bookingRatePct: rate,
              clientValue: val,
              currency: currency,
              monthlyLoss: Math.round(monthlyLoss),
              timestamp: new Date().toISOString()
            });
            localStorage.setItem("aemro_lead_captures", JSON.stringify(saved));
          } catch (err) {}

          leadBox.innerHTML =
            '<div class="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider">' +
            '  <span>✓</span><span>Your custom breakdown is ready</span>' +
            "</div>" +
            '<p class="mt-1.5 text-sm text-white font-semibold">Sent to ' + email.replace(/[<>&"]/g, "") + "</p>" +
            '<ul class="mt-2.5 space-y-1.5 text-xs text-slate-200">' +
            "  <li>• <strong>Recoverable revenue:</strong> " + fmt(monthlyLoss) + "/mo (" + fmt(annualLoss) + "/yr)</li>" +
            "  <li>• <strong>Missed callers saved:</strong> ~" + clientsPerMonth + " booked clients every month</li>" +
            "  <li>• <strong>Estimated return:</strong> " + roiMultiple + "x your Aemro Booking plan (" + fmt(planPrice) + "/mo)</li>" +
            "</ul>" +
            '<p class="mt-3 text-xs text-slate-300">Next step: hear Aemro answer a test call for your business in a quick 15-minute demo.</p>';

          // Pre-fill demo link with their email & emphasize the demo CTA
          if (ctaRow) {
            var demoLink = ctaRow.querySelector('a[href*="demo"]');
            if (demoLink) {
              demoLink.href = "/demo/?email=" + encodeURIComponent(email);
              demoLink.textContent = "Book my live demo →";
            }
          }
        });
      }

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
                b.classList.toggle("bg-ink", t === currency);
                b.classList.toggle("text-background", t === currency);
              }
            });
            updateCalc();
          });
        }
      });
    }

    // 5. #plans Currency Toggle (CAD / USD)
    var plansSection = document.getElementById("plans");
    if (plansSection) {
      var priceMap = {
        USD: ["US$97", "US$197", "US$297", "US$497"],
        CAD: ["CA$139", "CA$279", "CA$419", "CA$697"]
      };
      plansSection.querySelectorAll("button").forEach(function (btn) {
        var txt = btn.textContent.trim();
        if (txt === "CAD" || txt === "USD") {
          btn.addEventListener("click", function () {
            plansSection.querySelectorAll("button").forEach(function (b) {
              var t = b.textContent.trim();
              if (t === "CAD" || t === "USD") {
                b.setAttribute("aria-pressed", t === txt ? "true" : "false");
                b.classList.toggle("bg-ink", t === txt);
                b.classList.toggle("text-background", t === txt);
              }
            });
            var cards = plansSection.querySelectorAll("li");
            var idx = 0;
            cards.forEach(function (card) {
              var numEl = card.querySelector(".tabular-nums");
              if (numEl && idx < 4) {
                numEl.textContent = priceMap[txt][idx];
                idx++;
              }
            });
          });
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
