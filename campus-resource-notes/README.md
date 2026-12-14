# CampusHub — Campus Resource & Class Notes

A React single-page application built with Vite, React Router and Firebase Authentication + Realtime Database.

## Features
- Landing page and feature overview
- Email/password registration and login
- Protected student dashboard
- Personal class notes: create, list, search and delete
- Academic resource directory
- Profile information
- Responsive layout for desktop and mobile
- Firebase Realtime Database rules restrict each user's data to their own UID

## 1. Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Firebase setup
1. Create a Firebase project.
2. Add a Web App and copy its configuration.
3. In Firebase Authentication, enable Email/Password.
4. Create a Realtime Database. Choose the region that matches your project.
5. Copy `.env.example` to `.env` and fill in the Firebase Web App configuration values from Project settings → Your apps. The database URL is prefilled for the project/region previously discussed; verify it in Firebase Console.
6. If your instructor requires institutional email only, set `VITE_ALLOWED_EMAIL_DOMAIN` to the exact approved domain. Leave blank until confirmed.
7. In Realtime Database → Rules, paste the content of `database.rules.json` and publish.

Do not publish the app with open test-mode database rules. Never commit private service-account keys.

## 3. Build
```bash
npm run build
```
The production output is created in `dist/`.

## 4. GitHub upload
Create a new empty GitHub repository. Copy `.env.example` to `.env` only on your computer; `.env` is ignored by Git. Then run:
```bash
git init
git add .
git commit -m "Initial CampusHub project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Replace the remote URL with your repository's URL. Do not upload `node_modules` or Firebase service-account credentials.

## Notes
- The starter resource cards are sample content. Replace them with your instructor-approved campus links/materials.
- The exact assignment screenshot is low resolution; confirm any tiny mark-allocation/table text with the original PDF or instructor.
