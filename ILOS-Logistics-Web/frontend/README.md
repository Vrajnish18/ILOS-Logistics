# ILOS — Intelligent Logistics Operating System

A React + Vite frontend prototype based on the ILOS Enterprise Product Specification & Commercial Blueprint (Edition 2.0).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Included

- Public marketing website, product/industry sections and pricing presentation
- Mock login, registration and company onboarding
- Business application shell with role-aware navigation
- Executive / operations dashboard
- Platform Super Admin workspace
- Starter list/detail/form workflows for all 23 ILOS modules
- Shared UI components, routes, API service placeholders and isolated mock data
- Search, filters, pagination, create/edit modal, notification panel and responsive navigation
- Scroll reveal with a restrained fade/translate transition (reduced-motion friendly)

## Demo access

This is a frontend-only prototype. Any email and password can be used on the login screen. Demo login is stored locally in the browser. Use the profile menu to sign out. The onboarding wizard is also a frontend demonstration.

## Folder structure

```text
public/
  Images/
src/
  APIs/
    auth/
    modules/
  Component/
    Layout/
    UI/
  Features/
    Auth/
    Dashboard/
    Landing/
    Modules/
    Onboarding/
    PlatformAdmin/
  Routes/
  Mocks/
  hooks/
  utils/
  App.jsx
  main.jsx
```

## API integration

Each module has a dedicated API file under `src/APIs/modules/`. Replace the mock return values with your real `fetch`/Axios requests, set `VITE_API_URL` in `.env`, and then remove or stop importing the matching mock data from `src/Mocks/`.

The API files currently return mock data intentionally. No backend, GPS hardware, GST/GSP, payment gateway, WhatsApp, email, AI provider, cloud tenant provisioning or external compliance connection is active.

## Image assets

Images in the landing page are loaded from public image URLs discovered during image research. They are not bundled locally because the source sites did not expose downloadable assets in this environment. See `public/Images/image-sources.md` for source URLs and replacement instructions. Before production, obtain/verify usage rights and place approved files in this folder, then update the image paths in `src/Features/Landing/LandingPage.jsx`.

## Product scope note

The specification describes a large enterprise SaaS platform. This ZIP is a complete navigable frontend starter/prototype, not a production-ready implementation of all backend workflows. Multi-tenant row-level security, authorization enforcement, immutable event storage, audit controls, offline mobile sync, hardware adapters, AI governance and regulatory integrations must be implemented and tested server-side before production.
