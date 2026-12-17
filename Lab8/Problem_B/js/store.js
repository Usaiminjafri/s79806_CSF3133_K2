/* ==========================================================================
   TechZone Gadget Store - Shopping Cart, Toast, Modal & Navigation Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const cart = [];

  const cartCountEl = document.getElementById("cartCount");
  const cartModalBody = document.getElementById("cartModalBody");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutMessage = document.getElementById("checkoutMessage");

  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const cartToast = toastEl && typeof bootstrap !== "undefined"
    ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 })
    : null;

  // Format currency consistently in Malaysian Ringgit
  function formatRM(amount) {
    return "RM " + amount.toFixed(2);
  }

  // Re-render cart badge count, modal table rows, and grand total
  function renderCart() {
    const totalQty = cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);

    const totalCost = cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);

    if (cartCountEl) {
      cartCountEl.textContent = String(totalQty);
    }

    if (cartTotalEl) {
      cartTotalEl.textContent = formatRM(totalCost);
    }

    if (!cartModalBody) {
      return;
    }

    if (cart.length === 0) {
      cartModalBody.innerHTML =
        '<p class="text-muted text-center my-3 mb-0">Your cart is currently empty. Add a gadget to get started!</p>';
      if (checkoutBtn) {
        checkoutBtn.disabled = true;
      }
      if (clearCartBtn) {
        clearCartBtn.disabled = true;
      }
      return;
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = false;
    }
    if (clearCartBtn) {
      clearCartBtn.disabled = false;
    }

    let listHtml = '<ul class="list-group list-group-flush">';
    cart.forEach(function (item, index) {
      const subtotal = item.price * item.qty;
      listHtml +=
        '<li class="list-group-item d-flex justify-content-between align-items-center px-0">' +
        '<div>' +
        '<div class="fw-semibold">' + item.name + '</div>' +
        '<small class="text-muted">' + formatRM(item.price) + ' &times; ' + item.qty + '</small>' +
        '</div>' +
        '<div class="d-flex align-items-center gap-2">' +
        '<span class="fw-bold text-dark">' + formatRM(subtotal) + '</span>' +
        '<button type="button" class="btn btn-outline-danger btn-sm remove-cart-item" data-index="' + index + '" aria-label="Remove ' + item.name + '">&times;</button>' +
        '</div>' +
        '</li>';
    });
    listHtml += '</ul>';
    cartModalBody.innerHTML = listHtml;

    // Bind remove buttons inside the modal
    const removeButtons = cartModalBody.querySelectorAll(".remove-cart-item");
    removeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-index"));
        if (!Number.isNaN(idx)) {
          cart.splice(idx, 1);
          renderCart();
        }
      });
    });
  }

  // Handle "Add to Cart" button clicks
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-name");
      const price = Number(btn.getAttribute("data-price"));

      if (!name || Number.isNaN(price)) {
        return;
      }

      const existing = cart.find(function (item) {
        return item.name === name;
      });

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name: name, price: price, qty: 1 });
      }

      if (checkoutMessage) {
        checkoutMessage.classList.add("d-none");
      }

      renderCart();

      if (toastBodyEl && cartToast) {
        toastBodyEl.textContent = name + " (" + formatRM(price) + ") added to your cart.";
        cartToast.show();
      }
    });
  });

  // Clear all items in the cart
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {
      cart.length = 0;
      if (checkoutMessage) {
        checkoutMessage.classList.add("d-none");
      }
      renderCart();
    });
  }

  // Confirm checkout inside modal
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (cart.length === 0) {
        return;
      }
      if (checkoutMessage) {
        checkoutMessage.textContent = "Order placed! Thank you for shopping with TechZone.";
        checkoutMessage.classList.remove("d-none");
      }
      cart.length = 0;
      renderCart();
    });
  }

  // Handle Contact Us form validation and confirmation alert
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        if (contactAlert) {
          contactAlert.classList.add("d-none");
        }
        return;
      }

      const senderName = document.getElementById("name").value.trim();
      if (contactAlert) {
        contactAlert.textContent =
          "Thanks, " + senderName + "! Your message has been sent to our student support desk.";
        contactAlert.classList.remove("d-none");
      }

      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  // Smooth scrolling with sticky navbar offset, collapse mobile menu, and update active nav link
  const storeNavbar = document.querySelector(".store-navbar");
  const navCollapse = document.getElementById("menu");
  const navLinks = document.querySelectorAll(".store-navbar .nav-link");
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        const navHeight = storeNavbar ? storeNavbar.offsetHeight : 0;
        const targetY = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    });
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");

      if (navCollapse && navCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Initial cart state render
  renderCart();
});
