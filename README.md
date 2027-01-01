# AJ Barbershop

[![pruebas](https://github.com/W1ll14m-pixel/AJ-BARBERSHOP/actions/workflows/pruebas.yml/badge.svg)](https://github.com/W1ll14m-pixel/AJ-BARBERSHOP/actions/workflows/pruebas.yml)

![Four screens of the app: today, chairs, bookings and reports](docs/barberia.jpg)

A phone app that runs a barbershop's day: who is in each chair, what was charged and when each customer comes back. Built from requirements I gathered with the shop.

**En español:** aplicación de celular para el día a día de una barbería: quién está en cada silla, cuánto se cobró y qué día vuelve cada cliente. Está hecha con los requerimientos que tomé con la barbería.

## What it does

- **Chairs.** Start and finish a service, and see how long each one has been going.
- **Bookings.** When a service ends, book the next visit in 2, 3 or 4 weeks, or pick a date.
- **Customers and barbers.** Add, edit and delete them, with each customer's history.
- **Reports.** Income for the day and the month, and a ranking of barbers and services.
- **Installs on the phone** and opens with no internet.

## A bug I found in my own app

![Before and after: the same haircut for 70 bolivianos, missing from the day's income and then counted](docs/caja-de-noche.jpg)

**How to see it.** At 9:30 PM in Bolivia, finish a service and charge 70 bolivianos. The home screen said the shop had made 0 that day. Booking "in 2 weeks" on a Tuesday gave a Wednesday.

**Why.** The app took the day from `toISOString()`, which answers with London's date. In Bolivia, from 8 PM on, that is already tomorrow.

**The fix.** One function gives the day where the phone is, in [`src/utils/fechas.js`](src/utils/fechas.js), and every screen uses it. [`tests/unit/fechas.test.js`](tests/unit/fechas.test.js) sets the clock to 9:30 PM in La Paz. Against the old code, two of its four tests fail.

I look for bugs like this one in other people's apps before they launch: [w1ll14m-pixel.github.io/en](https://w1ll14m-pixel.github.io/en/).

## Run it

```bash
npm ci
npm run dev      # http://localhost:5173
npm test
npm run build
```

## How it is built

React 19, React Router, Tailwind CSS 4, Vite 7, vite-plugin-pwa and Vitest. The state is one reducer in a React context.

| Where | What |
|---|---|
| `src/pages/` | The screens |
| `src/context/AppContext.jsx` | The data and everything that changes it |
| `src/utils/` | Dates and booking rules, with tests in `tests/unit/` |
| `docs/` | Architecture and refactoring notes, in Spanish, written for a software engineering course |

## What it doesn't have yet

There is no server. Each phone keeps its own data in the browser, so two phones don't share it. `backend/` and `database/` are a first draft of that server and its tables, and nothing uses them yet.

The app is from February 2026. In April I used it again as coursework for a software engineering class: the notes in `docs/` and the commits that say *Actividad* come from there.

---

William Lujan Arispe, Cochabamba, Bolivia. [Portfolio](https://w1ll14m-pixel.github.io/en/) · [LinkedIn](https://www.linkedin.com/in/william-lujan-arispe)
