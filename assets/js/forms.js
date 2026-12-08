/**
 * BlueCurrent – Vanilla JS Form Validation & Interactive Submissions
 * Handles: Contact Enquiry Form, Service Availability Check,
 * Blog Newsletter Subscription, and Coming Soon Priority Waitlist.
 */

(function () {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

  function setFieldState(field, isValid, errorText) {
    if (!field) return isValid;
    const feedback = field.parentElement?.querySelector(".invalid-feedback") ||
      field.closest(".col-md-6, .col-12, .mb-3")?.querySelector(".invalid-feedback");

    if (isValid) {
      field.classList.remove("is-invalid");
      field.classList.add("is-valid");
    } else {
      field.classList.remove("is-valid");
      field.classList.add("is-invalid");
      if (feedback && errorText) {
        feedback.textContent = errorText;
      }
    }
    return isValid;
  }

  /* --------------------------------------------------------------------------
     1. Contact Us Enquiry Form (#contactEnquiryForm)
  -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contactEnquiryForm");
    if (!form) return;

    const nameEl = document.getElementById("enquiryName");
    const emailEl = document.getElementById("enquiryEmail");
    const phoneEl = document.getElementById("enquiryPhone");
    const sportEl = document.getElementById("enquirySport");
    const levelEl = document.getElementById("enquiryLevel");
    const dateEl = document.getElementById("enquiryDate");
    const guestsEl = document.getElementById("enquiryGuests");
    const msgEl = document.getElementById("enquiryMessage");
    const consentEl = document.getElementById("enquiryConsent");
    const charCount = document.getElementById("enquiryCharCount");
    const successBox = document.getElementById("contactSuccessBanner");
    const resetBtn = document.getElementById("resetContactFormBtn");

    // Pre-fill from URL parameters if arriving from Home 1 Planner or Service Details
    const params = new URLSearchParams(window.location.search);
    if (params.get("activity") && sportEl) {
      const opt = Array.from(sportEl.options).find((o) => o.value === params.get("activity"));
      if (opt) sportEl.value = opt.value;
    }
    if (params.get("guests") && guestsEl) {
      guestsEl.value = params.get("guests");
    }

    // Set minimum date to today
    if (dateEl) {
      const today = new Date().toISOString().split("T")[0];
      dateEl.setAttribute("min", today);
      if (!dateEl.value) {
        const nextWeek = new Date(Date.now() + 5 * 86400000).toISOString().split("T")[0];
        dateEl.value = nextWeek;
      }
    }

    if (msgEl && charCount) {
      msgEl.addEventListener("input", () => {
        charCount.textContent = `${msgEl.value.length} / 500 chars`;
      });
    }

    function validateAll() {
      let valid = true;
      if (!setFieldState(nameEl, (nameEl?.value.trim().length || 0) >= 2, "Please enter your full name (at least 2 characters).")) valid = false;
      if (!setFieldState(emailEl, EMAIL_REGEX.test(emailEl?.value.trim() || ""), "Please enter a valid email address.")) valid = false;
      if (!setFieldState(phoneEl, PHONE_REGEX.test(phoneEl?.value.trim() || ""), "Please enter a valid phone or WhatsApp number.")) valid = false;
      if (!setFieldState(sportEl, Boolean(sportEl?.value), "Please select a preferred marine adventure.")) valid = false;
      if (!setFieldState(levelEl, Boolean(levelEl?.value), "Please choose your experience level.")) valid = false;

      const dateVal = dateEl?.value;
      const dateOk = Boolean(dateVal) && (!dateEl.min || dateVal >= dateEl.min);
      if (!setFieldState(dateEl, dateOk, "Please select today or an upcoming voyage date.")) valid = false;

      const guestsNum = parseInt(guestsEl?.value || "0", 10);
      if (!setFieldState(guestsEl, guestsNum >= 1 && guestsNum <= 30, "Enter between 1 and 30 explorers.")) valid = false;

      if (!setFieldState(msgEl, (msgEl?.value.trim().length || 0) >= 15, "Tell us a bit more about your plans (minimum 15 characters).")) valid = false;

      if (consentEl && !consentEl.checked) {
        consentEl.classList.add("is-invalid");
        valid = false;
      } else if (consentEl) {
        consentEl.classList.remove("is-invalid");
        consentEl.classList.add("is-valid");
      }

      return valid;
    }

    [nameEl, emailEl, phoneEl, sportEl, levelEl, dateEl, guestsEl, msgEl].forEach((field) => {
      if (!field) return;
      field.addEventListener("blur", () => {
        if (field.value.trim()) validateAll();
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAll()) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        if (window.bcShowToast) {
          window.bcShowToast("Please review the highlighted fields.", "bi-exclamation-triangle-fill");
        }
        return;
      }

      const refId = `BC-${Math.floor(100000 + Math.random() * 900000)}`;
      const sportText = sportEl.options[sportEl.selectedIndex].text;
      const summaryEl = document.getElementById("contactSuccessSummary");
      if (summaryEl) {
        summaryEl.innerHTML = `
          <strong>Reference:</strong> ${refId}<br>
          <strong>Explorer:</strong> ${nameEl.value.trim()} (${guestsEl.value} guest${guestsEl.value === "1" ? "" : "s"})<br>
          <strong>Activity:</strong> ${sportText} &bull; ${dateEl.value}<br>
          Our Marina Desk will reply to <strong>${emailEl.value.trim()}</strong> within 2 hours during tide hours.
        `;
      }

      form.classList.add("d-none");
      if (successBox) successBox.classList.remove("d-none");
      if (window.bcShowToast) {
        window.bcShowToast(`Enquiry ${refId} sent to Marina Concierge!`, "bi-send-check-fill");
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
          el.classList.remove("is-valid", "is-invalid");
        });
        if (charCount) charCount.textContent = "0 / 500 chars";
        if (successBox) successBox.classList.add("d-none");
        form.classList.remove("d-none");
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Service Details Quick Availability Form (#quickAvailabilityForm)
  -------------------------------------------------------------------------- */
  function initQuickAvailabilityForm() {
    const form = document.getElementById("quickAvailabilityForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("qaName");
      const emailEl = document.getElementById("qaEmail");
      const dateEl = document.getElementById("qaDate");
      const guestsEl = document.getElementById("qaGuests");
      const statusEl = document.getElementById("qaResultBanner");

      let ok = true;
      if (!setFieldState(nameEl, (nameEl?.value.trim().length || 0) >= 2)) ok = false;
      if (!setFieldState(emailEl, EMAIL_REGEX.test(emailEl?.value.trim() || ""))) ok = false;
      if (!setFieldState(dateEl, Boolean(dateEl?.value))) ok = false;
      if (!setFieldState(guestsEl, parseInt(guestsEl?.value || "0", 10) >= 1)) ok = false;

      if (!ok) return;

      const sportName = document.getElementById("qaSportHidden")?.value || "Marine Expedition";
      if (statusEl) {
        statusEl.classList.remove("d-none");
        statusEl.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i><strong>Spots look open!</strong> Request logged for <strong>${sportName}</strong> on <strong>${dateEl.value}</strong> (${guestsEl.value} guests). Our guide team will email <strong>${emailEl.value.trim()}</strong> shortly.`;
      }
      form.reset();
      form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
      if (window.bcShowToast) {
        window.bcShowToast("Availability request logged!", "bi-calendar2-check-fill");
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Newsletter & Waitlist Forms (Blog + Coming Soon + Footer)
  -------------------------------------------------------------------------- */
  function initEmailForms() {
    document.querySelectorAll("[data-bc-email-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const feedback = form.querySelector(".bc-email-status");
        const val = emailInput?.value.trim() || "";

        if (!EMAIL_REGEX.test(val)) {
          if (emailInput) emailInput.classList.add("is-invalid");
          if (feedback) {
            feedback.className = "bc-email-status small text-warning mt-2";
            feedback.textContent = "Please enter a valid email address.";
          }
          return;
        }

        if (emailInput) {
          emailInput.classList.remove("is-invalid");
          emailInput.classList.add("is-valid");
          emailInput.value = "";
        }
        if (feedback) {
          feedback.className = "bc-email-status small text-info mt-2 fw-semibold";
          feedback.textContent = `Confirmed! Dispatch updates will arrive at ${val}.`;
        }
        if (window.bcShowToast) {
          window.bcShowToast("Subscribed to BlueCurrent Ocean Dispatches!", "bi-envelope-check-fill");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initContactForm();
    initQuickAvailabilityForm();
    initEmailForms();
  });
})();
