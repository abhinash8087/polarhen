# PolarHen IT Studio Website (`polarhen.com`)

Pure **HTML, CSS, and JavaScript** company website for **PolarHen** (`polarhen.com`), showcasing **QuizVerse** as one of PolarHen's software products alongside room for future apps and company capabilities.

## Structure
- `index.html` — PolarHen company homepage (Hero, Capabilities, Filterable Apps Portfolio with QuizVerse + upcoming products, Engineering Principles, Contact Form).
- `quizverse/privacy/index.html` — Privacy Policy at `https://polarhen.com/quizverse/privacy`.
- `quizverse/terms/index.html` — Terms of Service at `https://polarhen.com/quizverse/terms`.
- `app-ads.txt` — AdMob verification file at `https://polarhen.com/app-ads.txt`.
- `assets/css/styles.css` & `assets/js/main.js` — Dark/light studio styling and vanilla JS interactions.

## Adding Future Apps
Duplicate one `<article class="card app-card" data-category="...">` card inside `#products` in `index.html`, and add `<your-app>/privacy/index.html` & `<your-app>/terms/index.html` using the shared `../../assets/css/styles.css` stylesheet.

## Preview Locally
```bash
cd website
python3 -m http.server 8080
```
Open `http://localhost:8080`.
