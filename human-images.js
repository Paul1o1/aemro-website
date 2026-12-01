/* Injects Pexels human photography across the homepage and all subpages
   after React/Next.js hydration settles. */
(function () {
  function isReactHydrated() {
    var btn = document.querySelector("header button");
    if (!btn) return false;
    var keys = Object.keys(btn);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf("__reactProps") === 0 || keys[i].indexOf("__reactFiber") === 0) {
        return true;
      }
    }
    return false;
  }

  function pickSubpagePhoto(path) {
    var p = path.toLowerCase();
    if (/dental|physio|med-spas|vet/.test(p)) {
      return {
        src: "/images/pexels-3845766.jpg",
        alt: "Clinic specialist caring for a patient",
        kicker: "Built for busy clinics",
        title: "Every patient call answered, even when you are with someone",
        body: "Keep your front desk calm while Aemro answers missed calls, books appointments, and sends reminders."
      };
    }
    if (/auto-repair|collision|detailing|dealership/.test(p)) {
      return {
        src: "/images/pexels-4489749.jpg",
        alt: "Auto technician inspecting a vehicle",
        kicker: "Built for hands-on shops",
        title: "Never miss a tow, estimate, or service bay booking",
        body: "When your team is under the hood, Aemro picks up the phone, texts back missed callers, and fills your bays."
      };
    }
    if (/salons|wedding/.test(p)) {
      return {
        src: "/images/pexels-8834025.jpg",
        alt: "Salon stylist smiling in studio",
        kicker: "Built for salons & studios",
        title: "Stay with your client in the chair — we'll handle the phone",
        body: "Clients book online or by call 24/7, get automatic reminders, and come back for their next visit."
      };
    }
    if (/fitness/.test(p)) {
      return {
        src: "/images/pexels-6739935.jpg",
        alt: "Fitness coach smiling in gym",
        kicker: "Built for gyms & studios",
        title: "Turn every trial inquiry into a booked member",
        body: "Answer questions, book intro sessions, and follow up automatically while you coach."
      };
    }
    if (/real-estate|property|mortgage|home-inspectors/.test(p)) {
      return {
        src: "/images/pexels-8293743.jpg",
        alt: "Real estate advisor meeting smiling clients",
        kicker: "Built for agents & property teams",
        title: "Respond to every lead in seconds, even during showings",
        body: "Qualify buyers, schedule viewings, and keep every follow-up moving without losing the personal touch."
      };
    }
    if (/law|accounting|financial|insurance|immigration/.test(p)) {
      return {
        src: "/images/pexels-7642122.jpg",
        alt: "Professional advisor smiling in office",
        kicker: "Built for client-first practices",
        title: "Warm, reliable intake for every new inquiry",
        body: "Capture caller details, book consultations, and keep clients informed without extra admin overhead."
      };
    }
    if (/about|contact|why-aemro|guarantee|trust|demo/.test(p)) {
      return {
        src: "/images/pexels-7648047.jpg",
        alt: "Aemro Canadian team smiling together",
        kicker: "Real people behind the system",
        title: "A Canadian team that sets it up and stands behind it",
        body: "You never get handed an empty login. Our staff configures your phone line, calendar, and follow-ups with you."
      };
    }
    if (/cleaning/.test(p)) {
      return {
        src: "/images/pexels-5591782.jpg",
        alt: "Smiling cleaning specialist in apron and gloves",
        kicker: "Built for cleaning teams",
        title: "Book recurring jobs even while your crew is on-site",
        body: "Answer every quote request, collect deposits, and send automatic arrival reminders."
      };
    }
    if (/tutoring|career|daycares|driving/.test(p)) {
      return {
        src: "/images/pexels-8423062.jpg",
        alt: "Friendly instructor smiling in a classroom",
        kicker: "Built for schools, tutors & programs",
        title: "Fill every class and answer parent inquiries fast",
        body: "Schedule trial lessons, send reminders, and follow up with families automatically."
      };
    }
    if (/event-venues|online-store|shop/.test(p)) {
      return {
        src: "/images/pexels-29647355.jpg",
        alt: "Local business owner smiling",
        kicker: "Built for everyday local businesses",
        title: "Look like a full front-desk team from day one",
        body: "Answer every call, collect deposits, and follow up with past customers automatically."
      };
    }
    if (/^\/ai/.test(p)) {
      return {
        src: "/images/pexels-4872048.jpg",
        alt: "Team member reviewing messages on a tablet",
        kicker: "Practical AI, backed by people",
        title: "24/7 answers that still sound warm and human",
        body: "Aemro answers calls, texts, and reviews around the clock while our team monitors quality."
      };
    }
    if (/^\/features/.test(p)) {
      return {
        src: "/images/pexels-7513068.jpg",
        alt: "Service team smiling together",
        kicker: "Everything in one simple place",
        title: "Built so your whole team stays on the same page",
        body: "Calls, texts, calendar bookings, payments, and reviews — connected without juggling apps."
      };
    }
    return {
      src: "/images/pexels-6812434.jpg",
      alt: "Friendly front desk coordinator",
      kicker: "Human service + smart automation",
      title: "Every call answered, every lead followed up",
      body: "Backed by real people who set up your system in 5 business days and check in as you grow."
    };
  }

  function injectHomepageImages() {
    var hero = document.getElementById("hero");
    if (hero && !hero.querySelector(".human-hero-strip")) {
      var heroText = hero.querySelector("p");
      if (heroText && heroText.parentElement) {
        var strip = document.createElement("div");
        strip.className = "human-hero-strip";
        strip.innerHTML =
          '<div class="human-hero-avatars">' +
          '<img src="/images/pexels-6812434.jpg" alt="Front desk coordinator"/>' +
          '<img src="/images/pexels-29647355.jpg" alt="Local shop owner"/>' +
          '<img src="/images/pexels-6326161.jpg" alt="Business advisor"/>' +
          '<img src="/images/pexels-4872048.jpg" alt="Office manager"/>' +
          "</div>" +
          '<span class="text-sm opacity-80">Trusted by everyday service businesses</span>';
        heroText.parentElement.appendChild(strip);
      }
    }

    var ways = document.getElementById("ways");
    if (ways && !ways.querySelector(".human-card-photo")) {
      var h3s = ways.querySelectorAll("h3");
      if (h3s[0]) {
        var img1 = document.createElement("img");
        img1.src = "/images/pexels-6326161.jpg";
        img1.alt = "Business owner reviewing notes over coffee";
        img1.className = "human-card-photo";
        img1.loading = "lazy";
        h3s[0].parentElement.insertBefore(img1, h3s[0]);
      }
      if (h3s[1]) {
        var img2 = document.createElement("img");
        img2.src = "/images/pexels-4872048.jpg";
        img2.alt = "Dedicated Aemro specialist helping a business";
        img2.className = "human-card-photo";
        img2.loading = "lazy";
        h3s[1].parentElement.insertBefore(img2, h3s[1]);
      }
    }

    var industries = document.getElementById("industries");
    if (industries && !industries.querySelector(".industry-photo-grid")) {
      var ul = industries.querySelector("ul");
      if (ul && ul.parentElement) {
        var grid = document.createElement("div");
        grid.className = "industry-photo-grid";
        grid.innerHTML =
          '<div class="industry-photo-tile">' +
          '<img src="/images/pexels-3845766.jpg" alt="Dentist caring for a patient" loading="lazy"/>' +
          '<div class="p-3.5"><p class="font-semibold text-sm">Dental &amp; Clinics</p><p class="text-xs opacity-75 mt-0.5">Patient intake &amp; reminders</p></div>' +
          "</div>" +
          '<div class="industry-photo-tile">' +
          '<img src="/images/pexels-4489749.jpg" alt="Auto mechanic inspecting a vehicle" loading="lazy"/>' +
          '<div class="p-3.5"><p class="font-semibold text-sm">Auto &amp; Collision</p><p class="text-xs opacity-75 mt-0.5">Estimates &amp; bay scheduling</p></div>' +
          "</div>" +
          '<div class="industry-photo-tile">' +
          '<img src="/images/pexels-29647355.jpg" alt="Local shop owner smiling" loading="lazy"/>' +
          '<div class="p-3.5"><p class="font-semibold text-sm">Local Shops &amp; Services</p><p class="text-xs opacity-75 mt-0.5">Missed calls &amp; repeat visits</p></div>' +
          "</div>" +
          '<div class="industry-photo-tile">' +
          '<img src="/images/pexels-6812434.jpg" alt="Front desk coordinator" loading="lazy"/>' +
          '<div class="p-3.5"><p class="font-semibold text-sm">Offices &amp; Reception</p><p class="text-xs opacity-75 mt-0.5">24/7 call answering &amp; booking</p></div>' +
          "</div>";
        ul.parentElement.insertBefore(grid, ul);
      }
    }

    var people = document.getElementById("people");
    if (people && !people.querySelector(".human-team-banner")) {
      var panel = people.querySelector(".fz-panel-dark");
      if (panel && panel.parentElement) {
        var banner = document.createElement("div");
        banner.className = "human-team-banner";
        banner.innerHTML =
          '<img src="/images/pexels-7648047.jpg" alt="Aemro Canadian support and setup team" loading="lazy"/>' +
          '<div class="p-6 md:p-8">' +
          '<p class="text-xs font-semibold uppercase tracking-wider opacity-75">Real people in your corner</p>' +
          '<h3 class="mt-1.5 font-display font-bold text-xl">A Canadian team that knows your name</h3>' +
          '<p class="mt-2.5 text-sm leading-relaxed opacity-80">We don’t hand you a login and wish you luck. Real people set up your phone line, calendar, and follow-ups — and check in to make sure bookings keep coming in.</p>' +
          "</div>";
        panel.parentElement.insertBefore(banner, panel);
      }
    }

    var cta = document.getElementById("cta");
    if (cta && !cta.querySelector(".human-hero-avatars")) {
      var h2 = cta.querySelector("h2");
      if (h2 && h2.parentElement) {
        var wrap = document.createElement("div");
        wrap.className = "human-hero-avatars justify-center mb-5";
        wrap.innerHTML =
          '<img src="/images/pexels-29647355.jpg" alt="Business owner" loading="lazy"/>' +
          '<img src="/images/pexels-6812434.jpg" alt="Front desk coordinator" loading="lazy"/>' +
          '<img src="/images/pexels-6326161.jpg" alt="Local business advisor" loading="lazy"/>' +
          '<img src="/images/pexels-4872048.jpg" alt="Team member" loading="lazy"/>';
        h2.parentElement.insertBefore(wrap, h2);
      }
    }
  }

  function injectSubpageImages() {
    if (document.querySelector(".human-subpage-banner")) return;
    var firstSec = document.querySelector("main section") || document.querySelector("main");
    if (!firstSec) return;

    var info = pickSubpagePhoto(window.location.pathname);
    var banner = document.createElement("div");
    banner.className = "human-subpage-banner";
    banner.innerHTML =
      '<div class="human-subpage-card">' +
      '  <img src="' + info.src + '" alt="' + info.alt + '" loading="lazy"/>' +
      '  <div class="p-6 md:p-8">' +
      '    <p class="text-xs font-semibold uppercase tracking-wider opacity-75">' + info.kicker + "</p>" +
      '    <h3 class="mt-1.5 font-display font-bold text-xl">' + info.title + "</h3>" +
      '    <p class="mt-2.5 text-sm leading-relaxed opacity-80">' + info.body + "</p>" +
      '    <div class="human-hero-avatars mt-4">' +
      '      <img src="/images/pexels-6812434.jpg" alt="Front desk coordinator" loading="lazy"/>' +
      '      <img src="/images/pexels-29647355.jpg" alt="Local shop owner" loading="lazy"/>' +
      '      <img src="/images/pexels-6326161.jpg" alt="Business advisor" loading="lazy"/>' +
      '      <img src="/images/pexels-4872048.jpg" alt="Team member" loading="lazy"/>' +
      "    </div>" +
      "  </div>" +
      "</div>";

    firstSec.appendChild(banner);
  }

  function runInjection() {
    var path = window.location.pathname;
    if (path === "/" || path === "/index.html") {
      injectHomepageImages();
    } else {
      injectSubpageImages();
    }
  }

  var attempts = 0;
  function waitForReactAndInject() {
    attempts++;
    if (isReactHydrated() || attempts > 25) {
      setTimeout(runInjection, 150);
    } else {
      setTimeout(waitForReactAndInject, 100);
    }
  }

  if (document.readyState === "complete") {
    waitForReactAndInject();
  } else {
    window.addEventListener("load", waitForReactAndInject);
  }
})();
