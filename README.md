# HarinandhReddy Areti: portfolio

My personal portfolio: who I am, what I have built, my education, and a download link for my CV.

Live site: https://harinandhreddy0411.github.io/

## What is on the site

- Hero with an animated name
- About, Projects, Education, Skills and Contact sections
- Projects: Alumni Mentorship Matcher, Travel Companion, Scamwall, SpeakOut, Railway Reservation System, FullLoop (formerly Novus AI Interview Simulator), Aide, a mentor assignment bot, Android CTF challenges, and, last, my open-source pull requests
- A one-page CV as a PDF download

## Built with

- Vite, React 18 and TypeScript
- Framer Motion for animation
- Plain CSS, with self-hosted fonts from Fontsource

## Run it locally

    npm install
    npm run dev

Then open the address it prints, usually http://localhost:5173.

## Build

    npm run build
    npm run preview

## Change the content

- `src/data.ts`: projects, pull requests, education, skills and links. Most edits happen here.
- `src/sections/`: the layout of each section.
- `src/index.css`: all styling. `--name-font` at the top sets the font of the hero name.
- `public/HarinandhReddy_Areti_CV.pdf`: the file behind every "Download CV" button. Replace it to update the CV.
- `cv/HarinandhReddy_Areti_CV.tex`: the LaTeX source of that PDF (same template and Computer Modern fonts as my earlier resume). Open the `cv` folder in Overleaf, keep the compiler on pdfLaTeX, edit, and download the new PDF. The four contact icons are in `cv/icons`.
- `public/projects/`: project screenshots.

## Deploy to GitHub Pages

The source lives on `main` and the built site is published to the `gh-pages` branch.

    npm run build
    npx gh-pages -d dist -f

In the repository settings, Pages is set to deploy from the `gh-pages` branch, root folder. `vite.config.ts` uses `base: './'`, so the build also works from a sub-path.

## Project structure

    src/
      components/   navbar, scroll reveal, signature, project artwork
      hooks/        active-section tracking
      sections/     Hero, About, Projects, Education, Skills, Contact
      data.ts       all site content
      index.css     styles
    public/         CV PDF and project images
    cv/             LaTeX source of the CV
