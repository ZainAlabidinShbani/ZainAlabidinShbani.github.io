# Zain Alabidin Shbani

Bilingual robotics and computer vision portfolio built with Next.js, Tailwind CSS,
Motion and Three.js. English is served at `/` and French at `/fr/`.

## Local preview

Use Node.js 22 and npm. From the repository root, run

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. To check the static export with Python 3, run

```powershell
npm run lint
npm run build
python -m http.server 8000 --bind 127.0.0.1 --directory out
```

Open http://127.0.0.1:8000. The export includes the CV, icons, project
diagrams, and redirects for the former portfolio pages.

## Updating the site

- Edit both `content/en.ts` and `content/fr.ts`. Preserve the project IDs and
  secondary project order used in the redirects under `public/portfolio/`.
- Contact details, social links and metadata live in `constants/` and
  `components/contact/contact-details.tsx`.
- Replace the PDF in `public/files/` and portrait in `public/images/` in place.
  The two social preview PNGs there are static images.
- The Pages workflow builds and deploys `out/` on pushes to `main`.
  In Settings → Pages, select GitHub Actions as the publishing source.
  This repository previously used `master`. Set `main` as the default after
  publishing if you want subsequent work to start from the redesigned site.

See LICENSE and NOTICE for code and asset credits.
