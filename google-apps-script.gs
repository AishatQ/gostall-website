/**
 * GOSTALL — Google Sheets Backend
 * ─────────────────────────────────────────────────────────────────────────
 * This single Apps Script powers THREE things for the Gostall site:
 *   1. Customer signups   (tab: "Signups")
 *   2. Product catalog    (tab: "Products")  — read by shop.html, written by admin.html
 *   3. Orders             (tab: "Orders")    — written after successful payment
 *
 * SETUP (one-time, ~5 minutes):
 *  1. Go to https://sheets.google.com and create a new blank spreadsheet.
 *     Name it "Gostall Database".
 *  2. Create three tabs (bottom of the sheet), named EXACTLY:
 *       Signups
 *       Products
 *       Orders
 *  3. In the "Signups" tab, add this header row (row 1):
 *       Timestamp | First Name | Last Name | Phone | Email | Source
 *  4. In the "Products" tab, add this header row (row 1):
 *       ID | Category | Name | Unit | Price | Emoji | Image URL | Active
 *  5. In the "Orders" tab, add this header row (row 1):
 *       Timestamp | Order Ref | Customer Email | Items JSON | Subtotal | Shopping Fee | Service Fee | Total | Address | Payment Status
 *  6. Open Extensions → Apps Script from the Sheet's menu bar.
 *  7. Delete any starter code there, and paste in THIS ENTIRE FILE.
 *  8. Click Deploy → New deployment.
 *       - Type: "Web app"
 *       - Execute as: "Me"
 *       - Who has access: "Anyone"
 *  9. Click Deploy. Authorize the permissions when prompted (it's your own script,
 *     this is safe).
 * 10. Copy the "Web app URL" you're given — looks like:
 *       https://script.google.com/macros/s/AKfycb..../exec
 * 11. Paste that URL into shop.html and admin.html wherever you see
 *       GOOGLE_SCRIPT_URL = 'PASTE_YOUR_URL_HERE'
 *
 * That's it — every signup, product edit, and order will now write straight
 * into your Sheet in real time.
 * ─────────────────────────────────────────────────────────────────────────
 */

function doGet(e) {
  const action = e.parameter.action;
  if (action === 'getProducts') return getProducts();
  return jsonResponse({ error: 'Unknown GET action' });
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const action = body.action;

  if (action === 'signup')      return saveSignup(body);
  if (action === 'saveProduct') return saveProduct(body);
  if (action === 'deleteProduct') return deleteProduct(body);
  if (action === 'saveOrder')   return saveOrder(body);

  return jsonResponse({ error: 'Unknown POST action' });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet(name) {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
}

// ── SIGNUPS ──────────────────────────────────────────────────────────────
function saveSignup(body) {
  const sheet = getSheet('Signups');
  sheet.appendRow([
    new Date(),
    body.firstName || '',
    body.lastName  || '',
    body.phone     || '',
    body.email     || '',
    body.source    || 'shop.html'
  ]);
  return jsonResponse({ success: true });
}

// ── PRODUCTS ─────────────────────────────────────────────────────────────
function getProducts() {
  const sheet = getSheet('Products');
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift(); // remove header row
  const products = rows
    .filter(r => r[0] !== '' && r[0] !== null) // skip blank rows
    .map(r => ({
      id:       r[0],
      cat:      r[1],
      name:     r[2],
      unit:     r[3],
      price:    Number(r[4]) || 0,
      emoji:    r[5] || '🛒',
      img:      r[6] || '',
      active:   r[7] === true || r[7] === 'TRUE' || r[7] === ''
    }))
    .filter(p => p.active);
  return jsonResponse({ products: products });
}

function saveProduct(body) {
  const sheet = getSheet('Products');
  const rows = sheet.getDataRange().getValues();
  const p = body.product;

  // Try to find existing row with this ID to update it; else append new row
  let targetRow = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === String(p.id)) { targetRow = i + 1; break; }
  }

  const rowData = [p.id, p.cat, p.name, p.unit, p.price, p.emoji, p.img, p.active !== false];

  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
  return jsonResponse({ success: true });
}

function deleteProduct(body) {
  const sheet = getSheet('Products');
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === String(body.id)) {
      sheet.deleteRow(i + 1);
      break;
    }
  }
  return jsonResponse({ success: true });
}

// ── ORDERS ───────────────────────────────────────────────────────────────
function saveOrder(body) {
  const sheet = getSheet('Orders');
  sheet.appendRow([
    new Date(),
    body.ref            || '',
    body.email          || '',
    JSON.stringify(body.items || []),
    body.subtotal       || 0,
    body.shoppingFee     || 0,
    body.serviceFee      || 0,
    body.total           || 0,
    body.address          || '',
    body.paymentStatus    || 'pending'
  ]);
  return jsonResponse({ success: true });
}
