# IB Schools of Europe

A curated, interactive directory of International Baccalaureate schools across Europe — built as a school project for the 2025–26 academic year.

## The story

PGKPI (Burgas, Bulgaria) became the **first public IB school in Bulgaria** in 2024. This directory documents that milestone and places it alongside other IB schools across the continent.

## Features

- Browse 15 seeded European IB schools
- **Add** your own school via a validated form
- **Edit** and **delete** schools you have added
- **Favourite** any school (persisted across sessions)
- **Search** by name, city, or country
- **Filter** by country, IB programme (PYP / MYP / DP / CP), and school type (public / private)
- **Sort** by name, city, country, or year of IB authorisation
- Full school **detail view** for every entry
- Data persisted in `localStorage` — no server required

## Tech stack

Vanilla HTML5 · CSS3 · JavaScript (ES6+) · Google Fonts · GitHub Pages

No build tools, no frameworks. Every file is served as-is.

## File structure

```
├── index.html          # Home page — hero + directory
├── pages/
│   ├── about.html      # PGKPI story + IB programme overview
│   ├── add.html        # Add / edit school form
│   └── details.html    # Single school detail view
├── css/
│   └── style.css       # Full design system
├── js/
│   ├── data.js         # 15 seeded schools (read-only)
│   ├── store.js        # localStorage CRUD + favourites
│   ├── filters.js      # Pure search / filter / sort functions
│   ├── render.js       # DOM card rendering + messages
│   └── main.js         # Event wiring + initialisation
└── images/             # Campus photography (add your own)
```

## Team

Built by students at PGKPI Burgas · 2026
