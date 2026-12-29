# Suryana Saputra — FDE & Solution Engineering Portfolio

Personal portfolio website for **Suryana Saputra**, positioned as a **Forward Deployed Engineer (FDE)**, **Solution Engineer**, and **Full-Stack Engineer**.

Built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frontend frameworks, zero CSS libraries, and zero build steps.

## Project Structure

```text
portofolio/
├── index.html                  # Semantic HTML5 single-page portfolio
├── css/
│   └── style.css               # Modular Swiss editorial design system
├── js/
│   ├── translations.js         # Centralized EN / ID bilingual dictionary
│   ├── projects.js             # Detailed project case studies (EN / ID)
│   └── main.js                 # Rendering, language switcher, modal & navigation logic
├── assets/
│   ├── Suryana-Saputra-CV.html # Print-ready CV document
│   ├── images/
│   └── icons/
│       └── favicon.svg         # Custom SVG favicon
└── README.md
```

## Key Features

- **Editorial Design System**: Bright blue (`#2563EB`) and white (`#FFFFFF` / `#F5F9FF`) palette with Deep Navy (`#14213D`) typography, crisp `1px` borders, `Inter` & `Manrope` fonts, and custom SVG/CSS engineering diagrams.
- **Bilingual Support (EN / ID)**: Instant client-side language switching without page reloads, preserving scroll position, active project case study modals, and `localStorage` preference.
- **Interactive Project Case Studies**: 6 structured engineering case studies with full modal views covering business context, operational challenges, engineering role, solution approach, technical implementation, business impact, and system workflow diagrams.
- **Responsive & Accessible**: Desktop multi-column editorial grid, tablet two-column adaptation, mobile single-column layout with vertical process timeline, keyboard navigation, `Escape` handling, and `prefers-reduced-motion` support.

## Local Development

Open `index.html` directly in a browser, or serve via any static HTTP server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
