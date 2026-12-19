# Nanda Poddar: research website

A fast, modern academic website with 13 tabs: Home, About, Research, Publications, Group, Gallery, Videos, News, Talks, Teaching, Service, CV and Contact. It has live flow animations, a searchable publication list, a photo gallery with a full-screen viewer, a group page for students, and a news and announcements board.

Everything you see on the site comes from **one file**: `assets/js/content.js`. To update the site you edit that file and upload photos. You never need to touch the HTML.

---

## 1. Put the site online with GitHub Pages (about 10 minutes, free)

1. Sign in at <https://github.com> (create a free account if you need one). Choose your username carefully, because it becomes your web address.
2. Click **New repository**. Name it exactly `YOUR-USERNAME.github.io` (for example `nandapoddar.github.io`), set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Unzip the website folder on your computer, open it, select **everything inside it** (the `.html` files and the `assets` and `files` folders) and drag it all into the browser window. Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, branch **main**, folder **/ (root)**, and click **Save**.
5. Wait one or two minutes, then open `https://YOUR-USERNAME.github.io`. Your site is live.

To use your own domain later (for example `nandapoddar.com`), buy the domain, add it under **Settings → Pages → Custom domain**, and follow GitHub's instructions for the DNS records.

---

## 2. How to update the site

Open `assets/js/content.js` on GitHub, click the pencil icon (**Edit this file**), make the change, and click **Commit changes**. The live site updates in about a minute.

Photos go in folders. On GitHub, open the folder (for example `assets/img/gallery`), click **Add file → Upload files**, drag the photo in and commit.

**Photo tips.** Use JPG or PNG, about 1600 pixels wide and under 500 KB. Name files with lowercase letters, digits and hyphens only, without spaces, for example `oxford-2025-seminar.jpg`.

### Add photos to the gallery

The gallery has one album per place, such as Galway, Oxford or Chennai. Upload your photos into a folder for the place, for example `assets/img/gallery/oxford/`. Then list them under that place's `photos` in `content.js`:

```js
{ place: "Oxford, UK", when: "2025", text: "University of Oxford", photos: [
  { src: "assets/img/gallery/oxford/oxford-01.jpg", caption: "The Mathematical Institute" },
  { src: "assets/img/gallery/oxford/oxford-02.jpg", caption: "Walking along the river" }
] },
```

A place with photos gets its own photo wall, with a full-screen viewer that you can move through using the arrow keys. Add `home: true` to a photo to show it in the strip on the home page (up to five), and `link: "https://..."` to make its caption a link. A place without photos shows as a small card under "More places".

### Add photos that do not belong to one place

For conferences, seminars, group meetings, awards and other academic or research moments, use the folder `assets/img/gallery/moments/`. Upload the photos there, then list them under the album **Academic and research moments** in `content.js`. Each photo can carry its own place and date:

```js
{ src: "assets/img/gallery/moments/raam-2026.jpg", caption: "Chairing the minisymposium at RAAM 2026", where: "IIT Hyderabad", date: "July 2026" },
```

This album stays hidden until it has at least one photo, then appears in the gallery like the others. To add a new place, copy a whole place entry and change the text.

### Add a Ph.D. student or a photo of a student

Upload the photo to `assets/img/people/`, then fill in their entry under `group.phd`:

```js
{ name: "Ankita Biswas", role: "Ph.D. scholar under my supervision", topic: "Write the thesis topic here", since: "Write the start year here", photo: "assets/img/people/ankita-biswas.jpg", link: "" },
```

`link` can hold a Google Scholar or personal page, and the name becomes a link. Until a photo is added, the card shows the student's initials. To add more students, copy a whole line between `{ }` and keep the comma between entries.

### Add undergraduate students' photos or a new project

Each project under `group.ug` has a title and its students. To add a photo, upload it to `assets/img/people/` and fill in `photo`:

```js
{ project: "Life in Motion: Exploring the Dynamics of Cells and Microswimmers in Flows", topic: "", students: [ { name: "Pranjal Biswas", photo: "assets/img/people/pranjal-biswas.jpg" }, { name: "K. P. Madhu Bala", photo: "" } ] },
```

Former students can be moved to `alumni` in the same form as a Ph.D. student. An Alumni section then appears by itself.

### Add news or an announcement

Add a line at the **top** of `news`:

```js
{ date: "Jan 2027", tag: "Paper", text: "Our paper on ... has been accepted in the Journal of Fluid Mechanics." },
```

Tags with their own colours are `Paper`, `Talk` and `Visit`. You can also use `Appointment`, `Award`, `Event`, `Teaching` or `Group`. The home page always shows the five newest items.

Advertisements, such as Ph.D. openings, go in `announcements` and appear on the Home, News, Group and Contact pages.

### Add a publication

Add the paper at the **top** of `publications.journals` once it is accepted, with its year, volume and DOI. Numbering ([J28] …) updates by itself. Write `N. Poddar†` when you are the corresponding author. Manuscripts under review are not shown on the site; they are kept inside a comment in `content.js`, so you can move one into `journals` when it is accepted.

### Add a video

Use YouTube for talks and longer films, then add to `videos`:

```js
{ title: "Invited seminar, University of Manchester", youtube: "dQw4w9WgXcQ", date: "Jun 2025", text: "A dual framework for solute transport in oscillatory flow" },
```

The `youtube` value is the code after `watch?v=` in the video's address.

For a short simulation clip under 50 MB, upload the MP4 to `assets/videos/` and add:

```js
{ title: "Gyrotactic swimmers in vertical shear", file: "assets/videos/swimmers.mp4", poster: "", date: "2026", text: "Simulation from the JFM paper" },
```

### Add or replace the CV

The CV tab is ready, but no PDF is attached yet, so it shows an "Updated CV coming soon" note with a button to request it by email.

When the CV is ready:

1. Upload it into the `files` folder as `Nanda_Poddar_CV.pdf` (on GitHub, choose **Add file → Upload files**, open the `files` folder first, or type `files/` in front of the name when creating it).
2. In `assets/js/content.js`, near the top, change `cv: "",` to `cv: "files/Nanda_Poddar_CV.pdf",`.

The download buttons then appear by themselves. To replace it later, upload the new PDF with the same name.

---

## 3. Check the site on your own computer

Double-click `index.html` to open it in your browser. Everything works offline except the web fonts.

## 4. Folder map

```
index.html … contact.html     one small file per tab (no need to edit)
assets/js/content.js          ALL text, lists, photos and links  ← edit this
assets/js/main.js             builds the pages from content.js
assets/js/sims.js             the live flow animations
assets/css/style.css          colours, fonts and layout
assets/img/people/            portraits of you and your students
assets/img/gallery/           gallery photos
assets/videos/                short MP4 clips
files/                        put the CV PDF here when it is ready
```

The colours live at the top of `style.css`: `--deep` (the dark water blue), `--dyeFill` (the pink accent) and `--aqua`.
