/**
 * Rajat's Contact API V1.0
 * Google Apps Script Web App backend for a static portfolio contact form.
 *
 * Configure Script Properties before deployment:
 *   SPREADSHEET_ID = Google Sheets spreadsheet ID
 *   OWNER_EMAIL    = inbox that receives contact notifications
 *   SHEET_NAME     = ContactSubmissions (optional)
 */

const API_VERSION = "1.0.0";
const HEADERS = [
  "submission_id",
  "submitted_at",
  "name",
  "email",
  "subject",
  "message",
  "source",
  "notification_status"
];

function doGet() {
  return htmlResponse_({
    ok: true,
    service: "Rajat Contact API",
    version: API_VERSION,
    status: "online"
  });
}

function doPost(e) {
  try {
    const data = (e && e.parameter) ? e.parameter : {};

    // Honeypot: silently accept automated submissions without storing or emailing.
    if (String(data._gotcha || "").trim()) {
      return htmlResponse_({ ok: true, message: "Submission received." });
    }

    const submission = validateSubmission_(data);
    const config = getConfig_();

    enforceRateLimit_(submission.email);

    const id = Utilities.getUuid();
    const submittedAt = new Date();
    const sheet = getSubmissionSheet_(config);
    const row = [
      id,
      submittedAt,
      submission.name,
      submission.email,
      submission.subject,
      submission.message,
      "portfolio",
      "PENDING"
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    let rowNumber;
    try {
      sheet.appendRow(row);
      rowNumber = sheet.getLastRow();
    } finally {
      lock.releaseLock();
    }

    let notificationSent = false;
    let notificationError = "";

    try {
      sendOwnerNotification_(config.ownerEmail, submission, id, submittedAt);
      notificationSent = true;
      sheet.getRange(rowNumber, 8).setValue("SENT");
    } catch (mailError) {
      notificationError = String(mailError && mailError.message ? mailError.message : mailError);
      sheet.getRange(rowNumber, 8).setValue("FAILED");
      console.error("Contact notification failed: " + notificationError);
    }

    return htmlResponse_({
      ok: true,
      message: "Your message has been received.",
      submissionId: id,
      notificationSent: notificationSent
    });
  } catch (error) {
    console.error(error);
    return htmlResponse_({
      ok: false,
      message: safeErrorMessage_(error)
    });
  }
}

function getConfig_() {
  const props = PropertiesService.getScriptProperties();
  const spreadsheetId = props.getProperty("SPREADSHEET_ID");
  const ownerEmail = props.getProperty("OWNER_EMAIL");
  const sheetName = props.getProperty("SHEET_NAME") || "ContactSubmissions";

  if (!spreadsheetId || !ownerEmail) {
    throw new Error("Contact API is not configured. Please contact the site owner.");
  }
  if (!isValidEmail_(ownerEmail)) {
    throw new Error("The notification email configuration is invalid.");
  }

  return { spreadsheetId: spreadsheetId, ownerEmail: ownerEmail, sheetName: sheetName };
}

function validateSubmission_(data) {
  const name = cleanText_(data.name, 80);
  const email = cleanText_(data.email, 254).toLowerCase();
  const subject = cleanText_(data.subject, 120);
  const message = cleanText_(data.message, 5000);

  if (name.length < 2) throw new Error("Please enter a name with at least 2 characters.");
  if (!isValidEmail_(email)) throw new Error("Please enter a valid email address.");
  if (!subject) throw new Error("Please select a topic.");
  if (message.length < 10) throw new Error("Please enter a message with at least 10 characters.");

  return { name: name, email: email, subject: subject, message: message };
}

function cleanText_(value, maxLength) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || ""));
}

function enforceRateLimit_(email) {
  // V1 limit: up to 3 submissions per normalized email in a 10-minute window.
  const cache = CacheService.getScriptCache();
  const key = "contact_rate_" + Utilities.base64EncodeWebSafe(email).replace(/=+$/g, "");
  const current = Number(cache.get(key) || 0);

  if (current >= 3) {
    throw new Error("Too many messages from this email. Please try again in 10 minutes.");
  }
  cache.put(key, String(current + 1), 600);
}

function getSubmissionSheet_(config) {
  const spreadsheet = SpreadsheetApp.openById(config.spreadsheetId);
  let sheet = spreadsheet.getSheetByName(config.sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(config.sheetName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendOwnerNotification_(ownerEmail, submission, id, submittedAt) {
  const subject = "[Portfolio Contact] " + submission.subject;
  const plainBody = [
    "New message from your portfolio contact form.",
    "",
    "Name: " + submission.name,
    "Email: " + submission.email,
    "Topic: " + submission.subject,
    "Submitted: " + submittedAt.toISOString(),
    "Submission ID: " + id,
    "",
    "Message:",
    submission.message
  ].join("\n");

  const htmlBody = [
    "<h2>New portfolio inquiry</h2>",
    "<p><b>Name:</b> " + escapeHtml_(submission.name) + "</p>",
    "<p><b>Email:</b> " + escapeHtml_(submission.email) + "</p>",
    "<p><b>Topic:</b> " + escapeHtml_(submission.subject) + "</p>",
    "<p><b>Submitted:</b> " + escapeHtml_(submittedAt.toISOString()) + "</p>",
    "<p><b>Submission ID:</b> " + escapeHtml_(id) + "</p>",
    "<hr>",
    "<p><b>Message</b></p>",
    "<p>" + escapeHtml_(submission.message).replace(/\n/g, "<br>") + "</p>"
  ].join("");

  MailApp.sendEmail({
    to: ownerEmail,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    replyTo: submission.email,
    name: "Rajat Patel Portfolio"
  });
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeErrorMessage_(error) {
  const message = String(error && error.message ? error.message : "");
  if (message.indexOf("Too many messages") === 0) return message;
  if (message.indexOf("Please ") === 0) return message;
  return "We couldn't send your message right now. Please try again later.";
}

/**
 * The static GitHub Pages site submits a normal HTML form to a hidden iframe.
 * This avoids exposing credentials and avoids browser CORS/preflight problems
 * common with cross-origin Apps Script fetch requests.
 */
function htmlResponse_(payload) {
  const safePayload = JSON.stringify(payload).replace(/</g, "\\u003c");
  const html = [
    "<!doctype html><html><head><meta charset='utf-8'></head><body>",
    "<script>",
    "var result = " + safePayload + ";",
    "if (window.top) window.top.postMessage({ type: 'RAJAT_CONTACT_API', payload: result }, '*');",
    "document.body.textContent = result.ok ? 'Submission received.' : result.message;",
    "</script>",
    "</body></html>"
  ].join("");

  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
