# Updating the live site

## How it works

The site's files live in your GitHub repository, and Vercel watches that repository. Every time you push a change to the `main` branch, Vercel rebuilds the site and publishes it, usually within a minute or two. (This needs the repository to be connected to Vercel, as described at the end of `README.md`.)

So the routine is always the same: **change a file, check it on your computer, push, check the live site.**

## The everyday routine

1. Open PowerShell in the project folder (the one that contains `package.json`). In File Explorer, open the folder, click the address bar, type `powershell` and press Enter.
2. Check your change on your computer (recommended). The first time after receiving new files, run `npm install` once. Then:

   ```
   npm run dev
   ```

   Open http://localhost:3000. Stop it with `Ctrl + C` when you are done.
3. Send the change live:

   ```
   git add .
   git commit -m "Short description of the change"
   git push
   ```

4. Open vercel.com, go to your project and click **Deployments**. It shows *Building*, then *Ready*. Open the site and refresh with `Ctrl + F5`.

If `git push` asks you to sign in, use the GitHub account that owns the repository.

## Add a new article

1. **Photo.** Save a landscape photo into `public/images/articles/`. A JPG about 1200 pixels wide and under about 300 KB is ideal. Use lowercase letters, numbers and hyphens in the file name, with no spaces.
2. **File.** In `content/articles`, copy `_template.md` and rename the copy, for example `choosing-sand-for-concrete.md`. Use lowercase letters, numbers and hyphens only. The file name becomes the web address: `/articles/choosing-sand-for-concrete`.
3. **Header.** Open the new file in Notepad and fill in the header at the top. Keep the two `---` lines.

   ```
   ---
   title: Choosing Sand for Concrete
   date: 2026-12-10
   summary: One or two sentences, shown on the article card and in Google results.
   image: /images/articles/choosing-sand.jpg
   imageAlt: A short description of the photo
   order: 1
   ---
   ```

4. **Text.** Write the article under the header. Leave a blank line between paragraphs. Use `## Heading` for a section heading, `- ` at the start of a line for a bullet, `**bold**` for bold text, and `[link text](/contact)` for a link. The file `_template.md` shows a table too.
5. Save the file with UTF-8 encoding (Notepad's default). Check it on your computer, then push (the routine above). If the new article shows on the Articles page but its own page says "not found" in the preview, stop the preview with `Ctrl + C` and run `npm run dev` again. The live site is not affected, because Vercel rebuilds everything on each push.

The article appears on the Articles page by itself, newest date first. If it is one of the three newest, it also shows in **Latest Articles & News** at the end of the home page. To show more or fewer there, change the number `SHOWN` in `components/LatestArticles.jsx`. Articles with the same date follow their `order` number, lowest first. It is also added to the sitemap automatically.

To change an article, edit its file and push. To remove one, delete its file and push.

If Vercel shows a red *Error* after you add an article, open the failed deployment and read the build log. The message names the file and what is missing, for example `my-article.md: the header is missing "summary"`.

## The sitemap

You never have to make or edit the sitemap. It is built automatically, from the pages and the article files, every time the site is published, so a new article is added to it by itself. Its address is `https://raicement.online/sitemap.xml`. To help Google find the new domain quickly, add the site in Google Search Console once and submit that address.

## Change other things

| To change | Open |
| --- | --- |
| Phone number, WhatsApp number or the first WhatsApp message | `lib/site.js` |
| The menu | `lib/site.js` (the `nav` list) |
| Words on a page | `app/<page>/page.jsx` (Home is `app/page.jsx`) |
| The footer | `components/Footer.jsx` |
| Colours, fonts, spacing | `app/globals.css` |
| Page photos | put the file in `public/images`, then point to it in `lib/images.js` |

When you edit words in a page file, change only the text between the tags and leave anything inside `{ }` or `< >` alone. The email address is still to be added: the steps are in a note inside `lib/site.js`.

## Without a terminal (on github.com)

- **Edit a file:** open the repository on github.com, open the file, click the pencil icon, make the change and click **Commit changes**. Vercel publishes it by itself.
- **Add an article:** create the `.md` file on your computer first, then open `content/articles` on github.com, click **Add file**, then **Upload files**, and commit. Upload the photo to `public/images/articles` the same way.

Changes made on github.com are not on your computer until you run `git pull`. Do that before you next work on your computer.

## If something goes wrong

- **The live site looks wrong after a push.** The quickest fix is in Vercel: open **Deployments**, find the last deployment that was fine, open its menu and promote or roll back to it (the wording may differ slightly). Then fix the file and push again.
- **Undo with Git instead.** Run `git revert HEAD`, then `git push`. This adds a new change that cancels the last one.
- **The build failed.** Open the failed deployment in Vercel and read the last lines of the build log. The usual causes are a mistake in an article header or a broken `{ }` or `< >` in a page file.
- **A change does not show.** Wait until Vercel says *Ready*, then refresh with `Ctrl + F5`. Run `git status` to check that everything was pushed.
- **A photo is missing on the live site but fine on your computer.** Windows ignores capital letters in file names, but Vercel does not. `Photo.JPG` and `photo.jpg` are different files there, so the name in the article header must match the file exactly.
