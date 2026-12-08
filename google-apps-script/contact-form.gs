/* The Library: contact form -> Google Sheet + email
   Paste this whole file into the Sheet's Extensions > Apps Script editor (replace what's there),
   then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
   Copy the Web app URL into FORM_ENDPOINTS.contact in assets/js/site.js. */

var SHEET_NAME = 'Contact';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Topic', 'Message', 'Sent to'];

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.Email || !d.Message) return json_({ success: false, message: 'Missing email or message.' });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([new Date(), d.Name, d.Email, d.Phone, d.Topic, d.Message, d.For].map(safe_));

    // Email the sheet owner; hitting Reply answers the sender.
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: d.Email,
      subject: d._subject || 'Website contact',
      body: 'Name: ' + d.Name + '\nEmail: ' + d.Email + '\nPhone: ' + d.Phone +
            '\nTopic: ' + d.Topic + '\n\n' + d.Message
    });

    return json_({ success: true });
  } catch (err) {
    return json_({ success: false, message: String(err) });
  }
}

/* Stops text like "=HYPERLINK(...)" from being run as a spreadsheet formula. */
function safe_(v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date) return v;
  v = String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
