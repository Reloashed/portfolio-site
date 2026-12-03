# resh.video

Portfolio website for **resh.video**, a sports, action and event videographer based in Zurich, Switzerland.

Live at [resh.video](https://resh.video).

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) with [shadcn/ui](https://ui.shadcn.com) components (Base UI)
- [React Router](https://reactrouter.com) for client-side routing
- [i18next](https://www.i18next.com) for English / German translations
- [Resend](https://resend.com) for the contact form, via a Vercel serverless function
- Hosted on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev
```

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the dev server                |
| `npm run build`     | Type-check and build for production |
| `npm run preview`   | Preview the production build        |
| `npm run lint`      | Run ESLint                          |
| `npm run format`    | Format code with Prettier           |
| `npm run typecheck` | Run the TypeScript compiler only    |

> The contact form calls `/api/contact`, which only runs on Vercel. To test it locally, use `vercel dev` instead of `npm run dev`.

## Project structure

```
api/
  contact.ts          Serverless function that sends contact form emails via Resend
public/               Logos and favicons
src/
  components/         Header, footer, project grid, page title
    ui/               shadcn/ui components
  i18n/               i18next setup (language is saved in localStorage)
  locales/
    en/translation.json
    de/translation.json
  pages/              Home, Projects, Services, About, Contact, Legal, Privacy
  types/              Shared TypeScript types
vercel.json           SPA rewrites so client-side routes work on refresh
```

## Editing content

All text lives in the translation files, so the English and German content is kept side by side:

- `src/locales/en/translation.json`
- `src/locales/de/translation.json`

### Adding a project

Add an entry to the `projects` array in **both** translation files:

```json
{
  "title": "Project name",
  "category": "Motorsport · Event",
  "videoSrc": "https://media.resh.video/your-video.mp4"
}
```

The first two projects are also shown on the home page.

### Adding a page

1. Create the page in `src/pages/`.
2. Add a `<Route>` in `src/App.tsx`.
3. Add the path to the `rewrites` in `vercel.json`.
4. Add a nav link in `src/components/header.tsx` if needed.

### Adding shadcn/ui components

```bash
npx shadcn@latest add <component>
```

## Environment variables

The contact form needs these variables in Vercel (or in `.env.local` when using `vercel dev`):

| Variable            | Description                                   |
| ------------------- | --------------------------------------------- |
| `RESEND_API_KEY`    | API key from Resend                           |
| `RESEND_FROM_EMAIL` | Verified sender address used for the emails   |

Inquiries are sent to `contact@resh.video`.

## Deployment

Pushing to `main` deploys the site automatically on Vercel.
