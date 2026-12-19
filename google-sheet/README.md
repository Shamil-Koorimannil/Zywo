# Saving website forms to a Google Sheet

The quote form (Contact page) and the work form (Careers page) each add a row to a Google Sheet,
in separate tabs: **Sales** (quotes) and **HR** (careers). The email/WhatsApp still opens as before.

## Setup (once, about 5 minutes)

1. Sign in to the Google account that should own the data (for example hr.zywo.in@gmail.com).
2. Create a new Google Sheet, for example "Zywo website forms".
3. In the sheet: **Extensions > Apps Script**. Delete what is there, paste all of `Code.gs`, and save.
4. **Deploy > New deployment**. Click the gear next to "Select type" and pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone** (the website visitors are not signed in to Google)
5. Click **Deploy** and allow access when Google asks (it may warn "Google hasn't verified this app":
   choose Advanced > Go to project, since it is your own script).
6. Copy the **Web app URL** (it ends in `/exec`).
7. Put it in `src/data/contact.ts` as `sheetUrl = "https://script.google.com/macros/s/.../exec"`, rebuild and deploy.

The sheet must keep tabs named exactly **Sales** and **HR**, with Time in column A. Header wording can change; columns are filled in order.

## Changing the script later

After editing `Code.gs`, use **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**.
That keeps the same URL. "New deployment" would make a new URL that the site does not know about.

## Good to know

- The URL is public in the site's code, so anyone who finds it could post junk rows. That is the usual
  trade-off for a free setup; if spam shows up, change the deployment and update the URL.
- Rows are saved when the visitor presses send on the site, even if they then close their email app
  without sending.
