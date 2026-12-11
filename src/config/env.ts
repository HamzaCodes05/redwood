// Reservation requests are POSTed here as JSON (Formspree, Getform, Apps Script, your own API...).
// Set VITE_RESERVATION_ENDPOINT in .env. Empty in `npm run dev` simulates success; empty in production errors.
export const RESERVATION_ENDPOINT = import.meta.env.VITE_RESERVATION_ENDPOINT ?? ''
