/**
 * BlueCurrent – Core Interactive Behaviors
 * Vanilla JavaScript only (no jQuery, React, Vue, Angular).
 * Handles: Theme toggle, RTL/LTR toggle, Sticky header, Back-to-top,
 * Scroll reveals, Sliders, Dynamic Service Details & Blog Details, Filters,
 * Countdown timer, and 404 Harbor Compass search.
 */

(function () {
  "use strict";

  const THEME_KEY = "bc_theme";
  const DIR_KEY = "bc_dir";
  const BS_LTR_URL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
  const BS_RTL_URL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css";

  /* --------------------------------------------------------------------------
     1. Toast Notification Helper
  -------------------------------------------------------------------------- */
  window.bcShowToast = function (message, iconClass = "bi-check-circle-fill") {
    let toast = document.getElementById("bcToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "bcToast";
      toast.className = "bc-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="bi ${iconClass} bc-text-aqua fs-5"></i><span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  };

  /* --------------------------------------------------------------------------
     2. Theme (Dark / Light) & Direction (LTR / RTL) Persistence
  -------------------------------------------------------------------------- */
  function applyTheme(theme, notify = false) {
    const valid = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch (_) {}

    const btns = document.querySelectorAll("[data-bc-theme-toggle]");
    btns.forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = valid === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
      }
      btn.setAttribute(
        "aria-label",
        valid === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        valid === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    });

    if (notify) {
      window.bcShowToast(
        valid === "dark" ? "Deep Ocean Dark Mode enabled" : "Crisp Daylight Mode enabled",
        valid === "dark" ? "bi-moon-stars-fill" : "bi-sun-fill"
      );
    }
  }

  function applyDirection(dir, notify = false) {
    const valid = dir === "rtl" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", valid);
    try {
      localStorage.setItem(DIR_KEY, valid);
    } catch (_) {}

    const bsLink = document.getElementById("bootstrap-css");
    if (bsLink) {
      const targetHref = valid === "rtl" ? BS_RTL_URL : BS_LTR_URL;
      if (bsLink.getAttribute("href") !== targetHref) {
        bsLink.setAttribute("href", targetHref);
      }
    }

    const btns = document.querySelectorAll("[data-bc-rtl-toggle]");
    btns.forEach((btn) => {
      const label = btn.querySelector(".bc-rtl-label");
      if (label) {
        label.textContent = valid === "rtl" ? "LTR" : "RTL";
      }
      btn.setAttribute(
        "aria-label",
        valid === "rtl" ? "Switch layout to Left-to-Right" : "Switch layout to Right-to-Left"
      );
      btn.setAttribute(
        "title",
        valid === "rtl" ? "Switch to LTR Layout" : "Switch to RTL Layout"
      );
    });

    const footerDirBadge = document.getElementById("footerDirStatus");
    if (footerDirBadge) {
      footerDirBadge.textContent = valid.toUpperCase();
    }

    if (notify) {
      window.bcShowToast(
        valid === "rtl" ? "RTL layout activated" : "LTR layout activated",
        "bi-arrow-left-right"
      );
    }
  }

  function initPreferences() {
    let savedTheme = "light";
    let savedDir = "ltr";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "light";
      savedDir = localStorage.getItem(DIR_KEY) || "ltr";
    } catch (_) {}

    applyTheme(savedTheme, false);
    applyDirection(savedDir, false);

    document.querySelectorAll("[data-bc-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    });

    document.querySelectorAll("[data-bc-rtl-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("dir");
        applyDirection(current === "rtl" ? "ltr" : "rtl", true);
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Sticky Header, Back-to-Top & Reading Progress Bar
  -------------------------------------------------------------------------- */
  function initScrollChrome() {
    const header = document.querySelector(".bc-header");
    const backTop = document.getElementById("bcBackToTop");
    const progress = document.getElementById("bcReadingProgress");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", y > 20);
      }
      if (backTop) {
        backTop.classList.toggle("show", y > 360);
      }
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        progress.style.transform = `scaleX(${pct})`;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. Scroll Reveal Animations
  -------------------------------------------------------------------------- */
  function initRevealObserver() {
    const items = document.querySelectorAll(".bc-reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));

    // Safety fallback so nothing stays hidden in fast programmatic scrolls
    setTimeout(() => {
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add("is-visible");
        }
      });
    }, 600);
  }

  /* --------------------------------------------------------------------------
     5. Home 1: Popular Experiences Interactive Slider
  -------------------------------------------------------------------------- */
  function initExperiencesSlider() {
    const track = document.getElementById("experiencesSliderTrack");
    if (!track) return;

    const prevBtn = document.getElementById("sliderPrevBtn");
    const nextBtn = document.getElementById("sliderNextBtn");
    const dots = document.querySelectorAll(".bc-slider-dot");
    const slides = track.querySelectorAll(".bc-slide-item");

    function getStepWidth() {
      if (!slides.length) return 320;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap) || 20;
      return slides[0].getBoundingClientRect().width + gap;
    }

    function scrollSlide(direction) {
      const isRtl = document.documentElement.getAttribute("dir") === "rtl";
      const multiplier = isRtl ? -direction : direction;
      track.scrollBy({ left: getStepWidth() * multiplier, behavior: "smooth" });
    }

    if (prevBtn) prevBtn.addEventListener("click", () => scrollSlide(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollSlide(1));

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        const isRtl = document.documentElement.getAttribute("dir") === "rtl";
        const offset = getStepWidth() * idx;
        track.scrollTo({ left: isRtl ? -offset : offset, behavior: "smooth" });
        dots.forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });

    track.addEventListener(
      "scroll",
      () => {
        if (!dots.length) return;
        const step = getStepWidth();
        const pos = Math.abs(track.scrollLeft);
        const activeIndex = Math.min(dots.length - 1, Math.round(pos / step));
        dots.forEach((d, idx) => d.classList.toggle("active", idx === activeIndex));
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     6. Home 1: Destination Highlights Switcher & Quick Planner
  -------------------------------------------------------------------------- */
  function initHome1Features() {
    const destButtons = document.querySelectorAll("[data-dest-key]");
    if (destButtons.length && window.BC_DATA && window.BC_DATA.destinations) {
      const imgEl = document.getElementById("destSpotlightImg");
      const nameEl = document.getElementById("destSpotlightName");
      const regionEl = document.getElementById("destSpotlightRegion");
      const descEl = document.getElementById("destSpotlightDesc");
      const visEl = document.getElementById("destSpotlightVis");
      const seasonEl = document.getElementById("destSpotlightSeason");
      const wildEl = document.getElementById("destSpotlightWildlife");
      const sportsEl = document.getElementById("destSpotlightSports");

      destButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-dest-key");
          const dest = window.BC_DATA.destinations[key];
          if (!dest) return;

          destButtons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          if (imgEl) {
            imgEl.src = dest.image;
            imgEl.alt = dest.name;
          }
          if (nameEl) nameEl.textContent = dest.name;
          if (regionEl) regionEl.textContent = dest.region;
          if (descEl) descEl.textContent = dest.desc;
          if (visEl) visEl.textContent = dest.visibility;
          if (seasonEl) seasonEl.textContent = dest.season;
          if (wildEl) wildEl.textContent = dest.wildlife;
          if (sportsEl) sportsEl.textContent = dest.sports;
        });
      });
    }

    // Home 1 Quick Trip Planner -> Contact Page redirect with query params
    const plannerForm = document.getElementById("homePlannerForm");
    if (plannerForm) {
      plannerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const activity = document.getElementById("plannerSport")?.value || "scuba-diving";
        const guests = document.getElementById("plannerGuests")?.value || "2";
        const season = document.getElementById("plannerSeason")?.value || "Morning Tide";
        const params = new URLSearchParams({ activity, guests, window: season });
        window.location.href = `contact.html?${params.toString()}#enquiry-form`;
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Home 2: Sport Discipline Switcher & Surf Quiver Selector
  -------------------------------------------------------------------------- */
  function initHome2Features() {
    const sportPills = document.querySelectorAll("[data-h2-sport]");
    if (sportPills.length && window.BC_DATA && window.BC_DATA.activities) {
      const cardImg = document.getElementById("h2HeroImg");
      const heroBg = document.getElementById("h2HeroBg");
      const cardBadge = document.getElementById("h2HeroBadge");
      const cardTitle = document.getElementById("h2HeroTitle");
      const cardDesc = document.getElementById("h2HeroDesc");
      const cardMeta1 = document.getElementById("h2HeroMeta1");
      const cardMeta2 = document.getElementById("h2HeroMeta2");
      const cardLink = document.getElementById("h2HeroLink");

      sportPills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const id = pill.getAttribute("data-h2-sport");
          const act = window.BC_DATA.activities[id];
          if (!act) return;

          sportPills.forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");

          if (cardImg) {
            cardImg.src = act.image;
            cardImg.alt = act.title;
          }
          if (heroBg) {
            heroBg.src = act.image;
            heroBg.alt = act.title;
          }
          if (cardBadge) cardBadge.textContent = act.badge;
          if (cardTitle) cardTitle.textContent = act.title;
          if (cardDesc) cardDesc.textContent = act.tagline;
          if (cardMeta1) cardMeta1.textContent = act.duration;
          if (cardMeta2) cardMeta2.textContent = act.groupRatio;
          if (cardLink) cardLink.href = `service-details.html?activity=${act.id}`;
        });
      });
    }

    // Home 2 Kayak Route Difficulty Toggle
    const kayakBtns = document.querySelectorAll("[data-kayak-route]");
    if (kayakBtns.length) {
      const titleEl = document.getElementById("kayakRouteTitle");
      const distEl = document.getElementById("kayakRouteDist");
      const tideEl = document.getElementById("kayakRouteTide");
      const noteEl = document.getElementById("kayakRouteNote");

      const routes = {
        lagoon: {
          title: "Sheltered Sea Cave Loop",
          dist: "5.2 km • Calm Glass",
          tide: "All Morning Windows",
          note: "Ideal for first-time paddlers and families exploring glowing coastal arches."
        },
        headland: {
          title: "Basalt Headland & Reef Crossing",
          dist: "11.5 km • Moderate Swell",
          tide: "Slack High Tide Window",
          note: "Open-water coastal touring past limestone cliffs with midway reef snorkel stop."
        }
      };

      kayakBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-kayak-route");
          const data = routes[key];
          if (!data) return;
          kayakBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          if (titleEl) titleEl.textContent = data.title;
          if (distEl) distEl.textContent = data.dist;
          if (tideEl) tideEl.textContent = data.tide;
          if (noteEl) noteEl.textContent = data.note;
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. Services Catalog Filter & Group Charter Estimator
  -------------------------------------------------------------------------- */
  function initServicesPage() {
    const filterBtns = document.querySelectorAll("[data-service-filter]");
    const cards = document.querySelectorAll(".bc-service-item");
    const countEl = document.getElementById("servicesVisibleCount");

    if (filterBtns.length && cards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const filter = btn.getAttribute("data-service-filter");
          filterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          let visibleCount = 0;
          cards.forEach((card) => {
            const tags = (card.getAttribute("data-categories") || "").split(" ");
            const show = filter === "all" || tags.includes(filter);
            card.classList.toggle("d-none", !show);
            if (show) visibleCount++;
          });

          if (countEl) {
            countEl.textContent = `${visibleCount} ${visibleCount === 1 ? "experience" : "experiences"} shown`;
          }
        });
      });
    }

    // Group Charter Estimator
    const guestsInput = document.getElementById("charterGuestsRange");
    const guestsVal = document.getElementById("charterGuestsVal");
    const charterVessel = document.getElementById("charterVesselRec");
    const charterEstimate = document.getElementById("charterPriceEstimate");
    const charterCta = document.getElementById("charterRequestLink");

    function updateCharterEstimator() {
      if (!guestsInput) return;
      const g = parseInt(guestsInput.value, 10) || 8;
      if (guestsVal) guestsVal.textContent = `${g} Guests`;

      let vessel = "28ft Express Dive & Snorkel RIB";
      let perGuest = 115;
      if (g > 18) {
        vessel = "Dual 44ft Expedition Catamaran Fleet";
        perGuest = 98;
      } else if (g > 10) {
        vessel = "44ft BlueCurrent Sailing Catamaran";
        perGuest = 105;
      }

      const total = g * perGuest;
      if (charterVessel) charterVessel.textContent = vessel;
      if (charterEstimate) charterEstimate.textContent = `Est. $${total.toLocaleString()} ($${perGuest}/guest)`;
      if (charterCta) charterCta.href = `contact.html?activity=catamaran-sailing&guests=${g}#enquiry-form`;
    }

    if (guestsInput) {
      guestsInput.addEventListener("input", updateCharterEstimator);
      updateCharterEstimator();
    }
  }

  /* --------------------------------------------------------------------------
     9. Service Details Dynamic Renderer (?activity=...)
  -------------------------------------------------------------------------- */
  function initServiceDetailsPage() {
    const root = document.getElementById("serviceDetailsRoot");
    if (!root || !window.BC_DATA || !window.BC_DATA.activities) return;

    const activities = window.BC_DATA.activities;
    const params = new URLSearchParams(window.location.search);
    let currentKey = params.get("activity") || "scuba-diving";
    if (!activities[currentKey]) currentKey = "scuba-diving";

    function renderActivity(key, updateUrl = false) {
      const act = activities[key];
      if (!act) return;

      document.querySelectorAll("[data-activity-switch]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-activity-switch") === key);
      });

      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      setText("sdEyebrow", act.eyebrow);
      setText("sdTitle", act.title);
      setText("sdBreadcrumbTitle", act.title);
      setText("sdTagline", act.tagline);
      setText("sdBadge", act.badge);
      setText("sdDuration", act.duration);
      setText("sdPrice", act.price);
      setText("sdRating", act.rating);
      setText("sdWaterTemp", act.waterTemp);
      setText("sdVisibility", act.visibility);
      setText("sdRatio", act.groupRatio);
      setText("sdSummary", act.summary);

      const heroImg = document.getElementById("sdHeroImg");
      if (heroImg) {
        heroImg.src = act.image;
        heroImg.alt = act.title;
      }
      const heroBg = document.getElementById("sdHeroBg");
      if (heroBg) {
        heroBg.src = act.image;
        heroBg.alt = act.title;
      }
      const secImg = document.getElementById("sdSecondaryImg");
      if (secImg) {
        secImg.src = act.secondaryImage;
        secImg.alt = `${act.title} gear and coastal overview`;
      }

      const highlightsEl = document.getElementById("sdHighlightsList");
      if (highlightsEl) {
        highlightsEl.innerHTML = act.highlights
          .map(
            (item) =>
              `<li class="d-flex align-items-start gap-2 mb-2"><i class="bi bi-check2-circle bc-text-turquoise fs-5 flex-shrink-0"></i><span>${item}</span></li>`
          )
          .join("");
      }

      const itinEl = document.getElementById("sdItineraryTimeline");
      if (itinEl) {
        itinEl.innerHTML = act.itinerary
          .map(
            (step) => `
            <div class="bc-timeline-item">
              <span class="bc-timeline-dot"></span>
              <span class="bc-badge-aqua d-inline-block mb-1">${step.time}</span>
              <h3 class="h6 fw-bold mb-1">${step.title}</h3>
              <p class="mb-0 bc-text-secondary small">${step.desc}</p>
            </div>`
          )
          .join("");
      }

      const levelsEl = document.getElementById("sdLevelsGrid");
      if (levelsEl) {
        levelsEl.innerHTML = act.levels
          .map(
            (lv, i) => `
            <div class="col-md-4">
              <div class="bc-card p-4">
                <div class="d-flex align-items-center justify-content-between mb-3">
                  <span class="${i === 1 ? "bc-badge-coral" : "bc-badge-aqua"}">Tier 0${i + 1}</span>
                  <span class="small fw-semibold bc-text-muted">${lv.depth}</span>
                </div>
                <h3 class="h5 fw-bold mb-2">${lv.level}</h3>
                <p class="small fw-semibold bc-text-turquoise mb-2"><i class="bi bi-shield-check me-1"></i>${lv.req}</p>
                <p class="small bc-text-secondary mb-0">${lv.desc}</p>
              </div>
            </div>`
          )
          .join("");
      }

      const schedEl = document.getElementById("sdSchedulesList");
      if (schedEl) {
        schedEl.innerHTML = act.schedules
          .map(
            (s) => `
            <div class="p-3 rounded-4 border mb-3" style="border-color: var(--bc-border) !important; background: var(--bc-card-bg);">
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                <strong class="font-display">${s.window}</strong>
                <span class="bc-badge-aqua">${s.time}</span>
              </div>
              <p class="mb-0 small bc-text-secondary">${s.note}</p>
            </div>`
          )
          .join("");
      }

      const gearEl = document.getElementById("sdEquipmentList");
      if (gearEl) {
        gearEl.innerHTML = act.equipment
          .map(
            (g) =>
              `<li class="d-flex align-items-start gap-2 mb-2"><i class="bi bi-box-seam bc-text-turquoise flex-shrink-0 mt-1"></i><span>${g}</span></li>`
          )
          .join("");
      }

      const safeEl = document.getElementById("sdSafetyList");
      if (safeEl) {
        safeEl.innerHTML = act.safety
          .map(
            (sf) =>
              `<li class="d-flex align-items-start gap-2 mb-2"><i class="bi bi-shield-fill-check bc-text-coral flex-shrink-0 mt-1"></i><span>${sf}</span></li>`
          )
          .join("");
      }

      const contactBtn = document.getElementById("sdContactCtaBtn");
      if (contactBtn) {
        contactBtn.href = `contact.html?activity=${act.id}#enquiry-form`;
      }
      const hiddenSport = document.getElementById("qaSportHidden");
      if (hiddenSport) {
        hiddenSport.value = act.title;
      }

      document.title = `${act.title} | BlueCurrent Marine Adventures`;

      if (updateUrl) {
        const nextUrl = `${window.location.pathname}?activity=${key}`;
        window.history.replaceState({}, "", nextUrl);
      }
    }

    renderActivity(currentKey, false);

    document.querySelectorAll("[data-activity-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextKey = btn.getAttribute("data-activity-switch");
        renderActivity(nextKey, true);
      });
    });
  }

  /* --------------------------------------------------------------------------
     10. Blog Filters & Blog Details Dynamic Renderer (?article=...)
  -------------------------------------------------------------------------- */
  function initBlogPage() {
    const filterBtns = document.querySelectorAll("[data-blog-cat]");
    const searchInput = document.getElementById("blogSearchInput");
    const items = document.querySelectorAll(".bc-blog-item");
    const emptyState = document.getElementById("blogEmptyState");

    if (!items.length) return;

    let activeCat = "all";

    function applyBlogFilter() {
      const q = (searchInput?.value || "").trim().toLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const cat = (item.getAttribute("data-category") || "").toLowerCase();
        const text = item.textContent.toLowerCase();
        const matchCat = activeCat === "all" || cat === activeCat.toLowerCase();
        const matchQuery = !q || text.includes(q);
        const show = matchCat && matchQuery;
        item.classList.toggle("d-none", !show);
        if (show) visible++;
      });

      if (emptyState) {
        emptyState.classList.toggle("d-none", visible > 0);
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-blog-cat") || "all";
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyBlogFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyBlogFilter);
    }
  }

  function initBlogDetailsPage() {
    const root = document.getElementById("blogDetailsRoot");
    if (!root || !window.BC_DATA || !window.BC_DATA.articles) return;

    const articles = window.BC_DATA.articles;
    const params = new URLSearchParams(window.location.search);
    let key = params.get("article") || "emerald-trench";
    if (!articles[key]) key = "emerald-trench";
    const art = articles[key];

    const cardImg = params.get("img");
    const safeImg =
      cardImg && /^assets\/img\/[A-Za-z0-9\-_.]+\.(jpg|jpeg|png|webp)$/i.test(cardImg)
        ? cardImg
        : null;
    const heroSrc = safeImg || art.image;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("bdCategory", art.category);
    setText("bdTitle", art.title);
    setText("bdBreadcrumbTitle", art.title);
    setText("bdSubtitle", art.subtitle);
    setText("bdDate", art.date);
    setText("bdReadTime", art.readTime);
    setText("bdAuthorTop", art.author.name);
    setText("bdAuthorName", art.author.name);
    setText("bdAuthorRole", art.author.role);
    setText("bdAuthorBio", art.author.bio);
    setText("bdLocation", art.location);
    setText("bdConditions", art.conditions);
    setText("bdWildlife", art.wildlife);
    setText("bdGearUsed", art.gearUsed);
    setText("bdPullQuote", `“${art.quote}”`);

    const heroImg = document.getElementById("bdHeroImg");
    if (heroImg) {
      heroImg.src = heroSrc;
      heroImg.alt = art.title;
    }
    const heroBg = document.getElementById("bdHeroBg");
    if (heroBg) {
      heroBg.src = heroSrc;
      heroBg.alt = art.title;
    }
    const inlineImg = document.getElementById("bdInlineImg");
    if (inlineImg) {
      inlineImg.src = art.inlineImage;
      inlineImg.alt = `${art.location} marine view`;
    }
    const avatarImg = document.getElementById("bdAuthorAvatar");
    if (avatarImg) {
      avatarImg.src = art.author.avatar;
      avatarImg.alt = art.author.name;
    }

    const bodyEl = document.getElementById("bdProseBody");
    if (bodyEl && art.paragraphs.length >= 4) {
      bodyEl.innerHTML = `
        <p class="bc-dropcap">${art.paragraphs[0]}</p>
        <p>${art.paragraphs[1]}</p>
        <blockquote class="bc-pullquote">${art.quote}</blockquote>
        <h2>On the Water: Reading the Marine Current</h2>
        <p>${art.paragraphs[2]}</p>
        <figure class="my-4">
          <div class="bc-photo-frame ratio ratio-16x9">
            <img src="${art.inlineImage}" alt="${art.location}">
          </div>
          <figcaption class="small bc-text-muted mt-2 text-center">Field conditions documented near ${art.location} (${art.conditions}).</figcaption>
        </figure>
        <h2>Key Ocean Takeaways for Your Next Trip</h2>
        <p>${art.paragraphs[3]}</p>
        <div class="p-4 rounded-4 mt-4" style="background: var(--bc-surface); border: 1px solid var(--bc-border);">
          <h3 class="h5 fw-bold mb-3"><i class="bi bi-compass bc-text-turquoise me-2"></i>Crew Field Checklist</h3>
          <ul class="list-unstyled mb-0">
            ${art.takeaways
              .map(
                (t) =>
                  `<li class="d-flex align-items-start gap-2 mb-2"><i class="bi bi-check2-circle bc-text-coral mt-1 flex-shrink-0"></i><span>${t}</span></li>`
              )
              .join("")}
          </ul>
        </div>
      `;
    }

    const relatedGrid = document.getElementById("bdRelatedGrid");
    if (relatedGrid) {
      const others = Object.values(articles)
        .filter((a) => a.id !== art.id)
        .slice(0, 3);
      relatedGrid.innerHTML = others
        .map(
          (item) => `
          <div class="col-md-4">
            <article class="bc-card">
              <div class="bc-card-media">
                <img src="${item.image}" alt="${item.title}">
                <span class="bc-card-badge-float">${item.category}</span>
              </div>
              <div class="bc-card-body">
                <div class="bc-card-meta">
                  <span><i class="bi bi-clock"></i>${item.readTime}</span>
                  <span><i class="bi bi-person"></i>${item.author.name}</span>
                </div>
                <h3 class="h5 fw-bold mb-2">${item.title}</h3>
                <p class="small bc-text-secondary mb-3 flex-grow-1">${item.subtitle}</p>
                <a href="blog-details.html?article=${item.id}" class="fw-semibold d-inline-flex align-items-center gap-1">
                  Read Dispatch <i class="bi bi-arrow-right bc-flip-rtl"></i>
                </a>
              </div>
            </article>
          </div>`
        )
        .join("");
    }

    document.title = `${art.title} | BlueCurrent Ocean Journal`;
  }

  /* --------------------------------------------------------------------------
     11. 404 Interactive Harbor Compass Search
  -------------------------------------------------------------------------- */
  function init404Search() {
    const input = document.getElementById("harborSearchInput");
    const resultsBox = document.getElementById("harborSearchResults");
    if (!input || !resultsBox || !window.BC_DATA) return;

    const routes = window.BC_DATA.searchRoutes || [];

    function renderRoutes(query) {
      const q = query.trim().toLowerCase();
      const filtered = q
        ? routes.filter(
            (r) =>
              r.title.toLowerCase().includes(q) ||
              r.tag.toLowerCase().includes(q) ||
              r.keywords.toLowerCase().includes(q)
          )
        : routes.slice(0, 6);

      if (!filtered.length) {
        resultsBox.innerHTML = `<div class="col-12 text-center py-3 bc-text-muted">No matching coordinates found. Try searching <strong>scuba</strong>, <strong>kayak</strong>, <strong>surf</strong>, or <strong>contact</strong>.</div>`;
        return;
      }

      resultsBox.innerHTML = filtered
        .slice(0, 6)
        .map(
          (r) => `
          <div class="col-md-6">
            <a href="${r.url}" class="d-flex align-items-center justify-content-between p-3 rounded-4 border text-decoration-none h-100" style="background: var(--bc-card-bg); border-color: var(--bc-border) !important; color: var(--bc-text);">
              <div>
                <span class="bc-badge-aqua d-inline-block mb-1">${r.tag}</span>
                <div class="fw-semibold">${r.title}</div>
              </div>
              <i class="bi bi-arrow-right fs-5 bc-text-turquoise bc-flip-rtl"></i>
            </a>
          </div>`
        )
        .join("");
    }

    renderRoutes("");
    input.addEventListener("input", () => renderRoutes(input.value));
  }

  /* --------------------------------------------------------------------------
     12. Coming Soon Live Countdown Timer
  -------------------------------------------------------------------------- */
  function initCountdown() {
    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMins");
    const secsEl = document.getElementById("cdSecs");
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // Target 39 days from current date (or fixed launch milestone in Jan 2027)
    const targetMs = new Date("2027-01-15T08:00:00Z").getTime();

    function tick() {
      const now = Date.now();
      let diff = Math.max(0, targetMs - now);
      if (diff === 0) {
        // Keep countdown alive gracefully if system clock is set later
        diff = 32 * 86400000 + 14 * 3600000;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      daysEl.textContent = String(d).padStart(2, "0");
      hoursEl.textContent = String(h).padStart(2, "0");
      minsEl.textContent = String(m).padStart(2, "0");
      secsEl.textContent = String(s).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------------------
     13. Copy-to-Clipboard Interactions
  -------------------------------------------------------------------------- */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy") === "current-url"
          ? window.location.href
          : btn.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(() => {
            window.bcShowToast(`Copied: ${val}`, "bi-clipboard-check-fill");
          }).catch(() => {
            window.bcShowToast("Link ready to share!", "bi-share-fill");
          });
        } else {
          window.bcShowToast(`Ready: ${val}`, "bi-clipboard-check-fill");
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Boot Everything on DOMContentLoaded
  -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreferences();
    initScrollChrome();
    initRevealObserver();
    initExperiencesSlider();
    initHome1Features();
    initHome2Features();
    initServicesPage();
    initServiceDetailsPage();
    initBlogPage();
    initBlogDetailsPage();
    init404Search();
    initCountdown();
    initCopyButtons();
  });
})();
