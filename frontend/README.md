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
| `/admin` | Admin dashboard |
| `/admin/users` | User management |
| `/admin/configuration` | System configuration |
| `/admin/logs` | Audit and AI usage log |

The screens use sample data and in-memory UI state. Account actions, messages, and preferences are not connected to a backend. The sign-in preview opens the notifications screen.

Admin controls also use sample data. Connection tests, invitations, and configuration saves do not contact external services.

The stylesheet requests the design fonts from Google Fonts and provides local fallbacks when unavailable.
