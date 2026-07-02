<<<<<<< HEAD
# Otto Ninja — Phase 1 Landing Page

A live, order-taking landing page for Otto Ninja (kids' learning robot), built with
HTML + Tailwind CSS + vanilla JS, hosted free on GitHub Pages, with orders flowing
into a Google Sheet and Meta Pixel tracking your Facebook Ads.

---

## 1. What's in this folder

```
otto-ninja-landing/
├── index.html        ← the whole page (Tailwind CDN, no build step)
├── script.js          ← order form logic + Meta Pixel events
├── apps-script.gs      ← paste this into Google Apps Script (Step 6)
├── images/             ← put your real product photos here
├── videos/
├── icons/
└── README.md           ← this file
```

You do **not** need `style.css` — Tailwind is loaded from a CDN directly in
`index.html`, and all custom CSS lives in a `<style>` block at the top of that file.
This keeps Phase 1 simple. If you outgrow it later, we can move to a proper build step.

---

## 2. Install software on your laptop (one-time setup)

Install these, in this order:

1. **Google Chrome** — you probably have this already.
2. **Git** — https://git-scm.com/downloads → download for Windows → install with default options.
3. **Visual Studio Code** — https://code.visualstudio.com → install with default options.
4. **GitHub Desktop** (optional but recommended for you) — https://desktop.github.com

After installing Git, open VS Code, open a terminal inside it (`Terminal > New Terminal`), and confirm it worked:

```bash
git --version
```

You should see something like `git version 2.4x.x`.

### VS Code extensions

Open VS Code → click the Extensions icon (left sidebar, four squares) → search and install:

- **Live Server** (by Ritwick Dey) — lets you preview the site with auto-refresh
- **Prettier** — auto-formats your code
- **Auto Rename Tag**
- **Auto Close Tag**
- **Error Lens**

---

## 3. Open the project

1. Open VS Code.
2. `File > Open Folder` → select this `otto-ninja-landing` folder.
3. Right-click `index.html` in the file list → **"Open with Live Server"**.
4. Your browser opens the page at something like `http://127.0.0.1:5500`. Any edit you save now reloads instantly — this is how you'll preview your work while building.

---

## 4. Add your real content

Your real logo and product photos are already wired in (`images/logo-wordmark.png`,
`images/logo-icon.png`, `images/otto-front.png`, `images/otto-detail.png`), and the
copy/price already match what you gave me. What's still left as a placeholder:

| What | Where | Notes |
|---|---|---|
| Demo video | `index.html`, search for `VIDEO_ID` | Upload your video to YouTube (can be "Unlisted"), copy the video ID from the URL, paste it in. |
| Facebook Page link | `index.html`, footer, the "Facebook" link's `href="#"` | Paste your real Page URL. |
| WhatsApp link | `index.html`, footer, the "WhatsApp" link's `href="#"` | Use the format `https://wa.me/8801XXXXXXXXX` (your number, no spaces or +). |
| Meta Pixel ID | `index.html`, near the top, `fbq('init', 'YOUR_PIXEL_ID')` | See Step 11 below. |
| Google Sheets URL | `script.js`, `GOOGLE_SCRIPT_URL` | See Step 10 below — this is the most important one, orders won't save without it. |

If you want more product photos in a gallery later, just add files to `images/` and
reference them the same way the existing `<img>` tags do.

---

## 5. Step 10 — Connect the order form to Google Sheets

1. Go to **sheets.google.com** → create a new blank sheet → name it "Otto Ninja Orders".
2. In the sheet, click **Extensions > Apps Script**.
3. Delete everything in the editor, then open `apps-script.gs` (in this folder), copy all of it, and paste it in.
4. Click the disk icon (Save), name the project "Otto Ninja Backend".
5. Click **Deploy > New deployment**.
6. Click the gear icon next to "Select type" → choose **Web app**.
7. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
8. Click **Deploy**. The first time, Google will ask you to authorize — click through the warnings (it's your own script, this is normal for personal Apps Script projects).
9. Copy the **Web app URL** it gives you (ends in `/exec`).
10. Open `script.js` in VS Code, find this line near the top:
    ```js
    const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
    ```
    Replace the placeholder with your real URL.
11. Save, refresh Live Server, submit a test order on your page, then check your Google Sheet — a new row should appear within a few seconds.

Each order lands with a **Status** of "Pending". You can manually change it to
Confirmed / Packed / Shipped / Delivered as you process it.

---

## 6. Step 11 — Connect Meta Pixel (Facebook Ads tracking)

1. Go to **business.facebook.com/events_manager**.
2. Create a Pixel if you don't have one (Data Sources → Add → Web).
3. Copy your Pixel ID (a long number).
4. In `index.html`, near the top, find:
   ```js
   fbq('init', 'YOUR_PIXEL_ID');
   ```
   Replace `YOUR_PIXEL_ID` with your real ID.

The page already fires these events automatically, no extra work needed:
- **PageView** — every time someone loads the page
- **ViewContent** — when someone scrolls to the order form
- **Lead** and **Purchase** — when someone successfully submits an order

You can verify these are firing using the **Meta Pixel Helper** Chrome extension.

---

## 7. Step 12 — Publish live on GitHub Pages (free hosting)

### Create the GitHub repository

1. Go to **github.com** → sign in (create a free account if needed).
2. Click **+ > New repository**.
3. Name it `otto-ninja-landing`. Keep it **Public** (required for free GitHub Pages). Don't add a README (you already have one).
4. Click **Create repository**.

### Push your code from VS Code

Open the terminal in VS Code, inside your project folder, and run:

```bash
git init
git add .
git commit -m "Phase 1: Otto Ninja landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/otto-ninja-landing.git
git push -u origin main
```

(Replace `YOUR-USERNAME` with your actual GitHub username. It will ask you to log in the first time — a browser window will pop up to authenticate.)

### Turn on GitHub Pages

1. On your repository's GitHub page, click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under "Build and deployment" → Source: **Deploy from a branch**.
4. Branch: **main**, folder: **/(root)**. Click **Save**.
5. Wait about 1 minute, refresh the page — GitHub shows you the live URL, something like:
   ```
   https://YOUR-USERNAME.github.io/otto-ninja-landing/
   ```

That URL is your live website. Put it in your Facebook Ads.

---

## 8. Your day-to-day workflow after this

Whenever you want to change anything (fix a typo, swap a photo, update a price):

```
1. Edit files in VS Code
2. Preview with Live Server to check it looks right
3. In the terminal:
   git add .
   git commit -m "describe what you changed"
   git push
4. Wait ~30–60 seconds — your live site updates automatically
```

You never need to touch GitHub Pages settings again after the first setup.

---

## 9. Quick troubleshooting

- **Orders aren't showing in Google Sheets** → double check `GOOGLE_SCRIPT_URL` in `script.js` has no typos and ends in `/exec`, and that you set "Who has access: Anyone" when deploying.
- **Meta Pixel not firing** → install the "Meta Pixel Helper" Chrome extension, visit your live site, check it shows a green check.
- **Site shows old content after pushing** → hard refresh with `Ctrl + Shift + R`, GitHub Pages can take a minute to update.
- **Images not showing** → confirm the file names in `images/` exactly match what's referenced in `index.html` (case-sensitive).

---

## What's next (Phase 2 ideas, not needed now)

- Custom domain instead of `github.io`
- Order status dashboard
- Discount coupon logic
- Multiple product pages
- SMS/WhatsApp order confirmation
=======
# rwbd_landing_page
>>>>>>> d13edd699a213e9538bbc3eb7cd59c2b1f387825
