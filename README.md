<div align="center">

<img src="public/images/logo.png" alt="Abanob Nabeh logo" width="120" />

# Abanob Nabeh — Portfolio

**Flutter Developer & Laravel Backend Engineer** · Cairo, Egypt

[![Live site](https://img.shields.io/badge/live-abanobnabeh.github.io%2Fportfolio-e6cb8e?style=for-the-badge&labelColor=141214)](https://abanobnabeh.github.io/portfolio/)
[![React](https://img.shields.io/badge/React-19-141214?style=for-the-badge&logo=react&logoColor=e6cb8e)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-build-141214?style=for-the-badge&logo=vite&logoColor=e6cb8e)](https://vite.dev)
[![GitHub Pages](https://img.shields.io/badge/deployed%20on-GitHub%20Pages-141214?style=for-the-badge&logo=github&logoColor=e6cb8e)](https://pages.github.com)

</div>

---

## About

My personal portfolio: who I am, what I build and what I have shipped. It covers production Flutter apps, the Laravel APIs behind them and the open-source packages I publish on pub.dev.

**Live:** <https://abanobnabeh.github.io/portfolio/>

## Highlights

- **Cinematic intro.** A full-screen loader with the logo and name that splits open to reveal the page.
- **Hero with a spotlight portrait.** Move the cursor (or touch the screen) to reveal the colour layer under a soft circle.
- **Typewriter roles** and animated social links with hover labels.
- **Interactive project showcase.** A list on the left, a detail panel on the right. It auto-plays, pauses on hover and filters by Mobile or Backend.
- **Skills, experience and open-source sections**, all generated from one data file.
- **Three-colour dark design.** Charcoal, warm white and a soft gold, all set in a few CSS variables.
- **Accessible by default.** Skip link, visible focus, keyboard navigation and `prefers-reduced-motion` support.
- **Responsive** from small phones to wide desktops.
- **Fast.** Optimised WebP images, a single small JS bundle and no runtime dependencies beyond React.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19 |
| Build | Vite |
| Styling | Plain CSS with design tokens |
| Fonts | Bricolage Grotesque, Manrope (self-hosted via Fontsource) |
| Lint | Oxlint |
| Hosting | GitHub Pages, deployed with GitHub Actions |

## Project structure

```
src/
├─ components/   Hero, Nav, Projects, About (skills), Journey (experience, open source), Contact, Shell (loader, cursor), Extras
├─ data/
│  └─ content.js All text, projects, links and socials live here
├─ hooks/        Reveal on scroll, active section, scroll progress, parallax
├─ lib/          Navigation and asset helpers
└─ styles/       base (tokens), shell, sections, extras
public/          Images, favicons and the CV (PDF)
```

## Run locally

```bash
git clone https://github.com/AbanobNabeh/portfolio.git
cd portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Customise

- **Content:** edit `src/data/content.js` (projects, skills, experience, socials, contact details).
- **Colours:** change `--ink`, `--paper` and `--accent` at the top of `src/styles/base.css`.
- **CV:** replace `public/Abanob-Nabeh-CV.pdf`.
- **Photos and logo:** replace the files in `public/images/`.

## Deployment

The site is published automatically by `.github/workflows/deploy.yml` on every push to `main`.

1. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main` and wait for the workflow to finish.

> The site is served from a sub-path, so `base` in `vite.config.js` must match the repository name (`/portfolio/`). If you rename the repo, update it there and in the `og:image` URL in `index.html`.

## Contact

- Email: [abanobnabeeeh@gmail.com](mailto:abanobnabeeeh@gmail.com)
- LinkedIn: [linkedin.com/in/abanobnabeh](https://linkedin.com/in/abanobnabeh)
- GitHub: [@AbanobNabeh](https://github.com/AbanobNabeh)
- WhatsApp: [chat directly](https://wa.me/201228661021)


---

<div align="center">

Built with Flutter-grade attention to detail, in Cairo.

</div>
