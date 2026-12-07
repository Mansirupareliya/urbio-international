/**
 * Urbio International – customer reviews stored in this Google Sheet.
 * Paste this whole file into Extensions → Apps Script, then Deploy → New deployment → Web app.
 * (Full steps: README.md in this folder.)
 *
 * Columns: id | date | rating | product | name | place | title | text | approved
 * To hide a review from the website, type  no  in its "approved" cell.
 */
const SHEET_NAME = 'Reviews';
const HEADERS = ['id', 'date', 'rating', 'product', 'name', 'place', 'title', 'text', 'approved'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/** Visitors' browsers read the reviews here (newest first). */
function doGet() {
  const rows = getSheet_().getDataRange().getDisplayValues();
  const head = rows.shift() || HEADERS;
  const col = (name) => head.indexOf(name);
  const reviews = rows
    .filter((r) => r[col('id')] && String(r[col('approved')]).trim().toLowerCase() !== 'no')
    .map((r) => ({
      id: r[col('id')],
      date: r[col('date')],
      rating: Number(r[col('rating')]) || 0,
      product: r[col('product')],
      name: r[col('name')],
      place: r[col('place')],
      title: r[col('title')],
      text: r[col('text')],
    }))
    .filter((r) => r.rating >= 1 && r.rating <= 5)
    .reverse();
  return json_({ reviews: reviews });
}

/** The website's review form saves here. */
function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ error: 'Invalid request.' });
  }

  const rating = Number(body.rating);
  if (!(rating >= 1 && rating <= 5 && Math.floor(rating) === rating)) return json_({ error: 'Please choose a star rating from 1 to 5.' });
  const name = clean_(body.name, 40);
  if (!name) return json_({ error: 'Please add your name.' });
  const text = clean_(body.text, 600);
  if (text.length < 10) return json_({ error: 'Please write at least 10 characters.' });

  const review = {
    id: Utilities.getUuid(),
    date: Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd'),
    rating: rating,
    product: clean_(body.product, 60) || 'Urbio product',
    name: name,
    place: clean_(body.place, 40),
    title: clean_(body.title, 70),
    text: text,
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    // the leading ' keeps every value as plain text (no formulas, no date conversion)
    getSheet_().appendRow([
      review.id,
      "'" + review.date,
      review.rating,
      "'" + review.product,
      "'" + review.name,
      "'" + review.place,
      "'" + review.title,
      "'" + review.text,
      'yes',
    ]);
  } finally {
    lock.releaseLock();
  }
  return json_({ review: review });
}
