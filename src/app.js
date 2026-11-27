(() => {
  'use strict';

  const PROPERTIES = {
    'willow-residence': {
      id: 'willow-residence',
      title: 'The Willow Residence',
      price: '$1,180,000',
      specs: '4 Beds · 3 Baths · 2,450 sq ft',
      cardDesc:
        '4 Beds · 3 Baths · 2,450 sq ft. Private garden, rooftop terrace, and a short walk to the city park.',
      desc:
        'Cantilevered cedar and poured-concrete residence framed by mature evergreens. Features a private landscaped garden, sunlit rooftop terrace, and radiant oak floors.',
      location: 'Silver Lake · Architectural',
      image: 'assets/images/hero-house.jpg',
    },
    'cedar-house': {
      id: 'cedar-house',
      title: 'Cedar House',
      price: '$940,000',
      specs: '3 Beds · 3 Baths · 2,180 sq ft',
      cardDesc:
        '3 Beds · 3 Baths · 2,180 sq ft. Sun-drenched balconies, warm timber soffits, and private plunge pool.',
      desc:
        'Three-level coastal sanctuary pairing crisp stucco volumes with warm western red cedar soffits, wraparound glass terraces, and a tranquil courtyard pool.',
      location: 'Santa Monica · Coastal Modern',
      image: 'assets/images/coastal-villa.jpg',
    },
    'coastal-pavilion': {
      id: 'coastal-pavilion',
      title: 'Coastal Pavilion',
      price: '$1,620,000',
      specs: '5 Beds · 4 Baths · 3,600 sq ft',
      cardDesc:
        '5 Beds · 4 Baths · 3,600 sq ft. Glass-walled oceanfront retreat with reflecting infinity pool.',
      desc:
        'Designed for uninterrupted sunset horizons, Coastal Pavilion blends seamless indoor-outdoor entertaining decks with solar-integrated climate control.',
      location: 'Malibu Cove · Waterfront',
      image: 'assets/images/seaside-villa.jpg',
    },
    'skyline-apartment': {
      id: 'skyline-apartment',
      title: 'Skyline Apartment',
      price: '$420,000',
      specs: '2 Beds · 2 Baths · 1,180 sq ft',
      cardDesc: '2 Beds · 2 Baths · 1,180 sq ft. Corner loft with floor-to-ceiling glazing.',
      desc:
        'Bright white modernist residence above tree-lined streets, featuring double-height living windows, acoustic glass, and direct elevator access.',
      location: 'Arts District · City Loft',
      image: 'assets/images/skyline-apartment.jpg',
    },
    'garden-townhouse': {
      id: 'garden-townhouse',
      title: 'Garden Townhouse',
      price: '$685,000',
      specs: '3 Beds · 2.5 Baths · 1,890 sq ft',
      cardDesc: '3 Beds · 2.5 Baths · 1,890 sq ft. Restored rowhouse with private courtyard.',
      desc:
        'Timeless bay-window architecture reimagined inside with bespoke cabinetry, skylight stairwell, and a quiet south-facing herb garden.',
      location: 'Pacific Heights · Townhouse',
      image: 'assets/images/garden-townhouse.jpg',
    },
    'seaside-villa': {
      id: 'seaside-villa',
      title: 'Seaside Villa',
      price: '$1,250,000',
      specs: '4 Beds · 4 Baths · 3,150 sq ft',
      cardDesc: '4 Beds · 4 Baths · 3,150 sq ft. Cliffside villa with infinity pool.',
      desc:
        'Private coastal retreat overlooking calm twilight waters. Complete with travertine terraces, guest casita, and zero-edge pool.',
      location: 'Laguna Headlands · Villa',
      image: 'assets/images/seaside-villa.jpg',
    },
  };

  const HERO_IDS = ['willow-residence', 'cedar-house', 'coastal-pavilion'];

  const MANIFESTO_ITEMS = [
    {
      title: 'Architectural',
      desc: 'Honest proportions, tactile stone and timber, and quiet silhouettes that age gracefully.',
    },
    {
      title: 'Generous',
      desc: 'Open sightlines and thoughtful storage that give every gathering room to breathe.',
    },
    {
      title: 'Sunlit',
      desc: 'Oriented for morning warmth and soft afternoon glow across every lived-in corner.',
    },
    {
      title: 'Sustainable',
      desc: 'Built with energy-efficient materials — comfortable, durable, and kind to the planet.',
    },
    {
      title: 'Effortless',
      desc: 'Move-in-ready residences vetted for structure, acoustics, and everyday ease.',
    },
    {
      title: 'Personal',
      desc: 'Matched to how you actually spend your mornings, weekends, and seasons.',
    },
  ];

  const REVIEWS = [
    {
      quote:
        '“Haven completely changed how we bought our home! Our advisor found Cedar House before it even hit the market, and we moved in within six weeks.”',
      author: 'Sarah Chen',
      meta1: 'FIRST-TIME BUYER · 3-BED HOUSE',
      meta2: 'PROPERTY: CEDAR HOUSE',
    },
    {
      quote:
        '“From our first coffee with Olivia to signing the deed, every step felt calm and transparent. We landed our townhouse below asking with zero surprises.”',
      author: 'Marcus & Elena Vance',
      meta1: 'REPEAT BUYERS · 3-BED TOWNHOUSE',
      meta2: 'PROPERTY: GARDEN TOWNHOUSE',
    },
    {
      quote:
        '“Selling and buying at the same time felt impossible until Haven aligned inspections, financing, and both closings on the exact same afternoon.”',
      author: 'David Morales',
      meta1: 'BUYER & SELLER · 4-BED VILLA',
      meta2: 'PROPERTY: SEASIDE VILLA',
    },
  ];

  const STORAGE_KEY = 'haven_saved_homes';

  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed.filter((id) => PROPERTIES[id]) : []);
    } catch {
      return new Set();
    }
  };

  const persistSaved = (set) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  };

  const savedIds = loadSaved();
  let activeHeroIndex = 0;

  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // --- Saved Count & Heart Buttons ---
  const savedCountEl = document.getElementById('saved-count');

  const syncSavedUI = () => {
    const count = savedIds.size;
    if (savedCountEl) {
      savedCountEl.textContent = String(count);
      savedCountEl.classList.toggle('is-empty', count === 0);
    }

    document.querySelectorAll('[data-save-id]').forEach((btn) => {
      const id = btn.dataset.saveId;
      const isSaved = savedIds.has(id);
      const prop = PROPERTIES[id];
      btn.setAttribute('aria-pressed', String(isSaved));
      if (prop) {
        btn.setAttribute('aria-label', `${isSaved ? 'Remove' : 'Save'} ${prop.title}`);
      }
    });
  };

  const toggleSave = (id) => {
    if (!PROPERTIES[id]) return;
    if (savedIds.has(id)) {
      savedIds.delete(id);
    } else {
      savedIds.add(id);
    }
    persistSaved(savedIds);
    syncSavedUI();
  };

  // --- Shared Accessible Modal ---
  const modal = document.getElementById('haven-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const openModal = (html) => {
    if (!modal || !modalBody) return;
    const wasOpen = modal.open;
    modalBody.innerHTML = html;
    if (typeof modal.showModal === 'function') {
      if (!wasOpen) modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    const titleEl = modalBody.querySelector('#modal-title');
    if (wasOpen && titleEl) {
      titleEl.setAttribute('tabindex', '-1');
      titleEl.focus();
    }
  };

  const closeModal = () => {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  };

  const openPropertyModal = (id) => {
    const prop = PROPERTIES[id];
    if (!prop) return;
    const isSaved = savedIds.has(id);

    openModal(`
      <img src="${esc(prop.image)}" alt="${esc(prop.title)}" class="modal-photo" />
      <p class="modal-specs">${esc(prop.location)} · ${esc(prop.specs)}</p>
      <h2 class="modal-title" id="modal-title">${esc(prop.title)}</h2>
      <p class="modal-price">${esc(prop.price)}</p>
      <p class="modal-desc">${esc(prop.desc)}</p>
      <div class="modal-actions">
        <a href="#newsletter" class="pill-btn" data-close-modal>
          <span>Request Private Tour</span>
          <span class="pill-btn__circle" aria-hidden="true">→</span>
        </a>
        <button type="button" class="modal-secondary-btn" data-modal-save="${esc(prop.id)}">
          ${isSaved ? 'Saved ♥' : 'Save Home ♡'}
        </button>
      </div>
    `);
  };

  const openCollectionModal = (title, subtitle, ids) => {
    const itemsHtml =
      ids.length > 0
        ? `<div class="modal-list">
            ${ids
              .map((id) => {
                const p = PROPERTIES[id];
                return `
                  <div class="modal-list-item">
                    <img src="${esc(p.image)}" alt="${esc(p.title)}" />
                    <div>
                      <h4>${esc(p.title)}</h4>
                      <p>${esc(p.price)} · ${esc(p.specs)}</p>
                    </div>
                    <button type="button" class="modal-secondary-btn" data-open-property="${esc(p.id)}">
                      View
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>`
        : `<p class="modal-desc">Tap the heart icon on any residence to build your shortlist.</p>`;

    openModal(`
      <h2 class="modal-title" id="modal-title">${esc(title)}</h2>
      <p class="modal-specs">${esc(subtitle)}</p>
      ${itemsHtml}
    `);
  };

  const openAdvisorModal = () => {
    openModal(`
      <p class="modal-specs">SENIOR PROPERTY ADVISOR · HAVEN ESTATES</p>
      <h2 class="modal-title" id="modal-title">Speak with Olivia Hart</h2>
      <p class="modal-desc">
        Whether you are buying your first home or exploring off-market architectural listings, Olivia provides a complimentary 20-minute strategy call.
      </p>
      <div class="modal-actions">
        <a href="tel:+13105550148" class="pill-btn">
          <span>Call (310) 555-0148</span>
          <span class="pill-btn__circle" aria-hidden="true">→</span>
        </a>
        <a href="mailto:hello@havenestates.co" class="modal-secondary-btn">
          Email hello@havenestates.co
        </a>
      </div>
    `);
  };

  if (modal) {
    modalClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modalBody?.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-modal-save]');
      if (saveBtn) {
        const id = saveBtn.dataset.modalSave;
        toggleSave(id);
        saveBtn.textContent = savedIds.has(id) ? 'Saved ♥' : 'Save Home ♡';
        return;
      }
      const openBtn = e.target.closest('[data-open-property]');
      if (openBtn) {
        openPropertyModal(openBtn.dataset.openProperty);
        return;
      }
      const closeLink = e.target.closest('[data-close-modal]');
      if (closeLink) {
        const href = closeLink.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          closeModal();
          window.requestAnimationFrame(() => {
            const target = document.querySelector(href);
            target?.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('newsletter-email')?.focus({ preventScroll: true });
          });
        } else {
          closeModal();
        }
      }
    });
  }

  // --- Header Navigation, Search & Quick Triggers ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const searchToggle = document.getElementById('search-toggle');
  const headerSearch = document.getElementById('header-search');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  };

  const setSearchOpen = (open) => {
    if (!searchToggle || !headerSearch) return;
    headerSearch.hidden = !open;
    searchToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      setMenuOpen(false);
      renderSearchResults(searchInput?.value || '');
      searchInput?.focus();
    }
  };

  menuToggle?.addEventListener('click', () => {
    if (!mobileNav) return;
    const willOpen = mobileNav.hidden;
    if (willOpen) setSearchOpen(false);
    setMenuOpen(willOpen);
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  const renderSearchResults = (query) => {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = Object.values(PROPERTIES).filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `<span class="muted" style="font-size:0.75rem;">No residences matched &ldquo;${esc(query)}&rdquo;.</span>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (p) =>
          `<button type="button" class="search-chip" data-search-open="${esc(p.id)}">${esc(p.title)} · ${esc(p.price)}</button>`
      )
      .join('');
  };

  searchToggle?.addEventListener('click', () => {
    if (!headerSearch) return;
    setSearchOpen(headerSearch.hidden);
  });

  searchInput?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  searchResults?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-open]');
    if (!btn) return;
    setSearchOpen(false);
    openPropertyModal(btn.dataset.searchOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileNav && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle?.focus();
      }
      if (headerSearch && !headerSearch.hidden) {
        setSearchOpen(false);
        searchToggle?.focus();
      }
    }
  });

  document.getElementById('saved-toggle')?.addEventListener('click', () => {
    openCollectionModal(
      'Saved Homes',
      `${savedIds.size} ${savedIds.size === 1 ? 'RESIDENCE' : 'RESIDENCES'} IN YOUR SHORTLIST`,
      [...savedIds]
    );
  });

  document.getElementById('browse-all-btn')?.addEventListener('click', () => {
    openCollectionModal(
      'Curated Residences',
      'HANDPICKED ON- & OFF-MARKET HOMES',
      Object.keys(PROPERTIES)
    );
  });

  document.getElementById('advisor-btn')?.addEventListener('click', openAdvisorModal);
  document.querySelectorAll('[data-open-advisor]').forEach((el) => {
    el.addEventListener('click', openAdvisorModal);
  });

  // --- Hero Featured Home Switcher ---
  const heroMainImg = document.getElementById('hero-main-img');
  const heroCardTitle = document.getElementById('hero-card-title');
  const heroCardDesc = document.getElementById('hero-card-desc');
  const heroCardThumb = document.getElementById('hero-card-thumb');
  const heroCard = document.getElementById('hero-featured-card');
  const heroDots = document.querySelectorAll('[data-hero-index]');

  let heroTimer = 0;

  const selectHeroHome = (index) => {
    const prop = PROPERTIES[HERO_IDS[index]];
    if (!prop) return;
    activeHeroIndex = index;

    heroDots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    window.clearTimeout(heroTimer);
    heroMainImg?.classList.add('is-fading');
    heroCardThumb?.classList.add('is-fading');

    heroTimer = window.setTimeout(() => {
      if (heroCardTitle) heroCardTitle.textContent = prop.title;
      if (heroCardDesc) heroCardDesc.textContent = prop.cardDesc;
      if (heroMainImg) {
        heroMainImg.src = prop.image;
        heroMainImg.alt = `${prop.title} architectural exterior`;
        heroMainImg.classList.remove('is-fading');
      }
      if (heroCardThumb) {
        heroCardThumb.src = prop.image;
        heroCardThumb.alt = `${prop.title} preview`;
        heroCardThumb.classList.remove('is-fading');
      }
    }, 120);
  };

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      selectHeroHome(Number(dot.dataset.heroIndex));
    });
  });

  const openActiveHeroProperty = () => openPropertyModal(HERO_IDS[activeHeroIndex]);
  heroCard?.addEventListener('click', openActiveHeroProperty);
  heroCard?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openActiveHeroProperty();
    }
  });

  // --- Guided Buying Accordions ---
  const accordionTriggers = document.querySelectorAll('.accordion__trigger');
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      accordionTriggers.forEach((other) => {
        const panel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-expanded', 'false');
        const icon = other.querySelector('.accordion__icon');
        if (icon) icon.textContent = '+';
        if (panel) panel.hidden = true;
      });

      if (!expanded) {
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        trigger.setAttribute('aria-expanded', 'true');
        const icon = trigger.querySelector('.accordion__icon');
        if (icon) icon.textContent = '−';
        if (panel) panel.hidden = false;
      }
    });
  });

  // --- Lifestyle Manifesto Stack ---
  const manifestoPhrases = document.querySelectorAll('[data-manifesto-index]');
  const manifestoTitle = document.getElementById('manifesto-card-title');
  const manifestoDesc = document.getElementById('manifesto-card-desc');

  const setManifestoActive = (activeIdx) => {
    const item = MANIFESTO_ITEMS[activeIdx];
    if (!item) return;

    manifestoPhrases.forEach((btn, i) => {
      const dist = Math.abs(i - activeIdx);
      const isActive = dist === 0;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      btn.dataset.dist = String(Math.min(dist, 3));
    });

    if (manifestoTitle) manifestoTitle.textContent = item.title;
    if (manifestoDesc) manifestoDesc.textContent = item.desc;
  };

  manifestoPhrases.forEach((btn) => {
    btn.addEventListener('click', () => {
      setManifestoActive(Number(btn.dataset.manifestoIndex));
    });
  });
  setManifestoActive(3);

  // --- Floating Glass Property Cards ---
  document.querySelectorAll('.glass-card [data-open-property]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPropertyModal(btn.dataset.openProperty);
    });
  });

  document.querySelectorAll('.glass-card [data-save-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSave(btn.dataset.saveId);
      btn.classList.remove('is-popping');
      void btn.offsetWidth;
      btn.classList.add('is-popping');
    });
  });

  // --- Reviews Carousel ---
  const reviewDots = document.querySelectorAll('[data-review-index]');
  const reviewQuote = document.getElementById('review-quote');
  const reviewAuthor = document.getElementById('review-author');
  const reviewMeta1 = document.getElementById('review-meta-1');
  const reviewMeta2 = document.getElementById('review-meta-2');
  const reviewStory = document.querySelector('.review-story');
  let reviewTimer = 0;

  const selectReview = (index) => {
    const item = REVIEWS[index];
    if (!item) return;

    reviewDots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    window.clearTimeout(reviewTimer);
    reviewStory?.classList.add('is-fading');
    reviewTimer = window.setTimeout(() => {
      if (reviewQuote) reviewQuote.textContent = item.quote;
      if (reviewAuthor) reviewAuthor.textContent = item.author;
      if (reviewMeta1) reviewMeta1.textContent = item.meta1;
      if (reviewMeta2) reviewMeta2.textContent = item.meta2;
      reviewStory?.classList.remove('is-fading');
    }, 110);
  };

  reviewDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      selectReview(Number(dot.dataset.reviewIndex));
    });
  });

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterInput = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterInput?.value.trim() || '';
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      if (newsletterFeedback) {
        newsletterFeedback.textContent = 'Please enter a valid email address.';
        newsletterFeedback.classList.add('is-error');
      }
      newsletterInput?.focus();
      return;
    }

    if (newsletterFeedback) {
      newsletterFeedback.textContent = 'You’re on the list — we’ll send new listings first.';
      newsletterFeedback.classList.remove('is-error');
    }
    newsletterForm.reset();
  });

  // --- Scroll Reveal & Header Scroll State ---
  const siteHeader = document.querySelector('.site-header');
  const syncHeaderScroll = () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealGroups = [
    ['.ticker-strip__inner'],
    ['.guided-section__media', '.guided-section__top', '.guided-section__bottom'],
    ['.manifesto-stack', '.manifesto-footnote', '.bento-photo', '.bento-olive', '.bento-sage'],
    ['.explore-section__header', '.glass-card--1', '.glass-card--2', '.glass-card--3'],
    ['.how-section__aside', '.how-section__title', '.step-card', '.how-section__summary'],
    ['.reviews-section__left', '.reviews-section__media'],
    ['.footer-grid', '.giant-wordmark'],
  ];

  const revealTargets = [];
  revealGroups.forEach((selectors) => {
    let stagger = 0;
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.add('reveal');
        if (stagger > 0) el.style.setProperty('--reveal-delay', `${Math.min(stagger * 95, 285)}ms`);
        stagger += 1;
        revealTargets.push(el);
      });
    });
  });

  if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    document.documentElement.classList.add('has-motion');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Initialize saved badges & heart buttons
  syncSavedUI();
})();
