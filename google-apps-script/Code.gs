/**
 * Ruwini & Denuwan — RSVP + Wishes → Google Sheets
 *
 * SETUP
 * 1. Open the Google Sheet → Extensions → Apps Script.
 * 2. Replace everything in Code.gs with this file and click Save.
 * 3. Select the `setup` function in the toolbar and click Run once (approve the permissions).
 *    This creates the "RSVP" and "Wishes" tabs with their headers.
 * 4. Deploy → New deployment → type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy and copy the Web app URL (ends in /exec).
 * 5. Paste that URL into `sheetsUrl` in app/data.ts.
 *
 * After editing this script later, use Deploy → Manage deployments → Edit → Version: New version,
 * so the same /exec URL keeps working.
 */

var SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Name", "Invited As", "Attending", "Guests"],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Name", "Wish"],
  },
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var config = SHEETS[data.type];
    if (!config) throw new Error("Unknown entry type: " + data.type);

    var sheet = getSheet_(config);
    var row;
    if (data.type === "rsvp") {
      var attending = data.attending === true;
      row = [
        new Date(),
        clean_(data.name),
        clean_(data.invitedAs),
        attending ? "Yes" : "No",
        attending ? Math.max(1, Math.min(20, Number(data.guests) || 1)) : 0,
      ];
    } else {
      row = [new Date(), clean_(data.name), clean_(data.message)];
    }
    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the /exec URL in a browser shows this — handy to check the deployment works. */
function doGet() {
  return json_({ ok: true, message: "Wedding RSVP endpoint is running." });
}

/** Run once from the editor to create both tabs with headers. */
function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getSheet_(SHEETS[key]);
  });
}

/** Returns the tab for this entry type, creating it and its header row if missing. */
function getSheet_(config) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  if (sheet.getLastRow() === 0) {
    var width = config.headers.length;
    sheet.appendRow(config.headers);
    sheet
      .getRange(1, 1, 1, width)
      .setFontWeight("bold")
      .setBackground("#4A6151")
      .setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat("yyyy-mm-dd hh:mm");
    if (config.name === "Wishes") sheet.setColumnWidth(3, 480);
    sheet.autoResizeColumns(1, width - (config.name === "Wishes" ? 1 : 0));
  }
  return sheet;
}

/** Trims, limits length and stops text being read as a spreadsheet formula. */
function clean_(value) {
  var text = String(value == null ? "" : value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
