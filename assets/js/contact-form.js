/**
 * Contact form submission.
 * Uses Formspree's hosted endpoint so the static GitHub Pages site needs no server.
 * Replace the pending form ID with the endpoint created in the Formspree dashboard.
 */
const FORM_ENDPOINT = "https://formspree.io/f/FORM_ID_PENDING";

export function initContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-form-status");
  if (!form || !status) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const defaultButtonText = submitButton?.innerHTML ?? "Send message";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.classList.remove("is-error");

    if (!form.reportValidity()) return;

    if (FORM_ENDPOINT.endsWith("FORM_ID_PENDING")) {
      status.textContent = "The form is ready, but email delivery still needs to be connected. Please check back soon.";
      status.classList.add("is-error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.errors?.map((item) => item.message).join(" ") || "The message could not be sent. Please try again.");
      }

      form.reset();
      status.textContent = "Thanks for reaching out! Your message has been sent successfully.";
    } catch (error) {
      status.textContent = error.message || "Something went wrong. Please try again in a moment.";
      status.classList.add("is-error");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = defaultButtonText;
      }
    }
  });
}
