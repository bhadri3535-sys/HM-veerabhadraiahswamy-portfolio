# H M Veerabhadraiah Swamy: Portfolio

A responsive portfolio for a fresher Electronics and Communication Engineering student seeking Embedded Engineer internships and entry-level roles.

Built with React, Vite, Tailwind CSS, Framer Motion and Lucide React.

This project avoids native (.node / .exe) build tools, so it also runs on Windows PCs where Application Control or Smart App Control blocks them. The `.npmrc` and the `overrides` in `package.json` make that work. Please don't remove them. The first `npm run dev` and `npm run build` are a little slower because of this.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

Requires Node.js 18 or newer.

## Where to edit things

| What | Where |
|---|---|
| All text: profile, skills, projects, education, links | `src/data/portfolio.js` |
| Resume PDF (keep the same file name) | `public/H_M_Veerabhadraiah_Swamy_Resume.pdf` |
| Profile photo | `public/profile.webp` and `public/profile.png` |
| Colors | `tailwind.config.js` |
| Page title, description, social preview | `index.html` |

### Add real project photos
The project cards show a simple system-flow illustration. To use a real photo of your prototype:
1. Put the image in `public/projects/` (for example `public/projects/pillcare.jpg`).
2. In `src/data/portfolio.js`, set that project's `image: "/projects/pillcare.jpg"`.

### Add GitHub repository links
Repository links are not included because they don't exist yet. When a project is on GitHub, add `repo: "https://github.com/..."` to the project in `src/data/portfolio.js`. A "View code" button needs a small change in `ProjectModal.jsx`.

## Contact form
By default, **Send message** opens the visitor's email app with the message pre-filled, so it works with no setup.

To receive messages directly in your inbox:
1. Create a free form at https://formspree.io and copy its endpoint URL.
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT=<your URL>`.
3. On Vercel, add the same variable under Project Settings, then Environment Variables, and redeploy.

## Deploy

### GitHub
```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/bhadri3535-sys/portfolio.git
git push -u origin main
```

### Vercel
1. Go to https://vercel.com/new and import the GitHub repository.
2. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
3. Click Deploy.

After deploying, add your live URL to the `og:url` meta tag in `index.html` so link previews work well.
