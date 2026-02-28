# (Vite + React + Tailwind + Swiper)

## Setup
```bash
npm install
npm run dev
```

## Notes
- Font: Inter is loaded from Google Fonts in `index.html`.
- Carousel: Swiper is used in `src/components/ProjectCarousel.jsx`.
- Pages:
  - Home: `/`
  - CV: `/cv`

## Replace images
Edit `src/data/projects.js` and replace `slides` with real images:
```js
slides: [
  { src: "/images/project-01-01.jpg", alt: "..." },
  { src: "/images/project-01-02.jpg", alt: "..." },
]
```
Put the files in `public/images/`.
