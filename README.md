# Hotel Miranda — Admin Dashboard

Admin panel for **Hotel Miranda**, a fictional hotel. Staff use it to manage bookings, rooms, users and guest messages. Built with **React, TypeScript and Redux Toolkit**, and tested with **Jest** and **Cypress**.

**Live demo:** http://hotelmirandajulian.s3-website.eu-north-1.amazonaws.com/login
**Public website and API (separate repo):** [hotel-miranda-laravel](https://github.com/JulianKings/hotel-miranda-laravel)

![Dashboard overview](docs/screenshot-dashboard.png)

## Features

- **Token-based login** and session handling, with protected routes.
- **Overview page** with booking statistics, a calendar and a bookings chart (Recharts).
- **Bookings**: list, filters, a detail view and create/edit forms.
- **Rooms**: list and create/edit forms, including amenities and offers.
- **Users**: staff management with create/edit forms.
- **Guest messages**: guest comments and contact messages.
- **Toast notifications** for actions and errors.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 18, TypeScript, Vite |
| State | Redux Toolkit (slices for bookings, rooms, users, contact, amenities) |
| Routing | React Router 6 |
| Styling | styled-components, SCSS, Mantine, MUI |
| Charts | Recharts |
| API | Hotel Miranda REST API, served by the [Laravel app](https://github.com/JulianKings/hotel-miranda-laravel) under `/api` |
| Testing | Jest + Testing Library (Redux store and component tests, run on every pull request by GitHub Actions), Cypress (end-to-end login flow) |
| Deployment | AWS S3 static hosting, built and uploaded by GitHub Actions |

## Running it locally

```bash
git clone https://github.com/JulianKings/hotel-miranda-dashboard.git
cd hotel-miranda-dashboard
npm install
```

Create a `.env` file pointing to the API, for example the Laravel app running locally:

```bash
VITE_APP_API_URL=http://localhost:8000/api
```

Then:

```bash
npm run dev       # development server
npm test          # Jest tests
npx cypress open  # Cypress end-to-end tests
npm run build     # production build
```

The repo also includes `db.json` with sample data, for use with `json-server` as a mock API.

## Project structure

```
src/
├── pages/            # login, overview, bookings, rooms, users, contact (+ forms and detail views)
├── components/       # reusable tables, forms, session handling, guest comments
├── redux/slices/     # bookings, rooms, users, contact, amenities, client
├── logic/ util/      # API calls and helpers
├── styledcomponents/ # shared styled-components
└── test/             # Jest tests
cypress/e2e/          # end-to-end tests
```

## Author

**Julián Reyes Lahoz**: [julianreyeslahoz.es](https://www.julianreyeslahoz.es/) · [LinkedIn](https://www.linkedin.com/in/juli%C3%A1n-reyes-lahoz-05702a266/)
