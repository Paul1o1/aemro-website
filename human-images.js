/* Injects all 19 Pexels human photos across the homepage and all 62 subpages
   immediately on DOMContentLoaded with friendly, plain-English copy. */
(function () {
  function pickSubpagePhoto(path) {
    var p = path.toLowerCase();
    if (/dental|physio|med-spas|vet/.test(p)) {
      return {
        src: "/images/pexels-3845766.jpg",
        alt: "Clinic specialist caring for a patient",
        kicker: "Built for busy clinics",
        title: "Every patient call answered, even when you're with someone",
        body: "Keep your front desk calm while Aemro answers missed calls, books appointments, and sends friendly reminders."
      };
    }
    if (/auto-repair|collision/.test(p)) {
      return {
        src: "/images/pexels-4489749.jpg",
        alt: "Auto mechanic inspecting a vehicle",
        kicker: "Built for hands-on shops",
        title: "Never miss a tow, estimate, or service bay booking",
        body: "When your team is under the hood, Aemro picks up the phone, texts back missed callers, and fills your bays."
      };
    }
    if (/detailing|dealership/.test(p)) {
      return {
        src: "/images/pexels-3806288.jpg",
        alt: "Technician working on a car engine",
        kicker: "Built for auto & detailing pros",
        title: "Turn every quote call into a booked appointment",
        body: "Answer questions fast, book drop-offs automatically, and send reminders so bays stay full."
      };
    }
    if (/salons/.test(p)) {
      return {
        src: "/images/pexels-8834025.jpg",
        alt: "Salon stylist smiling in studio",
        kicker: "Built for salons & studios",
        title: "Stay with your client in the chair — we'll handle the phone",
        body: "Clients book online or by call 24/7, get automatic reminders, and come back for their next visit."
      };
    }
    if (/wedding|event-venues/.test(p)) {
      return {
        src: "/images/pexels-3993444.jpg",
        alt: "Client relaxing at a studio appointment",
        kicker: "Built for events & personal services",
        title: "Give every inquiry a warm, prompt reply",
        body: "Capture event dates, answer common questions, and book consultations even on busy weekends."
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
        title: "Reply to every lead in seconds, even during showings",
        body: "Qualify buyers, schedule viewings, and keep every follow-up moving without losing the personal touch."
      };
    }
    if (/law|accounting|financial|insurance|immigration/.test(p)) {
      return {
        src: "/images/pexels-7642122.jpg",
        alt: "Professional advisor smiling in office",
        kicker: "Built for client-first practices",
        title: "Warm, reliable intake for every new inquiry",
        body: "Capture caller details, book consultations, and keep clients informed without extra admin work."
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
    if (/tutoring|daycares/.test(p)) {
      return {
        src: "/images/pexels-8423062.jpg",
        alt: "Friendly instructor smiling in a classroom",
        kicker: "Built for schools, tutors & programs",
        title: "Fill every class and answer parent questions fast",
        body: "Schedule trial lessons, send reminders, and follow up with families automatically."
      };
    }
    if (/career|driving/.test(p)) {
      return {
        src: "/images/pexels-8617627.jpg",
        alt: "Instructor helping a student",
        kicker: "Built for training & instruction",
        title: "Keep students booked and showing up on time",
        body: "Handle registrations, lesson reminders, and follow-ups from one simple place."
      };
    }
    if (/about|contact|why-aemro|guarantee|trust|demo/.test(p)) {
      return {
        src: "/images/pexels-7648047.jpg",
        alt: "Aemro Canadian team smiling together",
        kicker: "Real people behind the system",
        title: "A Canadian team that sets it up and stands behind it",
        body: "You never get handed an empty login. Our staff sets up your phone line, calendar, and follow-ups with you."
      };
    }
    if (/online-store|shop|grow/.test(p)) {
      return {
        src: "/images/pexels-29647355.jpg",
        alt: "Local business owner smiling",
        kicker: "Built for everyday business owners",
        title: "Look like a full front-desk team from day one",
        body: "Answer every call, collect payments, and follow up with past customers automatically."
      };
    }
    if (/^\/ai/.test(p)) {
      return {
        src: "/images/pexels-4872048.jpg",
        alt: "Team member reviewing messages on a tablet",
        kicker: "Helpful AI, backed by people",
        title: "24/7 answers that still sound warm and human",
        body: "Aemro answers calls, texts, and reviews around the clock while our team monitors quality."
      };
    }
    if (/^\/features\/(inbox|calendar|reminders)/.test(p)) {
      return {
        src: "/images/pexels-6812434.jpg",
        alt: "Friendly front desk coordinator",
        kicker: "Simple day-to-day tools",
        title: "Every call, text, and booking in one calm place",
        body: "No more sticky notes or missed voicemails — see every customer conversation at a glance."
      };
    }
    if (/^\/features\/(team|crm|customers)/.test(p)) {
      return {
        src: "/images/pexels-7513068.jpg",
        alt: "Service team smiling together",
        kicker: "Made for your whole team",
        title: "Keep everyone on the same page without extra meetings",
        body: "Your staff can see upcoming jobs, customer notes, and messages from any phone or computer."
      };
    }
    if (/^\/features/.test(p)) {
      return {
        src: "/images/pexels-6196694.jpg",
        alt: "Service team working together in a bright space",
        kicker: "Everything connected",
        title: "One simple system instead of five messy apps",
        body: "Bookings, invoices, reminders, and follow-ups work together out of the box."
      };
    }
    if (/pricing|schedule|platform|resources|integrations/.test(p)) {
      return {
        src: "/images/pexels-5212648.jpg",
        alt: "Friendly instructor and group smiling",
        kicker: "Plain, honest setup",
        title: "Live in 5 business days with real people helping you",
        body: "No long contracts or confusing tech setup — pick a plan and our team gets everything running."
      };
    }
    return {
      src: "/images/pexels-6326161.jpg",
      alt: "Small business owner reviewing notes over coffee",
      kicker: "Human service + smart tools",
      title: "Every call answered, every lead followed up",
      body: "Backed by real people who set up your system in 5 business days and check in as you grow."
    };
  }

  function injectHomepageImages() {
    // 1. Hero: prominent friendly showcase right inside #hero, and hide the crowding empty iframe box
    var hero = document.getElementById("hero");
    if (hero && !hero.querySelector(".human-hero-showcase")) {
      var demoFrame = hero.querySelector('iframe[src*="hero/demo.html"]');
      if (demoFrame) {
        var wrapper = demoFrame.closest(".relative.mx-auto, .mt-10, .mt-12, .mt-14") || demoFrame.parentElement.parentElement;
        if (wrapper && wrapper !== hero) {
          wrapper.style.display = "none";
        }
      }
      var heroContainer = hero.querySelector(".wrap, .max-w-6xl, .max-w-5xl") || hero;
      var showcase = document.createElement("div");
      showcase.className = "human-hero-showcase";
      showcase.innerHTML =
        '<div class="human-hero-showcase-media">' +
        '  <img src="/images/pexels-6812434.jpg" alt="Friendly front desk coordinator welcoming clients"/>' +
        "</div>" +
        '<div class="human-hero-showcase-copy">' +
        '  <p class="text-xs font-semibold uppercase tracking-wider opacity-75">Made for real-world businesses</p>' +
        '  <h2 class="mt-1.5 font-display font-bold text-xl leading-snug">Warm, reliable help for your front desk — day and night</h2>' +
        '  <p class="mt-2.5 text-sm leading-relaxed opacity-80">Whether you are with a patient, under a car, or off the clock, every caller gets a friendly answer and a real booking — backed by our Canadian team.</p>' +
        '  <div class="flex items-center gap-3 mt-4">' +
        '    <div class="human-hero-avatars">' +
        '      <img src="/images/pexels-29647355.jpg" alt="Local shop owner"/>' +
        '      <img src="/images/pexels-6326161.jpg" alt="Business advisor"/>' +
        '      <img src="/images/pexels-4872048.jpg" alt="Office manager"/>' +
        '      <img src="/images/pexels-7648047.jpg" alt="Canadian support team"/>' +
        "    </div>" +
        '    <span class="text-xs opacity-75">40+ ready-made business setups</span>' +
        "  </div>" +
        "</div>";
      heroContainer.appendChild(showcase);
    }

    // 2. #ways: photos on "Do it yourself" and "Done for you"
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

    // 3. #path: 3-step human story strip
    var pathSec = document.getElementById("path");
    if (pathSec && !pathSec.querySelector(".human-story-strip")) {
      var pathLead = pathSec.querySelector("p");
      if (pathLead && pathLead.parentElement) {
        var story = document.createElement("div");
        story.className = "human-story-strip";
        story.innerHTML =
          '<div class="human-story-card">' +
          '  <img src="/images/pexels-6812434.jpg" alt="Front desk greeting a caller" loading="lazy"/>' +
          '  <div class="p-4"><p class="font-semibold text-sm">1. Every call gets answered</p><p class="text-xs opacity-75 mt-1">No more losing callers to voicemail when you are busy with a customer.</p></div>' +
          "</div>" +
          '<div class="human-story-card">' +
          '  <img src="/images/pexels-8293743.jpg" alt="Advisor booking a client appointment" loading="lazy"/>' +
          '  <div class="p-4"><p class="font-semibold text-sm">2. Booked right onto your calendar</p><p class="text-xs opacity-75 mt-1">Callers pick a time, get a confirmation text, and show up prepared.</p></div>' +
          "</div>" +
          '<div class="human-story-card">' +
          '  <img src="/images/pexels-5212648.jpg" alt="Happy clients returning" loading="lazy"/>' +
          '  <div class="p-4"><p class="font-semibold text-sm">3. Clients come back &amp; refer friends</p><p class="text-xs opacity-75 mt-1">Friendly follow-ups ask for reviews and invite past clients back.</p></div>' +
          "</div>";
        pathLead.parentElement.insertBefore(story, pathLead.nextSibling);
      }
    }

    // 4. #industries: 8-photo grid of real people at work
    var industries = document.getElementById("industries");
    if (industries && !industries.querySelector(".industry-photo-grid")) {
      var ul = industries.querySelector("ul");
      if (ul && ul.parentElement) {
        var grid = document.createElement("div");
        grid.className = "industry-photo-grid";
        var tiles = [
          { src: "/images/pexels-3845766.jpg", title: "Dental & Clinics", sub: "Patient intake & reminders" },
          { src: "/images/pexels-4489749.jpg", title: "Auto & Collision", sub: "Estimates & bay scheduling" },
          { src: "/images/pexels-3806288.jpg", title: "Detailing & Mechanics", sub: "Quick quotes & drop-offs" },
          { src: "/images/pexels-8834025.jpg", title: "Hair Salons", sub: "Online booking & rebooking" },
          { src: "/images/pexels-3993444.jpg", title: "Spas & Wellness", sub: "Calm, 24/7 scheduling" },
          { src: "/images/pexels-5591782.jpg", title: "Cleaning Services", sub: "Recurring jobs & deposits" },
          { src: "/images/pexels-6739935.jpg", title: "Fitness & Gyms", sub: "Trial passes & follow-ups" },
          { src: "/images/pexels-8423062.jpg", title: "Tutoring & Schools", sub: "Parent inquiries & classes" }
        ];
        grid.innerHTML = tiles
          .map(function (t) {
            return (
              '<div class="industry-photo-tile">' +
              '<img src="' + t.src + '" alt="' + t.title + '" loading="lazy"/>' +
              '<div class="p-3.5"><p class="font-semibold text-sm">' + t.title + '</p><p class="text-xs opacity-75 mt-0.5">' + t.sub + "</p></div>" +
              "</div>"
            );
          })
          .join("");
        ul.parentElement.insertBefore(grid, ul);
      }
    }

    // 5. #people: Canadian team photo banner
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
          '<div class="human-hero-avatars mt-4">' +
          '  <img src="/images/pexels-7513068.jpg" alt="Support specialist" loading="lazy"/>' +
          '  <img src="/images/pexels-7642122.jpg" alt="Account advisor" loading="lazy"/>' +
          '  <img src="/images/pexels-6196694.jpg" alt="Setup team" loading="lazy"/>' +
          '  <img src="/images/pexels-8617627.jpg" alt="Training specialist" loading="lazy"/>' +
          "</div>" +
          "</div>";
        panel.parentElement.insertBefore(banner, panel);
      }
    }

    // 6. #cta: human portrait strip above final heading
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
          '<img src="/images/pexels-4872048.jpg" alt="Team member" loading="lazy"/>' +
          '<img src="/images/pexels-7648047.jpg" alt="Support team" loading="lazy"/>';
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
      '  <img src="' + info.src + '" alt="' + info.alt + '"/>' +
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInjection);
  } else {
    runInjection();
  }
})();
