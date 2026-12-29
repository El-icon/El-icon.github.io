(() => {
  const root = document.documentElement;
  root.classList.add('js-motion');
  window.addEventListener('load', () => root.classList.remove('boot'));

  // The original HTML referenced server-relative /img files from DPX. They do not exist in this local project,
  // so map each slot to a stable, high-resolution image while keeping the original image dimensions and placement.
  const imageMap = {
    'service-webdesign.webp': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90',
    'service-uiux.webp': 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=90',
    'project-darrphillm.webp': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90',
    'project-acoa-farms.webp': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=90',
    'project-ppc-limited.webp': 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=90',
    'phone-mockup.webp': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=90',
    'hero-webdesign.webp': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90',
    'app-profile.webp': 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=90',
    'app-dashboard.webp': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90',
    'post-local-seo.webp': 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=90'
  };
  document.querySelectorAll('img').forEach(img => {
    const original = img.getAttribute('src') || '';
    const filename = original.split('/').pop().split('?')[0];
    if (imageMap[filename]) img.src = imageMap[filename];
    img.addEventListener('error', () => {
      img.classList.add('image-unavailable');
      const parent = img.closest('.case-media, .blog-media, .stat-img, .wwd-side, .phone-stage');
      if (parent) parent.classList.add('image-fallback');
    }, { once: true });
  });
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.removeAttribute('src');
    heroVideo.removeAttribute('autoplay');
    heroVideo.removeAttribute('controls');
    heroVideo.load();
  }

  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  if (nav && burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('menu-open', open);
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        nav.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Reveal content as it enters the viewport, without hiding content in older browsers.
  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealEls.forEach(el => {
      if (!el.classList.contains('is-revealed')) observer.observe(el);
      else observer.observe(el);
    });
  } else revealEls.forEach(el => el.classList.add('is-revealed'));

  // Keep the selected navigation state in sync with the visible section.
  const sections = ['about', 'work', 'services', 'insights', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(section => activeObserver.observe(section));
  }

  // Light tilt on the app/device visual, disabled on touch devices.
  const tilt = document.querySelector('.phone-tilt');
  const stage = document.querySelector('.phone-stage');
  if (tilt && stage && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    stage.addEventListener('pointermove', event => {
      const r = stage.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -5}deg)`;
    });
    stage.addEventListener('pointerleave', () => tilt.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)');
  }

  // FAQ: native <details> behaviour stays accessible; keep one open at a time.
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq-item[open]').forEach(other => { if (other !== item) other.open = false; });
    });
  });



  //  <!------------What We Do header drop down menu-------------->

  document.addEventListener("DOMContentLoaded", function () {
    const dropdownContainer = document.querySelector(".dpx-dropdown-container");
    const menuTrigger = document.querySelector("#dpx-menu-trigger");
    const tabButtons = document.querySelectorAll(".dpx-nav-tab-item");
    const tabPanes = document.querySelectorAll(".dpx-tab-pane");

    // 1. Click to toggle the "What We Do" menu
    if (menuTrigger && dropdownContainer) {
      menuTrigger.addEventListener("click", function (e) {
        e.stopPropagation();
        dropdownContainer.classList.toggle("open");

        const isOpen = dropdownContainer.classList.contains("open");
        menuTrigger.setAttribute("aria-expanded", isOpen);
      });

      // Close menu when clicking anywhere outside outside
      document.addEventListener("click", function (e) {
        if (!dropdownContainer.contains(e.target)) {
          dropdownContainer.classList.remove("open");
          menuTrigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    // 2. Tab Switching (Works on hover or click for Services, Industry, Free Tools)
    tabButtons.forEach(button => {
      button.addEventListener("mouseenter", function () {
        switchTab(this);
      });
      button.addEventListener("click", function (e) {
        e.preventDefault();
        switchTab(this);
      });
    });

    function switchTab(activeBtn) {
      const targetTab = activeBtn.getAttribute("data-tab");

      tabButtons.forEach(btn => btn.classList.remove("active"));
      activeBtn.classList.add("active");

      tabPanes.forEach(pane => {
        if (pane.id === "dpx-pane-" + targetTab) {
          pane.style.display = "block";
        } else {
          pane.style.display = "none";
        }
      });
    }
  });
  //  <!------------What We Do-------------->









  // The source has one testimonial panel; these controls now rotate real sample copy instead of being inert.
  const testimonial = document.querySelector('.t-card blockquote');
  const testimonialName = document.querySelector('.t-card figcaption strong');
  const testimonialService = document.querySelector('.t-card .t-service');
  const testimonialCounter = document.querySelector('.t-counter');
  const prevTestimonial = document.querySelector('[aria-label="Previous testimonial"]');
  const nextTestimonial = document.querySelector('[aria-label="Next testimonial"]');
  if (testimonial && prevTestimonial && nextTestimonial) {
    const items = [
      { quote: 'The process felt clear from the first conversation. The final result was thoughtful, polished and easy to use.', name: 'Studio collaboration', service: 'Brand & Digital Design' },
      { quote: 'El-Icon brought our ideas into focus and translated them into a visual direction that feels consistent everywhere.', name: 'Brand identity client', service: 'Brand Identity' },
      { quote: 'The site is clean, responsive and much easier for our customers to navigate. Communication stayed smooth throughout.', name: 'Website project', service: 'Web Design & Development' }
    ];
    let active = 0;
    const show = index => {
      active = (index + items.length) % items.length;
      testimonial.textContent = items[active].quote;
      if (testimonialName) testimonialName.textContent = items[active].name;
      if (testimonialService) testimonialService.textContent = items[active].service;
      if (testimonialCounter) testimonialCounter.innerHTML = `<b>${String(active + 1).padStart(2, '0')}</b>/${String(items.length).padStart(2, '0')}`;
    };
    prevTestimonial.addEventListener('click', () => show(active - 1));
    nextTestimonial.addEventListener('click', () => show(active + 1));
    show(0);
  }

  // Update the local time chip in Lagos time instead of leaving the copied timestamp stale.
  const metaLoc = document.querySelector('.meta-loc');
  if (metaLoc) {
    const updateTime = () => {
      const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      metaLoc.innerHTML = `<span class="time-dot" aria-hidden="true"></span> Nigeria · ${t} WAT`;
    };
    updateTime();
  }

  // Avoid broken-image icons if a remote source is temporarily unavailable.
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.classList.add('image-unavailable');
      img.alt = img.alt || 'Image unavailable';
    }, { once: true });
  });
  document.addEventListener("DOMContentLoaded", function () {
    const serviceItems = document.querySelectorAll(".wwd-list li");

    serviceItems.forEach(item => {
      item.addEventListener("mouseenter", function () {
        // Remove 'active' or 'is-active' from all items
        serviceItems.forEach(i => i.classList.remove("active", "is-active"));
        // Add active state to the currently hovered item
        this.classList.add("is-active");
      });
    });
  });



  /* =========================================================
  Our approach testimonial slider for index page
  ========================================================= */
  // Add this inside your script where the testimonial logic is initialized
  if (testimonial && prevTestimonial && nextTestimonial) {
    const items = [
      { quote: 'The process felt clear from the first conversation. The final result was thoughtful, polished and easy to use.', name: 'Studio collaboration', service: 'Brand & Digital Design' },
      { quote: 'El-Icon brought our ideas into focus and translated them into a visual direction that feels consistent everywhere.', name: 'Brand identity client', service: 'Brand Identity' },
      { quote: 'The site is clean, responsive and much easier for our customers to navigate. Communication stayed smooth throughout.', name: 'Website project', service: 'Web Design & Development' }
    ];
    let active = 0;
    const show = index => {
      active = (index + items.length) % items.length;
      testimonial.textContent = items[active].quote;
      if (testimonialName) testimonialName.textContent = items[active].name;
      if (testimonialService) testimonialService.textContent = items[active].service;
      if (testimonialCounter) testimonialCounter.innerHTML = `<b>${String(active + 1).padStart(2, '0')}</b>/03`;
    };
    prevTestimonial.addEventListener('click', () => show(active - 1));
    nextTestimonial.addEventListener('click', () => show(active + 1));
    show(0);

    // Auto-slide every 5 seconds
    setInterval(() => {
      show(active + 1);
    }, 5000);
  }



  // =========================================================// =========================================================
  // Locate your existing woven pointer-move block and update it to this:
  const wovenEl = document.querySelector('.woven');
  if (wovenEl && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    wovenEl.addEventListener('pointermove', event => {
      const r = wovenEl.getBoundingClientRect();
      const x = ((event.clientX - r.left) / r.width) * 100;
      const y = ((event.clientY - r.top) / r.height) * 100;

      wovenEl.style.setProperty('--pointer-x', `${x}%`);
      wovenEl.style.setProperty('--pointer-y', `${y}%`);
    });
  }

  // Pointer-reactive woven treatment, with a safe static fallback.
  const woven = document.querySelector('.woven');
  if (woven && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    woven.addEventListener('pointermove', event => {
      const r = woven.getBoundingClientRect();
      woven.style.setProperty('--pointer-x', `${((event.clientX - r.left) / r.width) * 100}%`);
      woven.style.setProperty('--pointer-y', `${((event.clientY - r.top) / r.height) * 100}%`);
    });
  }
  // =========================================================// =========================================================







  // =========================================================
  // ACTIVE THEME TOGGLE (Auto / Light / Dark)
  // =========================================================
  const themeToggleBtn = document.querySelector('.theme-toggle');
  if (themeToggleBtn) {
    const smallLabel = themeToggleBtn.querySelector('small');

    // Retrieve saved theme or default to 'auto'
    let activeThemeMode = localStorage.getItem('elicon_theme') || 'auto';

    const updateThemeExecution = (mode) => {
      let targetMode = mode;

      if (mode === 'auto') {
        try {
          // Evaluate Lagos time: Light mode from 06:00 to 19:00, Dark mode otherwise
          const lagosHour = parseInt(new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Lagos',
            hour: '2-digit',
            hour12: false
          }).format(new Date()), 10);

          targetMode = (lagosHour >= 6 && lagosHour < 19) ? 'light' : 'dark';
        } catch (err) {
          targetMode = 'light';
        }
      }

      // Apply attribute to <html>
      document.documentElement.setAttribute('data-theme', targetMode);

      // Update button text and tooltips
      if (smallLabel) smallLabel.textContent = mode;
      themeToggleBtn.setAttribute('title', `Theme: ${mode.charAt(0).toUpperCase() + mode.slice(1)} — click to change`);
      themeToggleBtn.setAttribute('aria-label', `Theme: ${mode} — click to change`);
    };

    // Initialize on load
    updateThemeExecution(activeThemeMode);

    // Cycle states on click: auto -> light -> dark -> auto
    themeToggleBtn.addEventListener('click', () => {
      if (activeThemeMode === 'auto') activeThemeMode = 'light';
      else if (activeThemeMode === 'light') activeThemeMode = 'dark';
      else activeThemeMode = 'auto';

      localStorage.setItem('elicon_theme', activeThemeMode);
      updateThemeExecution(activeThemeMode);
    });
  }



  // =========================================================
  // DYNAMIC NAVBAR SCROLL HIGHLIGHT
  // =========================================================
  window.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('header#top .nav-links a');

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          navLinks.forEach(link => {
            // Remove exact active classes from all links
            link.classList.remove('router-link-exact-active', 'router-link-active', 'active');

            // Add active class to the link matching the current section href
            if (link.getAttribute('href') === `#${id}` || (id === 'home' && link.getAttribute('href') === '#top')) {
              link.classList.add('router-link-exact-active', 'active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  });


  // =========================================================
  // EXACT FIX FOR #TOP ANCHOR CONFLICT
  // =========================================================
  document.addEventListener('click', (e) => {
    const topAnchor = e.target.closest('a[href="#top"]');
    if (topAnchor) {
      e.preventDefault();
      e.stopPropagation();

      // Smoothly scroll to top
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      // Clean up URL hash without breaking history
      if (history.pushState) {
        history.pushState(null, null, '#top');
      }
    }
  }, true);





  const navBar = document.querySelector('.nav');
  const backTop = document.createElement('button');
  backTop.type = 'button'; backTop.className = 'back-top'; backTop.setAttribute('aria-label', 'Back to top'); backTop.textContent = '↑';
  document.body.appendChild(backTop);
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  const updateScroll = () => {
    const y = window.scrollY || 0;
    navBar?.classList.toggle('is-scrolled', y > 10);
    backTop.classList.toggle('visible', y > 700);
  };
  window.addEventListener('scroll', updateScroll, { passive: true }); updateScroll();





  /* =========================================================
    START A PROJECT ENDING
     ========================================================= */



  /* =========================================================
    ABOUT US PAGE
     ========================================================= */

  // Smooth number counting animation supporting prefix and suffix correctly
  document.addEventListener("DOMContentLoaded", () => {
    const statNums = document.querySelectorAll(".stat-num");

    const animateCounter = (el) => {
      const target = +el.getAttribute("data-target");
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      let current = 0;
      const duration = 2000; // 2 seconds animation
      const increment = target / (duration / 16);

      const updateCount = () => {
        current += increment;
        if (current < target) {
          el.textContent = prefix + Math.floor(current) + suffix;
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = prefix + target + suffix;
        }
      };

      updateCount();
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          statNums.forEach(el => animateCounter(el));
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector(".about-hero-stats");
    if (statsSection) {
      observer.observe(statsSection);
    }
  });




  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");
    let animated = false;

    const runCounters = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const suffix = counter.getAttribute("data-suffix") || "";
        let current = 0;

        // Speed calculation based on target size
        const increment = target / 50;

        const updateCount = () => {
          current += increment;
          if (current < target) {
            counter.innerText = Math.ceil(current) + suffix;
            setTimeout(updateCount, 30);
          } else {
            counter.innerText = target + suffix;
          }
        };

        updateCount();
      });
    };

    // Trigger animation when the stats section enters the viewport
    const statsSection = document.querySelector(".about-stats-section");
    if (statsSection) {
      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !animated) {
            runCounters();
            animated = true;
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      observer.observe(statsSection);
    }
  });




  /* =========================================================
    ABOUT US PAGE ENDING
     ========================================================= */





  /* =========================================================
     website-cost-calculator 
     ========================================================= */

  document.addEventListener("DOMContentLoaded", () => {
    const calcSection = document.getElementById("cost-calculator");
    if (!calcSection) return;

    const totalOutput = document.getElementById("calc-total-output");
    const selectedSummary = document.getElementById("calc-selected-summary");
    const whatsappBtn = document.getElementById("whatsapp-estimate-btn");
    const requestQuoteBtn = document.getElementById("request-quote-btn"); // Request Quote Button Reference

    const tabBtns = calcSection.querySelectorAll(".calc-tab-btn");
    const currBtns = calcSection.querySelectorAll(".curr-btn");

    const step1Heading = document.getElementById("step1-heading");
    const websitePkgsGroup = document.getElementById("group-website-pkgs");
    const mobilePkgsGroup = document.getElementById("group-mobile-pkgs");
    const seoStepBlock = document.getElementById("step-seo-block");
    const extrasStepBlock = document.getElementById("step-extras-block");
    const mobileFeaturesBlock = document.getElementById("mobile-features-block");
    const step3Badge = document.getElementById("badge-step-3");

    let currentType = "website"; // 'website' or 'mobile'
    let currentCurr = "NGN";     // 'NGN' or 'USD'
    const exchangeRate = 1450;   // Baseline exchange rate (₦1450/\$1)

    // 1. Tab Switcher (Website vs Mobile App)
    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentType = btn.getAttribute("data-calc-type");

        if (currentType === "mobile") {
          if (step1Heading) step1Heading.textContent = "Choose your mobile app";
          if (websitePkgsGroup) websitePkgsGroup.style.display = "none";
          if (seoStepBlock) seoStepBlock.style.display = "none";
          if (extrasStepBlock) extrasStepBlock.style.display = "none";
          if (mobileFeaturesBlock) mobileFeaturesBlock.style.display = "block"; // Show mobile features

          if (mobilePkgsGroup) {
            mobilePkgsGroup.style.display = "flex";
          }
          if (step3Badge) step3Badge.textContent = "2";
        } else {
          if (step1Heading) step1Heading.textContent = "Choose your website";
          if (websitePkgsGroup) {
            websitePkgsGroup.style.display = "flex";
          }
          if (seoStepBlock) seoStepBlock.style.display = "block";
          if (extrasStepBlock) extrasStepBlock.style.display = "block";
          if (mobileFeaturesBlock) mobileFeaturesBlock.style.display = "none"; // Hide mobile features

          if (mobilePkgsGroup) mobilePkgsGroup.style.display = "none";
          if (step3Badge) step3Badge.textContent = "3";
        }

        updateCalculator();
      });
    });

    // 2. Currency Toggler (USD vs NGN)
    currBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        currBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCurr = btn.getAttribute("data-curr");

        // Dynamically convert price tags on all cards
        calcSection.querySelectorAll("[data-ngn]").forEach(el => {
          const baseNGN = parseFloat(el.getAttribute("data-ngn")) || 0;
          if (baseNGN === 0) {
            el.textContent = el.classList.contains("tag-included") ? "Included" : "On request";
            return;
          }

          if (currentCurr === "USD") {
            const convertedUSD = Math.round(baseNGN / exchangeRate);
            el.textContent = "\$" + convertedUSD.toLocaleString();
          } else {
            el.textContent = "₦" + baseNGN.toLocaleString();
          }
        });

        updateCalculator();
      });
    });

    function formatMoney(amountInNGN) {
      if (amountInNGN === 0) return "Included";
      if (currentCurr === "USD") {
        const amountInUSD = Math.round(amountInNGN / exchangeRate);
        return "\$" + amountInUSD.toLocaleString();
      }
      return "₦" + amountInNGN.toLocaleString();
    }

    function updateCalculator() {
      let total = 0;
      let summaryHTML = "";

      // Calculate Step 1: Website packages (Radio) or Mobile packages (Checkboxes)
      if (currentType === "website") {
        if (websitePkgsGroup) {
          const checkedRadio = websitePkgsGroup.querySelector("input[type='radio']:checked");
          websitePkgsGroup.querySelectorAll(".calc-radio-card").forEach(c => c.classList.remove("active"));
          if (checkedRadio) {
            checkedRadio.closest(".calc-radio-card").classList.add("active");
            const val = parseInt(checkedRadio.value) || 0;
            const title = checkedRadio.getAttribute("data-title");
            total += val;
            summaryHTML += `
            <div class="summary-row">
              <span>${title}</span>
              <span class="row-val">${formatMoney(val)}</span>
            </div>
          `;
          }
        }
      } else {
        // Mobile app packages can be checkboxes (Android / iOS)
        if (mobilePkgsGroup) {
          mobilePkgsGroup.querySelectorAll("input[type='checkbox']").forEach(chk => {
            const card = chk.closest(".calc-checkbox-card");
            if (chk.checked) {
              card.classList.add("active");
              const val = parseInt(chk.value) || 0;
              const title = chk.getAttribute("data-title");
              total += val;
              summaryHTML += `
              <div class="summary-row">
                <span>${title}</span>
                <span class="row-val">${formatMoney(val)}</span>
              </div>
            `;
            } else {
              card.classList.remove("active");
            }
          });
        }
      }

      // Calculate Step 2 SEO (Website mode only)
      if (currentType === "website" && seoStepBlock && seoStepBlock.style.display !== "none") {
        const checkedSeo = seoStepBlock.querySelector("input[type='radio']:checked");
        if (checkedSeo) {
          seoStepBlock.querySelectorAll(".calc-radio-card").forEach(c => c.classList.remove("active"));
          checkedSeo.closest(".calc-radio-card").classList.add("active");

          const val = parseInt(checkedSeo.value) || 0;
          const title = checkedSeo.getAttribute("data-title");
          total += val;

          if (val > 0) {
            summaryHTML += `
            <div class="summary-row">
              <span>${title}</span>
              <span class="row-val">${formatMoney(val)}</span>
            </div>
          `;
          }
        }
      }

      // Calculate Extras Checkboxes & Mobile Features Checkboxes based on current active view
      const activeCheckboxesContainer = currentType === "website" ? extrasStepBlock : mobileFeaturesBlock;
      if (activeCheckboxesContainer) {
        activeCheckboxesContainer.querySelectorAll("input[type='checkbox']").forEach(chk => {
          const card = chk.closest(".calc-checkbox-card");
          if (chk.checked) {
            card.classList.add("active");
            const val = parseInt(chk.value) || 0;
            const title = chk.getAttribute("data-title");
            total += val;
            summaryHTML += `
            <div class="summary-row">
              <span>${title}</span>
              <span class="row-val">${val > 0 ? formatMoney(val) : 'On request'}</span>
            </div>
          `;
          } else {
            card.classList.remove("active");
          }
        });
      }

      // Update Output & Summary
      if (totalOutput) totalOutput.textContent = formatMoney(total);
      if (selectedSummary) selectedSummary.innerHTML = summaryHTML;

      // Build itemized summary text for WhatsApp and localStorage transfer
      let itemsList = [];
      calcSection.querySelectorAll(".summary-row").forEach(row => {
        const name = row.querySelector("span:not(.row-val)")?.textContent.trim();
        const price = row.querySelector(".row-val")?.textContent.trim();
        if (name && price) {
          itemsList.push(`${name} (${price})`);
        }
      });

      const projectTypeLabel = currentType === "website" ? "website" : "mobile app";
      const itemizedDetails = itemsList.length > 0 ? itemsList.join(", ") : "No extra features selected";

      // Update WhatsApp Sharing link
      const waMessage = `Hello El-Icon, I used your website cost calculator. I'm interested in: ${itemizedDetails}. Estimated total: ${formatMoney(total)}. Please send me a formal quote.`;
      const waText = encodeURIComponent(waMessage);
      if (whatsappBtn) whatsappBtn.href = `https://wa.me/2347060601330?text=${waText}`;

      // Store calculated data string for the Request Quote page redirect
      const quoteDataString = `${projectTypeLabel} estimate ${formatMoney(total)}: ${itemizedDetails}.`;
      if (requestQuoteBtn) {
        requestQuoteBtn.onclick = (e) => {
          e.preventDefault();
          localStorage.setItem("elIconQuoteSummary", quoteDataString);
          window.location.href = "request-quote.html";
        };
      }
    }

    // Bind change listeners to all inputs
    calcSection.querySelectorAll("input").forEach(input => {
      input.addEventListener("change", updateCalculator);
    });

    updateCalculator();
  });

  /* =========================================================
     Auto-fill Description on request-quote.html
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    const descriptionBox = document.getElementById("quoteDescription");
    if (!descriptionBox) return;

    const savedSummary = localStorage.getItem("elIconQuoteSummary");
    if (savedSummary) {
      descriptionBox.value = `From your cost calculator — ${savedSummary}`;
    }
  });

  /* =========================================================
     website-cost-calculator ending
     ========================================================= */




  /* =========================================================
   Request Quote Page Auto-fill
  ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    const quoteForm = document.getElementById("requestQuoteForm");
    const quoteModal = document.getElementById("quoteModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const whatsappModalBtn = document.getElementById("whatsappModalBtn");

    if (!quoteForm) return;

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // 1. Gather form values
      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("emailAddress").value;
      const phone = document.getElementById("phoneWhatsApp").value;
      const company = document.getElementById("companyBrand").value || "N/A";
      const service = document.getElementById("serviceNeeded").value;
      const timeline = document.getElementById("deliveryTimeline").value;
      const description = document.getElementById("quoteDescription").value;
      const referral = document.getElementById("referralCode")?.value || "None";

      // 2. Build WhatsApp Message & Link for the Modal Button
      const waMessage = `Hello El-Icon,\n\nI just submitted a quote request!\n\n*Name:* ${fullName}\n*Email:* ${email}\n*Phone:* ${phone}\n*Company:* ${company}\n*Service Needed:* ${service}\n*Timeline:* ${timeline}\n*Details:* ${description}\n*Referral Code:* ${referral}`;
      const waURL = `https://wa.me/2347060601330?text=${encodeURIComponent(waMessage)}`;

      // Set the link on the pop-up button ONLY (Does NOT open automatically)
      if (whatsappModalBtn) {
        whatsappModalBtn.href = waURL;
      }

      // 3. Send email to Web3Forms API
      const formData = new FormData(quoteForm);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            console.log("Email sent successfully to elicon001@gmail.com!");
          } else {
            console.error("Web3Forms submission error:", data.message);
          }
        })
        .catch(error => {
          console.error("Error submitting form to Web3Forms:", error);
        });

      // 4. Show the Pop-up Modal on screen (User will click 'Continue on WhatsApp' inside this modal)
      if (quoteModal) {
        quoteModal.style.display = "flex";
      }
    });

    // Close modal controls
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => {
        quoteModal.style.display = "none";
      });
    }

    window.addEventListener("click", (e) => {
      if (e.target === quoteModal) {
        quoteModal.style.display = "none";
      }
    });
  });
  /* =========================================================
    Request Quote Page ending
  ========================================================= */





  /* =========================================================
     Price Guide
  ========================================================= */
  //  Cost questions, answered honestly. Accordion drop down

  document.addEventListener("DOMContentLoaded", function () {
    const faq2Items = document.querySelectorAll("[data-appfaq2-toggle]");

    faq2Items.forEach(function (item) {
      const header = item.querySelector(".appfaq2-header");

      header.addEventListener("click", function () {
        // Close other items in this section only
        faq2Items.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.classList.remove("appfaq2-open");
          }
        });

        // Toggle current item
        item.classList.toggle("appfaq2-open");
      });
    });
  });

  /* =========================================================
     Price Guide ending
  ========================================================= */




  /* =========================================================
     Affordable-website-design
  ========================================================= */
  // FAQ 
  document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
      const button = item.querySelector(".faq-question");
      const icon = item.querySelector(".faq-icon");

      button.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove("active");
          otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          otherItem.querySelector(".faq-icon").textContent = "+";
        });

        // Open current item if it was closed
        if (!isActive) {
          item.classList.add("active");
          button.setAttribute("aria-expanded", "true");
          icon.textContent = "−";
        }
      });
    });
  });

  // Linking Get Started Page to Request Quote Page
  document.addEventListener("DOMContentLoaded", function () {
    // Target your form's description textarea box
    const descriptionTextarea = document.querySelector('textarea[name="description"]') ||
      document.querySelector('#description') ||
      document.querySelector('textarea');

    if (!descriptionTextarea) return;

    // Read URL query parameters
    const urlParams = new URLSearchParams(window.location.search);

    const selectedPackage = urlParams.get('package');
    const packagePrice = urlParams.get('price');
    const packageDetails = urlParams.get('details');

    // 1. Handle incoming traffic from Package Cards
    if (selectedPackage) {
      let formattedSummary = `SELECTED PACKAGE:\n`;
      formattedSummary += `----------------------------------------\n`;
      formattedSummary += `Package Name: ${selectedPackage}\n`;
      if (packagePrice) formattedSummary += `Estimated Cost: ${packagePrice}\n`;
      if (packageDetails) formattedSummary += `Package Scope:\n• ${packageDetails.split(', ').join('\n• ')}\n`;
      formattedSummary += `----------------------------------------\n\nProject Additional Details / Requirements:\n`;

      descriptionTextarea.value = formattedSummary;
    }

    // 2. Existing logic for Website Cost Calculator (Kept untouched)
    const calcData = urlParams.get('calc_data');
    if (calcData && !selectedPackage) {
      descriptionTextarea.value = decodeURIComponent(calcData);
    }
  });
  /* =========================================================
       Affordable-website-design ending
   ========================================================= */







  /* =========================================================
  Portfolio Filter
  ========================================================= */

  document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // Remove active class from all buttons
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        // Add active class to clicked button
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        portfolioCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");

          if (filterValue === "all" || cardCategory === filterValue) {
            card.classList.remove("hide");
          } else {
            card.classList.add("hide");
          }
        });
      });
    });
  });
  /* =========================================================
  Portfolio Filter ending
  ========================================================= */




  /* =========================================================  
  MOBILE APP DEVELOPMENT 
  SECTION 7: FAQ ACCORDION SECTION 
  ========================================================= */
  document.addEventListener("DOMContentLoaded", function () {
    const faqTriggers = document.querySelectorAll(".el-faq-trigger");

    faqTriggers.forEach((btn) => {
      btn.addEventListener("click", function () {
        const parentItem = btn.closest(".el-faq-item");
        const isActive = parentItem.classList.contains("active");

        // Close all items
        document.querySelectorAll(".el-faq-item").forEach((item) => {
          item.classList.remove("active");
          item.querySelector(".el-faq-trigger")?.setAttribute("aria-expanded", "false");
        });

        // If it wasn't active before, open it
        if (!isActive) {
          parentItem.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  });
  /* =========================================================
  MOBILE APP DEVELOPMENT ending
  ========================================================= */




  /* =========================================================
  BRANDING-CREATIVE PAGE
  ========================================================= */

  /* =========================================================
    BRANDING-CREATIVE PAGE
  ========================================================= */




  /* =========================================================
  -----------------Blog ----------------------
  ========================================================= */
  /* ========================================== */
  /* UNIQUE BLOG SECTION REPLICA LOGIC          */
  /* ========================================== */
  (function () {
    document.addEventListener("DOMContentLoaded", function () {
      // Exact sequence transcribed sequentially from blog 1.jpg through blog 7.png
      const allArticles = [
        // --- BLOG 1 ---
        { href: "how-to-hire-a-mobile-app-developer-nigeria.html", slug: "how-to-hire-a-mobile-app-developer-nigeria", tag: "Mobile App", title: "How to Hire a Mobile App Developer Nigeria Guide", excerpt: "What to check before you hire an app developer in Nigeria: Freelancer or agency, how to test past work, who should...", date: "2 November 2026", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" },
        { href: "app-or-mobile-website-nigeria.html", slug: "app-or-mobile-website-nigeria", tag: "COMPARISONS", title: "App or Mobile Website? How Nigerian Businesses Should Decide (2026)", excerpt: "An app, a mobile website, a PWA or a website-to-app wrap — which one your business actually needs, what each costs in Nigeria, and a five-question checklist to decide.", date: "20 September 2026", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80" },
        { href: "app-development-cost-nigeria.html", slug: "how-much-does-it-cost-to-build-an-app-in-nigeria", tag: "MOBILE APPS", title: "How Much Does It Cost to Build an App in Nigeria? (2026 Price Guide)", excerpt: "What a mobile app really costs in Nigeria in 2026: DPX prices for Android and iOS, feature-by-feature pricing, store fees and maintenance, and when a website or PWA is the smarter buy.", date: "20 September 2026", img: "https://images.pexels.com/photos/20694602/pexels-photo-20694602/free-photo-of-close-up-of-a-smartphone-screen-displaying-a-python-code.png?h=1000&w=1500&fit=crop" },
        { href: "google-business-profile-nigeria.html", slug: "google-business-profile-in-nigeria-complete-guide", tag: "SEO", title: "Google Business Profile in Nigeria: The Complete Setup Guide", excerpt: "Claim, verify and optimise the free Google listing that drives local calls - plus the mistakes costing Nigerian businesses customers.", date: "9 September 2026", img: "https://images.pexels.com/photos/6986455/pexels-photo-6986455.jpeg?h=1000&w=1500&fit=crop" },
        { href: "wix-vs-wordpress-vs-custom-website-nigeria.html", slug: "wix-vs-wordpress-vs-custom-choosing-platform", tag: "COMPARISONS", title: "Wix vs WordPress vs Custom: Choosing a Website Platform in Nigeria", excerpt: "Website builders, WordPress or a custom build? An honest comparison on cost, control, SEO and what happens two years later.", date: "9 September 2026", img: "https://images.pexels.com/photos/34140/pexels-photo.jpg?h=1000&w=1500&fit=crop" },
        { href: "paystack-vs-flutterwave.html", slug: "paystack-vs-flutterwave-payment-gateway", tag: "COMPARISONS", title: "Paystack vs Flutterwave: Which Payment Gateway Should Your Nigerian Business Use?", excerpt: "A practical comparison of Nigeria's two leading payment gateways - fees, settlement, payment methods, subscriptions and which suits your business.", date: "9 September 2026", img: "https://images.pexels.com/photos/6994291/pexels-photo-6994291.jpeg?h=1000&w=1500&fit=crop" },
        { href: "refer-a-business-and-earn-20-percent.html", slug: "refer-a-business-and-earn-20-percent-dpx", tag: "PARTNER PROGRAM", title: "Refer a Business and Earn 20%: How Much You Can Make With DPX (2026)", excerpt: "Refer a business that needs a website, app, or SEO and earn a flat 20% commission with DPX — from ₦40,000 to ₦500,000 per referral. See exactly how much you can earn and join the free program.", date: "7 September 2026", img: "https://images.pexels.com/photos/4963359/pexels-photo-4963359.jpeg?h=1000&w=1500&fit=crop" },
        { href: "web-hosting-nigeria.html", slug: "web-hosting-in-nigeria-complete-guide", tag: "WEB DESIGN", title: "Web Hosting in Nigeria: The Complete Guide to Choosing the Right Host (2026)", excerpt: "A complete guide to web hosting in Nigeria — what it is, why quality matters, the types of hosting, local vs abroad, how to choose, backups, how hosting affects SEO, common mistakes, and why you must own your domain and account.", date: "7 September 2026", img: "https://images.pexels.com/photos/37730212/pexels-photo-37730212/free-photo-of-data-center-server-racks-with-active-equipment.jpeg?h=1000&w=1500&fit=crop" },
        { href: "wordpress-web-design-seo-offer-nigeria.html", slug: "web-design-wordpress-free-seo-offer-march-2026", tag: "UPDATE", title: "Web Design (WordPress) + Free SEO Worth ₦3,000,000+ — Now Only ₦600,000 (Plus a Free Mobile App web wrap APK!) Offer available for march 2026 only", excerpt: "Let's be real: Building a professional online presence usually feels like a choice between breaking the bank or settling for a \"my cousin can do it\" website that breaks every other Tuesday...", date: "13 March 2026", img: "https://images.pexels.com/photos/7651801/pexels-photo-7651801.jpeg?h=1000&w=1500&fit=crop" },
        { href: "how-much-does-a-web-designer-charge-in-nigeria.html", slug: "how-much-does-a-web-designer-charge-in-nigeria", tag: "WEB DESIGN", title: "How Much Does a Web Designer Charge in Nigeria? (2026 Price Guide)", excerpt: "How much does a web designer charge in Nigeria in 2026? A full price breakdown: business sites from ₦200,000, e-commerce from ₦400,000, what drives cost, and what every quote must include.", date: "13 March 2026", img: "https://images.pexels.com/photos/7680692/pexels-photo-7680692.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 2 ---
        { href: "brand-identity-design.html", slug: "brand-identity-design-in-nigeria-complete-guide", tag: "BRANDING", title: "Brand Identity Design in Nigeria: The Complete Guide (2026)", excerpt: "What brand identity design really involves — beyond the logo — why it matters, the elements of a complete identity, the role of logo, colour and...", date: "4 July 2024", img: "https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?h=1000&w=1500&fit=crop" },
        { href: "online-money-making.html", slug: "online-money-making-a-step-by-step-guide", tag: "UPDATE", title: "Online Money Making", excerpt: "Making money online: GET STARTED Are you a stay-at-home parent, a college student, or a professional looking to supplement your income, the online work...", date: "9 April 2024", img: "https://images.pexels.com/photos/163056/computer-buy-money-banknotes-163056.jpeg?h=1000&w=1500&fit=crop" },
        { href: "web-design-how-to-step-by-step-guide.html", slug: "web-design-how-to-step-by-step-guide", tag: "WEB DESIGN", title: "Web Design How To Step-By-Step Guide", excerpt: "Web Design How To Steps How to Kickstart Your Website Design Define Your Target Audience Identify the demographics, interests, and behavior...", date: "4 December 2023", img: "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?h=1000&w=1500&fit=crop" },
        { href: "what-is-web-design.html", slug: "what-is-web-design-the-complete-guide", tag: "WEB DESIGN", title: "What Is Web Design? The Complete Guide (2026)", excerpt: "A complete guide to what web design is — what it means, its key elements, how it differs from web development, the types of web design, why good...", date: "25 August 2023", img: "https://images.pexels.com/photos/34140/pexels-photo.jpg?h=1000&w=1500&fit=crop" },
        { href: "paypal-for-nigerian.html", slug: "paypal-in-nigeria-how-to-set-it-up-and-get-paid", tag: "UPDATE", title: "PayPal in Nigeria: How to Set It Up and Actually Get Paid (2026)", excerpt: "A step-by-step guide to opening a PayPal account in Nigeria, what it can and cannot do here, how to receive money, and the alternatives Nigerians use...", date: "27 June 2023", img: "https://images.pexels.com/photos/6994291/pexels-photo-6994291.jpeg?h=1000&w=1500&fit=crop" },
        { href: "youtube-channel-how-to-create.html", slug: "mastering-the-art-of-youtube-channel-creation", tag: "UPDATE", title: "Mastering the Art of YouTube Channel Creation: Tips, Tricks, and Best Practices", excerpt: "Mastering the Art of YouTube Channel Creation: Tips, Tricks, and Best Practices Youtube channel how to create, Are you ready to take your YouTube game...", date: "27 June 2023", img: "https://images.pexels.com/photos/12673815/pexels-photo-12673815.jpeg?h=1000&w=1500&fit=crop" },
        { href: "online-businesses-that-pay-daily.html", slug: "online-businesses-that-pay-daily-in-nigeria", tag: "TECH TODAY", title: "Online Businesses That Pay Daily in Nigeria: The Honest Guide (2026)", excerpt: "Legitimate online businesses that can pay daily in Nigeria — e-commerce, dropshipping, freelancing, content creation, and digital products — what each...", date: "27 June 2023", img: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?h=1000&w=1500&fit=crop" },
        { href: "red-star-tracking.html", slug: "secrets-of-red-star-tracking-supply-chain", tag: "WEB DESIGN", title: "Secrets of Red Star Tracking: How It Revolutionizes Supply Chain Management", excerpt: "In today's fast-paced world, efficient supply chain management is more crucial than ever. Companies strive to streamline their operations, minimize cost...", date: "26 June 2023", img: "https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?h=1000&w=1500&fit=crop" },
        { href: "best-seo-company-in-nigeria.html", slug: "best-seo-company-in-nigeria-how-to-choose", tag: "SEO", title: "Best SEO Company in Nigeria: How to Choose One You Can Trust (2026)", excerpt: "How to choose the best SEO company in Nigeria — the signs of a genuinely good provider, the red flags that should end the conversation, the questions to...", date: "26 June 2023", img: "https://images.pexels.com/photos/12813050/pexels-photo-12813050.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 3 ---
        { href: "online-business-in-nigeria.html", slug: "how-online-businesses-are-thriving-in-nigeria", tag: "WEB DESIGN", title: "How Online Businesses are Thriving in Nigeria's Digital space", excerpt: "In a country known for its vibrant culture and entrepreneurial spirit, Nigeria's digital landscape has become a breeding ground for online businesses t...", date: "26 June 2023", img: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?h=1000&w=1500&fit=crop" },
        { href: "google-ads-agency-in-nigeria.html", slug: "google-ads-agency-in-nigeria-turn-clicks-into-customers", tag: "DIGITAL MARKETING", title: "Google Ads Agency in Nigeria: How to Turn Clicks Into Customers (2026)", excerpt: "How Google Ads works for Nigerian businesses, why so many campaigns waste money, what a good Google Ads agency does, when to hire one, how to...", date: "25 June 2023", img: "https://images.pexels.com/photos/7662059/pexels-photo-7662059.jpeg?h=1000&w=1500&fit=crop" },
        { href: "website-designer-near-me.html", slug: "website-designer-near-me-how-to-choose-right-one", tag: "WEB DESIGN", title: "Website Designer Near Me: How to Choose the Right One in Nigeria (2026)", excerpt: "What people really want when they search 'website designer near me', whether location actually matters for web design, how to find and vet a local designe...", date: "25 June 2023", img: "https://images.pexels.com/photos/16129700/pexels-photo-16129700/free-photo-of-man-in-glasses-working-on-pc-at-table.jpeg?h=1000&w=1500&fit=crop" },
        { href: "earn-commission-as-a-website-design-affiliate.html", slug: "earn-5-to-20-percent-commission-affiliate", tag: "ARTICLE", title: "Earn 5%-20% Commission as a Website Design Affiliate", excerpt: "Website Design as Side Hustle | Unlock Your Earning Potential: Follow These Actionable Steps and Start Making 5% - 20% Commission Today From DPX...", date: "29 May 2023", img: "https://images.pexels.com/photos/4963359/pexels-photo-4963359.jpeg?h=1000&w=1500&fit=crop" },
        { href: "seo-friendly-web-design-in-nigeria-the-ultimate-guide.html", slug: "seo-friendly-web-design-in-nigeria-ultimate-guide", tag: "SEO", title: "SEO-Friendly Web Design in Nigeria: The Ultimate Guide (2026)", excerpt: "The complete guide to SEO-friendly web design in Nigeria — the technical and on-page foundations that make a site rank, local SEO, how to measure...", date: "6 May 2023", img: "https://images.pexels.com/photos/12813050/pexels-photo-12813050.jpeg?h=1000&w=1500&fit=crop" },
        { href: "top-website-design-company-in-nigeria.html", slug: "top-website-design-company-quality-standards", tag: "WEB DESIGN", title: "Top Website Design Company in Nigeria: The Quality Standards That Define One", excerpt: "What actually makes a website design company top-tier in Nigeria — the measurable quality benchmarks (speed, mobile, accessibility, security, SEO), what...", date: "6 May 2023", img: "https://images.pexels.com/photos/39559/ipad-mockup-apple-business-39559.jpeg?h=1000&w=1500&fit=crop" },
        { href: "web-design-done-wrong.html", slug: "web-design-done-wrong-10-costly-mistakes", tag: "WEB DESIGN", title: "Web Design Done Wrong: 10 Costly Mistakes to Avoid (2026)", excerpt: "The most common and costly web design mistakes that drive customers away from Nigerian websites — slow loading, poor mobile, unclear messaging, wea...", date: "30 May 2022", img: "https://images.pexels.com/photos/1888015/pexels-photo-1888015.jpeg?h=1000&w=1500&fit=crop" },
        { href: "bespoke-website-design-lagos-nigeria.html", slug: "bespoke-website-design-in-lagos-nigeria-custom", tag: "WEB DESIGN", title: "Bespoke Website Design in Lagos, Nigeria: Is Custom Worth It? (2026)", excerpt: "What bespoke (custom) website design really means, its advantages over templates, an honest bespoke-vs-template comparison, when custom is...", date: "22 April 2021", img: "https://images.pexels.com/photos/16129700/pexels-photo-16129700/free-photo-of-man-in-glasses-working-on-pc-at-table.jpeg?h=1000&w=1500&fit=crop" },
        { href: "corporate-website-design-services-in-nigeria.html", slug: "corporate-website-design-services-complete-guide", tag: "WEB DESIGN", title: "Corporate Website Design Services in Nigeria: A Complete Guide (2026)", excerpt: "What professional corporate website design in Nigeria involves — the audiences a corporate site must serve, its essential elements, design and...", date: "5 April 2021", img: "https://images.pexels.com/photos/39559/ipad-mockup-apple-business-39559.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 4 ---
        { href: "digital-marketing.html", slug: "digital-marketing-agency-in-lagos-what-they-do", tag: "DIGITAL MARKETING", title: "Digital Marketing Agency in Lagos: What They Do & How to Choose (2026)", excerpt: "What a digital marketing agency in Lagos actually does, when it makes sense to hire one, how to choose a good one, what it should cost, and how t...", date: "20 February 2021", img: "https://images.pexels.com/photos/7651801/pexels-photo-7651801.jpeg?h=1000&w=1500&fit=crop" },
        { href: "must-have-features-for-ecommerce-sites.html", slug: "must-have-features-ecommerce-sites-nigeria", tag: "WEB DESIGN", title: "Must-Have Features for E-Commerce Sites in Nigeria (2026)", excerpt: "The essential features every Nigerian online store needs to turn visitors into buyers — mobile-first design, speed, easy navigation, strong product...", date: "15 December 2020", img: "https://images.pexels.com/photos/35560482/pexels-photo-35560482/free-photo-of-mini-shopping-cart-on-laptop-keyboard-e-commerce-concept.jpeg?h=1000&w=1500&fit=crop" },
        { href: "how-to-build-a-website.html", slug: "how-to-build-a-website", tag: "HOW TO ...", title: "How to Build A Website", excerpt: "How to build a website step by step guide for beginners and small businesses in Nigeria.", date: "26 November 2020", img: "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?h=1000&w=1500&fit=crop" },
        { href: "effective-digital-marketing-strategies.html", slug: "effective-digital-marketing-strategies-nigeria", tag: "DIGITAL MARKETING", title: "Effective Digital Marketing Strategies for Nigerian Businesses (2026)", excerpt: "The digital marketing strategies that actually work for Nigerian businesses — SEO, content, social media, paid ads, email and WhatsApp — how they...", date: "31 October 2020", img: "https://images.pexels.com/photos/7651801/pexels-photo-7651801.jpeg?h=1000&w=1500&fit=crop" },
        { href: "web-design-in-nigeria.html", slug: "web-design-in-nigeria-complete-2026-guide", tag: "WEB DESIGN", title: "Web Design in Nigeria: The Complete 2026 Guide (Costs, Process & How to Choose)", excerpt: "A practical, up-to-date guide to web design in Nigeria in 2026 — what a professional website includes, realistic costs, our proven process, and...", date: "28 July 2020", img: "https://images.pexels.com/photos/16129700/pexels-photo-16129700/free-photo-of-man-in-glasses-working-on-pc-at-table.jpeg?h=1000&w=1500&fit=crop" },
        { href: "essential-website-page.html", slug: "essential-pages-every-business-website-needs", tag: "WEB DESIGN", title: "Essential Pages Every Business Website Needs (2026 Guide)", excerpt: "The essential pages every business website needs and what each must accomplish — homepage, about, services, contact, portfolio, testimonials, an...", date: "17 July 2020", img: "https://images.pexels.com/photos/6986455/pexels-photo-6986455.jpeg?h=1000&w=1500&fit=crop" },
        { href: "top-forums-nigeria.html", slug: "best-forums-in-nigeria-active-communities", tag: "UPDATE", title: "Best Forums in Nigeria: 10 Active Communities Worth Joining (2026)", excerpt: "The Nigerian forums still worth your time in 2026: Nairaland, GistMania, NaijaPals and seven more â€\" what each is good for, who uses them, and how to...", date: "31 May 2020", img: "https://images.pexels.com/photos/6894197/pexels-photo-6894197.jpeg?h=1000&w=1500&fit=crop" },
        { href: "breakdown-of-web-design-cost-in-nigeria-in-2026.html", slug: "breakdown-of-web-design-cost-in-nigeria", tag: "WEB DESIGN", title: "Breakdown of Web Design Cost in Nigeria (2026): Where Every Naira Goes", excerpt: "A component-by-component breakdown of what a website actually costs in Nigeria — the seven parts of any quote, a sample itemised split, recurring...", date: "15 May 2020", img: "https://images.pexels.com/photos/7680692/pexels-photo-7680692.jpeg?h=1000&w=1500&fit=crop" },
        { href: "coronavirus-impact-webdesign.html", slug: "behavior-change-world-coronavirus-pandemic-design", tag: "TECH TODAY", title: "Behavior Change: The World Coronavirus Pandemic Can Teach Designers About Designing", excerpt: "How does behavior change identify with the COVID-19 pandemic? To see the standards of conduct change in real life...", date: "3 May 2020", img: "https://images.pexels.com/photos/6285308/pexels-photo-6285308.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 5 ---
        { href: "do-this-to-increase-website-b2b-sales.html", slug: "how-to-increase-b2b-sales-through-website", tag: "WEB DESIGN", title: "How to Increase Your B2B Sales Through Your Website (2026)", excerpt: "How to turn your website into a B2B sales engine — how business buying differs, why credibility is everything, speaking to buyer problems, providing...", date: "17 April 2020", img: "https://images.pexels.com/photos/36766695/pexels-photo-36766695/free-photo-of-business-meeting-in-modern-office-setting.jpeg?h=1000&w=1500&fit=crop" },
        { href: "what-is-digital-presence.html", slug: "what-is-digital-presence-complete-guide", tag: "TECH TODAY", title: "What Is Digital Presence? A Complete Guide for Nigerian Businesses (2026)", excerpt: "What digital presence really means — beyond just a website — why it matters, its key components, why your website is the foundation, common mistakes,...", date: "17 April 2020", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80" },
        { href: "what-is-the-difference-between-a-web-developer-and-a-web-designer.html", slug: "web-designer-vs-web-developer-difference-guide", tag: "WEB DESIGN", title: "Web Designer vs Web Developer: What's the Difference? (2026 Guide)", excerpt: "The real difference between a web designer and a web developer — what each role does, where they overlap, a simple analogy, how they work together...", date: "13 March 2020", img: "https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?h=1000&w=1500&fit=crop" },
        { href: "creating-a-customer-journey-map-for-better-product-design.html", slug: "creating-customer-journey-map-for-better-design", tag: "TECH TODAY", title: "Creating a Customer Journey Map for Better Design (2026 Guide)", excerpt: "What a customer journey map is and why it matters — the stages of a customer journey, how to create a map step by step, a worked example, how it...", date: "2 March 2020", img: "https://images.pexels.com/photos/9630194/pexels-photo-9630194.jpeg?h=1000&w=1500&fit=crop" },
        { href: "lead-generation-websites.html", slug: "lead-generation-websites-how-to-turn-visitors-into-customers", tag: "WEB DESIGN", title: "Lead Generation Websites: How to Turn Visitors Into Customers (2026)", excerpt: "What a lead-generation website is and how it differs from a brochure site — the essential features that convert visitors into enquiries, common mistakes,...", date: "30 January 2020", img: "https://images.pexels.com/photos/17714158/pexels-photo-17714158/free-photo-of-a-man-with-sticky-notes-by-a-whiteboard.jpeg?h=1000&w=1500&fit=crop" },
        { href: "ecommerce-business-website-useful-tips-for-creating-a-successful-one.html", slug: "ecommerce-business-website-tips-for-success", tag: "UPDATE", title: "eCommerce Business Website | Useful Tips for Creating A Successful One", excerpt: "eCommerce business website | On the off chance that you have a current physical store and have idea about propelling an eCommerce branch — or...", date: "21 January 2020", img: "https://images.pexels.com/photos/7621352/pexels-photo-7621352.jpeg?h=1000&w=1500&fit=crop" },
        { href: "user-experience.html", slug: "user-experience-ux-makes-or-breaks-website", tag: "WEB DESIGN", title: "User Experience (UX): Why It Makes or Breaks Your Website (2026)", excerpt: "What user experience really means, the difference between UX and UI, why UX drives conversions and trust, the principles of good UX, how poor UX costs...", date: "17 January 2020", img: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?h=1000&w=1500&fit=crop" },
        { href: "guide-run-instagram-ads-step-by-step.html", slug: "how-to-run-instagram-ads-step-by-step-nigeria", tag: "DIGITAL MARKETING", title: "How to Run Instagram Ads: A Step-by-Step Guide for Nigeria (2026)", excerpt: "A step-by-step guide to running Instagram ads for your Nigerian business — proper setup, defining your goal and audience, creating ads that stop the...", date: "6 January 2020", img: "https://images.pexels.com/photos/27552013/pexels-photo-27552013/free-photo-of-instagram-on-a-smartphone-with-the-instagram-app-open.jpeg?h=1000&w=1500&fit=crop" },
        { href: "progressive-web-apps-is-changing-the-mobile-landscape.html", slug: "progressive-web-apps-pwas-smart-app-choice", tag: "TECH TODAY", title: "Progressive Web Apps (PWAs): The Smart App Choice for Nigeria (2026)", excerpt: "What progressive web apps are and why they matter for Nigerian businesses — how PWAs compare to native apps and websites, what they are used for,...", date: "6 January 2020", img: "https://images.pexels.com/photos/7634159/pexels-photo-7634159.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 6 ---
        { href: "advantages-of-seo-and-why-your-business-needs-seo.html", slug: "advantages-of-seo-why-business-needs-it", tag: "SEO", title: "Advantages of SEO: Why Your Business in Nigeria Needs It (2026)", excerpt: "The real advantages of SEO for Nigerian businesses — why it brings ready-to-buy customers, delivers the best long-term ROI, builds trust, and why waiting...", date: "2 January 2020", img: "https://images.pexels.com/photos/12813050/pexels-photo-12813050.jpeg?h=1000&w=1500&fit=crop" },
        { href: "step-by-step-guide-to-boost-your-personal-brand-online.html", slug: "how-to-build-personal-brand-online-guide", tag: "BRANDING", title: "How to Build Your Personal Brand Online: A Step-by-Step Guide (2026)", excerpt: "A step-by-step guide to building and boosting your personal brand online — defining what you want to be known for, building your own website, optimisin...", date: "2 January 2020", img: "https://images.pexels.com/photos/7680154/pexels-photo-7680154.jpeg?h=1000&w=1500&fit=crop" },
        { href: "right-social-media.html", slug: "how-to-choose-right-social-media-platform", tag: "DIGITAL MARKETING", title: "How to Choose the Right Social Media Platform for Your Business (2026)", excerpt: "How to choose the right social media platform for your business — why focus beats spreading thin, what Instagram, Facebook, LinkedIn, TikTok, X,...", date: "2 January 2020", img: "https://images.pexels.com/photos/15635241/pexels-photo-15635241/free-photo-of-strategy-plan-on-a-desk-in-an-office.jpeg?h=1000&w=1500&fit=crop" },
        { href: "top-10-web-design-companies-in-nigeria-2020.html", slug: "website-designers-in-nigeria-how-to-find-and-hire", tag: "WEB DESIGN", title: "Website Designers in Nigeria: How to Find and Hire the Right One (2026)", excerpt: "A practical guide to finding and hiring a website designer in Nigeria — the types available (freelancer, agency, template shop), where to look, how to vet...", date: "31 December 2019", img: "https://images.pexels.com/photos/7821522/pexels-photo-7821522.jpeg?h=1000&w=1500&fit=crop" },
        { href: "tips-to-know-your-website-is-due-for-a-redesign.html", slug: "8-signs-your-website-is-due-for-redesign", tag: "WEB DESIGN", title: "8 Signs Your Website Is Due for a Redesign (2026 Guide)", excerpt: "The clear signs your website needs a redesign — poor mobile experience, slow loading, dated look, no enquiries, hard to update, invisible on Google,...", date: "23 December 2019", img: "https://images.pexels.com/photos/1888015/pexels-photo-1888015.jpeg?h=1000&w=1500&fit=crop" },
        { href: "top-online-payment-gateways-in-nigeria-for-e-commerce.html", slug: "top-online-payment-gateways-in-nigeria-ecommerce", tag: "WEB DESIGN", title: "Top Online Payment Gateways in Nigeria for E-Commerce (2026)", excerpt: "A practical comparison of the top online payment gateways in Nigeria for e-commerce — Paystack, Flutterwave, Remita, Interswitch and more — how...", date: "11 December 2019", img: "https://images.pexels.com/photos/6994291/pexels-photo-6994291.jpeg?h=1000&w=1500&fit=crop" },
        { href: "affordable-website-design-nigeria-lagos.html", slug: "affordable-website-design-in-nigeria-lagos", tag: "WEB DESIGN", title: "Affordable Website Design in Nigeria & Lagos: Get Value Without Getting Burned", excerpt: "How to get an affordable, professional website in Lagos or anywhere in Nigeria — what 'affordable' should really mean, where you can safely save, wha...", date: "11 December 2019", img: "https://images.pexels.com/photos/34140/pexels-photo.jpg?h=1000&w=1500&fit=crop" },
        { href: "best-web-design-nigeria-companies-2019.html", slug: "best-web-design-companies-in-nigeria-buyers-guide", tag: "WEB DESIGN", title: "Best Web Design Companies in Nigeria: How to Choose (2026 Buyer's Guide)", excerpt: "How to identify the best web design company in Nigeria for your project — the ten criteria that separate excellent firms from the rest, how to...", date: "19 May 2019", img: "https://images.pexels.com/photos/39559/ipad-mockup-apple-business-39559.jpeg?h=1000&w=1500&fit=crop" },
        { href: "5g_implication_on_webpages.html", slug: "5g-and-its-implication-on-webpages-in-2023", tag: "UPDATE", title: "5G and its implication on Webpages in 2023", excerpt: "Welcome to the future of connectivity! As we step into 2024, the technological landscape is undergoing a transformative shift with the...", date: "5 May 2019", img: "https://images.pexels.com/photos/6200343/pexels-photo-6200343.jpeg?h=1000&w=1500&fit=crop" },

        // --- BLOG 7 ---
        { href: "business-website.html", slug: "why-your-small-business-needs-a-website-in-nigeria", tag: "WEB DESIGN", title: "Why Your Small Business Needs a Website in Nigeria (2026)", excerpt: "Why every small business in Nigeria needs a website — the online presence you own, how it builds trust, works around the clock, helps customers find you...", date: "7 May 2018", img: "https://images.pexels.com/photos/4491872/pexels-photo-4491872.jpeg?h=1000&w=1500&fit=crop" }
      ];

      let visibleCount = 9; // Display 9 articles initially
      const gridContainer = document.getElementById("dpxBlogReplicaGridContainer");
      const loadBtn = document.getElementById("dpxBlogReplicaLoadBtn");
      const searchInput = document.getElementById("dpxBlogReplicaSearchInput");

      function renderArticles() {
        // 1. SAFELY EXIT IF WE ARE NOT ON THE BLOG PAGE
        if (!gridContainer) {
          return;
        }
        const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

        const filtered = allArticles.filter(item =>
          item.title.toLowerCase().includes(query) ||
          item.excerpt.toLowerCase().includes(query) ||
          item.tag.toLowerCase().includes(query)
        );

        const currentBatch = filtered.slice(0, visibleCount);

        if (currentBatch.length === 0) {
          gridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No articles found matching your search.</div>`;
          if (loadBtn) loadBtn.style.display = "none";
          return;
        }

        // Render every single item in exact sequential position wrapped in an <a> tag linking to its page
        gridContainer.innerHTML = currentBatch.map(article => `
        <a href="${article.href}" class="dpx-blog-replica-card">
          <img class="dpx-blog-replica-card-image" src="${article.img}" alt="${article.title}">
          <div class="dpx-blog-replica-card-content">
            <div class="dpx-blog-replica-card-tag">${article.tag}</div>
            <h3 class="dpx-blog-replica-card-title">${article.title}</h3>
            <p class="dpx-blog-replica-card-excerpt">${article.excerpt}</p>
            <div class="dpx-blog-replica-card-date">${article.date}</div>
          </div>
        </a>
      `).join("");

        // Control Load More button visibility
        if (loadBtn) {
          if (visibleCount >= filtered.length || query.length > 0) {
            loadBtn.style.display = "none";
          } else {
            loadBtn.style.display = "inline-block";
          }
        }
      }

      // Load More click handler (+9 articles per click)
      if (loadBtn) {
        loadBtn.addEventListener("click", function () {
          visibleCount += 9;
          renderArticles();
        });
      }

      // Live search handler
      if (searchInput) {
        searchInput.addEventListener("input", function () {
          renderArticles();
        });
      }

      renderArticles();
    });
  })();
  /* =========================================================
  -----------------Blog ending----------------------
  ========================================================= */

  /* =========================================================
     FREE INVOICE GENERATOR
     ========================================================= */
  const invoiceSection = document.getElementById('invoice');
  if (invoiceSection) {
    const invoiceForm = invoiceSection.querySelector('#invoice-form');
    const itemInputs = invoiceSection.querySelector('#invoice-item-inputs');
    const invoiceStatus = invoiceSection.querySelector('#invoice-editor-status');

    if (invoiceForm && itemInputs) {
      const get = id => invoiceSection.querySelector(`#${id}`);
      const fields = {
        businessName: get('invoice-business-name'),
        businessDetails: get('invoice-business-details'),
        clientName: get('invoice-client-name'),
        clientDetails: get('invoice-client-details'),
        number: get('invoice-number'),
        currency: get('invoice-currency'),
        date: get('invoice-date'),
        dueDate: get('invoice-due-date'),
        accent: get('invoice-accent'),
        tax: get('invoice-tax'),
        discount: get('invoice-discount'),
        notes: get('invoice-notes')
      };
      const preview = {
        businessName: get('preview-business-name'),
        businessDetails: get('preview-business-details'),
        fromName: get('preview-from-name'),
        fromDetails: get('preview-from-details'),
        clientName: get('preview-client-name'),
        clientDetails: get('preview-client-details'),
        number: get('preview-invoice-number'),
        date: get('preview-date'),
        dueDateWrap: get('preview-due-date-wrap'),
        dueDate: get('preview-due-date'),
        items: get('preview-items'),
        subtotal: get('preview-subtotal'),
        taxRow: get('preview-tax-row'),
        taxLabel: get('preview-tax-label'),
        tax: get('preview-tax'),
        discountRow: get('preview-discount-row'),
        discount: get('preview-discount'),
        total: get('preview-total'),
        notes: get('preview-notes'),
        logo: get('invoice-preview-logo')
      };
      let logoUrl = '';
      let printPreview = null;

      const cleanupInvoicePrint = () => {
        if (printPreview) {
          printPreview.remove();
          printPreview = null;
        }
        document.body.classList.remove('invoice-print-mode');
      };

      const localDateValue = date => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };
      const dateLabel = value => {
        if (!value) return '';
        const parsed = new Date(`${value}T00:00:00`);
        return Number.isNaN(parsed.getTime()) ? '' : parsed.toLocaleDateString('en-US');
      };
      const amount = value => {
        const numericValue = Number(value);
        return Number.isFinite(numericValue) ? Math.max(0, numericValue) : 0;
      };
      const formatMoney = value => {
        const currency = fields.currency.value || 'NGN';
        try {
          return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency,
            currencyDisplay: 'narrowSymbol',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }).format(value);
        } catch (error) {
          console.error('Unable to format invoice currency.', error);
          return `${currency} ${Number(value).toFixed(2)}`;
        }
      };
      const setStatus = message => {
        if (invoiceStatus) invoiceStatus.textContent = message;
      };
      const currentItems = () => [...itemInputs.querySelectorAll('.invoice-item-input-row')];

      const addInvoiceItem = focusDescription => {
        const row = document.createElement('div');
        row.className = 'invoice-item-input-row';

        const description = document.createElement('input');
        description.type = 'text';
        description.className = 'invoice-item-description';
        description.placeholder = 'Description';
        description.setAttribute('aria-label', 'Item description');

        const quantity = document.createElement('input');
        quantity.type = 'number';
        quantity.className = 'invoice-item-quantity';
        quantity.min = '0';
        quantity.step = '0.01';
        quantity.value = '1';
        quantity.setAttribute('aria-label', 'Item quantity');

        const rate = document.createElement('input');
        rate.type = 'number';
        rate.className = 'invoice-item-rate';
        rate.min = '0';
        rate.step = '0.01';
        rate.value = '0';
        rate.setAttribute('aria-label', 'Item rate');

        const lineAmount = document.createElement('output');
        lineAmount.className = 'invoice-item-amount';
        lineAmount.setAttribute('aria-label', 'Item amount');

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'invoice-remove-item';
        remove.textContent = '×';
        remove.setAttribute('aria-label', 'Remove item');
        remove.addEventListener('click', () => {
          if (currentItems().length <= 1) return;
          row.remove();
          updateInvoice();
        });

        row.append(description, quantity, rate, lineAmount, remove);
        itemInputs.append(row);
        updateInvoice();
        if (focusDescription) description.focus();
      };

      const updateInvoice = () => {
        const rows = currentItems();
        let subtotal = 0;
        const currencySymbol = formatMoney(0).replace(/[\d.,\s]/g, '');
        invoiceSection.querySelectorAll('[data-invoice-currency-label]').forEach(label => {
          label.textContent = currencySymbol || fields.currency.value;
        });
        const accentValue = fields.accent.value || '#f2262f';
        get('invoice-accent-value').textContent = accentValue;
        get('invoice-preview').style.setProperty('--invoice-accent', accentValue);

        preview.items.replaceChildren();
        rows.forEach((row, index) => {
          const description = row.querySelector('.invoice-item-description').value.trim();
          const quantity = amount(row.querySelector('.invoice-item-quantity').value);
          const rate = amount(row.querySelector('.invoice-item-rate').value);
          const lineTotal = quantity * rate;
          subtotal += lineTotal;
          row.querySelector('.invoice-item-amount').textContent = formatMoney(lineTotal);
          row.querySelector('.invoice-remove-item').disabled = rows.length === 1;

          const tableRow = document.createElement('tr');
          [description || '—', String(quantity), formatMoney(rate), formatMoney(lineTotal)].forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value;
            tableRow.append(cell);
          });
          tableRow.dataset.itemIndex = String(index);
          preview.items.append(tableRow);
        });

        const taxRate = Math.min(100, amount(fields.tax.value));
        const taxValue = subtotal * taxRate / 100;
        const requestedDiscount = amount(fields.discount.value);
        const discountValue = Math.min(requestedDiscount, subtotal + taxValue);
        const total = Math.max(0, subtotal + taxValue - discountValue);

        preview.businessName.textContent = fields.businessName.value.trim() || 'Your business';
        preview.businessDetails.textContent = fields.businessDetails.value.trim();
        preview.fromName.textContent = fields.businessName.value.trim() || 'Your business';
        preview.fromDetails.textContent = fields.businessDetails.value.trim();
        preview.clientName.textContent = fields.clientName.value.trim() || 'Client';
        preview.clientDetails.textContent = fields.clientDetails.value.trim();
        preview.number.textContent = fields.number.value.trim() || 'INV-2026-001';
        preview.date.textContent = dateLabel(fields.date.value);
        preview.dueDate.textContent = dateLabel(fields.dueDate.value);
        preview.dueDateWrap.hidden = !fields.dueDate.value;
        preview.subtotal.textContent = formatMoney(subtotal);
        preview.tax.textContent = formatMoney(taxValue);
        preview.taxLabel.textContent = `Tax (${taxRate}%)`;
        preview.taxRow.hidden = taxRate <= 0;
        preview.discount.textContent = `−${formatMoney(discountValue)}`;
        preview.discountRow.hidden = discountValue <= 0;
        preview.total.textContent = formatMoney(total);
        preview.notes.textContent = fields.notes.value.trim();
      };

      const today = new Date();
      fields.date.value = localDateValue(today);
      if (!fields.number.value.trim()) {
        fields.number.value = `INV-${today.getFullYear()}-001`;
      }

      invoiceForm.addEventListener('input', updateInvoice);
      invoiceForm.addEventListener('change', updateInvoice);
      get('invoice-add-item').addEventListener('click', () => addInvoiceItem(true));
      itemInputs.addEventListener('input', updateInvoice);
      itemInputs.addEventListener('change', updateInvoice);
      fields.currency.addEventListener('change', updateInvoice);

      get('invoice-logo').addEventListener('change', event => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
          event.target.value = '';
          setStatus('Choose an image file for your logo.');
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          event.target.value = '';
          setStatus('Logo files must be 5 MB or smaller.');
          return;
        }
        if (logoUrl) URL.revokeObjectURL(logoUrl);
        logoUrl = URL.createObjectURL(file);
        const logoPreview = get('invoice-logo-preview');
        logoPreview.replaceChildren();
        const logoThumbnail = document.createElement('img');
        logoThumbnail.src = logoUrl;
        logoThumbnail.alt = 'Selected business logo preview';
        logoPreview.append(logoThumbnail);
        preview.logo.src = logoUrl;
        preview.logo.hidden = false;
        get('invoice-remove-logo').hidden = false;
        setStatus('Logo added. It stays on this device and is not uploaded.');
      });

      get('invoice-remove-logo').addEventListener('click', () => {
        if (logoUrl) URL.revokeObjectURL(logoUrl);
        logoUrl = '';
        get('invoice-logo').value = '';
        preview.logo.removeAttribute('src');
        preview.logo.hidden = true;
        const logoPreview = get('invoice-logo-preview');
        const placeholder = document.createElement('span');
        placeholder.textContent = '◎';
        placeholder.setAttribute('aria-hidden', 'true');
        logoPreview.replaceChildren(placeholder);
        get('invoice-remove-logo').hidden = true;
        setStatus('');
      });

      get('invoice-download').addEventListener('click', () => {
        try {
          updateInvoice();
          cleanupInvoicePrint();
          printPreview = get('invoice-preview').cloneNode(true);
          printPreview.classList.add('invoice-print-document');
          document.body.classList.add('invoice-print-mode');
          document.body.append(printPreview);
          window.print();
          setStatus('Choose “Save as PDF” in the print dialog to download your invoice.');
        } catch (error) {
          cleanupInvoicePrint();
          console.error('Unable to open the invoice print dialog.', error);
          setStatus('Could not open the print dialog. Please check your browser print settings.');
        }
      });

      window.addEventListener('afterprint', () => {
        cleanupInvoicePrint();
      });
      window.addEventListener('beforeunload', () => {
        if (logoUrl) URL.revokeObjectURL(logoUrl);
      });

      addInvoiceItem(false);
      updateInvoice();
    }
  }
})();
/* =========================================================
FREE INVOICE GENERATOR ENDING
========================================================= */


/* =========================================================
   PDF MERGER
========================================================= */
(() => {
  const dropArea = document.getElementById('merge-drop-area');
  if (!dropArea) return;

  const fileInput = document.getElementById('merge-file-input');
  const fileList = document.getElementById('merge-file-list');
  const mergeButton = document.getElementById('merge-submit');
  const status = document.getElementById('merge-status');
  let files = [];
  let isMerging = false;

  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  };

  const formatFileSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const renderFiles = () => {
    fileList.replaceChildren();

    files.forEach((file, index) => {
      const row = document.createElement('div');
      row.className = 'merge-file-row';

      const details = document.createElement('div');
      details.className = 'merge-file-details';
      const name = document.createElement('span');
      name.className = 'merge-file-name';
      name.textContent = file.name;
      const size = document.createElement('span');
      size.className = 'merge-file-size';
      size.textContent = formatFileSize(file.size);
      details.append(name, size);

      const controls = document.createElement('div');
      controls.className = 'merge-file-controls';
      const moveUp = document.createElement('button');
      moveUp.type = 'button';
      moveUp.textContent = '↑';
      moveUp.setAttribute('aria-label', `Move ${file.name} up`);
      moveUp.disabled = index === 0 || isMerging;
      moveUp.addEventListener('click', () => moveFile(index, -1));

      const moveDown = document.createElement('button');
      moveDown.type = 'button';
      moveDown.textContent = '↓';
      moveDown.setAttribute('aria-label', `Move ${file.name} down`);
      moveDown.disabled = index === files.length - 1 || isMerging;
      moveDown.addEventListener('click', () => moveFile(index, 1));

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'merge-remove-file';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `Remove ${file.name}`);
      remove.disabled = isMerging;
      remove.addEventListener('click', () => {
        files.splice(index, 1);
        renderFiles();
        setStatus('');
      });

      controls.append(moveUp, moveDown, remove);
      row.append(details, controls);
      fileList.append(row);
    });

    mergeButton.disabled = files.length < 2 || isMerging;
  };

  const moveFile = (index, direction) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= files.length) return;
    [files[index], files[nextIndex]] = [files[nextIndex], files[index]];
    renderFiles();
    setStatus('');
  };

  const addFiles = selectedFiles => {
    if (isMerging) return;
    const selected = Array.from(selectedFiles);
    const pdfFiles = selected.filter(file =>
      file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
    );
    const rejectedCount = selected.length - pdfFiles.length;

    if (pdfFiles.length) files.push(...pdfFiles);
    renderFiles();

    if (rejectedCount) {
      setStatus(`${rejectedCount} file${rejectedCount === 1 ? '' : 's'} skipped. Choose PDF files only.`, true);
    } else if (pdfFiles.length) {
      setStatus(files.length < 2 ? 'Add at least one more PDF to merge.' : '');
    }
  };

  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files);
    fileInput.value = '';
  });

  dropArea.addEventListener('click', event => {
    if (isMerging) return;
    if (event.target === fileInput || event.target.closest('button')) return;
    fileInput.click();
  });

  dropArea.addEventListener('keydown', event => {
    if (isMerging) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInput.click();
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      dropArea.classList.add('is-dragging');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      dropArea.classList.remove('is-dragging');
    });
  });

  dropArea.addEventListener('drop', event => {
    if (isMerging) return;
    if (event.dataTransfer) addFiles(event.dataTransfer.files);
  });

  mergeButton.addEventListener('click', async () => {
    if (files.length < 2 || isMerging) return;
    if (!window.PDFLib || !window.PDFLib.PDFDocument) {
      setStatus('The PDF merging library could not be loaded. Check your internet connection and reload the page.', true);
      return;
    }

    isMerging = true;
    dropArea.classList.add('is-merging');
    dropArea.setAttribute('aria-disabled', 'true');
    mergeButton.textContent = 'Merging PDFs…';
    renderFiles();
    setStatus('Merging your PDFs in this browser…');

    try {
      const mergedPdf = await window.PDFLib.PDFDocument.create();
      let totalPages = 0;

      for (const file of files) {
        const sourcePdf = await window.PDFLib.PDFDocument.load(await file.arrayBuffer());
        const pages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
        pages.forEach(page => mergedPdf.addPage(page));
        totalPages += pages.length;
      }

      const mergedBytes = await mergedPdf.save();
      const downloadUrl = URL.createObjectURL(new Blob([mergedBytes], { type: 'application/pdf' }));
      const downloadLink = document.createElement('a');
      downloadLink.href = downloadUrl;
      downloadLink.download = 'merged.pdf';
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      setStatus(`Done — ${files.length} PDFs (${totalPages} pages) merged and downloaded as merged.pdf.`);
    } catch (error) {
      console.error('Unable to merge the selected PDF files.', error);
      setStatus('We could not merge these files. Check that each PDF is valid and not password-protected, then try again.', true);
    } finally {
      isMerging = false;
      dropArea.classList.remove('is-merging');
      dropArea.removeAttribute('aria-disabled');
      mergeButton.textContent = 'Merge & Download PDF';
      renderFiles();
    }
  });
})();

/* =========================================================
Pdf MERGER ENDING
c========================================================= */



/* =========================================================
   PDF COMPRESSION
   ========================================================= */
(() => {
  const dropArea = document.getElementById('compress-drop-area');
  if (!dropArea) return;

  const fileInput = document.getElementById('compress-file-input');
  const fileInfo = document.getElementById('compress-file-info');
  const fileName = document.getElementById('compress-file-name');
  const fileMeta = document.getElementById('compress-file-meta');
  const previewCanvas = document.getElementById('compress-preview-canvas');
  const previewPlaceholder = document.getElementById('compress-preview-placeholder');
  const pageCount = document.getElementById('compress-page-count');
  const presets = document.getElementById('compress-presets');
  const compressButton = document.getElementById('compress-submit');
  const downloadButton = document.getElementById('compress-download');
  const result = document.getElementById('compress-result');
  const status = document.getElementById('compress-status');
  const qualityOptions = {
    high: { dpi: 150, quality: 0.84 },
    standard: { dpi: 120, quality: 0.7 },
    small: { dpi: 90, quality: 0.52 }
  };
  const maxCanvasPixels = 16000000;
  let selectedFile = null;
  let compressedBytes = null;
  let isCompressing = false;
  let previewVersion = 0;
  let previewLoadingTask = null;

  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  };

  const formatFileSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const clearResult = () => {
    compressedBytes = null;
    result.hidden = true;
  };

  const renderPreview = async (file, version) => {
    const loadingTask = window.pdfjsLib.getDocument({ data: await file.arrayBuffer() });
    previewLoadingTask = loadingTask;

    try {
      const pdf = await loadingTask.promise;
      if (version !== previewVersion) return;

      const page = await pdf.getPage(1);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.min(300 / baseViewport.width, 380 / baseViewport.height, 1);
      const viewport = page.getViewport({ scale });
      const context = previewCanvas.getContext('2d');
      if (!context) throw new Error('Canvas preview is not supported in this browser.');

      previewCanvas.width = Math.ceil(viewport.width);
      previewCanvas.height = Math.ceil(viewport.height);
      await page.render({ canvasContext: context, viewport }).promise;

      if (version === previewVersion) {
        previewCanvas.hidden = false;
        previewPlaceholder.hidden = true;
        pageCount.textContent = `${pdf.numPages} page${pdf.numPages === 1 ? '' : 's'}`;
        compressButton.disabled = false;
      }
    } finally {
      if (previewLoadingTask === loadingTask) previewLoadingTask = null;
      await loadingTask.destroy();
    }
  };

  const selectFile = file => {
    if (!file) return;
    if (!(file.type === 'application/pdf' || /\.pdf$/i.test(file.name))) {
      setStatus('Choose a PDF file to continue.', true);
      return;
    }
    if (isCompressing) return;

    selectedFile = file;
    previewVersion += 1;
    const currentPreviewVersion = previewVersion;
    clearResult();
    setStatus('Loading PDF preview…');
    fileInfo.hidden = false;
    fileName.textContent = file.name;
    fileMeta.textContent = `${formatFileSize(file.size)} · Preparing preview`;
    pageCount.textContent = 'Loading preview…';
    previewCanvas.hidden = true;
    previewCanvas.width = 0;
    previewCanvas.height = 0;
    previewPlaceholder.hidden = false;
    compressButton.disabled = true;

    renderPreview(file, currentPreviewVersion).then(() => {
      if (currentPreviewVersion !== previewVersion) return;
      fileMeta.textContent = `${formatFileSize(file.size)} · Ready to compress`;
      setStatus('');
    }).catch(error => {
      if (currentPreviewVersion !== previewVersion) return;
      console.error('Unable to preview the selected PDF.', error);
      pageCount.textContent = 'Preview unavailable';
      fileMeta.textContent = `${formatFileSize(file.size)} · Preview unavailable`;
      setStatus('This PDF could not be previewed. Check that it is valid and not password-protected.', true);
    });
  };

  fileInput.addEventListener('change', () => {
    selectFile(fileInput.files[0]);
    fileInput.value = '';
  });

  presets.addEventListener('change', clearResult);

  document.getElementById('compress-change-file').addEventListener('click', () => {
    if (!isCompressing) fileInput.click();
  });

  dropArea.addEventListener('click', event => {
    if (isCompressing || event.target === fileInput) return;
    fileInput.click();
  });

  dropArea.addEventListener('keydown', event => {
    if (isCompressing) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInput.click();
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      if (!isCompressing) dropArea.classList.add('is-dragging');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      dropArea.classList.remove('is-dragging');
    });
  });

  dropArea.addEventListener('drop', event => {
    if (!isCompressing && event.dataTransfer) selectFile(event.dataTransfer.files[0]);
  });

  compressButton.addEventListener('click', async () => {
    if (!selectedFile || isCompressing) return;
    if (!window.pdfjsLib || !window.PDFLib || !window.PDFLib.PDFDocument) {
      setStatus('The PDF tools could not be loaded. Check your internet connection and reload the page.', true);
      return;
    }

    const presetName = presets.querySelector('input[name="compress-preset"]:checked').value;
    const preset = qualityOptions[presetName];
    if (!preset) {
      setStatus('Choose a compression quality before continuing.', true);
      return;
    }

    isCompressing = true;
    dropArea.classList.add('is-merging');
    dropArea.setAttribute('aria-disabled', 'true');
    presets.disabled = true;
    compressButton.disabled = true;
    compressButton.textContent = 'Compressing PDF…';
    clearResult();

    let loadingTask;
    try {
      loadingTask = window.pdfjsLib.getDocument({ data: await selectedFile.arrayBuffer() });
      const sourcePdf = await loadingTask.promise;
      const outputPdf = await window.PDFLib.PDFDocument.create();

      for (let pageNumber = 1; pageNumber <= sourcePdf.numPages; pageNumber += 1) {
        setStatus(`Compressing page ${pageNumber} of ${sourcePdf.numPages}…`);
        const sourcePage = await sourcePdf.getPage(pageNumber);
        const baseViewport = sourcePage.getViewport({ scale: 1 });
        let renderScale = preset.dpi / 72;
        const targetViewport = sourcePage.getViewport({ scale: renderScale });
        const pixelCount = targetViewport.width * targetViewport.height;
        if (pixelCount > maxCanvasPixels) {
          renderScale *= Math.sqrt(maxCanvasPixels / pixelCount);
        }

        const viewport = sourcePage.getViewport({ scale: renderScale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const canvasContext = canvas.getContext('2d', { alpha: false });
        if (!canvasContext) throw new Error('Canvas rendering is not supported in this browser.');

        try {
          canvasContext.fillStyle = '#ffffff';
          canvasContext.fillRect(0, 0, canvas.width, canvas.height);
          await sourcePage.render({ canvasContext, viewport }).promise;
          const imageBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', preset.quality));
          if (!imageBlob) throw new Error(`Could not encode page ${pageNumber} as an image.`);

          const image = await outputPdf.embedJpg(await imageBlob.arrayBuffer());
          const outputPage = outputPdf.addPage([baseViewport.width, baseViewport.height]);
          outputPage.drawImage(image, {
            x: 0,
            y: 0,
            width: baseViewport.width,
            height: baseViewport.height
          });
        } finally {
          canvas.width = 0;
          canvas.height = 0;
          sourcePage.cleanup();
        }
      }

      compressedBytes = await outputPdf.save();
      const originalSize = selectedFile.size;
      const compressedSize = compressedBytes.byteLength;
      const reduction = (originalSize - compressedSize) / originalSize * 100;
      const savings = document.getElementById('compress-savings');
      const displayedReduction = Math.abs(reduction) < 0.05
        ? '<0.1%'
        : `${Math.abs(reduction).toFixed(1)}%`;
      const reductionText = reduction >= 0
        ? `${displayedReduction} smaller`
        : `${displayedReduction} larger`;

      document.getElementById('compress-original-size').textContent = formatFileSize(originalSize);
      document.getElementById('compress-new-size').textContent = formatFileSize(compressedSize);
      savings.textContent = reduction > 0 ? reductionText : (reduction < 0 ? reductionText : 'Same size');
      savings.classList.toggle('is-larger', reduction < 0);
      document.getElementById('compress-result-note').textContent = reduction > 0
        ? `Your ${sourcePdf.numPages}-page PDF is ready. Keep the original if you need searchable text, links, or editable form fields.`
        : 'This PDF was already efficiently stored, so compression did not reduce its size. The converted copy is still available, but you may prefer to keep the original.';
      result.hidden = false;
      setStatus('Compression finished. Review the file sizes before downloading.');
    } catch (error) {
      console.error('Unable to compress the selected PDF.', error);
      setStatus('We could not compress this PDF. Check that it is valid and not password-protected, then try again.', true);
    } finally {
      if (loadingTask) {
        try {
          await loadingTask.destroy();
        } catch (cleanupError) {
          console.warn('Unable to clean up the PDF rendering task.', cleanupError);
        }
      }
      isCompressing = false;
      dropArea.classList.remove('is-merging');
      dropArea.removeAttribute('aria-disabled');
      presets.disabled = false;
      compressButton.disabled = !selectedFile;
      compressButton.textContent = 'Compress PDF';
    }
  });

  downloadButton.addEventListener('click', () => {
    if (!compressedBytes || !selectedFile) return;
    const downloadUrl = URL.createObjectURL(new Blob([compressedBytes], { type: 'application/pdf' }));
    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = `${selectedFile.name.replace(/\.pdf$/i, '')}-compressed.pdf`;
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  });
})();

/* =========================================================
Pdf COMPRESSION ENDING
   ========================================================= */


/* =========================================================
   PDF EDITOR
   ========================================================= */
(() => {
  const dropArea = document.getElementById('pdf-editor-drop-area');
  if (!dropArea) return;

  const fileInput = document.getElementById('pdf-editor-file-input');
  const workspace = document.getElementById('pdf-editor-workspace');
  const fileInfo = document.getElementById('pdf-editor-file-info');
  const pageList = document.getElementById('pdf-editor-page-list');
  const canvas = document.getElementById('pdf-editor-canvas');
  const canvasWrap = document.getElementById('pdf-editor-canvas-wrap');
  const canvasPlaceholder = document.getElementById('pdf-editor-canvas-placeholder');
  const status = document.getElementById('pdf-editor-status');
  const downloadButton = document.getElementById('pdf-editor-download');
  const textInput = document.getElementById('pdf-editor-text');
  const fontSizeInput = document.getElementById('pdf-editor-font-size');
  const fontFamilyInput = document.getElementById('pdf-editor-font-family');
  const colorInput = document.getElementById('pdf-editor-color');
  const backgroundEnabledInput = document.getElementById('pdf-editor-background-enabled');
  const backgroundColorInput = document.getElementById('pdf-editor-background-color');
  const alignmentInput = document.getElementById('pdf-editor-alignment');
  const formatButtons = {
    bold: document.getElementById('pdf-editor-bold'),
    italic: document.getElementById('pdf-editor-italic'),
    underline: document.getElementById('pdf-editor-underline'),
    strikethrough: document.getElementById('pdf-editor-strikethrough')
  };
  const imageInput = document.getElementById('pdf-editor-image-input');
  const toolHint = document.getElementById('pdf-editor-tool-hint');
  const pageCount = document.getElementById('pdf-editor-page-count');
  const undoButton = document.getElementById('pdf-editor-undo');
  const replaceTextButton = document.getElementById('pdf-editor-replace-text');
  const maxCanvasPixels = 12000000;
  const toolHints = {
    select: 'Drag text, images, drawings, or covers to move them. Use any of the eight handles to resize; select text to edit it.',
    'edit-existing': 'Click selectable PDF text, edit it above, apply formatting, then choose Replace selected text.',
    text: 'Choose font, size, style, alignment, and colors above. Type your text, then click the page to place it.',
    image: 'Choose a PNG or JPG image, then click to place it. Select / move to reposition it.',
    draw: 'Drag on the page to draw. Select / move to reposition the finished drawing.',
    cover: 'Drag across the page to cover an area in white. This is not secure redaction.'
  };
  let selectedFile = null;
  let pdfDocument = null;
  let pages = [];
  let currentPageIndex = 0;
  let activeTool = 'select';
  let selectedImage = null;
  let selectedAnnotation = null;
  let selectedExistingText = null;
  let baseCanvas = document.createElement('canvas');
  let isLoadingFile = false;
  let isExporting = false;
  let activePointerAction = null;
  let pointerMoved = false;
  let suppressNextClick = false;
  let redrawPending = false;
  let renderTask = null;
  let renderVersion = 0;

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  };

  const formatFileSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const currentPage = () => pages[currentPageIndex] || null;

  const getTextStyle = () => ({
    fontFamily: fontFamilyInput.value,
    bold: formatButtons.bold.getAttribute('aria-pressed') === 'true',
    italic: formatButtons.italic.getAttribute('aria-pressed') === 'true',
    underline: formatButtons.underline.getAttribute('aria-pressed') === 'true',
    strikethrough: formatButtons.strikethrough.getAttribute('aria-pressed') === 'true',
    alignment: alignmentInput.value,
    color: colorInput.value,
    backgroundEnabled: backgroundEnabledInput.checked,
    backgroundColor: backgroundColorInput.value
  });

  const syncTextStyle = annotation => {
    fontFamilyInput.value = annotation.fontFamily || 'Arial, sans-serif';
    formatButtons.bold.setAttribute('aria-pressed', String(Boolean(annotation.bold)));
    formatButtons.italic.setAttribute('aria-pressed', String(Boolean(annotation.italic)));
    formatButtons.underline.setAttribute('aria-pressed', String(Boolean(annotation.underline)));
    formatButtons.strikethrough.setAttribute('aria-pressed', String(Boolean(annotation.strikethrough)));
    alignmentInput.value = annotation.alignment || 'left';
    colorInput.value = annotation.color || '#111111';
    backgroundEnabledInput.checked = Boolean(annotation.backgroundEnabled);
    backgroundColorInput.value = annotation.backgroundColor || '#fff2b3';
  };

  const selectedTextAnnotation = () => {
    if (!selectedAnnotation || !currentPage()?.annotations.includes(selectedAnnotation)) return null;
    return ['text', 'replacement'].includes(selectedAnnotation.type) ? selectedAnnotation : null;
  };

  const applyTextControls = async () => {
    const annotation = selectedTextAnnotation();
    if (!annotation || isExporting) return;
    const pageState = currentPage();
    recordUndo(pageState);
    const sourcePage = await pdfDocument.getPage(pageState.sourcePageNumber);
    const rotation = (sourcePage.rotate + pageState.rotation) % 360;
    const pageWidth = sourcePage.getViewport({ scale: 1, rotation }).width;
    const size = Number(fontSizeInput.value);
    annotation.sizeRatio = (Number.isFinite(size) ? Math.min(72, Math.max(8, size)) : 18) / pageWidth;
    Object.assign(annotation, getTextStyle());
    if (annotation.type === 'replacement') {
      annotation.singleLine = true;
      annotation.backgroundEnabled = true;
    }
    annotation.height = textBoxHeight(annotation, canvas.width, canvas.height);
    await redrawAnnotations();
  };

  const fontString = (annotation, fontSize) =>
    `${annotation.italic ? 'italic ' : ''}${annotation.bold ? 'bold ' : ''}${fontSize}px ${annotation.fontFamily || 'Arial, sans-serif'}`;

  const textLayout = (context, annotation, fontSize, maxWidth) => {
    context.font = fontString(annotation, fontSize);
    const lines = [];
    if (annotation.singleLine) {
      return { lines: [annotation.text.replace(/\s+/g, ' ')], lineHeight: fontSize * 1.25 };
    }
    annotation.text.split(/\r?\n/).forEach(paragraph => {
      let line = '';
      paragraph.split(/\s+/).filter(Boolean).forEach(word => {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      });
      lines.push(line);
    });
    return { lines: lines.length ? lines : [''], lineHeight: fontSize * 1.25 };
  };

  const textBoxHeight = (annotation, width, height) => {
    const context = canvas.getContext('2d');
    const fontSize = Math.max(8, annotation.sizeRatio * width);
    const layout = textLayout(context, annotation, fontSize, Math.max(8, annotation.width * width - 4));
    return Math.min(1 - annotation.y, Math.max(0.02, (layout.lines.length * layout.lineHeight + 4) / height));
  };

  const annotationBounds = (annotation, width, height) => {
    if (annotation.type === 'text') {
      const context = canvas.getContext('2d');
      const fontSize = Math.max(8, annotation.sizeRatio * width);
      return {
        x: annotation.x,
        y: annotation.y,
        width: Math.min(annotation.width || 0.6, 1 - annotation.x),
        height: Math.min(annotation.height || Math.max(0.06, fontSize * 1.5 / height), 1 - annotation.y)
      };
    }
    if (annotation.type === 'replacement') {
      return { x: annotation.x, y: annotation.y, width: annotation.width, height: annotation.height };
    }
    if (annotation.type === 'cover') {
      return { x: annotation.x, y: annotation.y, width: annotation.width, height: annotation.height };
    }
    if (annotation.type === 'image') {
      const objectWidth = Math.min(annotation.width, 1 - annotation.x);
      return {
        x: annotation.x,
        y: annotation.y,
        width: objectWidth,
        height: Math.min(annotation.height || objectWidth * annotation.aspectRatio, 1 - annotation.y)
      };
    }
    if (annotation.type === 'draw' && annotation.points.length) {
      const xs = annotation.points.map(point => point.x);
      const ys = annotation.points.map(point => point.y);
      const padding = annotation.widthRatio;
      const left = Math.max(0, Math.min(...xs) - padding);
      const top = Math.max(0, Math.min(...ys) - padding);
      return {
        x: left,
        y: top,
        width: Math.min(1 - left, Math.max(...xs) - left + padding),
        height: Math.min(1 - top, Math.max(...ys) - top + padding)
      };
    }
    return null;
  };

  const drawWrappedText = (context, annotation, width, height, replacement = false) => {
    const x = annotation.x * width;
    const y = annotation.y * height;
    const fontSize = Math.max(8, annotation.sizeRatio * width);
    const boxWidth = Math.max(12, annotation.width * width);
    const boxHeight = Math.max(fontSize * 1.2, annotation.height * height);
    const inset = replacement ? 4 : 2;
    const maxWidth = Math.max(8, boxWidth - inset * 2);
    const layout = textLayout(context, annotation, fontSize, maxWidth);

    if (replacement) {
      context.fillStyle = annotation.backgroundColor || '#ffffff';
      context.fillRect(x, y, boxWidth, boxHeight);
    } else if (annotation.backgroundEnabled) {
      context.fillStyle = annotation.backgroundColor || '#fff2b3';
      context.fillRect(x, y, boxWidth, boxHeight);
    }
    context.fillStyle = annotation.color;
    context.font = fontString(annotation, fontSize);
    context.textBaseline = 'top';
    layout.lines.forEach((textLine, index) => {
      const lineY = y + inset + index * layout.lineHeight;
      if (lineY + fontSize > y + boxHeight) return;
      const textWidth = context.measureText(textLine).width;
      const textX = annotation.alignment === 'center'
        ? x + inset + Math.max(0, (maxWidth - textWidth) / 2)
        : annotation.alignment === 'right'
          ? x + inset + Math.max(0, maxWidth - textWidth)
          : x + inset;
      context.fillText(textLine, textX, lineY, maxWidth);
      if (annotation.underline || annotation.strikethrough) {
        context.save();
        context.strokeStyle = annotation.color;
        context.lineWidth = Math.max(1, fontSize / 16);
        context.beginPath();
        if (annotation.underline) {
          context.moveTo(textX, lineY + fontSize * 1.05);
          context.lineTo(textX + Math.min(textWidth, maxWidth), lineY + fontSize * 1.05);
        }
        if (annotation.strikethrough) {
          context.moveTo(textX, lineY + fontSize * 0.55);
          context.lineTo(textX + Math.min(textWidth, maxWidth), lineY + fontSize * 0.55);
        }
        context.stroke();
        context.restore();
      }
    });
  };

  const drawAnnotations = async (context, pageState, width, height) => {
    for (const annotation of pageState.annotations) {
      if (annotation.type === 'text') {
        drawWrappedText(context, annotation, width, height);
      } else if (annotation.type === 'replacement') {
        drawWrappedText(context, annotation, width, height, true);
      } else if (annotation.type === 'cover') {
        const x = annotation.x * width;
        const y = annotation.y * height;
        const boxWidth = annotation.width * width;
        const boxHeight = annotation.height * height;
        context.fillStyle = '#ffffff';
        context.fillRect(x, y, boxWidth, boxHeight);
      } else if (annotation.type === 'draw' && annotation.points.length > 1) {
        context.save();
        context.strokeStyle = annotation.color;
        context.lineWidth = annotation.widthRatio * width;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.beginPath();
        context.moveTo(annotation.points[0].x * width, annotation.points[0].y * height);
        annotation.points.slice(1).forEach(point => {
          context.lineTo(point.x * width, point.y * height);
        });
        context.stroke();
        context.restore();
      } else if (annotation.type === 'image') {
        if (!annotation.imageObject) {
          annotation.imageObject = new Image();
          annotation.imageObject.src = annotation.dataUrl;
          await annotation.imageObject.decode();
        }
        const bounds = annotationBounds(annotation, width, height);
        const imageWidth = bounds.width * width;
        const imageHeight = Math.min(bounds.height * height, imageWidth * annotation.aspectRatio);
        context.drawImage(annotation.imageObject, annotation.x * width, annotation.y * height, imageWidth, imageHeight);
      }
    }
  };

  const drawSelection = (context, pageState, width, height) => {
    const bounds = selectedAnnotation && pageState.annotations.includes(selectedAnnotation)
      ? annotationBounds(selectedAnnotation, width, height)
      : selectedExistingText && pageState.textItems.includes(selectedExistingText)
        ? selectedExistingText
        : null;
    if (!bounds) return;

    const x = bounds.x * width;
    const y = bounds.y * height;
    const boxWidth = Math.max(8, bounds.width * width);
    const boxHeight = Math.max(8, bounds.height * height);
    context.save();
    context.strokeStyle = '#e12d3a';
    context.lineWidth = 2;
    context.setLineDash([5, 3]);
    context.strokeRect(x, y, boxWidth, boxHeight);
    context.setLineDash([]);
    context.fillStyle = '#e12d3a';
    const handleSize = 9;
    [
      [x, y], [x + boxWidth / 2, y], [x + boxWidth, y],
      [x, y + boxHeight / 2], [x + boxWidth, y + boxHeight / 2],
      [x, y + boxHeight], [x + boxWidth / 2, y + boxHeight], [x + boxWidth, y + boxHeight]
    ].forEach(([handleX, handleY]) => {
      context.fillRect(handleX - handleSize / 2, handleY - handleSize / 2, handleSize, handleSize);
    });
    context.restore();
  };

  const redrawAnnotations = async () => {
    const state = currentPage();
    if (!state || !baseCanvas.width || !baseCanvas.height) return;
    canvas.width = baseCanvas.width;
    canvas.height = baseCanvas.height;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas preview is not supported in this browser.');
    context.drawImage(baseCanvas, 0, 0);
    await drawAnnotations(context, state, canvas.width, canvas.height);
    drawSelection(context, state, canvas.width, canvas.height);
    canvas.hidden = false;
    canvasPlaceholder.hidden = true;
    undoButton.disabled = !state.undoStack.length || isExporting;
  };

  const hitTestAnnotation = (point, state) => {
    const width = canvas.width;
    const height = canvas.height;
    for (let index = state.annotations.length - 1; index >= 0; index -= 1) {
      const annotation = state.annotations[index];
      const bounds = annotationBounds(annotation, width, height);
      if (!bounds) continue;
      if (point.x >= bounds.x - 0.008 && point.x <= bounds.x + bounds.width + 0.008
        && point.y >= bounds.y - 0.008 && point.y <= bounds.y + bounds.height + 0.008) {
        return annotation;
      }
    }
    return null;
  };

  const hitTestText = (point, state) => {
    for (let index = state.textItems.length - 1; index >= 0; index -= 1) {
      const item = state.textItems[index];
      if (point.x >= item.x - 0.004 && point.x <= item.x + item.width + 0.004
        && point.y >= item.y - 0.004 && point.y <= item.y + item.height + 0.004) {
        return item;
      }
    }
    return null;
  };

  const updateReplacementButton = () => {
    const state = currentPage();
    const selectedText = activeTool === 'edit-existing' && state && state.textItems.includes(selectedExistingText);
    const selectedOwnText = activeTool === 'select' && state
      && state.annotations.includes(selectedAnnotation) && ['text', 'replacement'].includes(selectedAnnotation.type);
    replaceTextButton.hidden = !selectedText && !selectedOwnText;
    replaceTextButton.textContent = selectedText ? 'Replace selected text' : 'Update selected text';
  };

  const loadTextStyleForExistingText = item => {
    const fontName = item.fontName || '';
    syncTextStyle({
      fontFamily: 'Arial, sans-serif',
      bold: /bold|black|demi|heavy/i.test(fontName),
      italic: /italic|oblique/i.test(fontName),
      underline: false,
      alignment: 'left',
      color: '#111111',
      backgroundEnabled: false,
      backgroundColor: '#fff2b3'
    });
  };

  const bindTextFormatting = () => {
    const refreshSelectedText = () => {
      applyTextControls().catch(error => {
        console.error('Unable to apply text formatting.', error);
        setStatus('Unable to apply the selected text formatting.', true);
      });
    };

    [fontFamilyInput, fontSizeInput, alignmentInput, colorInput, backgroundEnabledInput, backgroundColorInput]
      .forEach(input => input.addEventListener('input', refreshSelectedText));
    Object.values(formatButtons).forEach(button => {
      button.addEventListener('click', () => {
        const pressed = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(pressed));
        refreshSelectedText();
      });
    });
    let textInputSnapshot = null;
    textInput.addEventListener('focus', () => {
      const state = currentPage();
      textInputSnapshot = state && selectedTextAnnotation()
        ? state.annotations.map(cloneAnnotation)
        : null;
    });
    textInput.addEventListener('input', () => {
      const annotation = selectedTextAnnotation();
      if (!annotation || activeTool !== 'select') return;
      annotation.text = textInput.value;
      annotation.height = textBoxHeight(annotation, canvas.width, canvas.height);
      redrawAnnotations().catch(error => {
        console.error('Unable to preview text changes.', error);
        setStatus('Unable to preview the text change.', true);
      });
    });
    textInput.addEventListener('blur', () => {
      const state = currentPage();
      if (state && textInputSnapshot && selectedTextAnnotation()) {
        state.undoStack.push(textInputSnapshot);
      }
      textInputSnapshot = null;
    });
  };

  bindTextFormatting();

  const scheduleRedraw = () => {
    if (redrawPending) return;
    redrawPending = true;
    requestAnimationFrame(() => {
      redrawPending = false;
      redrawAnnotations().catch(error => {
        console.error('Unable to redraw PDF annotations.', error);
        setStatus('Unable to update the page preview.', true);
      });
    });
  };

  const renderCurrentPage = async () => {
    const state = currentPage();
    const version = ++renderVersion;
    if (renderTask) {
      renderTask.cancel();
      renderTask = null;
    }

    if (!state || !pdfDocument) {
      canvas.hidden = true;
      canvasPlaceholder.hidden = false;
      canvasPlaceholder.textContent = pages.length
        ? 'Select a page to preview it.'
        : 'All pages have been deleted. Open another PDF to continue.';
      document.getElementById('pdf-editor-canvas-title').textContent = 'No page selected';
      document.getElementById('pdf-editor-page-count').textContent = 'No pages remaining';
      document.getElementById('pdf-editor-previous').disabled = true;
      document.getElementById('pdf-editor-next').disabled = true;
      downloadButton.disabled = true;
      return;
    }

    const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
    if (version !== renderVersion) return;
    const rotation = (sourcePage.rotate + state.rotation) % 360;
    const baseViewport = sourcePage.getViewport({ scale: 1, rotation });
    const availableWidth = Math.max(240, canvasWrap.clientWidth - 36);
    const scale = Math.min(1.4, availableWidth / baseViewport.width);
    const viewport = sourcePage.getViewport({ scale });
    baseCanvas.width = Math.ceil(viewport.width);
    baseCanvas.height = Math.ceil(viewport.height);
    const context = baseCanvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas preview is not supported in this browser.');

    const pageRenderTask = sourcePage.render({
      canvasContext: context,
      viewport,
      background: '#ffffff'
    });
    renderTask = pageRenderTask;
    try {
      await pageRenderTask.promise;
    } catch (error) {
      if (error.name === 'RenderingCancelledException') return;
      throw error;
    } finally {
      if (renderTask === pageRenderTask) renderTask = null;
    }
    if (version !== renderVersion) return;

    const textContent = await sourcePage.getTextContent();
    if (version !== renderVersion) return;
    state.textItems = textContent.items
      .filter(item => typeof item.str === 'string' && item.str.trim())
      .map(item => {
        const transform = window.pdfjsLib.Util.transform(viewport.transform, item.transform);
        const itemHeight = Math.max(8, Math.hypot(transform[2], transform[3]));
        const itemWidth = Math.max(5, item.width * viewport.scale);
        return {
          text: item.str,
          fontName: item.fontName || '',
          x: Math.max(0, transform[4] / baseCanvas.width),
          y: Math.max(0, (transform[5] - itemHeight) / baseCanvas.height),
          width: Math.min(itemWidth / baseCanvas.width, 1),
          height: Math.min(itemHeight * 1.25 / baseCanvas.height, 1)
        };
      });
    if (version !== renderVersion) return;
    await redrawAnnotations();
    canvas.hidden = false;
    canvasPlaceholder.hidden = true;
    canvas.classList.toggle('is-editing', ['text', 'image', 'draw', 'cover'].includes(activeTool));
    canvas.classList.toggle('is-selecting', ['select', 'edit-existing'].includes(activeTool));
    document.getElementById('pdf-editor-canvas-title').textContent =
      `Page ${currentPageIndex + 1} of ${pages.length}`;
    pageCount.textContent = `Page ${currentPageIndex + 1} of ${pages.length}`;
    document.getElementById('pdf-editor-previous').disabled = currentPageIndex <= 0;
    document.getElementById('pdf-editor-next').disabled = currentPageIndex >= pages.length - 1;
    document.getElementById('pdf-editor-delete-page').disabled = isExporting;
    undoButton.disabled = !state.undoStack.length || isExporting;
    downloadButton.disabled = !pages.length || isExporting;
  };

  const renderPageList = () => {
    pageList.replaceChildren();
    pages.forEach((pageState, index) => {
      const item = document.createElement('li');
      item.className = 'pdf-editor-page-item';
      item.draggable = !isExporting;
      item.classList.toggle('is-current', index === currentPageIndex);
      item.dataset.pageIndex = String(index);

      const select = document.createElement('button');
      select.type = 'button';
      select.className = 'pdf-editor-page-select';
      select.textContent = `Page ${index + 1}${pageState.rotation ? ` · ${pageState.rotation}°` : ''}`;
      select.setAttribute('aria-current', index === currentPageIndex ? 'page' : 'false');
      select.addEventListener('click', () => {
        currentPageIndex = index;
        selectedAnnotation = null;
        selectedExistingText = null;
        updateReplacementButton();
        renderPageList();
        renderCurrentPage().catch(error => {
          console.error('Unable to render the selected PDF page.', error);
          setStatus('This PDF page could not be displayed.', true);
        });
      });

      const order = document.createElement('span');
      order.className = 'pdf-editor-page-order';
      order.textContent = 'Drag to move';
      item.append(select, order);
      pageList.append(item);
    });
    pageCount.textContent = pages.length ? `Page ${currentPageIndex + 1} of ${pages.length}` : 'No pages remaining';
    document.getElementById('pdf-editor-delete-page').disabled = pages.length === 0 || isExporting;
    document.getElementById('pdf-editor-rotate').disabled = pages.length === 0 || isExporting;
    document.getElementById('pdf-editor-previous').disabled = currentPageIndex <= 0;
    document.getElementById('pdf-editor-next').disabled = currentPageIndex >= pages.length - 1;
    downloadButton.disabled = pages.length === 0 || isExporting;
  };

  const openFile = async file => {
    if (!file || isLoadingFile || isExporting) return;
    if (!(file.type === 'application/pdf' || /\.pdf$/i.test(file.name))) {
      setStatus('Choose a PDF file to continue.', true);
      return;
    }
    if (!window.pdfjsLib || !window.PDFLib || !window.PDFLib.PDFDocument) {
      setStatus('The PDF tools could not be loaded. Check your internet connection and reload the page.', true);
      return;
    }

    isLoadingFile = true;
    dropArea.classList.add('is-merging');
    setStatus('Opening your PDF in this browser…');
    try {
      const loadedDocument = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      if (pdfDocument) await pdfDocument.destroy();
      pdfDocument = loadedDocument;
      selectedFile = file;
      pages = Array.from({ length: pdfDocument.numPages }, (_, index) => ({
        sourcePageNumber: index + 1,
        rotation: 0,
        annotations: [],
        undoStack: [],
        textItems: []
      }));
      currentPageIndex = 0;
      selectedAnnotation = null;
      selectedExistingText = null;
      updateReplacementButton();
      workspace.hidden = false;
      fileInfo.hidden = false;
      document.getElementById('pdf-editor-file-name').textContent = file.name;
      document.getElementById('pdf-editor-file-size').textContent =
        `${formatFileSize(file.size)} · ${pdfDocument.numPages} page${pdfDocument.numPages === 1 ? '' : 's'}`;
      renderPageList();
      await renderCurrentPage();
      setStatus('PDF ready. Choose a tool and click or drag on the page to edit.');
    } catch (error) {
      console.error('Unable to open the selected PDF.', error);
      setStatus('We could not open this PDF. Check that it is valid and not password-protected.', true);
    } finally {
      isLoadingFile = false;
      dropArea.classList.remove('is-merging');
    }
  };

  fileInput.addEventListener('change', () => {
    openFile(fileInput.files[0]);
    fileInput.value = '';
  });

  document.getElementById('pdf-editor-change-file').addEventListener('click', () => {
    if (!isLoadingFile && !isExporting) fileInput.click();
  });

  dropArea.addEventListener('click', event => {
    if (isLoadingFile || isExporting || event.target === fileInput) return;
    fileInput.click();
  });

  dropArea.addEventListener('keydown', event => {
    if (isLoadingFile || isExporting) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInput.click();
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      if (!isLoadingFile && !isExporting) dropArea.classList.add('is-dragging');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropArea.addEventListener(eventName, event => {
      event.preventDefault();
      dropArea.classList.remove('is-dragging');
    });
  });

  dropArea.addEventListener('drop', event => {
    if (!isLoadingFile && !isExporting && event.dataTransfer) openFile(event.dataTransfer.files[0]);
  });

  document.querySelectorAll('[data-editor-tool]').forEach(button => {
    button.addEventListener('click', () => {
      activeTool = button.dataset.editorTool;
      canvas.style.cursor = '';
      if (activeTool !== 'edit-existing') selectedExistingText = null;
      if (activeTool !== 'select') selectedAnnotation = null;
      updateReplacementButton();
      redrawAnnotations().catch(error => {
        console.error('Unable to update the selected PDF tool.', error);
        setStatus('Unable to update the page preview.', true);
      });
      document.querySelectorAll('[data-editor-tool]').forEach(toolButton => {
        const selected = toolButton === button;
        toolButton.classList.toggle('is-active', selected);
        toolButton.setAttribute('aria-pressed', String(selected));
      });
      toolHint.textContent = toolHints[activeTool];
      canvas.classList.toggle('is-editing', ['text', 'image', 'draw', 'cover'].includes(activeTool));
      canvas.classList.toggle('is-selecting', ['select', 'edit-existing'].includes(activeTool));
      document.getElementById('pdf-editor-text-label').textContent =
        activeTool === 'edit-existing' ? 'Replacement text' : 'Text to add / edit';
      textInput.placeholder = activeTool === 'edit-existing'
        ? 'Select PDF text, then type its replacement'
        : 'Type text, then click the page';
    });
  });

  imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    imageInput.value = '';
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      setStatus('Choose a PNG or JPG image.', true);
      return;
    }

    const reader = new FileReader();
    reader.addEventListener('load', () => {
      const image = new Image();
      image.onload = () => {
        selectedImage = { dataUrl: String(reader.result), aspectRatio: image.height / image.width };
        document.getElementById('pdf-editor-image-name').textContent = file.name;
        activeTool = 'image';
        document.querySelectorAll('[data-editor-tool]').forEach(button => {
          const selected = button.dataset.editorTool === 'image';
          button.classList.toggle('is-active', selected);
          button.setAttribute('aria-pressed', String(selected));
        });
        selectedAnnotation = null;
        selectedExistingText = null;
        updateReplacementButton();
        canvas.style.cursor = '';
        canvas.classList.add('is-editing');
        canvas.classList.remove('is-selecting');
        toolHint.textContent = toolHints.image;
        setStatus('Image ready. Click on the PDF page to place it.');
      };
      image.onerror = () => setStatus('This image could not be opened.', true);
      image.src = String(reader.result);
    });
    reader.addEventListener('error', () => setStatus('The selected image could not be read.', true));
    reader.readAsDataURL(file);
  });

  const pointerPosition = event => {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
      y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    };
  };

  const cloneAnnotation = annotation => ({
    ...annotation,
    points: annotation.points ? annotation.points.map(point => ({ ...point })) : undefined
  });

  const recordUndo = state => {
    state.undoStack.push(state.annotations.map(cloneAnnotation));
  };

  const moveAnnotation = (annotation, bounds, deltaX, deltaY) => {
    const dx = Math.max(-bounds.x, Math.min(1 - bounds.x - bounds.width, deltaX));
    const dy = Math.max(-bounds.y, Math.min(1 - bounds.y - bounds.height, deltaY));
    if (annotation.type === 'draw') {
      annotation.points.forEach(point => {
        point.x += dx;
        point.y += dy;
      });
    } else {
      annotation.x += dx;
      annotation.y += dy;
    }
  };

  const resizeBoundsFromHandle = (bounds, handle, point) => {
    let left = bounds.x;
    let right = bounds.x + bounds.width;
    let top = bounds.y;
    let bottom = bounds.y + bounds.height;
    if (handle.includes('w')) left = Math.max(0, Math.min(right - 0.012, point.x));
    if (handle.includes('e')) right = Math.min(1, Math.max(left + 0.012, point.x));
    if (handle.includes('n')) top = Math.max(0, Math.min(bottom - 0.012, point.y));
    if (handle.includes('s')) bottom = Math.min(1, Math.max(top + 0.012, point.y));
    return { x: left, y: top, width: right - left, height: bottom - top };
  };

  const resizeAnnotation = (annotation, original, originalBounds, nextBounds) => {
    if (annotation.type === 'draw') {
      annotation.points = original.points.map(point => ({
        x: nextBounds.x + ((point.x - originalBounds.x) / originalBounds.width) * nextBounds.width,
        y: nextBounds.y + ((point.y - originalBounds.y) / originalBounds.height) * nextBounds.height
      }));
      annotation.widthRatio *= Math.min(
        nextBounds.width / Math.max(originalBounds.width, 0.012),
        nextBounds.height / Math.max(originalBounds.height, 0.012)
      );
      return;
    }

    annotation.x = nextBounds.x;
    annotation.y = nextBounds.y;
    if (annotation.type === 'image') {
      const aspect = annotation.aspectRatio;
      const newWidth = Math.min(nextBounds.width, nextBounds.height / aspect, 1 - nextBounds.x, (1 - nextBounds.y) / aspect);
      annotation.width = newWidth;
      annotation.height = newWidth * aspect;
      return;
    }

    if (annotation.type === 'text' || annotation.type === 'replacement') {
      const scaleY = nextBounds.height / Math.max(originalBounds.height, 0.012);
      annotation.sizeRatio = Math.max(8 / canvas.width, original.sizeRatio * scaleY);
    }
    annotation.width = nextBounds.width;
    annotation.height = nextBounds.height;
  };

  const resizeHandleAt = (point, bounds) => {
    const handles = [
      ['nw', bounds.x, bounds.y], ['n', bounds.x + bounds.width / 2, bounds.y], ['ne', bounds.x + bounds.width, bounds.y],
      ['w', bounds.x, bounds.y + bounds.height / 2], ['e', bounds.x + bounds.width, bounds.y + bounds.height / 2],
      ['sw', bounds.x, bounds.y + bounds.height], ['s', bounds.x + bounds.width / 2, bounds.y + bounds.height],
      ['se', bounds.x + bounds.width, bounds.y + bounds.height]
    ];
    const toleranceX = Math.max(0.012, 10 / canvas.width);
    const toleranceY = Math.max(0.012, 10 / canvas.height);
    const hit = handles.find(([, x, y]) => Math.abs(point.x - x) <= toleranceX && Math.abs(point.y - y) <= toleranceY);
    return hit ? hit[0] : null;
  };

  canvas.addEventListener('pointerdown', event => {
    const state = currentPage();
    if (!state || isExporting) return;
    const point = pointerPosition(event);
    if (activeTool === 'select') {
      const selectedBounds = selectedAnnotation && state.annotations.includes(selectedAnnotation)
        ? annotationBounds(selectedAnnotation, canvas.width, canvas.height)
        : null;
      const handle = selectedBounds && resizeHandleAt(point, selectedBounds);
      if (selectedBounds && handle) {
        event.preventDefault();
        canvas.setPointerCapture(event.pointerId);
        activePointerAction = {
          type: 'resize',
          handle,
          annotation: selectedAnnotation,
          original: cloneAnnotation(selectedAnnotation),
          originalBounds: selectedBounds,
          undoSnapshot: state.annotations.map(cloneAnnotation),
          start: point
        };
        pointerMoved = false;
        return;
      }

      const hit = hitTestAnnotation(point, state);
      selectedAnnotation = hit;
      selectedExistingText = null;
      updateReplacementButton();
      scheduleRedraw();
      if (hit) {
        event.preventDefault();
        canvas.setPointerCapture(event.pointerId);
        activePointerAction = {
          type: 'move',
          annotation: hit,
          original: cloneAnnotation(hit),
          bounds: annotationBounds(hit, canvas.width, canvas.height),
          undoSnapshot: state.annotations.map(cloneAnnotation),
          start: point
        };
        pointerMoved = false;
      }
      return;
    }
    if (!['draw', 'cover'].includes(activeTool)) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    activePointerAction = activeTool === 'draw'
      ? {
        type: 'draw',
        color: colorInput.value,
        widthRatio: 3 / canvas.width,
        points: [point]
      }
      : { type: 'cover', start: point, current: point };
    activePointerAction.undoSnapshot = state.annotations.map(cloneAnnotation);
    pointerMoved = false;
  });

  canvas.addEventListener('pointermove', event => {
    if (!activePointerAction) {
      const state = currentPage();
      const bounds = activeTool === 'select' && selectedAnnotation && state?.annotations.includes(selectedAnnotation)
        ? annotationBounds(selectedAnnotation, canvas.width, canvas.height)
        : null;
      const handle = bounds && resizeHandleAt(pointerPosition(event), bounds);
      canvas.style.cursor = handle
        ? ({ nw: 'nwse-resize', n: 'ns-resize', ne: 'nesw-resize', w: 'ew-resize', e: 'ew-resize', sw: 'nesw-resize', s: 'ns-resize', se: 'nwse-resize' })[handle]
        : '';
      return;
    }
    const point = pointerPosition(event);
    if (Math.abs(point.x - activePointerAction.start?.x) > 0.002
      || Math.abs(point.y - activePointerAction.start?.y) > 0.002) {
      pointerMoved = true;
    }
    if (activePointerAction.type === 'move') {
      const action = activePointerAction;
      if (action.annotation.type === 'draw') {
        action.annotation.points = action.original.points.map(linePoint => ({ ...linePoint }));
      } else {
        action.annotation.x = action.original.x;
        action.annotation.y = action.original.y;
      }
      moveAnnotation(action.annotation, action.bounds, point.x - action.start.x, point.y - action.start.y);
      scheduleRedraw();
      return;
    }
    if (activePointerAction.type === 'resize') {
      const action = activePointerAction;
      const annotation = action.annotation;
      Object.assign(annotation, cloneAnnotation(action.original));
      resizeAnnotation(
        annotation,
        action.original,
        action.originalBounds,
        resizeBoundsFromHandle(action.originalBounds, action.handle, point)
      );
      scheduleRedraw();
      return;
    }
    const context = canvas.getContext('2d');
    if (activePointerAction.type === 'draw') {
      const previous = activePointerAction.points[activePointerAction.points.length - 1];
      activePointerAction.points.push(point);
      context.save();
      context.strokeStyle = activePointerAction.color;
      context.lineWidth = activePointerAction.widthRatio * canvas.width;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(previous.x * canvas.width, previous.y * canvas.height);
      context.lineTo(point.x * canvas.width, point.y * canvas.height);
      context.stroke();
      context.restore();
    } else {
      activePointerAction.current = point;
      scheduleRedraw();
      requestAnimationFrame(() => {
        if (!activePointerAction || activePointerAction.type !== 'cover') return;
        const rectangle = activePointerAction;
        const contextAfterRender = canvas.getContext('2d');
        const left = Math.min(rectangle.start.x, rectangle.current.x) * canvas.width;
        const top = Math.min(rectangle.start.y, rectangle.current.y) * canvas.height;
        const width = Math.abs(rectangle.current.x - rectangle.start.x) * canvas.width;
        const height = Math.abs(rectangle.current.y - rectangle.start.y) * canvas.height;
        contextAfterRender.fillStyle = 'rgba(255,255,255,0.65)';
        contextAfterRender.fillRect(left, top, width, height);
        contextAfterRender.strokeStyle = '#d92d3a';
        contextAfterRender.setLineDash([6, 4]);
        contextAfterRender.strokeRect(left, top, width, height);
      });
    }
  });

  const endPointerAction = async event => {
    if (!activePointerAction) return;
    const action = activePointerAction;
    activePointerAction = null;
    suppressNextClick = pointerMoved;
    if (action.type === 'cover') {
      const current = pointerPosition(event);
      action.current = current;
      const x = Math.min(action.start.x, current.x);
      const y = Math.min(action.start.y, current.y);
      const width = Math.abs(current.x - action.start.x);
      const height = Math.abs(current.y - action.start.y);
      if (width > 0.008 && height > 0.008) {
        const annotation = { type: 'cover', x, y, width, height };
        currentPage().undoStack.push(action.undoSnapshot);
        currentPage().annotations.push(annotation);
        selectedAnnotation = annotation;
      }
    } else if (action.type === 'draw' && action.points.length > 1) {
      currentPage().undoStack.push(action.undoSnapshot);
      currentPage().annotations.push(action);
      selectedAnnotation = action;
    } else if (action.type === 'move' || action.type === 'resize') {
      if (pointerMoved) currentPage().undoStack.push(action.undoSnapshot);
      setStatus('Selected edit updated.');
    }
    selectedExistingText = null;
    updateReplacementButton();
    renderPageList();
    try {
      await redrawAnnotations();
    } catch (error) {
      console.error('Unable to render the edited PDF page.', error);
      setStatus('Unable to update the page preview.', true);
    }
  };

  canvas.addEventListener('pointerup', endPointerAction);
  canvas.addEventListener('pointercancel', endPointerAction);

  canvas.addEventListener('click', async event => {
    const state = currentPage();
    if (!state || isExporting || activePointerAction) return;
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    const point = pointerPosition(event);

    if (activeTool === 'edit-existing') {
      selectedExistingText = hitTestText(point, state);
      selectedAnnotation = null;
      if (!selectedExistingText) {
        updateReplacementButton();
        await redrawAnnotations();
        setStatus('No selectable text at that spot. Scanned or outlined text cannot be selected this way.', true);
        return;
      }
      textInput.value = selectedExistingText.text;
      const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
      const viewport = sourcePage.getViewport({
        scale: 1,
        rotation: (sourcePage.rotate + state.rotation) % 360
      });
      const pointFontSize = selectedExistingText.height * canvas.height / (1.25 * (canvas.width / viewport.width));
      fontSizeInput.value = String(Math.max(8, Math.min(72, Math.round(pointFontSize))));
      loadTextStyleForExistingText(selectedExistingText);
      updateReplacementButton();
      await redrawAnnotations();
      setStatus('Text selected. Edit it above, then replace the visible text.');
      textInput.focus();
      textInput.select();
      return;
    }

    if (activeTool === 'select' && selectedAnnotation && ['text', 'replacement'].includes(selectedAnnotation.type)
      && hitTestAnnotation(point, state) === selectedAnnotation) {
      textInput.value = selectedAnnotation.text;
      colorInput.value = selectedAnnotation.color;
      const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
      const rotation = (sourcePage.rotate + state.rotation) % 360;
      const pageWidth = sourcePage.getViewport({ scale: 1, rotation }).width;
      fontSizeInput.value = String(Math.max(8, Math.min(72, Math.round(selectedAnnotation.sizeRatio * pageWidth))));
      syncTextStyle(selectedAnnotation);
      updateReplacementButton();
      return;
    }

    if (activeTool === 'text') {
      const text = textInput.value.trim();
      if (!text) {
        textInput.focus();
        setStatus('Type the text you want to add, then click the page.', true);
        return;
      }
      const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
      const viewport = sourcePage.getViewport({
        scale: 1,
        rotation: (sourcePage.rotate + state.rotation) % 360
      });
      const requestedSize = Number(fontSizeInput.value);
      const fontSize = Number.isFinite(requestedSize) ? Math.min(72, Math.max(8, requestedSize)) : 18;
      const annotation = {
        type: 'text',
        text,
        x: point.x,
        y: point.y,
        sizeRatio: fontSize / viewport.width,
        width: 0.6,
        height: Math.min(Math.max(0.03, fontSize * canvas.width * 1.4 / (viewport.width * canvas.height)), 1 - point.y),
        ...getTextStyle()
      };
      const context = canvas.getContext('2d');
      context.font = fontString(annotation, annotation.sizeRatio * canvas.width);
      const widestLine = Math.max(0, ...text.split(/\r?\n/).map(line => context.measureText(line).width));
      annotation.width = Math.min(1 - point.x, Math.max(0.035, (widestLine + 4) / canvas.width));
      annotation.height = textBoxHeight(annotation, canvas.width, canvas.height);
      recordUndo(state);
      state.annotations.push(annotation);
      selectedAnnotation = annotation;
      selectedExistingText = null;
    } else if (activeTool === 'image') {
      if (!selectedImage) {
        imageInput.click();
        setStatus('Choose a PNG or JPG image first.', true);
        return;
      }
      const width = Math.min(0.32, 1 - point.x, (1 - point.y) / selectedImage.aspectRatio);
      const annotation = {
        type: 'image',
        dataUrl: selectedImage.dataUrl,
        x: point.x,
        y: point.y,
        width,
        height: Math.min(width * selectedImage.aspectRatio, 1 - point.y),
        aspectRatio: selectedImage.aspectRatio
      };
      recordUndo(state);
      state.annotations.push(annotation);
      selectedAnnotation = annotation;
      selectedExistingText = null;
    } else {
      return;
    }

    updateReplacementButton();
    setStatus('Edit added to this page.');
    renderPageList();
    try {
      await redrawAnnotations();
    } catch (error) {
      console.error('Unable to render the edited PDF page.', error);
      setStatus('Unable to update the page preview.', true);
    }
  });

  replaceTextButton.addEventListener('click', async () => {
    const state = currentPage();
    const text = textInput.value.trim();
    if (!state || isExporting || !text) {
      textInput.focus();
      setStatus('Enter the text you want to use.', true);
      return;
    }

    const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
    const viewport = sourcePage.getViewport({
      scale: 1,
      rotation: (sourcePage.rotate + state.rotation) % 360
    });
    const requestedSize = Number(fontSizeInput.value);
    const fontSize = Number.isFinite(requestedSize) ? Math.min(72, Math.max(8, requestedSize)) : 18;

    if (selectedExistingText && activeTool === 'edit-existing') {
      const bounds = selectedExistingText;
      const annotation = {
        type: 'replacement',
        text,
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: Math.max(0.012, bounds.height),
        sizeRatio: fontSize / viewport.width,
        singleLine: true,
        ...getTextStyle(),
        backgroundEnabled: true,
        backgroundColor: backgroundEnabledInput.checked ? backgroundColorInput.value : '#ffffff'
      };
      const context = canvas.getContext('2d');
      const renderedFontSize = annotation.sizeRatio * canvas.width;
      context.font = fontString(annotation, renderedFontSize);
      annotation.width = Math.min(
        1 - bounds.x,
        Math.max(bounds.width, (context.measureText(text).width + 8) / canvas.width)
      );
      annotation.height = Math.max(annotation.height, textBoxHeight(annotation, canvas.width, canvas.height));
      recordUndo(state);
      state.annotations.push(annotation);
      selectedAnnotation = annotation;
      selectedExistingText = null;
      setStatus('Visible text replaced in the edited copy. The original PDF text is still underneath the white overlay.');
    } else if (selectedAnnotation && ['text', 'replacement'].includes(selectedAnnotation.type) && activeTool === 'select') {
      selectedAnnotation.text = text;
      selectedAnnotation.sizeRatio = fontSize / viewport.width;
      Object.assign(selectedAnnotation, getTextStyle());
      if (selectedAnnotation.type === 'replacement') {
        selectedAnnotation.singleLine = true;
        selectedAnnotation.backgroundEnabled = true;
      }
      selectedAnnotation.height = textBoxHeight(selectedAnnotation, canvas.width, canvas.height);
      setStatus('Selected text updated.');
    } else {
      return;
    }

    updateReplacementButton();
    renderPageList();
    try {
      await redrawAnnotations();
    } catch (error) {
      console.error('Unable to apply the text edit.', error);
      setStatus('Unable to update the page preview.', true);
    }
  });

  document.getElementById('pdf-editor-rotate').addEventListener('click', () => {
    const state = currentPage();
    if (!state || isExporting) return;
    selectedAnnotation = null;
    selectedExistingText = null;
    updateReplacementButton();
    state.rotation = (state.rotation + 90) % 360;
    renderPageList();
    renderCurrentPage().catch(error => {
      console.error('Unable to rotate the PDF page.', error);
      setStatus('Unable to rotate this page.', true);
    });
    setStatus('Page rotated. The change will be included in the downloaded PDF.');
  });

  document.getElementById('pdf-editor-delete-page').addEventListener('click', () => {
    if (!pages.length || isExporting) return;
    if (!window.confirm(`Delete page ${currentPageIndex + 1}? This page will be omitted from the downloaded PDF.`)) return;
    pages.splice(currentPageIndex, 1);
    currentPageIndex = Math.min(currentPageIndex, pages.length - 1);
    selectedAnnotation = null;
    selectedExistingText = null;
    updateReplacementButton();
    renderPageList();
    renderCurrentPage().catch(error => {
      console.error('Unable to update the PDF after deleting a page.', error);
      setStatus('Unable to update the page preview.', true);
    });
    setStatus('Page deleted from the edited copy.');
  });

  document.getElementById('pdf-editor-previous').addEventListener('click', () => {
    if (currentPageIndex <= 0) return;
    currentPageIndex -= 1;
    selectedAnnotation = null;
    selectedExistingText = null;
    updateReplacementButton();
    renderPageList();
    renderCurrentPage().catch(error => {
      console.error('Unable to render the previous PDF page.', error);
      setStatus('Unable to display the selected page.', true);
    });
  });

  document.getElementById('pdf-editor-next').addEventListener('click', () => {
    if (currentPageIndex >= pages.length - 1) return;
    currentPageIndex += 1;
    selectedAnnotation = null;
    selectedExistingText = null;
    updateReplacementButton();
    renderPageList();
    renderCurrentPage().catch(error => {
      console.error('Unable to render the next PDF page.', error);
      setStatus('Unable to display the selected page.', true);
    });
  });

  undoButton.addEventListener('click', () => {
    const state = currentPage();
    if (!state || !state.undoStack.length || isExporting) return;
    state.annotations = state.undoStack.pop();
    selectedAnnotation = null;
    selectedExistingText = null;
    updateReplacementButton();
    redrawAnnotations().catch(error => {
      console.error('Unable to redraw the PDF page.', error);
      setStatus('Unable to update the page preview.', true);
    });
    renderPageList();
    setStatus('Last change undone.');
  });

  let draggedPageIndex = null;
  pageList.addEventListener('dragstart', event => {
    const item = event.target.closest('.pdf-editor-page-item');
    if (!item || isExporting) return;
    draggedPageIndex = Number(item.dataset.pageIndex);
    item.classList.add('is-dragging');
    event.dataTransfer.effectAllowed = 'move';
  });

  pageList.addEventListener('dragover', event => {
    if (event.target.closest('.pdf-editor-page-item')) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    }
  });

  pageList.addEventListener('drop', event => {
    const item = event.target.closest('.pdf-editor-page-item');
    if (!item || draggedPageIndex === null || isExporting) return;
    event.preventDefault();
    const targetIndex = Number(item.dataset.pageIndex);
    if (targetIndex !== draggedPageIndex) {
      const [movedPage] = pages.splice(draggedPageIndex, 1);
      pages.splice(targetIndex, 0, movedPage);
      if (currentPageIndex === draggedPageIndex) currentPageIndex = targetIndex;
      else if (draggedPageIndex < currentPageIndex && targetIndex >= currentPageIndex) currentPageIndex -= 1;
      else if (draggedPageIndex > currentPageIndex && targetIndex <= currentPageIndex) currentPageIndex += 1;
      renderPageList();
      renderCurrentPage().catch(error => {
        console.error('Unable to update the PDF page order.', error);
        setStatus('Unable to display the reordered page.', true);
      });
      setStatus('Page order updated.');
    }
    draggedPageIndex = null;
  });

  pageList.addEventListener('dragend', () => {
    pageList.querySelectorAll('.is-dragging').forEach(item => item.classList.remove('is-dragging'));
    draggedPageIndex = null;
  });

  downloadButton.addEventListener('click', async () => {
    if (!pdfDocument || !selectedFile || !pages.length || isExporting) return;
    if (!window.PDFLib || !window.PDFLib.PDFDocument) {
      setStatus('The PDF export library could not be loaded. Reload the page and try again.', true);
      return;
    }

    isExporting = true;
    downloadButton.disabled = true;
    downloadButton.textContent = 'Preparing edited PDF…';
    renderPageList();
    try {
      const outputPdf = await window.PDFLib.PDFDocument.create();
      for (let index = 0; index < pages.length; index += 1) {
        const state = pages[index];
        setStatus(`Preparing page ${index + 1} of ${pages.length}…`);
        const sourcePage = await pdfDocument.getPage(state.sourcePageNumber);
        const rotation = (sourcePage.rotate + state.rotation) % 360;
        const baseViewport = sourcePage.getViewport({ scale: 1, rotation });
        let outputScale = 1.5;
        if (baseViewport.width * baseViewport.height * outputScale * outputScale > maxCanvasPixels) {
          outputScale = Math.sqrt(maxCanvasPixels / (baseViewport.width * baseViewport.height));
        }
        const viewport = sourcePage.getViewport({ scale: outputScale, rotation });
        const outputCanvas = document.createElement('canvas');
        outputCanvas.width = Math.ceil(viewport.width);
        outputCanvas.height = Math.ceil(viewport.height);
        const context = outputCanvas.getContext('2d', { alpha: false });
        if (!context) throw new Error('Canvas export is not supported in this browser.');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
        await sourcePage.render({ canvasContext: context, viewport, background: '#ffffff' }).promise;
        await drawAnnotations(context, state, outputCanvas.width, outputCanvas.height, false);

        const imageBlob = await new Promise(resolve => outputCanvas.toBlob(resolve, 'image/jpeg', 0.9));
        if (!imageBlob) throw new Error(`Could not export page ${index + 1}.`);
        const embeddedImage = await outputPdf.embedJpg(await imageBlob.arrayBuffer());
        const outputPage = outputPdf.addPage([
          outputCanvas.width / outputScale,
          outputCanvas.height / outputScale
        ]);
        outputPage.drawImage(embeddedImage, {
          x: 0,
          y: 0,
          width: outputCanvas.width / outputScale,
          height: outputCanvas.height / outputScale
        });
        outputCanvas.width = 0;
        outputCanvas.height = 0;
        sourcePage.cleanup();
      }

      const outputBytes = await outputPdf.save();
      const downloadUrl = URL.createObjectURL(new Blob([outputBytes], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${selectedFile.name.replace(/\.pdf$/i, '')}-edited.pdf`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      setStatus('Your edited PDF has been downloaded. Keep your original in case you need it.');
    } catch (error) {
      console.error('Unable to export the edited PDF.', error);
      setStatus('We could not export this PDF. Try a smaller document or check that it is not password-protected.', true);
    } finally {
      isExporting = false;
      downloadButton.textContent = 'Download edited PDF';
      renderPageList();
      try {
        await renderCurrentPage();
      } catch (error) {
        console.error('Unable to refresh the PDF editor after export.', error);
      }
    }
  });
})();
/* =========================================================
PDF EDITOR ENDING
   ========================================================= */

/* =========================================================
 QR CODE GENERATOR
 ========================================================= */
(() => {
  const studio = document.getElementById('qr-studio');
  if (!studio) return;

  const typeButtons = [...document.querySelectorAll('[data-qr-type]')];
  const fields = document.getElementById('qr-fields');
  const preview = document.getElementById('qr-preview');
  const placeholder = document.getElementById('qr-placeholder');
  const status = document.getElementById('qr-status');
  const colorInput = document.getElementById('qr-foreground');
  const backgroundInput = document.getElementById('qr-background');
  const sizeInput = document.getElementById('qr-size');
  const correctionInput = document.getElementById('qr-correction');
  const logoToggle = document.getElementById('qr-logo-toggle');
  const logoUpload = document.getElementById('qr-logo-upload');
  const logoInput = document.getElementById('qr-logo-input');
  const logoName = document.getElementById('qr-logo-name');
  const pngButton = document.getElementById('qr-download-png');
  const svgButton = document.getElementById('qr-download-svg');
  const bulkInput = document.getElementById('qr-bulk-input');
  const bulkCount = document.getElementById('qr-bulk-count');
  const bulkList = document.getElementById('qr-bulk-list');
  const bulkGenerate = document.getElementById('qr-bulk-generate');
  const bulkClear = document.getElementById('qr-bulk-clear');
  const statusMessage = message => {
    status.textContent = message;
    status.classList.toggle('is-error', Boolean(message));
  };
  let activeType = 'url';
  let currentSvg = '';
  let logoDataUrl = '';
  let logoObjectUrl = '';
  let debounceTimer = null;

  const templates = {
    url: '<label>Website URL<input name="url" type="text" inputmode="url" autocomplete="url" placeholder="https://yourwebsite.com" required /></label>',
    text: '<label>Your message<textarea name="text" rows="4" maxlength="1800" placeholder="Type a note, instructions, or any short message" required></textarea></label>',
    wifi: '<label>Network name (SSID)<input name="ssid" autocomplete="off" placeholder="e.g. Studio Guest" required /></label><label>Network password<input name="password" type="password" autocomplete="new-password" placeholder="Enter Wi-Fi password" /></label><label>Security<select name="security"><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></label><label class="qr-field-check"><input name="hidden" type="checkbox" /> Hidden network</label>',
    contact: '<div class="qr-form-two"><label>First name<input name="firstName" autocomplete="given-name" placeholder="Ada" required /></label><label>Last name<input name="lastName" autocomplete="family-name" placeholder="Okafor" /></label></div><label>Organization<input name="organization" autocomplete="organization" placeholder="Company or team" /></label><div class="qr-form-two"><label>Phone<input name="phone" type="tel" autocomplete="tel" placeholder="+234..." /></label><label>Email<input name="email" type="email" autocomplete="email" placeholder="name@example.com" /></label></div><label>Website<input name="website" type="url" placeholder="https://..." /></label>',
    whatsapp: '<label>WhatsApp number<input name="phone" type="tel" placeholder="+234 801 234 5678" required /><small>Include the country code; spaces and symbols are removed.</small></label><label>Prefilled message<textarea name="message" rows="3" maxlength="500" placeholder="Hi, I would like to know more..."></textarea></label>',
    email: '<label>Email address<input name="email" type="email" autocomplete="email" placeholder="hello@example.com" required /></label><label>Subject<input name="subject" maxlength="120" placeholder="How can we help?" /></label><label>Message<textarea name="message" rows="3" maxlength="500" placeholder="Write a message to prefill"></textarea></label>',
    sms: '<label>Mobile number<input name="phone" type="tel" placeholder="+234 801 234 5678" required /></label><label>Text message<textarea name="message" rows="3" maxlength="500" placeholder="Message to prefill"></textarea></label>',
    phone: '<label>Phone number<input name="phone" type="tel" autocomplete="tel" placeholder="+234 706 060 1330" required /></label><p class="qr-field-note">Scanning opens the phone dialler with this number ready.</p>',
    location: '<div class="qr-form-two"><label>Latitude<input name="latitude" type="number" step="any" min="-90" max="90" placeholder="6.5244" required /></label><label>Longitude<input name="longitude" type="number" step="any" min="-180" max="180" placeholder="3.3792" required /></label></div><label>Place name (optional)<input name="place" placeholder="Lagos, Nigeria" /></label>',
    event: '<label>Event title<input name="title" maxlength="120" placeholder="Product launch" required /></label><div class="qr-form-two"><label>Starts<input name="start" type="datetime-local" required /></label><label>Ends<input name="end" type="datetime-local" required /></label></div><label>Location<input name="location" placeholder="Venue or online link" /></label><label>Details<textarea name="details" rows="3" maxlength="500" placeholder="Notes about the event"></textarea></label>'
  };

  const value = name => fields.querySelector(`[name="${name}"]`)?.value.trim() || '';
  const escapeVcard = text => text.replace(/([,;\\\\])/g, '\\$1').replace(/\r?\n/g, '\\n');
  const escapeIcs = text => text.replace(/([,;\\\\])/g, '\\$1').replace(/\r?\n/g, '\\n');
  const dateToIcs = text => new Date(text).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const normalizePhone = phone => phone.replace(/[^\d+]/g, '');
  const formatUrl = input => {
    if (/^(https?:\/\/|mailto:|tel:)/i.test(input)) return input;
    return `https://${input}`;
  };

  const makePayload = () => {
    if (fields.querySelector(':invalid')) return '';
    switch (activeType) {
      case 'url': return formatUrl(value('url'));
      case 'text': return value('text');
      case 'wifi': {
        const security = value('security');
        const escapeWifi = text => text.replace(/([\\;,:"])/g, '\\$1');
        if (security !== 'nopass' && !value('password')) throw new Error('Enter the Wi-Fi password or select No password.');
        return `WIFI:T:${security};S:${escapeWifi(value('ssid'))};P:${security === 'nopass' ? '' : escapeWifi(value('password'))};H:${Boolean(fields.querySelector('[name="hidden"]').checked)};;`;
      }
      case 'contact': {
        const first = value('firstName');
        const last = value('lastName');
        const name = `${first} ${last}`.trim();
        return [
          'BEGIN:VCARD', 'VERSION:3.0', `N:${escapeVcard(last)};${escapeVcard(first)};;;`,
          `FN:${escapeVcard(name)}`, value('organization') && `ORG:${escapeVcard(value('organization'))}`,
          value('phone') && `TEL;TYPE=CELL:${escapeVcard(value('phone'))}`,
          value('email') && `EMAIL:${escapeVcard(value('email'))}`,
          value('website') && `URL:${escapeVcard(formatUrl(value('website')))}`, 'END:VCARD'
        ].filter(Boolean).join('\r\n');
      }
      case 'whatsapp': {
        const phone = normalizePhone(value('phone')).replace(/^\+/, '');
        if (phone.length < 7) throw new Error('Enter a complete WhatsApp number, including its country code.');
        const message = value('message');
        return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
      }
      case 'email': {
        const parameters = new URLSearchParams();
        if (value('subject')) parameters.set('subject', value('subject'));
        if (value('message')) parameters.set('body', value('message'));
        const query = parameters.toString();
        return `mailto:${value('email')}${query ? `?${query}` : ''}`;
      }
      case 'sms': {
        const phone = normalizePhone(value('phone'));
        const message = value('message');
        return `SMSTO:${phone}${message ? `:${message}` : ''}`;
      }
      case 'phone': return `tel:${normalizePhone(value('phone'))}`;
      case 'location': {
        const latitude = Number(value('latitude'));
        const longitude = Number(value('longitude'));
        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) throw new Error('Enter valid latitude and longitude coordinates.');
        const query = `${latitude},${longitude}${value('place') ? ` ${value('place')}` : ''}`;
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      }
      case 'event': {
        const start = new Date(value('start'));
        const end = new Date(value('end'));
        if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) throw new Error('Choose a valid end time after the event start.');
        return [
          'BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
          `SUMMARY:${escapeIcs(value('title'))}`,
          `DTSTART:${dateToIcs(value('start'))}`, `DTEND:${dateToIcs(value('end'))}`,
          value('location') && `LOCATION:${escapeIcs(value('location'))}`,
          value('details') && `DESCRIPTION:${escapeIcs(value('details'))}`,
          'END:VEVENT', 'END:VCALENDAR'
        ].filter(Boolean).join('\r\n');
      }
      default: return '';
    }
  };

  const hexToRgb = color => ({
    r: parseInt(color.slice(1, 3), 16),
    g: parseInt(color.slice(3, 5), 16),
    b: parseInt(color.slice(5, 7), 16)
  });

  const contrastRatio = (foreground, background) => {
    const luminance = color => {
      const channels = Object.values(hexToRgb(color)).map(channel => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const first = luminance(foreground);
    const second = luminance(background);
    return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
  };

  const createSvg = (payload, options = {}) => {
    if (typeof window.qrcode !== 'function') throw new Error('QR generation could not load. Check your internet connection and reload.');
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
    const correction = options.correction || correctionInput.value;
    const code = window.qrcode(0, correction);
    code.addData(payload, 'Byte');
    code.make();
    const count = code.getModuleCount();
    const quiet = 4;
    const viewSize = count + quiet * 2;
    const dark = options.foreground || colorInput.value;
    const light = options.background || backgroundInput.value;
    const commands = [];
    for (let row = 0; row < count; row += 1) {
      for (let column = 0; column < count; column += 1) {
        if (code.isDark(row, column)) commands.push(`M${column + quiet},${row + quiet}h1v1h-1z`);
      }
    }
    const logo = options.logo || '';
    const logoMarkup = logo ? (() => {
      const box = viewSize * 0.22;
      const origin = (viewSize - box) / 2;
      const imageInset = box * 0.12;
      return `<rect x="${origin}" y="${origin}" width="${box}" height="${box}" rx="${box * 0.12}" fill="${light}"/><image href="${logo}" x="${origin + imageInset}" y="${origin + imageInset}" width="${box - imageInset * 2}" height="${box - imageInset * 2}" preserveAspectRatio="xMidYMid meet"/>`;
    })() : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${options.size || 256}" height="${options.size || 256}" viewBox="0 0 ${viewSize} ${viewSize}" shape-rendering="crispEdges"><rect width="${viewSize}" height="${viewSize}" fill="${light}"/><path d="${commands.join('')}" fill="${dark}"/>${logoMarkup}</svg>`;
  };

  const updatePreview = () => {
    clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => {
      try {
        const payload = makePayload();
        if (!payload) {
          currentSvg = '';
          preview.replaceChildren();
          placeholder.hidden = false;
          pngButton.disabled = true;
          svgButton.disabled = true;
          const scanStatusElement = document.getElementById('qr-scan-status');
          scanStatusElement.textContent = 'Add content to preview';
          scanStatusElement.classList.remove('is-warning');
          return;
        }
        currentSvg = createSvg(payload, { size: Number(sizeInput.value), logo: logoToggle.checked ? logoDataUrl : '' });
        preview.innerHTML = currentSvg;
        placeholder.hidden = true;
        pngButton.disabled = false;
        svgButton.disabled = false;
        const lowContrast = contrastRatio(colorInput.value, backgroundInput.value) < 4.5;
        const scanStatus = lowContrast
          ? 'Low contrast · may not scan'
          : `${payload.length.toLocaleString()} characters encoded`;
        const scanStatusElement = document.getElementById('qr-scan-status');
        scanStatusElement.textContent = scanStatus;
        scanStatusElement.classList.toggle('is-warning', lowContrast);
        statusMessage('');
      } catch (error) {
        currentSvg = '';
        preview.replaceChildren();
        placeholder.hidden = false;
        pngButton.disabled = true;
        svgButton.disabled = true;
        document.getElementById('qr-scan-status').textContent = 'Check your content';
        document.getElementById('qr-scan-status').classList.remove('is-warning');
        statusMessage(error.message || String(error) || 'This content could not be encoded as a QR code.');
      }
    }, 100);
  };

  const downloadBlob = (blob, filename) => {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  const safeFilename = text => (text || 'qr-code').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'qr-code';

  const svgToPng = (svgText, size) => new Promise((resolve, reject) => {
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const imageUrl = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext('2d');
      if (!context) {
        URL.revokeObjectURL(imageUrl);
        reject(new Error('PNG export is not supported in this browser.'));
        return;
      }
      context.drawImage(image, 0, 0, size, size);
      URL.revokeObjectURL(imageUrl);
      canvas.toBlob(png => png ? resolve(png) : reject(new Error('Could not create the PNG download.')), 'image/png');
    };
    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error('Could not prepare the PNG download.'));
    };
    image.src = imageUrl;
  });

  const exportPng = async (svg, filename, size = Number(sizeInput.value)) => {
    try {
      const blob = await svgToPng(svg, size);
      downloadBlob(blob, `${safeFilename(filename)}.png`);
    } catch (error) {
      statusMessage(error.message);
    }
  };

  const setType = type => {
    activeType = type;
    typeButtons.forEach(button => {
      const selected = button.dataset.qrType === type;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    fields.innerHTML = templates[type];
    fields.querySelectorAll('input, textarea, select').forEach(input => input.addEventListener('input', updatePreview));
    fields.querySelectorAll('input, textarea, select').forEach(input => input.addEventListener('change', updatePreview));
    updatePreview();
  };

  typeButtons.forEach(button => button.addEventListener('click', () => setType(button.dataset.qrType)));
  [colorInput, backgroundInput, sizeInput, correctionInput].forEach(input => {
    input.addEventListener('input', updatePreview);
    input.addEventListener('change', updatePreview);
  });

  document.getElementById('qr-single-tab').addEventListener('click', () => {
    document.getElementById('qr-single-panel').hidden = false;
    document.getElementById('qr-bulk-panel').hidden = true;
    document.getElementById('qr-single-tab').classList.add('is-active');
    document.getElementById('qr-bulk-tab').classList.remove('is-active');
    document.getElementById('qr-single-tab').setAttribute('aria-selected', 'true');
    document.getElementById('qr-bulk-tab').setAttribute('aria-selected', 'false');
  });
  document.getElementById('qr-bulk-tab').addEventListener('click', () => {
    document.getElementById('qr-single-panel').hidden = true;
    document.getElementById('qr-bulk-panel').hidden = false;
    document.getElementById('qr-bulk-tab').classList.add('is-active');
    document.getElementById('qr-single-tab').classList.remove('is-active');
    document.getElementById('qr-bulk-tab').setAttribute('aria-selected', 'true');
    document.getElementById('qr-single-tab').setAttribute('aria-selected', 'false');
    updateBulkCount();
  });

  pngButton.addEventListener('click', () => {
    if (!currentSvg) return;
    exportPng(currentSvg, value('url') || value('firstName') || value('title') || activeType);
  });
  svgButton.addEventListener('click', () => {
    if (currentSvg) downloadBlob(new Blob([currentSvg], { type: 'image/svg+xml;charset=utf-8' }), `${safeFilename(value('url') || value('firstName') || value('title') || activeType)}.svg`);
  });

  logoToggle.addEventListener('change', () => {
    logoUpload.hidden = !logoToggle.checked;
    if (logoToggle.checked && correctionInput.value !== 'H') correctionInput.value = 'H';
    updatePreview();
  });
  logoInput.addEventListener('change', () => {
    const file = logoInput.files[0];
    logoInput.value = '';
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      statusMessage('Choose a PNG or JPG logo.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      statusMessage('Choose a logo smaller than 2 MB.');
      return;
    }
    if (logoObjectUrl) URL.revokeObjectURL(logoObjectUrl);
    logoObjectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const context = canvas.getContext('2d');
      const scale = Math.min(1, 220 / Math.max(image.width, image.height));
      const width = image.width * scale;
      const height = image.height * scale;
      context.drawImage(image, (256 - width) / 2, (256 - height) / 2, width, height);
      logoDataUrl = canvas.toDataURL('image/png');
      logoName.textContent = file.name;
      statusMessage('Logo loaded. Scan-test the code before using it.');
      updatePreview();
    };
    image.onerror = () => statusMessage('This logo could not be opened.');
    image.src = logoObjectUrl;
  });

  const parseCsvRow = line => {
    const values = [];
    let value = '';
    let quoted = false;
    for (let index = 0; index < line.length; index += 1) {
      const char = line[index];
      if (char === '"' && quoted && line[index + 1] === '"') {
        value += '"';
        index += 1;
      } else if (char === '"') {
        quoted = !quoted;
      } else if (char === ',' && !quoted) {
        values.push(value.trim());
        value = '';
      } else {
        value += char;
      }
    }
    values.push(value.trim());
    return values;
  };

  const parseBulkEntries = raw => {
    const lines = raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) return [];
    if (lines.every(line => /^(https?:\/\/|www\.)/i.test(line))) {
      if (lines.length > 100) throw new Error('A batch can contain up to 100 entries.');
      return lines.map((content, index) => ({ name: `qr-code-${index + 1}`, content }));
    }
    const rows = lines.map(parseCsvRow);
    const normalizedHeaders = rows[0].map(header => header.toLowerCase());
    const nameColumn = normalizedHeaders.findIndex(header => ['name', 'title', 'label'].includes(header));
    const contentColumn = normalizedHeaders.findIndex(header => ['content', 'url', 'data', 'text', 'value'].includes(header));
    const hasHeader = nameColumn >= 0 || contentColumn >= 0;
    const nameIndex = nameColumn >= 0 ? nameColumn : 0;
    const contentIndex = contentColumn >= 0 ? contentColumn : rows[0].length > 1 ? 1 : 0;
    const entries = rows.slice(hasHeader ? 1 : 0).map((row, index) => {
      if (row.length === 1) return { name: `qr-code-${index + 1}`, content: row[0] };
      return { name: row[nameIndex] || `qr-code-${index + 1}`, content: row[contentIndex] || '' };
    }).filter(entry => entry.content);
    if (entries.length > 100) throw new Error('A batch can contain up to 100 entries.');
    return entries;
  };

  const updateBulkCount = () => {
    try {
      const entries = parseBulkEntries(bulkInput.value);
      bulkCount.textContent = `${entries.length} entr${entries.length === 1 ? 'y' : 'ies'} · up to 100`;
      bulkCount.classList.remove('is-error');
      bulkGenerate.disabled = entries.length === 0;
      statusMessage('');
    } catch (error) {
      bulkCount.textContent = error.message;
      bulkCount.classList.add('is-error');
      bulkGenerate.disabled = true;
    }
  };

  bulkInput.addEventListener('input', updateBulkCount);
  document.getElementById('qr-csv-input').addEventListener('change', async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('Choose a CSV smaller than 1 MB.');
      bulkInput.value = await file.text();
      updateBulkCount();
      statusMessage('CSV loaded locally. Review the entries, then generate the batch.');
    } catch (error) {
      statusMessage(error.message || 'Could not read the CSV file.');
    }
  });

  bulkGenerate.addEventListener('click', () => {
    let entries;
    try {
      entries = parseBulkEntries(bulkInput.value);
      if (!entries.length) throw new Error('Add at least one entry with QR content.');
    } catch (error) {
      statusMessage(error.message);
      return;
    }
    try {
      bulkList.replaceChildren();
      const fragment = document.createDocumentFragment();
      entries.forEach((entry, index) => {
        const svg = createSvg(entry.content, {
          size: 160,
          foreground: colorInput.value,
          background: backgroundInput.value,
          correction: correctionInput.value
        });
        const card = document.createElement('article');
        card.className = 'qr-bulk-card';
        const image = document.createElement('div');
        image.className = 'qr-bulk-image';
        image.innerHTML = svg;
        const detail = document.createElement('div');
        detail.className = 'qr-bulk-detail';
        const title = document.createElement('strong');
        title.textContent = entry.name;
        const caption = document.createElement('span');
        caption.textContent = `${entry.content.length} characters`;
        const download = document.createElement('button');
        download.type = 'button';
        download.className = 'qr-bulk-download';
        download.textContent = 'PNG';
        download.addEventListener('click', () => exportPng(svg, entry.name, Number(sizeInput.value)));
        detail.append(title, caption, download);
        card.append(image, detail);
        fragment.append(card);
      });
      bulkList.append(fragment);
      bulkClear.disabled = false;
      statusMessage(`${entries.length} QR code${entries.length === 1 ? '' : 's'} created in your browser.`);
    } catch (error) {
      statusMessage(error.message || String(error) || 'Could not generate the batch. Check that the entries are valid.');
    }
  });

  bulkClear.addEventListener('click', () => {
    bulkList.innerHTML = '<div class="qr-bulk-empty">Your generated codes will appear here.</div>';
    bulkClear.disabled = true;
    statusMessage('Batch cleared.');
  });

  setType(activeType);
  updateBulkCount();
})();
/* =========================================================
QR CODE GENERATOR ENDING
========================================================= */
/* =========================================================
   REFER-A-BUSINESS PAGE — DPX write-up sync (image, name, links)
   Only runs on refer-a-business-and-earn-20-percent.html
   Synced from https://dpx.com.ng/refer-a-business-and-earn-20-percent
   ========================================================= */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // GATE: only apply on the refer-a-business-and-earn-20-percent.html page
    if (!/refer-a-business-and-earn-20-percent\.html/i.test(location.href)) return;

    // Content synced from the DPX Refer & Earn page
    const data = {
      title: 'Refer a Business and Earn 20%: How Much You Can Make With DPX (2026)',
      name: 'DPX Editorial Team',
      location: 'Design Planet Xperience · Lagos, Nigeria',
      date: 'Published 7 September 2026 · Updated 8 September 2026 · 9 min read',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Business referral partnership discussion',
      links: {
        join: 'contact.html',
        joinLabel: 'Start referring — get in touch',
        whatsapp: 'https://wa.me/2347036723420?text=Hello%20DPX,%20I%20want%20to%20join%20the%20Refer%20%E2%80%98%E2%80%99Earn%20program.',
        whatsappLabel: 'Message us on WhatsApp',
        about: 'about.html',
        portfolio: 'portfolio.html',
        contact: 'contact.html'
      }
    };

    const el = (s) => document.querySelector(s);
    const set = (s, h) => { const e = el(s); if (e) e.innerHTML = h; };

    // 1. Corresponding image (hero banner)
    const hero = el('.art-page-hero-img');
    if (hero) { hero.src = data.image; hero.alt = data.imageAlt; }

    // 2. Corresponding name (author)
    const author = el('.art-page-author-name');
    const metaAuthor = el('.art-page-meta-bar .art-page-author-name');
    if (author) author.textContent = data.name;
    if (metaAuthor) metaAuthor.textContent = data.name;

    // Title, date, location
    set('.art-page-main-title', data.title);
    const loc = el('.art-page-author-location');
    if (loc) loc.textContent = data.location;
    const pub = el('.art-page-publish-info');
    if (pub) pub.textContent = data.date;

    // Author card links
    const authorLinks = el('.art-page-author-links');
    if (authorLinks) {
      authorLinks.innerHTML = '<a href="' + data.links.about + '" class="art-page-author-link">About DPX</a> • <a href="' + data.links.portfolio + '" class="art-page-author-link">Our work</a> • <a href="' + data.links.contact + '" class="art-page-author-link">Talk to us</a>';
    }

        // 3. Write-up body synced from the DPX link
    set('.art-page-body-content', '' +
      '<p class="art-page-lead-paragraph">What if a single introduction could put \u20a640,000 to \u20a6500,000 in your pocket — for a business you were probably going to recommend anyway? That is exactly what the DPX Refer &amp; Earn program pays. You refer a business that needs a website, app, or SEO; we handle the selling, building, and delivery; when the client pays, you earn a flat 20% of the project value. No cost to join, no earning cap, and no skills beyond knowing someone who needs to be online.</p>' +
      '<h2 class="art-page-heading">How much you actually earn</h2>' +
      '<p>Your commission is a flat 20% of whatever the client spends — on any package, with no cap.</p>' +
      '<ul class="art-page-list"><li><strong>Starter website</strong> — \u20a6200,000 &rarr; <strong>\u20a640,000</strong></li><li><strong>Standard website</strong> — \u20a6450,000 &rarr; <strong>\u20a690,000</strong></li><li><strong>Premium website</strong> — \u20a6650,000 &rarr; <strong>\u20a6130,000</strong></li><li><strong>Ultimate website</strong> — \u20a61,000,000 &rarr; <strong>\u20a6200,000</strong></li><li><strong>Android mobile app</strong> — \u20a61,300,000 &rarr; <strong>\u20a6260,000</strong></li><li><strong>iOS mobile app</strong> — \u20a61,500,000 &rarr; <strong>\u20a6300,000</strong></li><li><strong>Custom platform / web app</strong> — \u20a62,500,000 &rarr; <strong>\u20a6500,000</strong></li></ul>' +
      '<p>A single custom-platform referral pays \u20a6500,000. Even a Standard website referral pays \u20a690,000 for one introduction. SEO and branding qualify too — almost any business you know is a potential payout.</p>' +
      '<h2 class="art-page-heading">What this could mean monthly</h2>' +
      '<ul class="art-page-list"><li><strong>One Standard referral/month:</strong> \u20a690,000 &times; 12 = \u20a61,080,000 a year.</li><li><strong>Two referrals/month:</strong> about \u20a6220,000/month, over \u20a62.6 million/year.</li><li><strong>One Ultimate/app referral/month:</strong> \u20a6200,000–\u20a6300,000 monthly.</li><li><strong>One Custom platform referral:</strong> \u20a6500,000 from a single deal. No ceiling.</li></ul>' +
      '<h2 class="art-page-heading">Who can do this?</h2>' +
      '<p>Almost anyone — no design, marketing, or sales skills needed. Ideal for freelancers, consultants, business owners, social media managers, photographers, creatives, students, and anyone with a network.</p>' +
      '<h2 class="art-page-heading">How it works</h2>' +
      '<ol class="art-page-list"><li><strong>Identify</strong> a business planning a website, app, or SEO project.</li><li><strong>Introduce</strong> them to us, or have them mention your name at consultation.</li><li><strong>Collect</strong> your 20% commission once the client signs and pays.</li></ol>' +
      '<h2 class="art-page-heading">FAQ</h2>' +
      '<p><strong>Earnings cap?</strong> No — 20% on every referral, unlimited.</p>' +
      '<p><strong>Manage the client?</strong> No — our team handles delivery and support.</p>' +
      '<p><strong>Anywhere?</strong> Yes — services are delivered remotely across Nigeria and the diaspora.</p>' +
      '<h2 class="art-page-heading">The bottom line</h2>' +
      '<p>Turn your network into income. Introducing a business takes under a minute and rewards you with 20% of the project value.</p>' +
      '<p><a href="' + data.links.join + '" class="art-page-link">' + data.links.joinLabel + '</a> · <a href="' + data.links.whatsapp + '" class="art-page-link">' + data.links.whatsappLabel + '</a>.</p>');

    // CTA card links
    set('.art-page-cta-card', '' +
      '<h3 class="art-page-cta-heading">Know a business that needs a website?</h3>' +
      '<p class="art-page-cta-sub">Connect them with DPX and earn 20 percent of their initial project value. ' + data.links.joinLabel + '.</p>' +
      '<a href="' + data.links.contact + '" class="art-page-cta-btn">Refer a Business Now</a>' +
      '<p style="margin-top:10px"><a href="' + data.links.whatsapp + '" class="art-page-link">' + data.links.whatsappLabel + '</a></p>');
  });
})();
/* =========================================================
   REFER-A-BUSINESS PAGE ENDING
   ========================================================= */
