# Rai Cement website (Next.js)

The Rai Cement site rebuilt in Next.js (App Router) for **raicement.online**, with a floating
**WhatsApp** button and a **Call** button on every page. It is meant to go on GitHub and Vercel.

Pages: Home, About, Products, Commercial, Articles, Projects, Environment, Contact
(the old `/product-2` address redirects to `/products`).

---

## Run it on your computer (Windows)

1. **Check Node.js.** Open *Command Prompt* and type:

   ```
   node -v
   ```

   You need **v20.9 or newer** (v22 or v24 is fine). If it is older, or the command is not found,
   install the current LTS version from https://nodejs.org and open a new Command Prompt.

2. **Open the project folder in Command Prompt.** Unzip the download, open the `raicement-site`
   folder in File Explorer, click the address bar, type `cmd` and press Enter.

3. **Install (first time only, 1-3 minutes, needs internet):**

   ```
   npm install
   ```

4. **Start it:**

   ```
   npm run dev
   ```

5. **Open http://localhost:3000** in Chrome. When you save a file, the page refreshes by itself.

6. **Stop it** with `Ctrl + C` in the Command Prompt window.

### Look at it on a phone screen
In Chrome press `F12`, then `Ctrl + Shift + M` (device toolbar) and pick a phone.
Try the hamburger menu and the green WhatsApp and blue call buttons in the bottom-right corner.

### If something goes wrong
- *"running scripts is disabled"* in PowerShell: use **Command Prompt** (`cmd`) instead.
- *Port 3000 is busy:* run `npm run dev -- -p 3001` and open http://localhost:3001.
- *Strange errors after changing Node versions:* delete the `node_modules` and `.next` folders and run `npm install` again.
- To test the production version: `npm run build`, then `npm start`.

---

## Pictures (do this once, before you push to GitHub)

The site no longer loads pictures from the old site. It expects them in `public/images`, in the same
year/month folders they had before (for example `public/images/2022/02/carpark-1024x683.jpg`).
Until they are there, the pages show broken pictures.

While the old site is still online, copy them all with one command, typing that site's address:

```
npm run images -- https://address-of-the-old-site
```

It reads the list from `lib/images.js`, skips files that are already there, and lists any it could not
get. Then upload the `public/images` folder to GitHub together with everything else.

## Contact details

Open **`lib/site.js`**. These values feed the floating buttons, the Contact page and the footer:

| Setting | Now |
|---|---|
| `phones` | `+254 100 987 187`. One number; the floating Call button dials the first entry. |
| `whatsappNumber` | `254100987187`, worked out from the same number (digits only, no `+`). |
| `whatsappMessage` | "Hello Rai Cement, I'd like to enquire about your cement." (the first message a customer sends) |
| email | Left out for now, while the new address is being set up. |

To bring the email back: add an `email` field to `lib/site.js`, an `Email:` line to the footer
(`components/Footer.jsx`) and an Email card to the Contact page (`app/contact/page.jsx`).

## Left out or different on purpose

- **Certifications** block on Products: left out. The dates in the certificate file names on the old page end in 2023.
- **Footer:** "Careeres" and "Legal" removed (they led nowhere); "About Us" and "Contact Us" now link to real pages;
  the phone number is a tap-to-call link; the email line is gone for now.
- **Contact page** is new (the old one was template text with a New York address). The map on it is a placeholder for Awasi, Kenya.
- **Floating buttons:** a WhatsApp-logo button and a plain Call button, instead of the single chat bubble with a panel.
- **Articles** is new (the old site had none). Its banner and two of the article photos are in `public/images/articles`; the others reuse pictures from the old site.
- The old site also had `/csr/` and `/logistics/` pages that were not linked from the menu. They are not included.
- Wording is copied as it was on the old site, spelling slips included, so you can compare page by page.
- Page heads (`lib/seo.js`): every page has its own canonical link and share picture on raicement.online.
- Product names on Products use a plain Times-style font, as on the old site.

## Articles and updating the site

The Articles page lists every file in `content/articles` (one text file per article, newest first), and each article has its own page. The three newest also show in "Latest Articles & News" at the end of the home page.
**`UPDATING.md`** explains how to add an article, change other things and publish changes.

## Where things are

```
app/            pages (page.jsx = Home, about/, products/, ...), layout.jsx, globals.css (all styling)
components/     Header, Footer, ContactWidget (WhatsApp + Call buttons), FactsBand, Counter, CtaBand, PageHero
lib/site.js     domain, phone number, WhatsApp number and message, menu
lib/images.js   every picture address
lib/seo.js      the head tags each page uses
lib/articles.js reads the article files
components/ArticleCard.jsx, LatestArticles.jsx   the article cards and the home page section
content/articles/ the articles, one text file each (_template.md is the blank form)
UPDATING.md     how to add articles and publish changes
scripts/        download-images.mjs (the one-off picture copy)
next.config.mjs the /product-2 -> /products redirect
```

## Put it online

1. Create a GitHub repository and upload this folder (the `.gitignore` already keeps `node_modules` out).
   Make sure `public/images` is included.
2. On vercel.com choose **Add New > Project**, pick the repository and press **Deploy**. No settings are needed.
3. Add `raicement.online` under the project's *Domains*.
