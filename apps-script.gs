/**
 * Otto Ninja — Order intake script.
 *
 * HOW TO USE (see README.md Step 10 for the full walkthrough):
 * 1. Create a Google Sheet named "Otto Ninja Orders".
 * 2. In the sheet, go to Extensions > Apps Script.
 * 3. Delete the placeholder code and paste this file's contents in.
 * 4. Click Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL it gives you.
 * 6. Paste that URL into script.js as GOOGLE_SCRIPT_URL.
 */

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // Add header row once, if the sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Date", "Order ID", "Name", "Phone", "District",
      "Address", "Quantity", "Coupon", "Notes", "Status"
    ]);
  }

  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.date || new Date().toISOString(),
    data.orderId || "",
    data.name || "",
    data.phone || "",
    data.district || "",
    data.address || "",
    data.quantity || "",
    data.coupon || "",
    data.notes || "",
    data.status || "Pending"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
