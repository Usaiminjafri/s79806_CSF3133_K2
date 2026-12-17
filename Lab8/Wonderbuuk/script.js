/* ==========================================================================
   FUTURETECH SOLUTIONS - MULTI-PAGE INTERACTIVE CONTROLLER
   Provides navbar enhancements, service filtering, deliverables modal,
   and Bootstrap-validated consultation form handling across pages.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarBehavior();
  initServiceFilters();
  initServiceModal();
  initContactForm();
});

/**
 * Adds a scroll elevation shadow to the sticky navbar and collapses
 * the mobile navigation menu whenever a navigation link is selected.
 */
function initNavbarBehavior() {
  const navbar = document.querySelector('.navbar');
  const navbarCollapse = document.getElementById('mainNavbar');

  if (navbar) {
    const syncScrollState = () => {
      navbar.classList.toggle('navbar-scrolled', window.scrollY > 12);
    };
    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
  }

  if (navbarCollapse) {
    navbarCollapse.querySelectorAll('.nav-link, .btn').forEach((link) => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      });
    });
  }
}

/**
 * Initializes interactive category filtering on services.html and keeps
 * button active/ARIA states plus the visible count indicator synchronized.
 */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceItems = document.querySelectorAll('.service-item');
  const countBadge = document.getElementById('serviceCountBadge');

  if (filterButtons.length === 0 || serviceItems.length === 0) {
    return;
  }

  const updateFilterView = (category) => {
    let visibleCount = 0;

    filterButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    serviceItems.forEach((item) => {
      const matches = category === 'all' || item.getAttribute('data-category') === category;
      item.style.display = matches ? 'block' : 'none';
      if (matches) {
        visibleCount += 1;
      }
    });

    if (countBadge) {
      countBadge.textContent = `Showing ${visibleCount} of ${serviceItems.length} services`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      updateFilterView(btn.getAttribute('data-filter') || 'all');
    });
  });

  updateFilterView('all');
}

/**
 * Initializes the Service Deliverables Bootstrap modal on services.html and
 * passes the chosen service title to contact.html via URL query parameter.
 */
function initServiceModal() {
  const serviceModalEl = document.getElementById('serviceModal');
  if (!serviceModalEl) {
    return;
  }

  const serviceModal = new bootstrap.Modal(serviceModalEl);
  const modalTitle = document.getElementById('serviceModalLabel');
  const modalBody = document.getElementById('serviceModalBody');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  let selectedServiceTitle = '';

  document.querySelectorAll('.service-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedServiceTitle = btn.getAttribute('data-title') || '';
      modalTitle.textContent = selectedServiceTitle;
      modalBody.textContent = btn.getAttribute('data-desc') || '';
      serviceModal.show();
    });
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', () => {
      const targetUrl = selectedServiceTitle
        ? `contact.html?service=${encodeURIComponent(selectedServiceTitle)}`
        : 'contact.html';
      window.location.href = targetUrl;
    });
  }
}

/**
 * Initializes the Contact page form: pre-selects the service passed from
 * services.html, enforces non-blank text validation with Bootstrap feedback,
 * and shows a reusable submission confirmation alert.
 */
function initContactForm() {
  const inquiryForm = document.getElementById('inquiryForm');
  if (!inquiryForm) {
    return;
  }

  const successAlert = document.getElementById('formSuccessAlert');
  const successMessageText = document.getElementById('successMessageText');
  const closeSuccessAlertBtn = document.getElementById('closeSuccessAlert');
  const serviceSelect = document.getElementById('serviceInterest');
  const trimmedRequiredIds = ['fullName', 'companyName', 'projectDetails'];

  // Pre-select the service dropdown when navigated from the Services modal
  const preselectedService = new URLSearchParams(window.location.search).get('service');
  if (preselectedService && serviceSelect) {
    const hasOption = Array.from(serviceSelect.options).some((opt) => opt.value === preselectedService);
    if (hasOption) {
      serviceSelect.value = preselectedService;
    }
  }

  // Clear custom whitespace errors as soon as the user edits a field
  trimmedRequiredIds.forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener('input', () => {
        field.setCustomValidity('');
      });
    }
  });

  // Hide the alert via CSS class instead of data-bs-dismiss so it stays reusable
  if (closeSuccessAlertBtn && successAlert) {
    closeSuccessAlertBtn.addEventListener('click', () => {
      successAlert.classList.add('d-none');
    });
  }

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reject whitespace-only inputs before running Bootstrap validation
    trimmedRequiredIds.forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      if (field) {
        field.setCustomValidity(field.value.trim() === '' ? 'This field cannot be blank.' : '');
      }
    });

    if (!inquiryForm.checkValidity()) {
      e.stopPropagation();
      if (successAlert) {
        successAlert.classList.add('d-none');
      }
      inquiryForm.classList.add('was-validated');
      return;
    }

    const name = document.getElementById('fullName').value.trim();
    const service = serviceSelect ? serviceSelect.value : 'Consulting';

    if (successMessageText && successAlert) {
      successMessageText.textContent = `Thank you, ${name}. Your inquiry regarding "${service}" has been logged. A Solutions Architect will contact you shortly.`;
      successAlert.classList.remove('d-none');
    }

    inquiryForm.reset();
    inquiryForm.classList.remove('was-validated');
  });
}
