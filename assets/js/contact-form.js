/**
 * Contact form client for Rajat's Contact API V1.0.
 * Uses a native form POST to a hidden iframe; Apps Script returns a
 * postMessage response so this static GitHub Pages site can show real feedback.
 */
const API_ENDPOINT = "https://script.google.com/macros/s/DEPLOYMENT_ID/exec";
const API_MESSAGE_TYPE = "RAJAT_CONTACT_API";
const ALLOWED_MESSAGE_ORIGINS = new Set([
  "https://script.google.com",
  "https://script.googleusercontent.com",
]);

export function initContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-form-status");
  if (!form || !status) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const defaultButtonText = submitButton?.innerHTML ?? "Send message";
  const iframe = document.createElement("iframe");
  iframe.name = "contact-api-response";
  iframe.title = "Contact form submission response";
  iframe.hidden = true;
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  let isSubmitting = false;
  let timeoutId;

  function setSubmitting(value) {
    isSubmitting = value;
    if (submitButton) {
      submitButton.disabled = value;
      submitButton.textContent = value ? "Sending…" : defaultButtonText;
    }
  }

  function finish(payload) {
    if (!isSubmitting) return;
    window.clearTimeout(timeoutId);
    setSubmitting(false);

    if (payload.ok) {
      form.reset();
      status.textContent = payload.notificationSent === false
        ? "Your message was saved, but the email notification could not be sent. Thank you for reaching out."
        : "Thanks for reaching out! Your message has been sent successfully.";
      status.classList.remove("is-error");
      return;
    }

    status.textContent = payload.message || "The message could not be sent. Please try again.";
    status.classList.add("is-error");
  }

  window.addEventListener("message", (event) => {
    if (!ALLOWED_MESSAGE_ORIGINS.has(event.origin)) return;
    if (event.source !== iframe.contentWindow) return;
    if (event.data?.type !== API_MESSAGE_TYPE || !event.data.payload) return;
    finish(event.data.payload);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    status.classList.remove("is-error");

    if (isSubmitting || !form.reportValidity()) return;

    if (API_ENDPOINT.includes("DEPLOYMENT_ID")) {
      status.textContent = "The contact service is not connected yet. Please try again soon.";
      status.classList.add("is-error");
      return;
    }

    setSubmitting(true);
    form.action = API_ENDPOINT;
    form.target = iframe.name;

    timeoutId = window.setTimeout(() => {
      finish({
        ok: false,
        message: "The request timed out. Please check your connection and try again."
      });
    }, 30000);

    // Native URL-encoded form submission avoids a cross-origin fetch preflight.
    form.submit();
  });
}
