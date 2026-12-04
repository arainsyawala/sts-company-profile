# STS Company Profile - Project Guide

## 1. Tech Stack
- **Frontend Framework**: Vue 3 (`<script setup>`)
- **Routing**: Vue Router 4
- **CSS Framework**: Tailwind CSS v3 (custom `brand.*` & `wa` tokens in `tailwind.config.js`)
- **Typography**: `@fontsource-variable/plus-jakarta-sans` (self-hosted)
- **Build Tool**: Vite 5
- **Image Processing (dev)**: `sharp` via `scripts/crop-photos.mjs` and `scripts/generate-og.mjs`

## 2. Architecture & Data Rules
- **Single Source of Truth for Contact & Legal Data**: All phone numbers, WhatsApp links, email, address, PDF profile path, and operating hours live in `src/data/company.js`. Never hardcode phone numbers or emails inside components.
- **Content Data**: Services (`src/data/services.js`) and clients (`src/data/clients.js`) are separated from UI components.
- **i18n**: Lightweight composable in `src/i18n.js` (`id` default, `en` toggle) backed by `src/locales/id.js` and `src/locales/en.js`.
- **Contact Helpers**: `src/utils/contact.js` provides `waLink()`, `telLink()`, and `mailtoLink()`.

## 3. Component & Asset Inventory
- **Layout**: `src/App.vue` (skip link, `SiteHeader`, `<main id="konten">`, `SiteFooter`, `MobileContactBar`)
- **Views**: `src/views/HomeView.vue`
- **Sections**: `Hero.vue`, `Clients.vue`, `Services.vue`, `ProcessSteps.vue`, `About.vue`, `FaqSection.vue`, `ContactSection.vue`
- **Shared UI**: `SiteHeader.vue`, `SiteFooter.vue`, `MobileContactBar.vue`, `ContactButton.vue`, `Icon.vue`
- **Brand & SEO Assets**: `public/logo.png`, `public/favicon.png`, `public/og-image.png`, `public/CV-Surya-Terang-Sejahtera-Company-Profile.pdf`, `public/robots.txt`, `public/sitemap.xml`, `vercel.json`
- **Project Photos**: `public/images/projects/*.webp` (cropped from `design/source-photos/`)
