# Portfolio Website

A sleek, modern, dark-blue themed personal portfolio website built with Next.js and TailwindCSS.

## Features

- 🎨 Dark, deep-blue tech aesthetic with neon accents
- ✨ Smooth animations and glowing effects
- 🎆 Animated background with floating blobs
- 📱 Fully responsive design
- 🧩 Reusable component architecture

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

### Update Your Information

1. **Intro Section** - Edit `app/page.jsx` to update your name and bio
2. **Education** - Add your education details in the Education section
3. **Experience** - Add your work experience with the ExperienceCard component
4. **Projects** - Showcase your projects using the ProjectCard component
5. **Skills** - Update the technical skills in the Skills section
6. **Contact** - Update social media links and email in the Contact section

### Styling

- Colors are defined in `tailwind.config.js`
- Custom animations are in `tailwind.config.js` and `app/globals.css`
- Background animations are in `components/AnimatedBG.jsx`

## Tech Stack

- Next.js 14+ (App Router)
- React 18
- TailwindCSS 3
- TypeScript (optional)

## Project Structure

```
portfolio/
├── app/
│   ├── layout.jsx      # Root layout with AnimatedBG
│   ├── page.jsx        # Main homepage with all sections
│   └── globals.css     # Global styles and utilities
├── components/
│   ├── AnimatedBG.jsx  # Animated background component
│   ├── EducationCard.jsx
│   ├── ExperienceCard.jsx
│   ├── ProjectCard.jsx
│   └── SkillTag.jsx
├── tailwind.config.js  # Tailwind configuration
└── package.json
```

## Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

