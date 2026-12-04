# STS Company Profile - Project Guide

## 1. Executive Summary & Tech Stack Map
This repository contains a landing page/company profile for "STS" (sts-company-profile). It's a single-page application built on a modern JavaScript frontend stack.

- **Frontend Framework**: Vue 3 (Composition API `script setup`)
- **Routing**: Vue Router 4
- **CSS Framework**: Tailwind CSS v3
- **Build Tool**: Vite
- **Persistence**: None (Static UI)
- **External Integrations**: None currently.

## 2. End-to-End Architecture & Layering
The application is a purely frontend, client-side rendered Vue application.
- `index.html` mounts `src/main.js`.
- `main.js` initializes the Vue app and Vue Router, and mounts `App.vue`.
- `App.vue` serves as the global layout containing `<Navbar />`, `<router-view />`, and `<Footer />`.
- `<router-view />` currently resolves to the `HomeView.vue` for the root path (`/`).
- `HomeView.vue` acts as a composite page aggregating various section components: `Hero`, `About`, `Products`, and `Clients`.

## 3. Established Code Style & Existing Patterns
- **Components**: Vue Single-File Components (SFCs) using `<script setup>` syntax.
- **Styling**: Tailwind CSS utility classes directly inside templates. Global styles (if any) are in `src/style.css`.
- **Routing**: `vue-router` is used for client-side navigation. Scroll behavior is configured to reset to the top on navigation.
- **Directory Structure**:
  - `src/components/`: Reusable UI building blocks and page sections.
  - `src/views/`: Page-level components associated with routes.
  - `src/router/`: Route configurations.

## 4. Application Flow & Business Capabilities
The app functions as a scrollable or multi-section landing page displaying:
- A Hero/banner section (`Hero.vue`)
- About the company (`About.vue`)
- Products or services offered (`Products.vue`)
- Clients or partners (`Clients.vue`)

Navigation is handled via a Navbar and Footer that appear globally on all routes.

## 5. Comprehensive Mechanized Inventories
**Frontend Inventory:**
- **Views**: `HomeView.vue`
- **Components**: `Navbar.vue`, `Hero.vue`, `About.vue`, `Products.vue`, `Clients.vue`, `Footer.vue`
- **Configuration**: `vite.config.js`, `tailwind.config.js`, `postcss.config.js`

## 6. AI Assistant & Developer Contribution Rules
- Maintain the `<script setup>` pattern for all new Vue components.
- Style strictly with Tailwind CSS utility classes. Avoid custom CSS in `<style>` blocks unless absolutely necessary.
- Components that act as page sections should be placed in `src/components/` and assembled in a view under `src/views/`.
- Ensure responsiveness across screen sizes using Tailwind's responsive prefixes (`md:`, `lg:`, etc.).

## 7. Risk Matrix & Modernization Recommendations
- **Current State**: The project is a static site without dynamic data fetching.
- **Recommendation**: If data like products or clients changes frequently, consider extracting the data into a JSON file or integrating a headless CMS. For now, it remains hardcoded in components.
