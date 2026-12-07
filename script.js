document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // CONFIGURATION
  const WHATSAPP_NUMBER = "2348109319293";

  function openWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // PAGE LOADER
  const loader = document.getElementById("loader");

  function hideLoader() {
    if (loader) {
      loader.classList.add("hide");
    }
  }

  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 1800);

  // CURRENT YEAR
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    function closeMenu() {
      nav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("active");
      menuToggle.classList.toggle("active", opened);
      menuToggle.setAttribute("aria-expanded", String(opened));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        nav.classList.contains("active") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // STICKY HEADER
  const header = document.getElementById("header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // BACK TO TOP
  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 450);
    }
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // SHORTLET SEARCH
  const locationFilter = document.getElementById("locationFilter");
  const guestFilter = document.getElementById("guestFilter");
  const typeFilter = document.getElementById("typeFilter");
  const searchButton = document.getElementById("searchProperties");

  const propertyCards = document.querySelectorAll(".property-card");

  function filterProperties() {
    const location = locationFilter?.value || "all";
    const guests = guestFilter?.value || "all";
    const type = typeFilter?.value || "all";

    propertyCards.forEach(card => {
      const cardLocation = card.dataset.location;
      const cardGuests = Number(card.dataset.guests);
      const cardType = card.dataset.type;

      const matchesLocation =
        location === "all" || cardLocation === location;

      const matchesGuests =
        guests === "all" || cardGuests >= Number(guests);

      const matchesType =
        type === "all" || cardType === type;

      card.hidden = !(
        matchesLocation && matchesGuests && matchesType
      );
    });
  }

  [locationFilter, guestFilter, typeFilter].forEach(filter => {
    if (filter) {
      filter.addEventListener("change", filterProperties);
    }
  });

  if (searchButton) {
    searchButton.addEventListener("click", () => {
      filterProperties();

      document.getElementById("shortlets")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  // FAVOURITES
  document.querySelectorAll(".favorite-btn").forEach(button => {
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      const active = button.classList.toggle("active");
      button.textContent = active ? "♥" : "♡";
      button.setAttribute("aria-pressed", String(active));
    });
  });
    // PROPERTY DETAILS MODAL
  const propertyModal = document.getElementById("propertyModal");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalLocation = document.getElementById("modalLocation");
  const modalDescription = document.getElementById("modalDescription");
  const modalFacts = document.getElementById("modalFacts");
  const modalEnquire = document.getElementById("modalEnquire");

  function closePropertyModal() {
    if (!propertyModal) return;

    propertyModal.classList.remove("active");
    propertyModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function openPropertyModal(card) {
    if (!propertyModal) return;

    const title = card.querySelector("h3")?.textContent.trim() || "Luxury Apartment";
    const location = card.querySelector(".property-location")?.textContent.trim() || "LAGOS, NIGERIA";
    const image = card.querySelector(".property-image img")?.src || "";

    const details = card.querySelector(".property-info p")?.textContent.trim() || "";

    if (modalImage) {
      modalImage.src = image;
      modalImage.alt = title;
    }

    if (modalTitle) modalTitle.textContent = title;
    if (modalLocation) modalLocation.textContent = location;
    if (modalDescription) {
      modalDescription.textContent =
        "Enjoy a stylish and comfortable stay. Contact our team to confirm availability, pricing and additional details.";
    }

    if (modalFacts) {
      modalFacts.textContent = details;
    }

    if (modalEnquire) {
      modalEnquire.onclick = event => {
        event.preventDefault();

        const message =
          `Hello NONNY LUXURY SHORTLETS, I am interested in ${title} in ${location}. Please send me the price and availability.`;

        openWhatsApp(message);
      };
    }

    propertyModal.classList.add("active");
    propertyModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".property-card");

      if (card) openPropertyModal(card);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closePropertyModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closePropertyModal);
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePropertyModal();
  });

  // CAR RENTAL AND CRUISE ENQUIRIES
  document.querySelectorAll(".service-enquiry").forEach(button => {
    button.addEventListener("click", () => {
      const service = button.dataset.service || "Our services";

      openWhatsApp(
        `Hello NONNY LUXURY SHORTLETS, I am interested in ${service}. Please send me the available options and prices.`
      );
    });
  });

  // BOOKING FORM
  const bookingForm = document.getElementById("bookingForm");
  const checkIn = document.getElementById("checkIn");
  const checkOut = document.getElementById("checkOut");

  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  if (checkIn) checkIn.min = localToday;
  if (checkOut) checkOut.min = localToday;

  if (checkIn && checkOut) {
    checkIn.addEventListener("change", () => {
      checkOut.min = checkIn.value || localToday;

      if (checkOut.value && checkOut.value < checkIn.value) {
        checkOut.value = "";
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("customerName")?.value.trim() || "";
      const phone = document.getElementById("customerPhone")?.value.trim() || "";
      const service = document.getElementById("serviceType")?.value || "";
      const message = document.getElementById("customerMessage")?.value.trim() || "";

      const startDate = checkIn?.value || "";
      const endDate = checkOut?.value || "";

      if (!name || !phone || !service) {
        alert("Please complete your name, phone number and service.");
        return;
      }

      if (name.length < 2 || phone.length < 7) {
        alert("Please enter a valid name and phone number.");
        return;
      }

      if (startDate && startDate < localToday) {
        alert("Please select a valid start date.");
        return;
      }

      if (endDate && endDate < localToday) {
        alert("Please select a valid end date.");
        return;
      }

      if (startDate && endDate && endDate < startDate) {
        alert("Your end date cannot be earlier than your start date.");
        return;
      }

      const bookingMessage = [
        "Hello NONNY LUXURY SHORTLETS!",
        "",
        "I would like to make an enquiry.",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Start Date: ${startDate || "Not specified"}`,
        `End Date: ${endDate || "Not specified"}`,
        `Additional Details: ${message || "None"}`,
        "",
        "Please send me more information. Thank you."
      ].join("\n");

      openWhatsApp(bookingMessage);
    });
  }

  // IMAGE FALLBACK
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.classList.add("image-unavailable");
      img.alt = "Image currently unavailable";
    }, { once: true });
  });

  // ACCESSIBILITY AND NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  console.log("NONNY LUXURY SHORTLETS website loaded successfully.");

});