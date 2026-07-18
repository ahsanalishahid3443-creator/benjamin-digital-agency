# NexaAI — Premium AI Agency Website

Next.js 14 + Tailwind CSS. Dark premium theme, glassmorphism cards, blue accent,
fully responsive, SEO-ready.

## 📁 What's inside
- `app/` — pages, layout, global styles, sitemap
- `components/` — Navbar, Hero, Services, About, Portfolio, Testimonials, Pricing, FAQ, Contact, Footer, WhatsAppButton
- `public/` — static assets (robots.txt etc.)

---

## 🚀 Run it locally (English)

**Requirements:** Node.js 18+ and npm (already listed in your Day-1 setup steps).

1. Open this folder in VS Code / terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open **http://localhost:3000** in your browser.

That's it — the site is live locally with hot reload.

### Build for production
```bash
npm run build
npm start
```

---

## 🚀 Isko run kaise karna hai (Roman Urdu)

1. Is `nexaai` folder ko VS Code mein open karo.
2. Terminal mein ye command chalao (packages install karne ke liye):
   ```bash
   npm install
   ```
3. Phir website chalane ke liye:
   ```bash
   npm run dev
   ```
4. Browser mein `http://localhost:3000` open karo — website live dikh jayegi.

Koi change karo to save karte hi browser automatically update ho jayega.

---

## 🌐 Deploy to GitHub + Vercel

1. **GitHub par upload:**
   ```bash
   git init
   git add .
   git commit -m "NexaAI website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/nexaai-website.git
   git push -u origin main
   ```
2. **Vercel par deploy:**
   - [vercel.com](https://vercel.com) par jao, GitHub se login karo.
   - "Add New Project" → apna `nexaai-website` repo select karo.
   - Framework auto-detect hoga (Next.js) — bas "Deploy" click karo.
   - 1–2 minute mein live URL mil jayega (e.g. `nexaai-website.vercel.app`).

---

## ✏️ Customize
- **Colors / fonts:** `tailwind.config.js` and `app/globals.css`
- **Copy / content:** edit the arrays at the top of each file in `components/`
- **WhatsApp number:** replace `10000000000` in `Contact.jsx` and `WhatsAppButton.jsx`
- **Email:** replace `hello@nexaai.com` in `Contact.jsx`
- **Metadata / SEO:** `app/layout.js`
- **Contact form:** currently shows a "sent" state only (no backend). Wire it to
  Formspree, Resend, or an API route under `app/api/contact/route.js` when ready.

## ✅ Day-by-day checklist status
- Day 1 (Navbar, Hero, CTAs, client logos, stats): done
- Day 2 (Services, About, Portfolio x6, Testimonials x6): done
- Day 3 (Pricing, FAQ, Contact, WhatsApp, Footer, SEO basics): done
- Deployment (GitHub + Vercel): follow steps above
