# 🚀 Lincy D — Portfolio Website

A premium, fully responsive personal portfolio built with **React.js + Vite**, **Tailwind CSS**, **Framer Motion**, and a **Node.js/Express + Nodemailer** contact backend.

---

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── assets/               # Images, icons, fonts
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky nav with mobile menu
│   │   ├── Hero.jsx          # Animated hero section
│   │   ├── About.jsx         # Bio + stats + trait cards
│   │   ├── Skills.jsx        # Animated progress bars by category
│   │   ├── Projects.jsx      # Project cards with links
│   │   ├── Education.jsx     # Timeline + certifications
│   │   ├── Contact.jsx       # Contact form (posts to backend)
│   │   ├── Footer.jsx        # Footer with links
│   │   └── Loader.jsx        # Fullscreen loading screen
│   ├── pages/
│   │   └── Home.jsx          # Assembles all sections
│   ├── layouts/
│   │   └── MainLayout.jsx    # Wraps pages with Navbar + Footer
│   ├── styles/
│   │   └── animations.css    # Keyframes & utility animation classes
│   ├── App.jsx               # Root with loader gate
│   ├── main.jsx              # ReactDOM entry
│   └── index.css             # Tailwind + global styles
│
├── backend/
│   ├── server.js             # Express app entry
│   ├── routes/
│   │   └── contactRoutes.js  # POST /api/contact (rate-limited)
│   ├── controllers/
│   │   └── contactController.js  # Nodemailer logic + auto-reply
│   ├── .env.example          # Environment variable template
│   └── package.json
│
├── index.html                # Vite entry with Google Fonts
├── vite.config.js            # Vite + dev proxy to backend
├── tailwind.config.js        # Custom theme (Syne, DM Sans, JetBrains Mono)
├── postcss.config.js
└── package.json
```

---

## ⚡ Quick Start

### 1. Clone & install frontend

```bash
cd portfolio
npm install
```

### 2. Install backend

```bash
cd backend
npm install
```

### 3. Configure backend environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your Gmail credentials (see SMTP Setup below)
```

### 4. Run both servers

**Terminal 1 — Frontend (Vite dev server on port 3000):**
```bash
# from portfolio/ root
npm run dev
```

**Terminal 2 — Backend (Express on port 5000):**
```bash
cd backend
npm run dev    # uses nodemon (auto-restart)
# or: npm start
```

The Vite proxy (`vite.config.js`) forwards `/api/*` from port 3000 → 5000 automatically during development.

---

## 📧 SMTP Setup (Gmail App Password)

The contact form uses **Nodemailer with Gmail**. You need a **Gmail App Password** (NOT your regular password).

### Steps:

1. Go to your **Google Account** → **Security**
2. Enable **2-Step Verification** (required)
3. Go to **App passwords** (search "App passwords" in the search bar)
4. Choose **Mail** → **Other (Custom name)** → type "Portfolio"
5. Copy the **16-character password** Google generates

### Fill in `backend/.env`:

```env
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop     # 16-char app password (spaces OK or remove them)
RECIPIENT_EMAIL=lincylincy936@gmail.com
PORT=5000
NODE_ENV=development
```

> **Security:** Never commit `.env` to Git. It's already in `.gitignore`.

---

## 🏗 Build for Production

```bash
# Frontend
npm run build
# Output: dist/

# Preview build locally
npm run preview
```

---

## 🌐 Deployment

### Frontend → Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Or push to GitHub and import into [vercel.com](https://vercel.com).

### Backend → Render

1. Push `backend/` to a GitHub repo (or monorepo)
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set **Build command:** `npm install`
4. Set **Start command:** `node server.js`
5. Add Environment Variables in Render dashboard:
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `RECIPIENT_EMAIL`
   - `NODE_ENV=production`
6. Update `backend/server.js` CORS origin with your Vercel URL

### After deploying backend

Update `vite.config.js` proxy target (dev only) and set your production API URL.
In production, the frontend calls `/api/contact` — configure your hosting to proxy or update the fetch URL directly.

---

## 🎨 Customisation

| What | Where |
|------|-------|
| Profile photo | Replace the placeholder div in `Hero.jsx` with `<img src="/profile.jpg" />` — add `profile.jpg` to `public/` |
| Name / bio | `Hero.jsx`, `About.jsx`, `Footer.jsx` |
| Skills & percentages | `Skills.jsx` → `SKILL_GROUPS` array |
| Projects | `Projects.jsx` → `PROJECTS` array |
| Education / certs | `Education.jsx` → `EDUCATION` & `CERTS` arrays |
| Social links | Search `lincyd08`, `lincyBosco`, `lincylincy936` across components |
| Theme colors | `tailwind.config.js` → `colors` section |
| Fonts | `tailwind.config.js` → `fontFamily` + `index.html` Google Fonts link |

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Icons | React Icons 5 |
| Routing | React Router 6 |
| Backend | Node.js + Express 4 |
| Email | Nodemailer + Gmail SMTP |
| Rate Limiting | express-rate-limit |
| Deployment (FE) | Vercel |
| Deployment (BE) | Render |

---

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (frontend) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview prod build locally |
| `cd backend && npm run dev` | Start backend with nodemon |
| `cd backend && npm start` | Start backend (production) |

---

## 🔒 Security Notes

- Rate limiting: 5 contact submissions per IP per 15 minutes
- Input validation on both frontend and backend
- CORS restricted to known origins in production
- No credentials are hardcoded; all via `.env`

---

*Built with ❤️ for Lincy D's portfolio*
