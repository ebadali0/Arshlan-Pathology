# Arshlan Pathology — Frontend

A React + Vite frontend starter for the Arshlan Pathology diagnostic laboratory website.

## Requirements
- Node.js 20+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/
    home/       # Homepage sections
    layout/     # Navbar, footer, shared layout
    ui/         # Reusable UI components
  data/         # Temporary static demo data and site details
  pages/        # Route-level pages
  styles/       # Global, component and page styles
  App.jsx
  main.jsx
```

## Current scope
- Frontend only; no backend or database connection.
- Test directory uses local static data in `src/data/tests.js`.
- Appointment form is a demo flow and prepares a WhatsApp message.
- Admin page uses fictional sample bookings and is not secured.
- Replace placeholder address/email and verify all test prices, timings, services and claims with the laboratory before publishing.
- Images are remote Unsplash examples and can be replaced with approved laboratory photography.

## Future backend integration
Keep API calls in a dedicated service layer (for example `src/services/`) when the backend is introduced. Move test and booking data from the local demo data to API responses. Add authentication and server-side authorization before exposing a real admin dashboard.
