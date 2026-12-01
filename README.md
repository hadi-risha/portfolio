# Hadi Risha: Portfolio (v2)

A rebuilt, responsive one-page portfolio. React 19, Vite, Tailwind CSS v4, Framer Motion, EmailJS.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Contact form

Copy your EmailJS values into `.env` (not committed):

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

The template receives `firstName`, `lastName`, `phone`, `email`, `message`.

## Where to edit content

| What | File |
| --- | --- |
| Name, links, nav, roles, skills, services | `src/data/site.js` |
| Projects (text, tech, links, images) | `src/data/projects.js` |
| Colors and theme tokens | `src/index.css` (`:root` and `[data-theme="dark"]`) |
