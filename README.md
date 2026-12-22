# Ranjith V — Developer Portfolio

A modern, responsive React.js portfolio built with Vite and Lucide icons, populated directly from Ranjith V's resume.

## Features

- **Dark / Light Mode Toggle** persisted in `localStorage`
- **Responsive Navigation** with active section highlighting and mobile drawer
- **Hero Profile & Terminal Card** showcasing key stack, metrics, and links
- **Impact Metrics Bar** (`500+` concurrent requests, `1M+` retail rows, `40%` prep time saved, `99%` integrity, `8.91` CGPA)
- **Experience Timeline** (Algo Analytics & Virtusa)
- **Featured Projects** (Tech Shop & Personal Finance Tracker) with live-styled preview mockups and interactive Case Study modal
- **Filterable Technical Skills** across all 8 resume categories
- **Education & Certifications** (Accio Job, Sri Eshwar College of Engineering, Claude Academy, AWS, Udemy)
- **Interactive Contact Section** with one-click email copy, validated email draft launcher (`mailto:`), and copy-draft fallback
- **Printable Resume Modal** with Print / Save as PDF support

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Project Repo / Live Demo Links

All content lives in one centralized file: `src/data/portfolioData.js`.
Update `githubUrl` and `liveUrl` inside the `projects` array to add direct repository and live deployment links for **Tech Shop** and **Personal Finance Tracker**.

