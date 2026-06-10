# CLAUDE.md — IB Schools of Europe (IBSE)

> Read this before touching any file. It tells you exactly what is already built, what still needs doing, and how to write code the team can explain out loud in a presentation.

---

## What this project is

A searchable directory of IB schools across Europe, built as a static website with vanilla HTML, CSS, and JavaScript. Deployed on GitHub Pages at **https://avdyanov24.github.io/IBSE/**.

The story: PGKPI in Burgas, Bulgaria became the first public IB school in Bulgaria. This site is their archive — a directory of every IB school across Europe.

---

## What is already built — do NOT rebuild these

Before writing a single line, read this list. Most features are complete. The most dangerous thing to do is rewrite something that already works.

**JavaScript features (30 pts of the rubric):**

- ✅ Add a school — modal form on `index.html` and full-page form on `pages/add.html`
- ✅ Delete a school — shows a confirm dialog first, only works on user-added schools
- ✅ Edit a school — same modal as Add, pre-filled with the school's existing data
- ✅ Mark / unmark as favourite — star button on each card, saved to localStorage
- ✅ Search — live text search by name, city, or country as you type
- ✅ Filter — by country (dropdown), programme (PYP / MYP / DP / CP pills), type (public / private), favourites only
- ✅ Sort — by name A–Z, name Z–A, year oldest / newest, favourites first, country
- ✅ Form validation — every required field has its own specific error message
- ✅ localStorage — all data persists across page reloads, seeds on first visit
- ✅ FLIP animation — cards smoothly reposition when filters or sort changes
- ✅ Toast messages — "School added", "Deleted", "Removed from favourites", etc.
- ✅ Empty state — shown when no schools match the current filters

**Bonus features already built (extra points but not required by rubric):**

- ✅ Interactive Leaflet map with pins for every school
- ✅ Hero parallax scroll effect
- ✅ Scroll reveal animations on sections
- ✅ Mobile nav drawer
- ✅ Supabase login / register page (`pages/login.html` + `js/auth.js`)
- ✅ School detail page (`pages/details.html`)
- ✅ About / story page (`pages/about.html`)

**HTML — 15 pts:**

- ✅ Semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- ✅ At least one form (add/edit modal + add page)
- ✅ Navigation menu
- ✅ Five pages: index, about, add, details, login

**CSS — 15 pts:**

- ✅ Flexbox and Grid used throughout
- ✅ Responsive design
- ✅ Hover effects and transitions on cards and buttons

**GitHub — 25 pts:**

- ✅ Repo exists and GitHub Pages is live
- ⬜ All 4 team members need visible commits — verify this is happening
- ⬜ README.md needs to be written (the current one is a placeholder)
- ⬜ GitHub Projects Kanban board (To Do / In Progress / Review / Done)

---

## File map — what each file does

Every team member needs to know which files are theirs and what the code inside them does.

```
IBSE/
├── index.html           Main page: hero, story section, map, school directory, footer
├── pages/
│   ├── about.html       The origin story of PGKPI and IB in Europe
│   ├── add.html         Full-page form for adding a new school with image upload
│   ├── details.html     Single school view — name, description, map pin
│   └── login.html       Supabase login and register form (bonus feature)
│
├── css/
│   ├── style.css        Entry point — pulls in all other CSS with @import
│   ├── base.css         CSS variables, global resets, body font and colour
│   ├── nav.css          Top navigation bar and mobile hamburger drawer
│   ├── hero.css         Full-screen hero section and parallax image
│   ├── cards.css        School card layout, hover states, programme badges
│   ├── directory.css    Directory section wrapper, filter bar, search input
│   ├── modals.css       Add/edit modal and delete confirmation dialog
│   ├── map.css          Leaflet map container and legend
│   ├── footer.css       Footer layout, newsletter strip, large wordmark
│   ├── pages.css        Styles for about.html, add.html, details.html
│   └── auth.css         Login/register page styles (bonus)
│
├── js/
│   ├── data.js          14 seeded European IB schools — the starting data
│   ├── store.js         All localStorage read and write — the only file that touches storage
│   ├── filters.js       Pure search, filter, and sort functions — no side effects
│   ├── render.js        Builds card HTML, runs the FLIP animation, shows toasts
│   ├── map.js           Leaflet map — places a pin for each school
│   ├── main.js          Wires everything together — state, event listeners, modals
│   ├── add.js           Logic specific to add.html (image upload, form submit)
│   ├── details.js       Loads one school by its URL parameter for details.html
│   └── auth.js          Supabase login and register logic (bonus, runs on login.html only)
│
└── images/              School photos — school-00.jpg through school-12.jpg plus hero images
```

### Script load order in index.html — do not change this order

Scripts must load in this exact sequence because each file depends on the one before it:

1. Leaflet CDN — the map library, must be first
2. `data.js` — defines `SEEDED_SCHOOLS`, must exist before store.js runs
3. `store.js` — reads data.js, must load before filters, render, and main
4. `filters.js` — pure functions, no dependencies beyond data shape
5. `render.js` — calls functions from store.js
6. `map.js` — needs Leaflet and store.js both loaded
7. `main.js` — calls everything, runs last among core files
8. Supabase CDN — the auth library, must load before auth.js
9. `auth.js` — depends on Supabase being available

---

## Rubric checklist — where each requirement lives

**JavaScript — 30 points**

| Requirement           | File and function                                                 | Done? |
| --------------------- | ----------------------------------------------------------------- | ----- |
| Add element via form  | `addSchool()` in `store.js`, `validateForm()` in `main.js`        | ✅    |
| Delete element        | `deleteSchool()` in `store.js`, `openConfirmModal()` in `main.js` | ✅    |
| Edit or change status | `updateSchool()` in `store.js`, `openFormModal(id)` in `main.js`  | ✅    |
| Search or filter      | `searchSchools()` and `filterSchools()` in `filters.js`           | ✅    |
| Form validation       | `validateForm()` in `main.js` — checks every required field       | ✅    |
| Arrays and objects    | `SEEDED_SCHOOLS` array in `data.js`, every school is an object    | ✅    |
| localStorage          | `_load()` and `_save()` in `store.js`                             | ✅    |
| User messages         | `showToast()` in `render.js`, `.fieldError` elements in HTML      | ✅    |

**Remaining items:**

- ⬜ README.md — 5 graded points, needs to be written
- ⬜ GitHub Kanban board — 10 graded points across board criteria
- ⬜ All team members must have commits — 3 graded points

---

## Code style rules — follow these in all new code

This is a school project. Every team member has to explain their code during a 10-minute presentation. That shapes everything below.

### Variables: use `const` and `let`, never `var`

The existing files (`main.js`, `store.js`, `filters.js`, `render.js`) were written with `var`.But all new code should use `const` and `let` because:

- `const` and `let` are block-scoped, which is easier to reason about
- `var` has unusual hoisting behaviour that is harder to explain to a teacher
- Every guide and textbook written after 2015 recommends against `var`

```js
// Good — use const for things that don't change
const schoolId = "pgkpi-burgas";
const nameInput = document.getElementById("f-name");

// Good — use let for things that do change
let total = 0;
let isValid = true;

// Avoid in new code
var something = "old style";
```

The rule is simple: start with `const`. If you get an error because you need to reassign it, change it to `let`. Never use `var`.

### Write clear, named functions — one job each

A function should do exactly what its name says. If you find yourself writing a function that does two different things, split it into two functions.

```js
// Good — clear name, does one thing
function showError(fieldId, message) {
  const errorEl = document.getElementById(fieldId);
  if (errorEl) errorEl.textContent = message;
}

// Good — easy to explain: "this checks if the name field is filled in"
function validateName(name) {
  if (!name || name.trim().length < 2) {
    showError("err-name", "Name is required (min 2 characters).");
    return false;
  }
  return true;
}
```

### Keep it readable — avoid chains and one-liners that pack too much in

```js
// This is fine and easy to explain
const filtered = filterSchools(schools, filters);
const sorted = sortSchools(filtered, sortBy);
renderGrid(sorted);

// This is harder to explain in a presentation
renderGrid(sortSchools(filterSchools(schools, filters), sortBy));
```

### Arrow functions — fine to use, but only where they stay short

Arrow functions (`=>`) are normal in modern JavaScript. Use them in `.forEach`, `.filter`, `.map`, and similar places where they stay on one line and the purpose is obvious. For standalone named functions, regular `function` declarations are clearer.

```js
// Good — arrow function in a loop, short and obvious
schools.forEach((school) => {
  console.log(school.name);
});

// Good — named function for something more substantial
function openConfirmModal(id) {
  // ... several lines of logic
}
```

---

## Comment style — this is critical for the presentation

Comments need to look like a real student wrote them. Plain sentences. Short. Explains the _why_, not just the _what_. Here are examples:

### Good comments — plain, human, useful

```js
// Go through every school and keep only the ones that match the search text
function searchSchools(schools, query) {

// We use this key every time we save or load from the browser's storage
const STORE_KEY = 'ibse:schools:v2';

// If nothing matched the filters, show the "no results" message instead
if (schools.length === 0) {

// Save the updated list so the changes don't disappear on reload
_save(schools);

// When the star button is clicked, flip the favourite and update the icon
grid.addEventListener('click', function(e) {
```

### Bad comments — too formal, sounds like documentation, flags AI

```js
// Iterates over the provided schools array and applies case-insensitive
// string matching against the normalised query parameter across multiple fields
function searchSchools(schools, query) {

// Executes persistence operation to localStorage using the designated key identifier
_save(schools);

// Implements event delegation pattern on the dynamically-rendered card grid
grid.addEventListener('click', function(e) {
```

**The test:** read the comment out loud as if you're explaining it to your teacher. If it sounds natural — good. If it sounds like a manual — rewrite it.

---

## What to do when asked to change something

1. **Read the file first** — use the view tool, do not guess what is already there
2. **Don't rewrite working code** — fix only what is broken or what was asked
3. **Match the file's existing style** — if the file uses regular functions, use regular functions
4. **Write human comments** — see the section above
5. **Check the load order** — if you add a new function call, make sure that function's file loads first
6. **No inline `<style>` blocks** — add styles to the appropriate existing CSS file
7. **Do not change `STORE_KEY`** — changing `'ibse:schools:v2'` would wipe all saved data for existing users

---

## The Supabase auth — what it is, what to say about it

`js/auth.js` and `pages/login.html` are a bonus feature that allows users to register and log in. This is not required by the rubric — the entire CRUD system, filtering, and storage all work through localStorage with no login needed.

If a teacher asks: _"We added a login page as a bonus. In the future, logged-in users could sync their saved schools to the cloud instead of just their own browser. Right now the whole site works without logging in — localStorage handles everything. The auth uses Supabase, which is a free backend service. [Name] built this part."_

The credentials visible in `auth.js` (the Supabase URL and `sb_publishable_` key) are safe to have in public code — Supabase's frontend keys are intentionally designed to be public-facing. This is normal.

---

## What each team member should know

Fill in real names before the presentation.

| Name     | Role                 | Files to own and explain                                                     |
| -------- | -------------------- | ---------------------------------------------------------------------------- |
| [Name 1] | Team Lead            | `js/main.js` — state object, event wiring, modals, form logic                |
| [Name 2] | HTML Developer       | `index.html`, `pages/about.html`, `pages/add.html` structure and semantics   |
| [Name 3] | CSS Developer        | `css/hero.css`, `css/cards.css`, `css/directory.css`, responsive breakpoints |
| [Name 4] | JavaScript Developer | `js/store.js`, `js/filters.js`, `js/render.js`, the FLIP animation           |

---

## README.md — must be written before submission (5 graded points)

The current README is a placeholder. Write a real one that includes:

- Project name and a one-sentence description
- Technologies: HTML5, CSS3, JavaScript, Leaflet, localStorage, GitHub Pages
- Feature list (use the JS checklist above as a guide)
- GitHub Pages link: `https://avdyanov24.github.io/IBSE/`
- Team members and their roles
- How to run locally: "Download or clone the repo and open `index.html` in a browser"
- AI usage: which tools were used, by whom, for what, and how the team reviewed and adapted the output

Write it in plain English. It should read like a student wrote it, not like a software manual.

---

## Quick reference — the functions most likely to be asked about

These are the ones judges will ask "how does this work?" about during the presentation. Every team member should be able to explain the ones in their files.

```
store.js
  getAllSchools()        loads all schools from localStorage (or seeds if first visit)
  addSchool(data)        creates a new school entry and saves it
  updateSchool(id, data) finds a school by id and overwrites its fields
  deleteSchool(id)       removes a school, but only if it exists
  toggleFavorite(id)     flips the favourite flag true/false and saves

filters.js
  searchSchools(schools, query)       keeps schools whose name/city/country match the text
  filterSchools(schools, filters)     keeps schools that match country, programme, type
  sortSchools(schools, by)            returns a sorted copy — does not modify the original
  applyFilters(schools, q, f, sort)   runs all three above in the right order

render.js
  renderGrid(schools)     rebuilds the card grid, runs the FLIP position animation
  showToast(text)         shows the small notification message at the bottom of the screen

main.js
  refresh()               re-runs all filters and re-renders the grid with current state
  validateForm()          checks every form field, shows specific error messages, returns data or null
  openFormModal(id)       opens the modal — pass a school id to edit, or nothing to add new
  resetFilters()          clears all active filters and re-renders
```

---

## Things NOT to do

- ❌ Don't add TypeScript, React, Vue, Vite, webpack, or npm packages
- ❌ Don't rewrite working functions — fix what's broken, leave the rest
- ❌ Don't change the script load order in index.html without checking dependencies
- ❌ Don't change `STORE_KEY = 'ibse:schools:v2'`
- ❌ Don't use `window.alert()` — use `showToast()` and the `.fieldError` elements
- ❌ Don't write comments that sound like API documentation
- ❌ Don't add new CSS files — add styles to the existing file that makes the most sense
- ❌ Don't use `fetch()` to load school data — it comes from `data.js` directly
