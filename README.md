<p align="center">
  <img src="images/logo-wordmark.png" alt="IB Europe — Directory & Archive" width="360" />
</p>

# IB Schools of Europe

IB Schools of Europe (IBSE) is a web application for browsing, searching, and managing a directory of International Baccalaureate schools across Europe.

**Live site:** https://avdyanov24.github.io/IBSE/

<p align="center">
  <img src="images/qr-code.png" alt="QR code to the live site — scan to open" width="180" />
  <br />
  <em>Scan to open the site on your phone</em>
</p>

## Описание / Description

The project was inspired by a real milestone — PGKPI in Burgas, Bulgaria became the **first public IB school in Bulgaria**. IBSE documents that story and places it alongside other IB schools across the continent. Users can explore schools on an interactive map, filter by country or programme, add their own schools, and save favourites. Everything works straight in the browser with no server needed.

## Използвани технологии / Technologies

- HTML5
- CSS3 (Flexbox, Grid, custom properties, responsive design)
- JavaScript (ES6+) — no frameworks, no build tools
- Leaflet.js — interactive map
- Supabase — user authentication (bonus feature)
- EmailJS — newsletter welcome email (bonus feature)
- Google Fonts
- GitHub Pages — hosting

## Функционалности / Features

- Browse 14 researched European IB schools
- Add a new school via a validated form (with image upload)
- Edit and delete schools you have added
- Mark any school as a favourite (saved across sessions)
- Live search by name, city, or country
- Filter by country, IB programme (PYP / MYP / DP / CP), and school type (public / private)
- Sort by name, year of authorisation, favourites, or country
- Full detail page for every school with location map
- Interactive Leaflet map with a pin for every school
- Light and dark theme
- Full Bulgarian translation of the interface and school descriptions (switchable from the account menu)
- Login and register with Supabase authentication (bonus)
- Responsive design — works on mobile and desktop
- All data saved in `localStorage` — no server required

## Екип / Team

| Име | Роля |
|---|---|
| Alexander Dyanov | Scrum Master — Git & Coordination |
| Nikoleta Georgieva | Frontend — HTML Structure |
| Presiyan Tenev | Frontend — CSS & Design |
| Loris Zadikyan | Backend — JavaScript & Data |

## Стартиране на проекта / How to run

Download or clone the repository and open `index.html` in a browser.
Or visit the live site directly: **https://avdyanov24.github.io/IBSE/**

No installation, no build tools, no dependencies to install — every file is served as-is.

## Структура на проекта / Project structure

```
IBSE/
├── index.html              Main page — hero, story section, map, school directory, footer
├── pages/
│   ├── about.html          The origin story of PGKPI and IB programmes in Europe
│   ├── add.html            Full-page form for adding a new school
│   ├── details.html        Single school detail view
│   └── login.html          Supabase login and register page (bonus)
├── css/
│   ├── style.css           Entry point — pulls in all other CSS files
│   ├── base.css            CSS variables, global resets, fonts
│   ├── nav.css             Navigation bar and mobile hamburger drawer
│   ├── hero.css            Full-screen hero and parallax effect
│   ├── cards.css           School card layout, hover states, programme badges
│   ├── directory.css       Directory section, filter bar, search input
│   ├── modals.css          Add/edit modal and delete confirmation dialog
│   ├── map.css             Leaflet map container and legend
│   ├── footer.css          Footer layout and newsletter strip
│   ├── pages.css           Styles for about, add, and details pages
│   └── auth.css            Dark theme overrides and login/register styles
├── js/
│   ├── i18n.js             English/Bulgarian dictionary and translation helpers
│   ├── data.js             14 seeded European IB schools — the starting data
│   ├── store.js            All localStorage read and write operations
│   ├── filters.js          Search, filter, and sort functions
│   ├── render.js           Card rendering, FLIP animation, toast messages
│   ├── map.js              Leaflet map — places a pin for each school
│   ├── main.js             Wires everything together — state, events, modals
│   ├── add.js              Logic for the add.html page
│   ├── details.js          Loads one school by its URL parameter
│   ├── about.js            News slider and scroll effects on the story page
│   ├── footer.js           Footer animations and newsletter signup
│   ├── login.js            Login/register form logic
│   └── auth.js             Supabase session handling and the account menu (bonus)
└── images/                 School photos and hero images
```

## Презентация / Presentation

Линк към презентацията: https://ibse-presentation.netlify.app/

## Документация / Documentation

Линк към документацията: [IBSE-documentation.docx](https://codingburgas-my.sharepoint.com/:w:/g/personal/lozadikyan24_codingburgas_bg/IQC47labZRetRLfogJe_qipxASOh3XpLgychqQDUFJh2eeA?e=wPzkrZ)

## Използване на изкуствен интелект / AI Usage

The team used Claude (Anthropic) during development for the following:

- Helping structure the project file architecture at the start
- Debugging JavaScript logic in `filters.js` and `store.js`
- Suggesting CSS for the responsive card grid, the dark theme, and mobile layout

All AI-generated suggestions were reviewed by the team, tested in the browser, and adapted to fit the project. No code was copied and used without being understood by the team member responsible for that file.
