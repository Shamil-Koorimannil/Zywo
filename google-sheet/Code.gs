/**
 * Zywo website forms -> Google Sheet "Zywo website".
 * Paste this into Extensions > Apps Script of the sheet, then deploy as a web app (see README.md).
 *
 * Tab "Sales" (quote form):  Time | Name | Business | Services | Notes | Sent by (Email or WhatsApp)
 * Tab "HR" (careers form):   Time | Name | I make | Portfolio | Proudest piece
 * Values are written by column position, so the header wording in the sheet can be changed freely.
 */
const COLUMNS = {
  Sales: ["Name", "Business", "Services", "Notes", "Sent by"],
  HR: ["Name", "I make", "Portfolio", "Proudest piece"],
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const fields = COLUMNS[data.tab];
    if (!fields) return reply({ ok: false, error: "Unknown tab" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(data.tab);
    if (!sheet) return reply({ ok: false, error: "Missing tab " + data.tab });

    // First empty row under the header, judged by column A (Time), so rows land inside the table.
    const times = sheet.getRange("A:A").getValues();
    let row = 1;
    for (let i = times.length - 1; i >= 0; i--) {
      if (times[i][0] !== "") { row = i + 1; break; }
    }
    const values = [new Date()].concat(fields.map((f) => clean(data[f])));
    sheet.getRange(row + 1, 1, 1, values.length).setValues([values]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Plain text only, capped, and never read as a formula. */
function clean(value) {
  const text = String(value == null ? "" : value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
