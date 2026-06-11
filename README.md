# IB Schools of Europe

IB Schools of Europe (IBSE) is a web application for browsing, searching, and managing a directory of International Baccalaureate schools across Europe.

## Описание / Description

The project was inspired by a real milestone — PGKPI in Burgas, Bulgaria became the **first public IB school in Bulgaria** in 2024. IBSE documents that story and places it alongside other IB schools across the continent. Users can explore schools on an interactive map, filter by country or programme, add new schools, and save their favourites.

## Използвани технологии / Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Leaflet.js — interactive map
- Supabase — user authentication (bonus feature)
- Google Fonts
- GitHub Pages

## Функционалности / Features

- Browse 15 seeded European IB schools
- Add a new school via a validated form
- Edit and delete schools you have added
- Mark any school as a favourite (saved across sessions)
- Live search by name, city, or country
- Filter by country, IB programme (PYP / MYP / DP / CP), and school type (public / private)
- Sort by name, city, country, or year of IB authorisation
- Full detail view for every school
- Interactive Leaflet map with a pin for every school
- Login and register page with Supabase authentication (bonus)
- Responsive design — works on mobile and desktop
- Data saved in `localStorage` — no server required

## GitHub Pages

Линк към проекта: **https://avdyanov24.github.io/IBSE/**

## Екип / Team

| Потребител | Роля |
|---|---|
| avdyanov24 | Team Leader — project structure, homepage, detail page, Supabase auth |
| NGGeorgieva24 | JavaScript Developer — directory CRUD, localStorage, filters, design |
| PGTenev24 | CSS Developer — Leaflet map, card grid, login page, mobile layout |
| LOZadikyan24 | HTML Developer — footer, add school button, favicon, JS refactor |

## Стартиране на проекта / How to run

Download or clone the repository and open `index.html` in a browser.  
Or visit the live site directly at: **https://avdyanov24.github.io/IBSE/**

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
│   └── auth.css            Login/register page styles (bonus)
├── js/
│   ├── data.js             15 seeded European IB schools — the starting data
│   ├── store.js            All localStorage read and write operations
│   ├── filters.js          Search, filter, and sort functions
│   ├── render.js           Card rendering, FLIP animation, toast messages
│   ├── map.js              Leaflet map — places a pin for each school
│   ├── main.js             Wires everything together — state, events, modals
│   ├── add.js              Logic for the add.html page
│   ├── details.js          Loads one school by its URL parameter
│   └── auth.js             Supabase login and register logic (bonus)
└── images/                 School photos and hero images
```

## Презентация / Presentation

> _(Попълнете тази секция преди защитата)_
>
> Линк към презентацията: _[добавете линк]_

## Документация / Documentation

> _(Попълнете тази секция преди предаването)_
>
> Линк към документацията: _[добавете линк]_

## Използване на изкуствен интелект / AI Usage

The team used Claude (Anthropic) during development for the following:

- Helping structure the project file architecture at the start
- Debugging JavaScript logic in `filters.js` and `store.js`
- Suggesting CSS for the responsive card grid and mobile layout
- Writing the `CLAUDE.md` development guide for the team

All AI-generated suggestions were reviewed by the team, tested in the browser, and adapted to fit the project. No code was copied and used without being understood by the team member responsible for that file.
