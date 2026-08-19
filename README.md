# Sunday School — static website

This folder **is** the website. There is no server, no database, and no login.
You update the site by editing `content.js` and re-uploading the folder.

---

## Previewing it on your computer

Double-click `index.html`. It opens in your browser and works exactly as it will
once it's online.

After you edit `content.js`, press **Ctrl + Shift + R** in the browser to force a
refresh. (A plain refresh sometimes shows the old version.)

---

## What's in here

| File | What it is |
|---|---|
| **`content.js`** | **The only file you edit.** All words, dates, links, colors. |
| `index.html` | Home page |
| `k-1st.html`, `2nd-3rd.html`, `4th-5th.html`, `middle-school.html` | One page per class |
| `music.html`, `general.html` | The two announcement boards |
| `assets/css/style.css` | Your original stylesheet |
| `assets/js/site.js` | Draws the pages using `content.js`. Leave it alone. |

The `.html` files are nearly empty on purpose — they each just say *which* page
they are, then let `content.js` fill in the rest. That's why the menu and footer
only exist in one place instead of being copy-pasted into seven files.

---

## Everyday edits

Open `content.js` in any text editor (Notepad works; VS Code is nicer). It's
divided into five clearly-labelled sections with instructions at the top.

**To add a post**, find the `posts:` list, copy an existing `{ ... },` block,
paste it underneath, and change the words:

```js
{
  group:  "2nd-3rd",
  type:   "worksheet",
  title:  "Noah's Ark coloring page",
  body:   "Print this out and bring it to class!",
  link:   "https://docs.google.com/document/d/EXAMPLE/edit",
  date:   "2026-08-23",
  pinned: false,
},
```

**To delete a post**, delete the whole `{ ... },` block including the last comma.

Posts and announcements sort themselves **newest date first**, so you can paste a
new one anywhere in the list.

### Post types

| `type` | What it looks like |
|---|---|
| `"general"` | A plain card, no badge |
| `"announcement"` | 📢 Announcement badge |
| `"worksheet"` | 📄 "Open Worksheet" button — needs a `link` |
| `"memory_verse"` | 📘 Memory Verse badge |

### Pinning

`pinned: true` moves a post into the **Pinned** panel on the side of its class
page. Announcements come first in that panel, then everything else newest-first.

> Different from the old site: memory verses no longer pin themselves
> automatically, and pinning a new one no longer unpins the old one. You choose,
> with `pinned: true` / `pinned: false`.

### Text with more than one line

Swap the `"quote marks"` for `` `backticks` `` and just press Enter:

```js
body: `First line.
Second line.`,
```

---

## If the page comes up blank

You have a typo in `content.js` — almost always a missing comma, quote mark, or
curly brace. The page will say so. Press **F12**, click the **Console** tab, and
reload: it names the exact line number.

Undo your last change (Ctrl + Z) and the page comes back.

---

## Adding a new class

Two steps:

1. Add a block to the `groups:` list in `content.js`. The `slug` must have no
   spaces — for example `"high-school"`.
2. Make a copy of `middle-school.html`, rename it to match the slug
   (`high-school.html`), and open it. Change **both** places the old slug
   appears near the top:

   ```html
   <title>High School — Sunday School</title>
   ...
   <body data-page="group" data-group="high-school">
   ```

The menu, home page buttons, and colors all update by themselves.

---

## Putting it online — free

All three of these are free, and all three serve this folder as-is.

### Netlify Drop — easiest
1. Make a free account at <https://netlify.com>, then go to
   <https://app.netlify.com/drop>
2. Drag this `site` folder onto the page.
3. You get a live URL immediately.

To update later, open your site in Netlify and drag the folder on again — same
URL, no other steps.

### GitHub Pages — best if you want version history
1. Create a repository on GitHub and upload the **contents** of this folder to
   the root of it.
2. Repo → **Settings** → **Pages** → Source: *Deploy from a branch*, branch
   `main`, folder `/ (root)`.
3. A minute later it's live at `https://YOURNAME.github.io/REPO/`.

Updating = edit `content.js` on github.com (pencil icon) and click Commit. The
site rebuilds in about a minute — you can do this from a phone.

### Cloudflare Pages
Similar to GitHub Pages, connects to the same repo. Free, and lets you attach a
custom domain like `oursundayschool.org` at no cost.

**A custom domain is the one part that isn't free** — a `.org` or `.com` runs
roughly $10–15/year from Namecheap, Porkbun, or Cloudflare. The hosting stays
free either way.

---

## What was lost from the Django version

The old site let teachers log in and post through the website. That needs a
running server and a database, which is what made it hard to host for free.
Now you make the updates yourself in `content.js` — everything visitors see is
identical.

The old Django project is still in the parent folder untouched (`core/`,
`sundayschool/`, `manage.py`, `db.sqlite3`) in case you ever want it back.
Nothing outside this `site` folder needs to be uploaded.
