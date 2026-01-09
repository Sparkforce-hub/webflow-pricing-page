/**
 * SparkForce Pricing Page - Vanilla JavaScript
 * Interactivity via data-* attributes
 */

(function() {
  'use strict';

  // ==========================================
  // DATA
  // ==========================================
  
  var PACKAGE_PRICES = {
    'paid-performance': 3500,
    'revenue-ops': 4000,
    'creativity-unleashed': 5000,
    'full-monty': 12000
  };

  var TACTIC_BASE_PRICE = 1500;

  var POWERUP_PRICES = {
    'offline-conversions': { price: 800, type: 'monthly' },
    'creative-sprint': { price: 1200, type: 'one-time' },
    'landing-page-build': { price: 2000, type: 'one-time' },
    'dashboard-v2': { price: 600, type: 'monthly' },
    'case-study-premium': { price: 3500, type: 'one-time' },
    'multi-market-kit': { price: 2500, type: 'one-time' },
    'abm-personalization': { price: 1500, type: 'monthly' }
  };

  var CURRENCY_RATES = {
    'EUR': { symbol: '€', rate: 1 },
    'USD': { symbol: '$', rate: 1.08 },
    'GBP': { symbol: '£', rate: 0.86 },
    'DKK': { symbol: 'kr', rate: 7.46 }
  };

  var packages = {
    'paid-performance': {
      name: 'Paid Performance Turnaround',
      tagline: 'Fix what\'s broken, scale what works',
      coreElements: [
        'Paid audit + 90-day turnaround plan',
        'Account structure + governance baseline',
        'Weekly optimization cadence (proactivity SLA)',
        'Funnel alignment check (message match + conversion path)',
        'Monthly performance review + next-month plan'
      ],
      availableCategories: ['paid-search', 'paid-social', 'cro', 'proof'],
      recommendedDefault: 'Core + 1 paid tactic + 1 conversion tactic'
    },
    'revenue-ops': {
      name: 'Revenue Operating System',
      tagline: 'RevOps + Attribution that actually works',
      coreElements: [
        'Funnel event tracking audit + fixes',
        'Lifecycle definitions (MQL/SQL/SAL) + lead routing',
        'Dashboard v1 (pipeline + conversion + source performance)',
        'One core workflow live (speed-to-lead or recycle)',
        'Monthly RevOps review + backlog'
      ],
      availableCategories: ['revops', 'lifecycle', 'abm'],
      recommendedDefault: 'Core + offline conversions + lead scoring'
    },
    'creativity-unleashed': {
      name: 'Creativity Unleashed',
      tagline: 'Content that converts, creative that cuts through',
      coreElements: [
        'Creative strategy + brand positioning audit',
        'Monthly content calendar + production pipeline',
        'Performance creative testing framework',
        'Asset library management + versioning',
        'Monthly creative review + optimization'
      ],
      availableCategories: ['creative', 'proof', 'cro'],
      recommendedDefault: 'Core + proof assets + landing page iteration'
    },
    'full-monty': {
      name: 'Full Monty: SparkForce Growth OS',
      tagline: 'Everything. One partner. End-to-end.',
      coreElements: [
        'Everything in all other packages\' core elements',
        'Unified growth scorecard (ICP meetings + pipeline + CPQL)',
        'Always-on: Paid + RevOps + CRO + Creative maintenance',
        'Monthly executive review + quarterly strategy reset'
      ],
      availableCategories: ['paid-search', 'paid-social', 'cro', 'lifecycle', 'proof', 'abm', 'revops', 'creative'],
      recommendedDefault: 'Multiple tactics across paid, ABM, lifecycle, proof, creative'
    }
  };

  var tactics = [
    { id: 'paid-search-core', name: 'Paid Search Management', description: 'Google Ads management with optimization & reporting', category: 'paid-search', variable: true },
    { id: 'paid-social-core', name: 'Paid Social Management', description: 'LinkedIn/Meta/Reddit campaign management', category: 'paid-social', variable: true },
    { id: 'cro-core', name: 'CRO & Landing Page Iteration', description: 'Conversion optimization and landing page improvements', category: 'cro' },
    { id: 'cro-program', name: 'CRO Program', description: '2+ experiments/month + full instrumentation', category: 'cro' },
    { id: 'lifecycle-core', name: 'Lifecycle/Nurture', description: 'Email nurture sequences and lifecycle automation', category: 'lifecycle' },
    { id: 'lifecycle-advanced', name: 'Lifecycle Automation Advanced', description: 'Multi-branch workflows + advanced scoring', category: 'lifecycle' },
    { id: 'proof-lite', name: 'Proof Asset Lite', description: 'Basic case studies and social proof content', category: 'proof' },
    { id: 'proof-premium', name: 'Proof Engine Premium', description: 'Premium case studies + competitive suite', category: 'proof' },
    { id: 'abm-lite', name: 'ABM Lite', description: 'Target accounts + retargeting fundamentals', category: 'abm' },
    { id: 'true-abm', name: 'True ABM', description: 'Account tiering + plays + personalization', category: 'abm' },
    { id: 'offline-conversions', name: 'Offline Conversions Implementation', description: 'Ads ↔ CRM conversion tracking', category: 'revops' },
    { id: 'lead-scoring', name: 'Advanced Lead Scoring', description: 'Fit + intent + behavior scoring model', category: 'revops' },
    { id: 'attribution-advanced', name: 'Attribution Model Enhancement', description: 'Influenced view + multi-touch attribution', category: 'revops' },
    { id: 'data-governance', name: 'Data Hygiene & Governance', description: 'Comprehensive data quality program', category: 'revops' },
    { id: 'creative-production', name: 'Creative Production System', description: 'Ongoing ad creative production pipeline', category: 'creative' },
    { id: 'brand-content', name: 'Brand Content Creation', description: 'Blog, thought leadership, social content', category: 'creative' },
    { id: 'video-production', name: 'Video Production', description: 'Short-form video ads and brand videos', category: 'creative' }
  ];

  var categoryLabels = {
    'paid-search': 'Paid Search',
    'paid-social': 'Paid Social',
    'cro': 'CRO & Landing Pages',
    'lifecycle': 'Lifecycle & Nurture',
    'proof': 'Proof & Content',
    'abm': 'ABM',
    'revops': 'RevOps & Attribution',
    'creative': 'Creative & Content'
  };

  var powerups = [
    { id: 'offline-conversions', name: 'Offline Conversions Pack', description: 'CRM-to-ads conversion tracking (if not chosen as tactic)' },
    { id: 'creative-sprint', name: 'Creative Sprint', description: '10 new ad variants designed and delivered' },
    { id: 'landing-page-build', name: 'Landing Page Build', description: 'New high-converting landing page' },
    { id: 'dashboard-v2', name: 'Dashboard v2 (Exec + Sales)', description: 'Advanced reporting for leadership and sales' },
    { id: 'case-study-premium', name: 'Case Study Premium', description: 'Full production case study with video' },
    { id: 'multi-market-kit', name: 'Multi-market Launch Kit', description: 'Localized assets for new market entry' },
    { id: 'abm-personalization', name: 'ABM Personalization Pack', description: 'T1 account personalization suite' }
  ];

  // ==========================================
  // STATE
  // ==========================================

  var state = {
    currency: 'EUR',
    selectedPackage: null,
    selectedTactics: [],
    selectedPowerups: [],
    mobileMenuOpen: false,
    mobileSummaryExpanded: false
  };

  // ==========================================
  // HELPERS
  // ==========================================

  function formatPrice(amount, currency) {
    var currencyInfo = CURRENCY_RATES[currency];
    var converted = Math.round(amount * currencyInfo.rate);
    return currencyInfo.symbol + converted.toLocaleString();
  }

  function querySelector(selector) {
    return document.querySelector(selector);
  }

  function querySelectorAll(selector) {
    return document.querySelectorAll(selector);
  }

  function createElement(tag, className, innerHTML) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (innerHTML) {
      el.innerHTML = innerHTML;
    }
    return el;
  }

  // ==========================================
  // RENDER FUNCTIONS
  // ==========================================

  function renderPackagePrices() {
    var cards = querySelectorAll('[data-action="select-package"]');
    cards.forEach(function(card) {
      var pkgId = card.getAttribute('data-package');
      var priceEl = card.querySelector('.package-price');
      if (priceEl && PACKAGE_PRICES[pkgId]) {
        priceEl.textContent = formatPrice(PACKAGE_PRICES[pkgId], state.currency);
      }
    });
  }

  function renderCurrencyButtons() {
    var buttons = querySelectorAll('[data-action="set-currency"]');
    buttons.forEach(function(btn) {
      var currency = btn.getAttribute('data-currency');
      if (currency === state.currency) {
        btn.classList.add('currency-btn-active');
      } else {
        btn.classList.remove('currency-btn-active');
      }
    });
  }

  function renderPackageSelection() {
    var cards = querySelectorAll('[data-action="select-package"]');
    cards.forEach(function(card) {
      var pkgId = card.getAttribute('data-package');
      if (pkgId === state.selectedPackage) {
        card.setAttribute('data-state', 'selected');
      } else {
        card.removeAttribute('data-state');
      }
    });
  }

  function renderConfigSection() {
    var section = querySelector('[data-component="configure-section"]');
    if (state.selectedPackage) {
      section.setAttribute('data-state', 'visible');
    } else {
      section.setAttribute('data-state', 'hidden');
    }
  }

  function renderPackageDetails() {
    if (!state.selectedPackage) return;

    var pkg = packages[state.selectedPackage];
    
    var nameEl = querySelector('[data-element="package-name"]');
    if (nameEl) {
      nameEl.textContent = pkg.name + ' — Core Elements';
    }

    var listEl = querySelector('[data-element="core-elements"]');
    if (listEl) {
      listEl.innerHTML = '';
      pkg.coreElements.forEach(function(element) {
        var li = createElement('li', 'details-item');
        li.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' + element + '</span>';
        listEl.appendChild(li);
      });
    }

    var recEl = querySelector('[data-element="recommendation"]');
    var recTextEl = querySelector('[data-element="recommendation-text"]');
    if (recEl && recTextEl && pkg.recommendedDefault) {
      recEl.setAttribute('data-state', 'visible');
      recTextEl.textContent = pkg.recommendedDefault;
    } else if (recEl) {
      recEl.setAttribute('data-state', 'hidden');
    }
  }

  function renderTactics() {
    if (!state.selectedPackage) return;

    var pkg = packages[state.selectedPackage];
    var availableTactics = tactics.filter(function(t) {
      return pkg.availableCategories.indexOf(t.category) !== -1;
    });

    var grouped = {};
    availableTactics.forEach(function(t) {
      if (!grouped[t.category]) {
        grouped[t.category] = [];
      }
      grouped[t.category].push(t);
    });

    var listEl = querySelector('[data-element="tactics-list"]');
    if (!listEl) return;

    listEl.innerHTML = '';

    var subtitleEl = querySelector('[data-element="tactics-subtitle"]');
    if (subtitleEl) {
      subtitleEl.textContent = 'Select tactics for ' + pkg.name;
    }

    Object.keys(grouped).forEach(function(category) {
      var groupDiv = createElement('div', 'tactics-group');
      
      var titleEl = createElement('h4', 'tactics-group-title', categoryLabels[category]);
      groupDiv.appendChild(titleEl);

      var tacticsListDiv = createElement('div', 'tactics-list');

      grouped[category].forEach(function(tactic) {
        var isSelected = state.selectedTactics.indexOf(tactic.id) !== -1;
        var btn = createElement('button', 'tactic-btn');
        btn.setAttribute('data-tactic', tactic.id);
        btn.setAttribute('data-action', 'toggle-tactic');
        if (isSelected) {
          btn.setAttribute('data-state', 'selected');
        }

        var iconSvg = isSelected 
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';

        var variableBadge = tactic.variable 
          ? '<span class="tactic-variable-badge">Variable</span>' 
          : '';

        btn.innerHTML = 
          '<div class="tactic-icon">' + iconSvg + '</div>' +
          '<div class="tactic-content">' +
            '<div class="tactic-name-row">' +
              '<span class="tactic-name">' + tactic.name + '</span>' +
              variableBadge +
            '</div>' +
            '<p class="tactic-description">' + tactic.description + '</p>' +
          '</div>' +
          '<span class="tactic-price">' + formatPrice(TACTIC_BASE_PRICE, state.currency) + '</span>';

        tacticsListDiv.appendChild(btn);
      });

      groupDiv.appendChild(tacticsListDiv);
      listEl.appendChild(groupDiv);
    });
  }

  function renderPowerups() {
    var listEl = querySelector('[data-element="powerups-list"]');
    if (!listEl) return;

    listEl.innerHTML = '';

    powerups.forEach(function(powerup) {
      var priceInfo = POWERUP_PRICES[powerup.id];
      var isSelected = state.selectedPowerups.indexOf(powerup.id) !== -1;
      
      var btn = createElement('button', 'powerup-btn');
      btn.setAttribute('data-powerup', powerup.id);
      btn.setAttribute('data-action', 'toggle-powerup');
      if (isSelected) {
        btn.setAttribute('data-state', 'selected');
      }

      var iconSvg = isSelected 
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';

      var badgeClass = priceInfo.type === 'monthly' ? 'powerup-type-badge-monthly' : 'powerup-type-badge-onetime';
      var badgeText = priceInfo.type === 'monthly' ? 'Monthly' : 'One-time';
      var pricePeriod = priceInfo.type === 'monthly' ? '<span class="powerup-price-period">/mo</span>' : '';

      btn.innerHTML = 
        '<div class="powerup-icon">' + iconSvg + '</div>' +
        '<div class="powerup-content">' +
          '<div class="powerup-name-row">' +
            '<span class="powerup-name">' + powerup.name + '</span>' +
            '<span class="powerup-type-badge ' + badgeClass + '">' + badgeText + '</span>' +
          '</div>' +
          '<p class="powerup-description">' + powerup.description + '</p>' +
          '<p class="powerup-price">' + formatPrice(priceInfo.price, state.currency) + pricePeriod + '</p>' +
        '</div>';

      listEl.appendChild(btn);
    });
  }

  function calculatePricing() {
    var basePrice = state.selectedPackage ? PACKAGE_PRICES[state.selectedPackage] : 0;
    
    var tacticsTotal = 0;
    var tacticDetails = [];
    state.selectedTactics.forEach(function(tacticId) {
      var tactic = tactics.find(function(t) { return t.id === tacticId; });
      if (tactic) {
        tacticsTotal += TACTIC_BASE_PRICE;
        tacticDetails.push({ name: tactic.name, price: TACTIC_BASE_PRICE });
      }
    });

    var powerupsMonthly = 0;
    var powerupsOneTime = 0;
    state.selectedPowerups.forEach(function(powerupId) {
      var priceInfo = POWERUP_PRICES[powerupId];
      if (priceInfo) {
        if (priceInfo.type === 'monthly') {
          powerupsMonthly += priceInfo.price;
        } else {
          powerupsOneTime += priceInfo.price;
        }
      }
    });

    return {
      basePrice: basePrice,
      tacticsTotal: tacticsTotal,
      tacticDetails: tacticDetails,
      powerupsMonthly: powerupsMonthly,
      powerupsOneTime: powerupsOneTime,
      totalMonthly: basePrice + tacticsTotal + powerupsMonthly,
      totalOneTime: powerupsOneTime
    };
  }

  function renderSummary() {
    if (!state.selectedPackage) return;

    var pkg = packages[state.selectedPackage];
    var pricing = calculatePricing();

    var nameEl = querySelector('[data-element="summary-name"]');
    if (nameEl) {
      nameEl.textContent = pkg.name;
    }

    var taglineEl = querySelector('[data-element="summary-tagline"]');
    if (taglineEl) {
      taglineEl.textContent = pkg.tagline;
    }

    var basePriceEl = querySelector('[data-element="base-price"]');
    if (basePriceEl) {
      basePriceEl.textContent = formatPrice(pricing.basePrice, state.currency);
    }

    var tacticsLineEl = querySelector('[data-element="tactics-line"]');
    var tacticsCountEl = querySelector('[data-element="tactics-count"]');
    var tacticsPriceEl = querySelector('[data-element="tactics-price"]');
    var tacticsDetailsEl = querySelector('[data-element="tactics-details"]');

    if (tacticsLineEl) {
      if (pricing.tacticDetails.length > 0) {
        tacticsLineEl.removeAttribute('data-state');
        if (tacticsCountEl) tacticsCountEl.textContent = pricing.tacticDetails.length;
        if (tacticsPriceEl) tacticsPriceEl.textContent = formatPrice(pricing.tacticsTotal, state.currency);
        
        if (tacticsDetailsEl) {
          tacticsDetailsEl.innerHTML = '';
          pricing.tacticDetails.forEach(function(detail) {
            var line = createElement('div', 'summary-detail-line');
            line.innerHTML = '<span>' + detail.name + '</span><span>' + formatPrice(detail.price, state.currency) + '</span>';
            tacticsDetailsEl.appendChild(line);
          });
        }
      } else {
        tacticsLineEl.setAttribute('data-state', 'hidden');
        if (tacticsDetailsEl) tacticsDetailsEl.innerHTML = '';
      }
    }

    var powerupsLineEl = querySelector('[data-element="powerups-line"]');
    var powerupsPriceEl = querySelector('[data-element="powerups-price"]');
    if (powerupsLineEl) {
      if (pricing.powerupsMonthly > 0) {
        powerupsLineEl.removeAttribute('data-state');
        if (powerupsPriceEl) powerupsPriceEl.textContent = formatPrice(pricing.powerupsMonthly, state.currency);
      } else {
        powerupsLineEl.setAttribute('data-state', 'hidden');
      }
    }

    var totalMonthlyEl = querySelector('[data-element="total-monthly"]');
    if (totalMonthlyEl) {
      totalMonthlyEl.textContent = formatPrice(pricing.totalMonthly, state.currency);
    }

    var onetimeRowEl = querySelector('[data-element="onetime-row"]');
    var totalOnetimeEl = querySelector('[data-element="total-onetime"]');
    if (onetimeRowEl) {
      if (pricing.totalOneTime > 0) {
        onetimeRowEl.removeAttribute('data-state');
        if (totalOnetimeEl) totalOnetimeEl.textContent = formatPrice(pricing.totalOneTime, state.currency);
      } else {
        onetimeRowEl.setAttribute('data-state', 'hidden');
      }
    }
  }

  function renderMobileSummary() {
    var mobileEl = querySelector('[data-component="mobile-summary"]');
    if (!mobileEl) return;

    if (state.selectedPackage) {
      mobileEl.removeAttribute('data-state');
      
      var pkg = packages[state.selectedPackage];
      var pricing = calculatePricing();

      var nameEl = querySelector('[data-element="mobile-package-name"]');
      if (nameEl) nameEl.textContent = pkg.name;

      var totalEl = querySelector('[data-element="mobile-total"]');
      if (totalEl) totalEl.textContent = formatPrice(pricing.totalMonthly, state.currency);

      var basePriceEl = querySelector('[data-element="mobile-base-price"]');
      if (basePriceEl) basePriceEl.textContent = formatPrice(pricing.basePrice, state.currency);

      var tacticsLineEl = querySelector('[data-element="mobile-tactics-line"]');
      var tacticsCountEl = querySelector('[data-element="mobile-tactics-count"]');
      var tacticsPriceEl = querySelector('[data-element="mobile-tactics-price"]');
      if (tacticsLineEl) {
        if (pricing.tacticDetails.length > 0) {
          tacticsLineEl.removeAttribute('data-state');
          if (tacticsCountEl) tacticsCountEl.textContent = pricing.tacticDetails.length;
          if (tacticsPriceEl) tacticsPriceEl.textContent = formatPrice(pricing.tacticsTotal, state.currency);
        } else {
          tacticsLineEl.setAttribute('data-state', 'hidden');
        }
      }

      var powerupsLineEl = querySelector('[data-element="mobile-powerups-line"]');
      var powerupsPriceEl = querySelector('[data-element="mobile-powerups-price"]');
      if (powerupsLineEl) {
        if (pricing.powerupsMonthly > 0) {
          powerupsLineEl.removeAttribute('data-state');
          if (powerupsPriceEl) powerupsPriceEl.textContent = formatPrice(pricing.powerupsMonthly, state.currency);
        } else {
          powerupsLineEl.setAttribute('data-state', 'hidden');
        }
      }
    } else {
      mobileEl.setAttribute('data-state', 'hidden');
    }
  }

  function renderAll() {
    renderCurrencyButtons();
    renderPackagePrices();
    renderPackageSelection();
    renderConfigSection();
    renderPackageDetails();
    renderTactics();
    renderPowerups();
    renderSummary();
    renderMobileSummary();
  }

  // ==========================================
  // EVENT HANDLERS
  // ==========================================

  function handleCurrencyChange(currency) {
    state.currency = currency;
    renderAll();
  }

  function handlePackageSelect(packageId) {
    state.selectedPackage = packageId;
    state.selectedTactics = [];
    state.selectedPowerups = [];
    renderAll();
    
    var section = querySelector('[data-component="configure-section"]');
    if (section) {
      setTimeout(function() {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }

  function handleTacticToggle(tacticId) {
    var index = state.selectedTactics.indexOf(tacticId);
    if (index === -1) {
      state.selectedTactics.push(tacticId);
    } else {
      state.selectedTactics.splice(index, 1);
    }
    renderTactics();
    renderSummary();
    renderMobileSummary();
  }

  function handlePowerupToggle(powerupId) {
    var index = state.selectedPowerups.indexOf(powerupId);
    if (index === -1) {
      state.selectedPowerups.push(powerupId);
    } else {
      state.selectedPowerups.splice(index, 1);
    }
    renderPowerups();
    renderSummary();
    renderMobileSummary();
  }

  function handleMobileMenuToggle() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    var nav = querySelector('[data-component="mobile-nav"]');
    if (nav) {
      nav.setAttribute('data-state', state.mobileMenuOpen ? 'open' : 'closed');
    }
  }

  function handleMobileSummaryToggle() {
    state.mobileSummaryExpanded = !state.mobileSummaryExpanded;
    var details = querySelector('[data-element="mobile-details"]');
    if (details) {
      details.setAttribute('data-state', state.mobileSummaryExpanded ? 'expanded' : 'collapsed');
    }
  }

  // ==========================================
  // EVENT DELEGATION
  // ==========================================

  function handleClick(event) {
    var target = event.target;
    
    while (target && target !== document.body) {
      var action = target.getAttribute('data-action');
      
      if (action === 'set-currency') {
        var currency = target.getAttribute('data-currency');
        if (currency) {
          handleCurrencyChange(currency);
        }
        return;
      }
      
      if (action === 'select-package') {
        var packageId = target.getAttribute('data-package');
        if (packageId) {
          handlePackageSelect(packageId);
        }
        return;
      }
      
      if (action === 'toggle-tactic') {
        var tacticId = target.getAttribute('data-tactic');
        if (tacticId) {
          handleTacticToggle(tacticId);
        }
        return;
      }
      
      if (action === 'toggle-powerup') {
        var powerupId = target.getAttribute('data-powerup');
        if (powerupId) {
          handlePowerupToggle(powerupId);
        }
        return;
      }
      
      if (action === 'toggle-mobile-menu') {
        handleMobileMenuToggle();
        return;
      }
      
      if (action === 'toggle-mobile-summary') {
        handleMobileSummaryToggle();
        return;
      }
      
      if (action === 'book-workshop') {
        alert('This would open a booking form. Integrate with your preferred booking system.');
        return;
      }
      
      target = target.parentElement;
    }
  }

  // ==========================================
  // INITIALIZATION
  // ==========================================

  function init() {
    document.addEventListener('click', handleClick);
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
