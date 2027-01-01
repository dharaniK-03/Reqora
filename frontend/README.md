# Reqora frontend

React and Vite implementation of the reference screens.

## Run locally

With Node.js and npm installed, run these commands from `frontend/`.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. To check the production build, run `npm run build`.

## Screens

| Route | Screen |
| --- | --- |
| `/login` | Sign in |
| `/set-password` | Stakeholder invitation |
| `/reset-password` | Password reset preview |
| `/profile` | Profile and settings |
| `/notifications` | Notifications |

The screens use sample data and in-memory UI state. Account actions, messages, and preferences are not connected to a backend. The sign-in preview opens the notifications screen.

The stylesheet requests the design fonts from Google Fonts and provides local fallbacks when unavailable.
