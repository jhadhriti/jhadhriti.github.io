# Dhriti Jha — Portfolio (`jhadhriti.github.io`)

Single-page portfolio built with React 18, TypeScript, Vite, and plain CSS custom properties, deployed as a static site to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Useful verification commands:

```bash
npm run typecheck      # TypeScript check
npm run build          # Production build to dist/
npm run check:content  # Lists remaining TODO fields and pre-publish checklist
```

By default, Vite builds with `VITE_BASE=/` (standard for a GitHub Pages user site `username.github.io`). Override it if previewing under a subpath:

```bash
VITE_BASE=/my-subpath/ npm run build
```

---

## Editing Portfolio Content

All copy, links, project entries, skills, research items, and metadata live in [`src/content/siteContent.ts`](src/content/siteContent.ts). Components contain no hard-coded text.

### The `TODO:` & Empty Rendering Rule

The shared helper in [`src/utils/content.ts`](src/utils/content.ts) treats any of the following as **absent**:

- An empty string (`""`)
- Any string starting with `"TODO:"` (or `"TODO"`)
- An empty array (`[]`)

Absent fields render **nothing**: no empty headings, no dead buttons or broken links, no placeholder text, and no empty sections. If every field in a section is absent, the section and its navigation link are automatically hidden.

### Checking Remaining Placeholders

Run:

```bash
npm run check:content
```

This prints:
1. Every remaining `TODO:` field in `src/content/siteContent.ts` with its path.
2. The `verifyBeforePublish` checklist from `src/content/siteContent.ts` (never rendered on the site).

---

## Adding CV PDF, Profile Photo, and Images

Place static assets inside `public/` so Vite copies them directly to `dist/`:

1. **CV PDF**
   - Put the file at `public/cv.pdf` (or another filename in `public/`).
   - In `src/content/siteContent.ts`, update `site.cvFile`:
     ```ts
     cvFile: '/cv.pdf',
     ```
   - The **Download CV** button in the hero appears automatically once `cvFile` is set.

2. **Profile Photo**
   - Put the image in `public/` (e.g., `public/images/profile.jpg`).
   - Update `about.photo` in `src/content/siteContent.ts`:
     ```ts
     photo: '/images/profile.jpg',
     ```
   - The About photo slot stays hidden until `about.photo` is set.

3. **Project Images & Open Graph Image**
   - Add images to `public/images/` and set `projects[i].image` (and optional `imageAlt`) or `site.ogImage` and `site.siteUrl` in `src/content/siteContent.ts`.
   - Projects without an image automatically display an abstract SVG fallback artwork (`grid`, `crosshair`, or `orbit`). Keep Aeronica text-only (`image: ''`, `link: ''`).

---

## Deploying to GitHub Pages

1. Create a GitHub repository named `username.github.io` (for example, `jhadhriti.github.io`) and push this project to the `main` branch.
2. In your GitHub repository, open **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Every push to `main` (or manual trigger in the **Actions** tab) runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) with Node 20, builds `dist/`, and publishes to GitHub Pages. (`public/.nojekyll` ensures asset files are served directly without Jekyll processing.)
