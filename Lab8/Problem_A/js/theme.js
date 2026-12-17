/* ==========================================================================
   Pantai Permai Resort - Interactive Behaviours
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Automatically update the footer copyright year
  const footerYearEl = document.getElementById("footerYear");
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Smooth scrolling with sticky navbar offset & collapse mobile menu after a tap
  const navbarEl = document.querySelector(".brand-navbar");
  const navbarCollapseEl = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".brand-navbar .nav-link");
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  function scrollToSection(targetEl) {
    if (!targetEl) {
      return;
    }
    const navHeight = navbarEl ? navbarEl.offsetHeight : 0;
    const targetY = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  }

  anchorLinks.forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        scrollToSection(targetEl);
      }
      if (navbarCollapseEl && navbarCollapseEl.classList.contains("show") && typeof bootstrap !== "undefined") {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight the active nav link based on the section currently on screen
  const trackedSections = Array.from(document.querySelectorAll("section[id]"));
  function updateActiveNavOnScroll() {
    const scrollPos = window.scrollY + 120;
    let currentId = "hero";

    trackedSections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      const targetHash = link.getAttribute("href");
      const isMatch = targetHash === "#" + currentId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  // 4. Pre-select room in the booking enquiry form when clicking a card "Book" button
  const roomSelect = document.getElementById("roomType");
  const specialRequestField = document.getElementById("specialRequest");
  const roomButtons = document.querySelectorAll(".book-room-btn");

  roomButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Claim Today's Offer inside the modal -> close modal, pre-fill offer & scroll to form
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");
  const contactSection = document.getElementById("contact");

  if (claimOfferBtn && offerModalEl && typeof bootstrap !== "undefined") {
    claimOfferBtn.addEventListener("click", function () {
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequestField && !specialRequestField.value.includes("PERMAI20")) {
        specialRequestField.value = "Applying Today's Offer promo code PERMAI20 (20% off Sea View Deluxe).";
      }
      const modalInstance = bootstrap.Modal.getOrCreateInstance(offerModalEl);
      modalInstance.hide();
      scrollToSection(contactSection);
    });
  }

  // 6. Set minimum check-in date to today & validate the Booking Enquiry form
  const checkinInput = document.getElementById("checkinDate");
  if (checkinInput) {
    const todayIso = new Date().toISOString().split("T")[0];
    checkinInput.setAttribute("min", todayIso);
  }

  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummary = document.getElementById("bookingSummary");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (bookingSuccess) {
          bookingSuccess.classList.add("d-none");
        }
        return;
      }

      // Collect values for a friendly confirmation alert before resetting
      const guestName = document.getElementById("fullName").value.trim();
      const chosenRoom = document.getElementById("roomType").value;
      const nights = document.getElementById("numNights").value;
      const checkin = document.getElementById("checkinDate").value;

      if (bookingSummary && bookingSuccess) {
        bookingSummary.textContent =
          "Thank you, " +
          guestName +
          "! Your enquiry for the " +
          chosenRoom +
          " (" +
          nights +
          " night(s), check-in " +
          checkin +
          ") has been received. Our team will email you within 2 hours.";
        bookingSuccess.classList.remove("d-none");
      }

      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }
});
