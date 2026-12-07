# Store customer reviews in a Google Sheet (5-minute setup)

Every review submitted on the website is saved as a row in your Google Sheet,
and every visitor sees all reviews. No server is needed.

## 1. Create the sheet
1. Open https://sheets.google.com and create a blank spreadsheet.
2. Name it, for example **Urbio Reviews**.

## 2. Add the script
1. In the sheet, click **Extensions → Apps Script**.
2. Delete the code that is there, and paste in **everything** from `Code.gs` (this folder).
3. Click the **Save** icon.

## 3. Publish it as a web app
1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**, then **Authorize access** and allow it with your Google account.
   (Google may show "Google hasn't verified this app": click **Advanced → Go to … (unsafe)**. It is your own script.)
5. Copy the **Web app URL**. It looks like
   `https://script.google.com/macros/s/AKfy..../exec`

## 4. Connect the website
Open `src/hooks/useReviews.js` and paste the URL here:

```js
export const REVIEWS_SHEET_URL = 'https://script.google.com/macros/s/AKfy..../exec';
```

Save. Reviews are now shared by everyone. A **Reviews** tab with column headings appears
in your sheet after the first review is submitted (or the first time the site loads them).

## Managing reviews
- **Hide a review:** type `no` in its **approved** cell. It disappears from the website within a minute.
- **Delete a review:** delete its row.
- **Edit a review:** change the cell. The website shows the new text.

## If you change Code.gs later
Use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**,
so the same URL keeps working.
