# Md. Raisul Islam — Portfolio Website

A fully responsive personal portfolio website built with **vanilla HTML5, CSS3 and JavaScript** (no frameworks). Showcases skills, experience, education, and projects for Java / Spring Boot / Android full-stack developer roles.

## ✨ Features

- Dark + Light theme toggle (remembers your choice via `localStorage`)
- Fully responsive — mobile, tablet, desktop
- Smooth scroll navigation with mobile hamburger menu
- Animated hero "terminal" typewriter effect
- Sections: Hero, About, Skills, Experience, Education & Training, Projects, GitHub, Certificates, Contact, Footer
- SEO meta tags + Open Graph tags
- Front-end contact form (see note below)
- Respects `prefers-reduced-motion`

## 📁 Folder Structure

```
portfolio/
├── index.html
├── README.md
├── DEPLOYMENT.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   ├── profile.jpg
    │   └── favicon.png
    └── Raisul_Islam_CV.pdf
```

## 🛠 Tech Stack

- HTML5
- CSS3 (CSS variables for theming, CSS Grid & Flexbox, no framework)
- Vanilla JavaScript (ES6)
- Google Fonts: Space Grotesk, Inter, JetBrains Mono

## 🚀 Running Locally

No build step required. Just open `index.html` in a browser, or serve it locally:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## ✏️ Customizing Content

- **Text content**: edit directly in `index.html` — sections are clearly commented (`<!-- ===== SECTION ===== -->`).
- **Colors / fonts**: edit the CSS variables at the top of `assets/css/style.css` (`:root`, `[data-theme="dark"]`, `[data-theme="light"]`).
- **Profile photo**: replace `assets/images/profile.jpg`.
- **CV download**: replace `assets/Raisul_Islam_CV.pdf` with your latest CV (keep the same filename, or update the `href` in the "Download CV" button in `index.html`).
- **Project screenshots**: the project cards currently use placeholder blocks (`.placeholder-img`). Replace with real `<img>` tags pointing to screenshots in `assets/images/`.

## 📬 Contact Form Note

The contact form is front-end only — it does **not** send emails yet. To make it functional without a backend, connect it to a free form service:

- [Formspree](https://formspree.io) — add `action="https://formspree.io/f/YOUR_ID"` and `method="POST"` to the `<form>` tag.
- [EmailJS](https://www.emailjs.com) — send via JavaScript using their SDK.

## 📄 License

Personal portfolio — content and photo belong to Md. Raisul Islam. Code structure is free to reuse/adapt for your own portfolio.
