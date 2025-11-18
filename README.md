# my_flix_api (minimal)

This is a minimal example of the myFlix API used for frontend development.

- Start server: `npm install` then `npm run dev` (requires `nodemon`) or `npm start`.
- The `/movies` endpoint is public (no JWT required) to allow frontend fetching during development.

Environment variables (optional):
- `PORT` (default 8080)
- `JWT_SECRET` (used by passport JWT strategy)
