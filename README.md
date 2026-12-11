# Alish Christian Portfolio

A single-page portfolio built with Vite, React, and custom CSS. No backend is required.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

# Personal Portfolio Website

A modern, responsive personal portfolio website designed to showcase my professional profile, technical skills, projects, work experience, and achievements.

The portfolio features a clean editorial design, interactive elements, dark and light themes, and an original pixel-art mascot to create a unique browsing experience.

## ✨ Features

- **Modern UI:** Clean, minimal, and responsive design.
- **Dark & Light Mode:** Theme selection with saved user preference.
- **Interactive Mascot:** Original pixel-art mascot with multiple animations and messages.
- **About Me:** Introduction and professional background.
- **Projects:** Showcase of personal and professional projects.
- **Experience & Education:** Display career history and academic background.
- **Technical Skills:** Organized presentation of technical expertise.
- **Resume Download:** Easily accessible PDF resume.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Performance:** Lightweight animations and optimized static build.
- **Accessibility:** Keyboard focus indicators and reduced-motion support.

## 🛠️ Tech Stack

- **Frontend:** React, JavaScript, HTML5, CSS3
- **Build Tool:** Vite
- **Styling:** CSS Custom Properties
- **Deployment:** Vercel / Netlify / GitHub Pages

## 📁 Project Structure

```text
portfolio/
│
├── public/
│   └── assets/
│       ├── img/
│       │   └── profile.webp
│       ├── mascot/
│       │   └── spritesheet.svg
│       └── resume.pdf
│
├── src/
│   ├── components/
│   ├── data/
│   │   └── content.js
│   ├── styles.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <https://github.com/Alish-Christian/portfolio_me.git>
```

### 2. Navigate to the Project Directory

```bash
cd portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## ✏️ Customization

The portfolio is designed to make content management simple.

### Update Portfolio Content

All portfolio information is managed in:

```text
src/data/content.js
```

You can update:

- Personal introduction and profile information.
- Projects and descriptions.
- Work experience and education.
- Technical skills.
- Social media links.
- Mascot messages and configuration.

Most content updates can be made without modifying component code.

### Update Profile Picture

Add your profile image here:

```text
public/assets/img/profile.webp
```

### Update Resume

Replace the existing resume with your PDF:

```text
public/assets/resume.pdf
```

The Resume button is already configured to use this path.

### Customize Theme

Theme colors and styling variables are defined in:

```text
src/styles.css
```

Update the `--accent` CSS variable in both dark and light theme configurations to customize the accent color.

### Customize Mascot

Replace the mascot sprite sheet:

```text
public/assets/mascot/spritesheet.svg
```

You can also customize animation settings, sprite dimensions, frame counts, FPS, and messages through `content.mascot` in `src/data/content.js`.

## 🌐 Deployment

This project uses Vite and generates a production-ready static website.

### Deploy with Vercel

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Configure the build settings:

   - Build Command: `npm run build`
   - Output Directory: `dist`

4. Deploy your website.

### Deploy with Netlify

1. Connect your GitHub repository to Netlify.
2. Configure the build settings:

   - Build Command: `npm run build`
   - Publish Directory: `dist`

3. Deploy your website.

### GitHub Pages

For GitHub Pages, configure the `base` option in `vite.config.js` according to your repository name, then build and deploy the generated `dist/` directory using GitHub Actions.

## 📱 Responsive Design

The website is designed to work across different screen sizes, including:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile devices.

The mascot is automatically hidden on smaller screens to maintain a clean browsing experience.

## ⚡ Performance & Accessibility

- Lightweight CSS-based animations.
- Reduced-motion preference support.
- Responsive layouts.
- Optimized static production build.
- Accessible focus indicators.
- Browser-based theme preference detection.

## 📄 License

This project is intended to serve as my personal portfolio.

Feel free to explore the code and use it as inspiration for your own portfolio. Please do not reuse my personal information, photographs, or original assets without permission.

---

**Built with passion, creativity, and a focus on continuous learning.**
