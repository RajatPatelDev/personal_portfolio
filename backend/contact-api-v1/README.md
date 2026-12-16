# Rajat's Contact API V1.0

A lightweight contact-form backend for the static GitHub Pages portfolio.

## Architecture

- Google Apps Script Web App: receives form submissions.
- Google Sheets: stores each valid inquiry.
- Gmail / MailApp: sends an email notification to the site owner.
- Hidden iframe + postMessage: lets the static portfolio receive a response without a CORS preflight request.

## Required setup

1. Create a Google Sheet for contact submissions.
2. Copy the spreadsheet ID from its URL.
3. Open [Google Apps Script](https://script.google.com/) and create a standalone project.
4. Paste `Code.gs` into the project.
5. In **Project Settings → Script Properties**, add:
   - `SPREADSHEET_ID`: the spreadsheet ID
   - `OWNER_EMAIL`: the inbox that should receive inquiries
   - `SHEET_NAME`: `ContactSubmissions` (optional)
6. Run a function once from the editor if needed to review and grant Google authorization.
7. Deploy → New deployment → Web app:
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Copy the deployed Web App URL. Keep it private until it is configured in the portfolio frontend.

The first valid submission creates the `ContactSubmissions` tab and writes its header row.

## Request fields

| Field | Required | Limit |
| --- | --- | ---: |
| `name` | Yes | 2–80 characters |
| `email` | Yes | 254 characters |
| `subject` | Yes | 120 characters |
| `message` | Yes | 10–5,000 characters |
| `_gotcha` | No | Must remain empty; honeypot |

## V1 behavior

- Server-side validation and basic email format validation.
- Honeypot submissions are silently discarded.
- Rate limit: 3 accepted attempts per normalized email per 10 minutes.
- UUID submission ID and server timestamp.
- Sheet storage before email notification.
- Email delivery status recorded as `SENT` or `FAILED`.
- HTML email values are escaped to reduce HTML injection risk.
- Replying to the notification email replies to the visitor's address.

## Response bridge

The endpoint returns a small HTML document to the hidden iframe. The document sends a `RAJAT_CONTACT_API` message to the portfolio window with a structured payload:

```js
{
  type: "RAJAT_CONTACT_API",
  payload: {
    ok: true,
    message: "Your message has been received.",
    submissionId: "uuid",
    notificationSent: true
  }
}
```

The frontend must validate the message type and expected Google Apps Script origin before updating the UI. Never trust arbitrary `postMessage` events.

## Limitations and security notes

- Apps Script does not expose the visitor's client IP to this handler, so V1 rate limiting is per email address, not per IP.
- The deployed endpoint is public by design. Do not put secrets or private credentials in the portfolio JavaScript.
- Apps Script and Gmail have quotas and execution limits. This is suitable for a personal portfolio, not a high-volume transactional messaging service.
- A successful submission means the inquiry was stored. If the email notification fails, the sheet row remains available and its notification status is marked `FAILED`.
