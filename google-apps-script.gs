// Google Apps Script: paste into a new Apps Script project.
// Replace SPREADSHEET_ID and recipient email as required.
const SPREADSHEET_ID = "PASTE_GOOGLE_SHEET_ID";
const EMAIL_TO = "katheekshiva298@gmail.com";
function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();
  if (!name || !email || !message) throw new Error("Missing fields");
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(["Timestamp", "Name", "Email", "Message"]);
  sheet.appendRow([new Date(), name, email, message]);
  MailApp.sendEmail({
    to: EMAIL_TO,
    subject: "Portfolio contact: " + name,
    body: "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
  });
  return ContentService.createTextOutput("OK");
}
