# Ticketdesk

A support queue demo built with Next.js, React, and TypeScript. It models an everyday support workflow: find a ticket, prioritize it, and move it toward resolution.

[Live demo](https://jirafek.github.io/ticketdesk-demo/)

![Ticketdesk support queue](docs/queue.png)

## What you can try

- Search by ticket ID, subject, account, or category. Combine that search with a status view and a priority filter.
- Change a ticket's status. The view and totals update immediately; reload the page to confirm the change persisted.
- Narrow the window to mobile size. The table scrolls inside its own region, while the page stays within the viewport.

All tickets and account names are fictional. The app uses no server, credentials, third-party API, or real customer data. Status changes are saved locally in the browser, not shared between users or devices.

## Engineering choices

- **Typed data:** Ticket statuses and priorities are explicit unions shared by the fixtures, UI, and storage validation.
- **Derived state:** Views, metrics, and search results come from one ticket list plus a small map of status overrides, rather than from separately maintained copies.
- **Static hosting:** Next.js exports the app as static assets. Storage is read only after hydration, and the queue remains usable for the current session if storage is blocked.
- **Browser tests:** Playwright checks reload persistence, combinable filters and empty-state recovery, and mobile overflow against a production export.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check production behavior:

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Settings → Pages must use **GitHub Actions** as its source. The workflow picks up the project URL path from Pages, builds with that prefix, and deploys the static export.
