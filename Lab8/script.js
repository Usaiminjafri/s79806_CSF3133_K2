/* ==========================================================================
   FUTURETECH SOLUTIONS - INTERACTIVE UI CONTROLLER
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('[data-page]');
  const sections = document.querySelectorAll('.page-section');
  const navbarCollapse = document.getElementById('mainNavbar');

  // --------------------------------------------------------------------------
  // 1. Multi-Page View Switcher (Ensures all navigation links work seamlessly)
  // --------------------------------------------------------------------------
  function navigateTo(pageId) {
    sections.forEach((sec) => {
      sec.classList.toggle('active-view', sec.id === pageId);
    });

    document.querySelectorAll('.navbar-nav .nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-page') === pageId);
    });

    // Collapse mobile menu after clicking a link
    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
    if (bsCollapse) {
      bsCollapse.hide();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = link.getAttribute('data-page');
      if (targetPage) {
        navigateTo(targetPage);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 2. Interactive Service Category Filter
  // --------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceItems = document.querySelectorAll('.service-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      serviceItems.forEach((item) => {
        const matches = category === 'all' || item.getAttribute('data-category') === category;
        item.style.display = matches ? 'block' : 'none';
      });
    });
  });

  // --------------------------------------------------------------------------
  // 3. Service Deliverables Modal Handler
  // --------------------------------------------------------------------------
  const serviceModal = new bootstrap.Modal(document.getElementById('serviceModal'));
  const modalTitle = document.getElementById('serviceModalLabel');
  const modalBody = document.getElementById('serviceModalBody');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  let selectedServiceTitle = '';

  document.querySelectorAll('.service-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedServiceTitle = btn.getAttribute('data-title');
      modalTitle.textContent = selectedServiceTitle;
      modalBody.textContent = btn.getAttribute('data-desc');
      serviceModal.show();
    });
  });

  modalInquireBtn.addEventListener('click', () => {
    navigateTo('contact');
    const selectEl = document.getElementById('serviceInterest');
    if (selectedServiceTitle) {
      selectEl.value = selectedServiceTitle;
    }
  });

  // --------------------------------------------------------------------------
  // 4. Bootstrap Form Validation & Live Submission Confirmation
  // --------------------------------------------------------------------------
  const inquiryForm = document.getElementById('inquiryForm');
  const successAlert = document.getElementById('formSuccessAlert');
  const successMessageText = document.getElementById('successMessageText');

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!inquiryForm.checkValidity()) {
      e.stopPropagation();
      inquiryForm.classList.add('was-validated');
      return;
    }

    const name = document.getElementById('fullName').value.trim();
    const service = document.getElementById('serviceInterest').value;

    successMessageText.textContent = `Thank you, ${name}. Your inquiry regarding "${service}" has been logged. A Solutions Architect will contact you shortly.`;
    successAlert.classList.remove('d-none');

    inquiryForm.reset();
    inquiryForm.classList.remove('was-validated');
  });
});