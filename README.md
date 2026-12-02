# Mayank Wane — Personal Portfolio

A modern, responsive, single-page portfolio built with plain **HTML, CSS, and Vanilla JavaScript** (zero frameworks, zero build step) for direct hosting on **GitHub Pages**.

## Folder Structure

```text
Portfolio/
├── index.html               # Semantic HTML structure & SEO metadata
├── css/
│   └── style.css            # Deep navy + teal/cyan theme, dark/light modes, responsive layout
├── js/
│   ├── data.js              # All personal info, skills, projects, and certificates (EDIT HERE)
│   └── main.js              # Dynamic rendering, theme toggle, filters, lightbox, contact form
├── assets/
│   ├── resume.pdf           # Your downloadable resume PDF
│   └── certificates/        # Certificate images (.png, .jpg, .svg)
└── README.md
```

---

## 1. How to Edit Your Details

Almost all portfolio content lives in **`js/data.js`**. Open `js/data.js` and search for **`EDIT HERE`** comments:

- **Personal Info & Links (`profile`)**: Update your bio, tagline, LinkedIn URL (`mayank-wane` vs `mayank_wane`), or add a `formspreeEndpoint` if you want form submissions sent directly without opening an email app.
- **Technical Skills (`technicalSkills`)**: Add Databases (e.g., MySQL, MongoDB) or CS Fundamentals (e.g., DSA, OOP, DBMS, OS, CN) by replacing the `isPlaceholder: true` entries.
- **Projects (`projects`)**: Add GitHub repository links, live Render demo URLs, and Sentinel Eye's tech stack tags.
- **SEO & Open Graph (`index.html`)**: Search for `EDIT HERE` in `index.html` to update `og:url` once deployed.
- **Resume (`assets/resume.pdf`)**: Replace `assets/resume.pdf` anytime with an updated resume using the same filename.

---

## 2. How to Add New Certificates

1. Copy your certificate image (`.png`, `.jpg`, `.webp`, or `.svg`) into `assets/certificates/`.
   - *(Right now, the 7 certificates from your resume use generated SVG previews—replace them with your original image files when ready.)*
2. Open `js/data.js` and add a new object inside the `certificates` array:

```js
{
  title: "Certificate Title",
  issuer: "Issuing Organization",
  date: "Month Year",
  category: "Programming", // Options: "Programming", "Web Dev", "Cloud", "Others"
  image: "assets/certificates/your-certificate.png",
  verifyUrl: "https://www.credly.com/badges/your-link" // Leave "" if unavailable
}
```

The gallery grid, category filter buttons, and lightbox modal update automatically from `data.js`.

---

## 3. How to Deploy on GitHub Pages

1. Create a GitHub repository (for example, `mayankwane.github.io` for your root URL `https://mayankwane.github.io`, or `portfolio`).
2. Push all files from this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/mayankwane/mayankwane.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes and visit your live GitHub Pages URL!

---

## Preview Locally

Run any static HTTP server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
