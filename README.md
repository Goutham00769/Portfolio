# 🚀 Goutham's Developer Portfolio

A full-stack personal portfolio website for a frontend developer — built with HTML, CSS, JavaScript (frontend) and Node.js + Express + MongoDB (backend).

---

## 📁 Folder Structure

```
portfolio/
├── frontend/
│   ├── index.html        # Main portfolio page
│   ├── style.css         # All styles (dark theme, responsive, animations)
│   └── app.js            # Frontend JS (API fetch, typewriter, animations, form)
│
├── backend/
│   ├── server.js         # Express API server
│   └── package.json      # Node dependencies
│
└── README.md
```

---

## ⚡ Features

### Frontend
- Dark/light theme toggle (persisted in localStorage)
- Typewriter animation in hero section
- Scroll-triggered reveal animations
- Animated skill progress bars
- Sticky navbar with active section highlighting
- Project filter by category
- Dynamic project cards fetched from the backend API
- Contact form (sends to backend `/contact` endpoint)
- Fully responsive (mobile, tablet, desktop)
- Graceful fallback — works without a backend

### Backend (Node.js + Express)
- `GET  /projects`     — Returns all projects as JSON
- `GET  /projects/:id` — Returns a single project by ID
- `POST /projects`     — Add a new project (admin)
- `POST /contact`      — Handle contact form submissions
- `DELETE /projects/:id` — Remove a project
- CORS enabled for frontend-backend communication
- Works with **MongoDB** (if available) or **in-memory fallback**

---

## 🛠 Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) v16+
- (Optional) [MongoDB](https://www.mongodb.com/try/download/community) running locally OR a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

---

### 1. Clone / Download the project

```bash
# Navigate to the project folder
cd portfolio
```

---

### 2. Start the Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start in development mode (auto-restarts on changes)
npm run dev

# OR start normally
npm start
```

The API will be running at: **http://localhost:5000**

#### (Optional) Connect MongoDB

By default, the backend uses **in-memory data**. To persist data with MongoDB:

1. Install MongoDB locally or create a free cluster at [MongoDB Atlas](https://cloud.mongodb.com)
2. Set the `MONGO_URI` environment variable before starting:

```bash
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/goutham_portfolio npm run dev

# MongoDB Atlas
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/goutham_portfolio npm run dev
```

---

### 3. Start the Frontend

The frontend is pure HTML/CSS/JS — no build step needed!

**Option A — Open directly in browser:**
```
Open portfolio/frontend/index.html in your browser
```

**Option B — Use a local server (recommended to avoid CORS issues):**
```bash
# Using VS Code Live Server extension (recommended)
# OR using Python:
cd frontend
python3 -m http.server 3000
# Open http://localhost:3000
```

---

## 🔗 API Endpoints Reference

| Method | Endpoint        | Description            | Body                                              |
|--------|-----------------|------------------------|---------------------------------------------------|
| GET    | /projects       | Get all projects        | —                                                 |
| GET    | /projects/:id   | Get project by ID       | —                                                 |
| POST   | /projects       | Add a new project       | `{ title, description, techStack[], githubLink, liveLink, category, featured }` |
| POST   | /contact        | Send a contact message  | `{ name, email, message }`                        |
| DELETE | /projects/:id   | Delete a project        | —                                                 |

### Example — Add a project via cURL:
```bash
curl -X POST http://localhost:5000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "description": "A cool new project I built.",
    "techStack": ["HTML", "CSS", "JavaScript"],
    "githubLink": "https://github.com/goutham/new-project",
    "liveLink": "https://new-project.netlify.app",
    "category": "Productivity",
    "featured": true
  }'
```

---

## 🌐 Deployment

### Frontend → Netlify / Vercel / GitHub Pages
1. Push the `frontend/` folder to GitHub
2. Connect to Netlify/Vercel
3. Set publish directory to `frontend/`

### Backend → Render / Railway / Fly.io
1. Push the `backend/` folder to GitHub
2. Connect to Render (free tier available)
3. Set environment variable `MONGO_URI` to your Atlas connection string
4. Update `CONFIG.API_BASE` in `frontend/app.js` to your deployed backend URL

---

## 🛠 Tech Stack

| Layer     | Technology                 |
|-----------|----------------------------|
| Frontend  | HTML5, CSS3, JavaScript ES6+ |
| Backend   | Node.js, Express.js        |
| Database  | MongoDB (mongoose) + in-memory fallback |
| Fonts     | Syne (display), DM Sans (body) |
| Icons     | Font Awesome 6             |

---

## 📬 Contact

Built by **Goutham** — Frontend Developer  
📧 goutham@email.com  
🐙 [github.com/goutham](https://github.com/goutham)
