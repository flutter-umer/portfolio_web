# Muhammad Umer Nadeem — Portfolio

A premium, production-quality personal portfolio website built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**.

## 🚀 Quick Start

No build step required. Open `index.html` directly in a browser, or use a local server:

```bash
# Using VS Code Live Server extension (recommended)
# Right-click index.html → Open with Live Server

# Or using Node.js http-server
npx http-server . -p 3000 -o
```

## 📁 Project Structure

```
portfolio/
├── index.html              # Main HTML (single-page portfolio)
├── assets/
│   ├── images/
│   │   ├── profile/        # ← Place photo.jpg here
│   │   └── projects/       # ← Place project screenshots here
│   ├── cv/                 # ← Place resume.pdf here
│   └── icons/              # Custom icons (if any)
├── css/
│   └── style.css           # Custom CSS (design tokens + components)
├── js/
│   ├── config.js           # ← ALL personalisation lives here
│   ├── theme.js            # Dark/Light mode
│   ├── nav.js              # Navigation, hamburger, scroll spy
│   ├── animations.js       # IntersectionObserver animations
│   ├── projects.js         # Dynamic project cards + modal
│   ├── services.js         # Dynamic service cards
│   ├── techstack.js        # Dynamic tech stack tiles
│   └── main.js             # App entry point
└── README.md
```

## 🛠️ How to Customise

**Everything is configured in [`js/config.js`](js/config.js).** You should not need to edit `index.html` for content changes.

### 1. Add Your Profile Photo
Place your photo at:
```
assets/images/profile/photo.jpg
```
Recommended: 400×400px minimum, square crop. If the image is missing, a placeholder is shown automatically.

### 2. Add Your CV / Resume
Place your PDF at:
```
assets/cv/resume.pdf
```
The "Download CV" button will then work correctly.

### 3. Update Personal Information
Edit `js/config.js`:
```js
name: "Muhammad Umer Nadeem",
email: "yourreal@email.com",   // ← update this
github: "https://github.com/flutter-umer",
linkedin: "https://linkedin.com/in/yourname",  // ← add your LinkedIn
```

### 4. Add Project Screenshots
Place images at:
```
assets/images/projects/food-factory.png
assets/images/projects/quran-tutoring.png
assets/images/projects/gemini-chat.png
assets/images/projects/car-rental.png
assets/images/projects/weather.png
```
Recommended: 800×450px (16:9 ratio). If images are missing, an elegant placeholder is shown.

### 5. Add GitHub / Live Demo URLs
In `js/config.js`, find the `projects` array and add URLs:
```js
{
  title: "Food Factory Management System",
  github: "https://github.com/flutter-umer/food-factory",  // ← add here
  liveDemo: "",  // ← add live demo URL if available
}
```
Buttons are automatically hidden if URLs are empty.

### 6. Add LinkedIn URL
In `js/config.js`:
```js
linkedin: "https://linkedin.com/in/your-profile-name",
```

### 7. Update Services
Edit the `services` array in `js/config.js` to change service titles, descriptions, or capabilities.

### 8. Add More Projects
Add new entries to the `projects` array in `js/config.js`. Cards are generated automatically.

## 🎨 Design

- **Dark mode first** with full light mode support
- **Cyan accent** (`#00E5FF`) used for CTAs, highlights, hover states
- **Fonts**: Inter + Manrope from Google Fonts
- **Icons**: Font Awesome 6 + Devicon for tech stack logos
- Theme persists across page refreshes via `localStorage`

## 📦 Dependencies (CDN — no install required)

| Library | Purpose |
|---|---|
| Tailwind CSS | Utility-first CSS framework |
| Font Awesome 6 | UI icons |
| Devicon | Technology brand icons |
| Google Fonts (Inter, Manrope) | Typography |

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on all interactive elements
- Keyboard-friendly navigation
- Focus-visible states
- Screen-reader friendly structure

## 📄 License

Personal portfolio — all rights reserved. © 2026 Muhammad Umer Nadeem.
