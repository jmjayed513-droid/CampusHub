# Mini Project 5-6 — Campus Workspace: React SPA, Authentication and Cloud Notes

## Project overview
CampusHub is a responsive student workspace for academic resources and personal class notes. It provides a landing page, email/password registration and login, a protected dashboard, a resource directory, and personal notes management.

## Technology stack
- React 18 and Vite
- React Router DOM for client-side navigation
- Firebase Authentication for account registration and login
- Firebase Realtime Database for user profiles and notes
- Lucide React icons and responsive CSS

## Implemented features
1. Landing page with feature overview and calls to action.
2. Registration and login forms with validation and error feedback.
3. Optional institutional email-domain restriction, configured using `VITE_ALLOWED_EMAIL_DOMAIN`.
4. Protected student dashboard.
5. Create, list, search and delete personal notes.
6. Academic resource cards.
7. Profile panel and logout.
8. Firebase Realtime Database security rules scoped to the authenticated user's UID.
9. Responsive desktop/mobile layout.

## Database structure
```text
users
  {uid}
    profile
      name
      email
      createdAt
    notes
      {noteId}
        title
        body
        category
        createdAt
```

## Setup and execution
1. Install Node.js LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in the Firebase Web App configuration.
4. Enable Email/Password in Firebase Authentication.
5. Create Firebase Realtime Database and publish `database.rules.json` as its rules.
6. Run `npm run dev`.
7. Verify registration, login, note creation, search, deletion, and logout.
8. Run `npm run build` before submission.

## Important configuration note
The Firebase Web App configuration must be copied from the Firebase Console. The database URL is prefilled for the previously selected project/region, but confirm the exact URL in Firebase Console. The university's approved email domain was not visible in the brief, so the domain restriction remains optional until the instructor/institution domain is confirmed.

## Submission
Add the GitHub repository URL and live deployment URL after publishing. Do not claim deployment until the live URL has been tested.
