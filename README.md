# The Next Creative Pick — Yash Nayak

An interactive, cinematic internship pitch website built with React, Vite, Framer Motion and Three.js. The supplied FBX model is included at `public/models/yash-avatar.fbx` and loaded in the 3D profile section.

## Run locally

1. Install Node.js (18 or newer recommended).
2. Extract this ZIP.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

The production build is created in `dist/`.

## Where to replace the 3D model

The current model is `public/models/yash-avatar.fbx`. To replace it, use the same filename and path, or update the URL in `src/components/Avatar.jsx`.

## Customise your content

- Skills and descriptions: `src/pages/Home.jsx` (`skills` array)
- Project description: `src/pages/Home.jsx` (StyleBuddy AI section)
- Convince page reasons: `src/pages/Convince.jsx` (`reasons` array)
- Global styles and responsive breakpoints: `src/styles.css`

## Notes

- This is a React website that uses Framer Motion for animation; it is not a project hosted inside the Framer no-code editor.
- The YES action is a celebratory demo interaction. It does not send an application or contact Jio Creative Labs.
- The NO action navigates to `/convince`.
- The site uses Google Fonts, so the font files load from Google when the browser is online. The rest of the site runs locally.
