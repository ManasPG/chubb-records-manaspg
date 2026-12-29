# Learning Portal

Angular routing exercise matching the supplied Learning Portal screenshots.

## Run

From this directory:

```shell
npm start
```

Open `http://localhost:4200`. To use another port, run `npm start -- --port 4201`.

## Features and routes

- `/`: home page with a Browse courses link.
- `/courses`: six public courses with INR fees and category filters. Filters use
  query parameters, for example `/courses?category=Development`. All clears the filter.
- `/courses/:id`: nested course details, with a link back to the selected category.
- `/login`: demo login with required fields and invalid-credentials feedback.
- `/dashboard`: protected parent route that redirects to `/dashboard/profile`.
- `/dashboard/profile` and `/dashboard/progress`: nested dashboard pages.
- Unknown routes and course IDs display not-found messages.

Use **emilys** / **emilyspass** to log in. Successful login opens the dashboard.
The header displays the current URL and login status. Logout clears the user and
returns to login; dashboard links and direct child URLs are guarded.

This is a local demo, not production authentication. It does not send credentials
to an external service or store them in the browser. Login state is held in memory,
so refreshing the page requires signing in again. Real applications must authenticate
on a server and authorize protected data there; a client-side guard alone is not security.
The Progress page is an empty state because enrollment and progress tracking are
outside this routing exercise.

## Validate

```shell
npm test -- --watch=false
npm run build
```
