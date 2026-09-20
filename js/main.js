/**
 * SNGINFRA TECH OPC PVT LTD — MAIN INTERACTIVE SCRIPT
 * Handles mobile drawer, project estimator calculator, portfolio filters,
 * FAQ accordions, skyline links, modals, and dynamic inquiries.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Drawer
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (drawerClose && mobileDrawer) {
    drawerClose.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) {
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // 2. Scroll-to-Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Hero Skyline SVG Landmarks Navigation
  document.querySelectorAll('.lm').forEach(el => {
    const targetSelector = el.getAttribute('data-go');
    function navigateToSection() {
      if (targetSelector) {
        const target = document.querySelector(targetSelector);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
    el.addEventListener('click', navigateToSection);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateToSection();
      }
    });
  });

  // 4. Interactive Project Cost & Timeline Estimator
  const calcPills = document.querySelectorAll('.calc-pill-opt');
  const calcAreaSlider = document.getElementById('calcAreaSlider');
  const calcAreaVal = document.getElementById('calcAreaVal');
  const calcUnitLabel = document.getElementById('calcUnitLabel');
  const calcAddons = document.querySelectorAll('.calc-addon-check');
  const calcPriceEst = document.getElementById('calcPriceEst');
  const calcTimelineEst = document.getElementById('calcTimelineEst');
  const calcCivilCost = document.getElementById('calcCivilCost');
  const calcInfraCost = document.getElementById('calcInfraCost');
  const calcApprovalsCost = document.getElementById('calcApprovalsCost');

  let currentCategory = 'township'; // township, roads, park, foodcourt, adventure

  const categoryRates = {
    township: { basePerUnit: 45, unit: 'Acres', baseMonths: 12, monthPerUnit: 1.5, name: 'Township / Plotted Colony' },
    roads: { basePerUnit: 35, unit: 'Kilometers', baseMonths: 6, monthPerUnit: 2, name: 'Roads & Heavy Civil' },
    park: { basePerUnit: 28, unit: 'Acres', baseMonths: 4, monthPerUnit: 1.2, name: 'Municipal Public Park' },
    foodcourt: { basePerUnit: 12, unit: 'Kiosk Stalls', baseMonths: 3, monthPerUnit: 0.5, name: 'Commercial Food Court' },
    adventure: { basePerUnit: 18, unit: 'Acres', baseMonths: 4, monthPerUnit: 1.0, name: 'Adventure & Eco-Park' }
  };

  function updateEstimator() {
    if (!calcAreaSlider || !calcPriceEst) return;

    const area = parseFloat(calcAreaSlider.value) || 5;
    const config = categoryRates[currentCategory] || categoryRates.township;

    if (calcAreaVal) calcAreaVal.textContent = area;
    if (calcUnitLabel) calcUnitLabel.textContent = config.unit;

    // Base cost calculation in Lakhs INR
    let baseCost = area * config.basePerUnit;

    // Add-ons calculation
    let addonsMultiplier = 0;
    calcAddons.forEach(addon => {
      if (addon.checked) {
        addonsMultiplier += parseFloat(addon.dataset.costFactor || 0.1);
      }
    });

    const totalCostLakhs = baseCost * (1 + addonsMultiplier);
    const months = Math.max(3, Math.round(config.baseMonths + (area * config.monthPerUnit)));

    // Format output
    let priceFormatted = '';
    if (totalCostLakhs >= 100) {
      const inCrores = (totalCostLakhs / 100).toFixed(2);
      priceFormatted = `₹${inCrores} Cr`;
    } else {
      priceFormatted = `₹${Math.round(totalCostLakhs)} Lakhs`;
    }

    calcPriceEst.innerHTML = `${priceFormatted} <span>(Estimated)</span>`;
    if (calcTimelineEst) calcTimelineEst.textContent = `Est. Duration: ${months} Months`;

    // Breakdown
    if (calcCivilCost) calcCivilCost.textContent = `₹${(totalCostLakhs * 0.55 / (totalCostLakhs >= 100 ? 100 : 1)).toFixed(2)} ${totalCostLakhs >= 100 ? 'Cr' : 'L'}`;
    if (calcInfraCost) calcInfraCost.textContent = `₹${(totalCostLakhs * 0.30 / (totalCostLakhs >= 100 ? 100 : 1)).toFixed(2)} ${totalCostLakhs >= 100 ? 'Cr' : 'L'}`;
    if (calcApprovalsCost) calcApprovalsCost.textContent = `₹${(totalCostLakhs * 0.15 / (totalCostLakhs >= 100 ? 100 : 1)).toFixed(2)} ${totalCostLakhs >= 100 ? 'Cr' : 'L'}`;
  }

  calcPills.forEach(pill => {
    pill.addEventListener('click', () => {
      calcPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.cat || 'township';
      
      const config = categoryRates[currentCategory];
      if (calcAreaSlider) {
        if (currentCategory === 'roads') {
          calcAreaSlider.min = 1;
          calcAreaSlider.max = 25;
          calcAreaSlider.value = 5;
        } else if (currentCategory === 'foodcourt') {
          calcAreaSlider.min = 4;
          calcAreaSlider.max = 40;
          calcAreaSlider.value = 12;
        } else {
          calcAreaSlider.min = 1;
          calcAreaSlider.max = 50;
          calcAreaSlider.value = 8;
        }
      }
      updateEstimator();
    });
  });

  if (calcAreaSlider) {
    calcAreaSlider.addEventListener('input', updateEstimator);
  }

  calcAddons.forEach(addon => {
    addon.addEventListener('change', updateEstimator);
  });

  // Initial calculation run
  updateEstimator();

  // 5. Portfolio Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.dataset.filter;
      projectCards.forEach(card => {
        const cardCat = card.dataset.category || '';
        const cats = cardCat.split(/\s+/);
        if (filterVal === 'all' || cardCat === filterVal || cats.includes(filterVal)) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // 7. Modals (Project Quick View & Tender Packet)
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  window.openModal = function(title, contentHtml) {
    if (modalOverlay && modalTitle && modalBody) {
      modalTitle.textContent = title;
      modalBody.innerHTML = contentHtml;
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // 8. Contact & Enquiry Form Handling
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value || '';
      const phone = document.getElementById('clientPhone')?.value || '';

      if (!name.trim() || !phone.trim()) {
        alert('Please provide your name and contact phone number.');
        return;
      }

      if (formFeedback) {
        formFeedback.classList.add('show');
        formFeedback.innerHTML = `<strong>Thank you, ${name}!</strong> Your project inquiry has been logged with our Civil &amp; Tender Desk. Our resident engineer will contact you at <strong>${phone}</strong> within 1 working day.`;
        contactForm.reset();
        
        setTimeout(() => {
          formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  }

  // 9. Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to SNGINFRA TECH OPC PVT LTD updates and quarterly project briefs.');
      newsletterForm.reset();
    });
  }
});
