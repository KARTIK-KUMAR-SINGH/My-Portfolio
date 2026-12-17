# Kartik Kumar Singh – Portfolio

My personal portfolio: projects, achievements, experience and contact.
Built with Next.js, Tailwind CSS and Magic UI, based on the open-source
[portfolio template by Dillion Verma](https://github.com/dillionverma/portfolio) (MIT licence).

---

## 1. Edit your content

Everything on the site comes from **one file**: `src/data/resume.tsx`.
Change text there, save, and the site updates.

**Add your photo**
1. Save a square photo as `me.jpg`.
2. Put it in the `public` folder.
   (Until you do, the site shows your initials "KS".)
   The name must be exactly `me.jpg`, all small letters. The photo shows in the top terminal box and large in the About section.

**Add project photos (strongly recommended)**
1. Put photos in `public/projects/`, e.g. `public/projects/smart-cctv.jpg`.
2. In `resume.tsx`, change that project's `image` line to
   `image: "/projects/smart-cctv.jpg"`.
3. For a short demo clip, use `video: "/projects/smart-cctv.mp4"` instead
   (keep it under ~5 MB, muted, a few seconds long).

**Add GitHub / demo links to a project**
Fill in `href` and add to `links`, copying the Mango project as an example.

---

## 2. Run it on your laptop (optional, to preview)

You need **Node.js 20 or newer**: download the LTS version from https://nodejs.org
(install it on your D drive if C is full).

```bash
npm install        # first time only
npm run dev        # then open http://localhost:3000
```

Press `Ctrl + C` to stop. To check the final version: `npm run build`
(the finished site goes into the `out` folder).

---

## 3. Put the code on GitHub

1. Go to https://github.com/new
2. Repository name:
   - For **Netlify**: anything, e.g. `portfolio`
   - For **GitHub Pages**: exactly `kartik-kumar-singh.github.io`
3. Keep it **Public**, and don't add a README. Click **Create repository**.
4. In this folder, open a terminal and run:

```bash
git init
git add .
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/KARTIK-KUMAR-SINGH/<repo-name>.git
git push -u origin main
```

(No git? Install it from https://git-scm.com. Or, on the new repo page, click
"uploading an existing file" and drag in every file and folder **except**
`node_modules`, `.next` and `out`.)

---

## 4A. Host on Netlify (easiest, recommended)

**Option 1: replace your old site and keep the same link**
1. Log in at https://app.netlify.com and open your old site
   (`kartik-kumar-singh-portfolio`).
2. Go to **Site configuration → Build & deploy → Link repository**
   (or **Link site to Git**), choose GitHub, and pick your new repo.
3. Netlify reads `netlify.toml` automatically
   (build command `npm run build`, publish folder `out`). Click **Deploy**.
4. In 1–2 minutes the same link shows your new portfolio.

**Option 2: a brand-new Netlify site**
1. https://app.netlify.com → **Add new site → Import an existing project**
2. Choose GitHub and pick the repo, leave the settings as they are, and click **Deploy**.
3. Rename it under **Site configuration → Change site name**.

From then on, every `git push` updates the live site automatically.

---

## 4B. Host on GitHub Pages (also free)

1. Make sure the repo is named `kartik-kumar-singh.github.io`.
2. On GitHub, open the repo → **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push your code (or open the **Actions** tab and re-run
   "Deploy to GitHub Pages").
5. After about 2 minutes, the site is live at
   **https://kartik-kumar-singh.github.io**

The workflow file is already included at `.github/workflows/deploy.yml`.

---

## 5. After hosting

- Change `url:` at the top of `src/data/resume.tsx` to your final link.
- Add the link to your LinkedIn (Contact info → Website), your resume and your GitHub profile.

## Licence

The template code is MIT-licensed (see `LICENSE`, © Dillion Verma).
The content, text and images are my own.
