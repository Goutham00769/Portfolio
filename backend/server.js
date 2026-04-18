/**
 * Goutham's Portfolio - Backend API Server
 * Stack: Node.js + Express + MongoDB (with in-memory fallback)
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// ─── In-Memory Project Data (fallback if MongoDB not connected) ───────────────
let projects = [
  {
    id: 1,
    title: "To-Do List App",
    description:
      "A fully functional task management app with the ability to add, edit, delete, and mark tasks as complete. Uses localStorage for persistent data across sessions — no backend needed.",
    techStack: ["HTML", "CSS", "JavaScript", "localStorage"],
    githubLink: "https://github.com/goutham",
    liveLink: "https://goutham-todo.netlify.app",
    category: "Productivity",
    featured: true,
  },
  {
    id: 2,
    title: "Weather App",
    description:
      "Real-time weather application that fetches live data from the OpenWeatherMap API. Search any city globally and get current temperature, humidity, wind speed, and weather conditions.",
    techStack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
    githubLink: "https://github.com/goutham",
    liveLink: "https://goutham-weather.netlify.app",
    category: "API Integration",
    featured: true,
  },
  {
    id: 3,
    title: "Spotify Clone",
    description:
      "A pixel-perfect UI clone of the Spotify web player. Focuses heavily on CSS Flexbox/Grid layout, dark theme design, and responsive design patterns. Includes a functional music player interface.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/goutham",
    liveLink: "https://goutham-spotify.netlify.app",
    category: "UI Clone",
    featured: true,
  },
  {
    id: 4,
    title: "Online Bookstore",
    description:
      "A frontend e-commerce project for an online bookstore. Features a product catalog with filtering, a shopping cart, and a checkout page. Built with clean, semantic HTML and modern CSS.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/goutham",
    liveLink: "https://goutham-bookstore.netlify.app",
    category: "E-Commerce",
    featured: false,
  },
];

// ─── MongoDB Integration (optional) ───────────────────────────────────────────
let useMongoose = false;
let Project;

async function connectMongo() {
  try {
    const mongoose = require('mongoose');
    const MONGO_URI =
      process.env.MONGO_URI || 'mongodb://localhost:27017/goutham_portfolio';

    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const projectSchema = new mongoose.Schema(
      {
        title:       { type: String, required: true },
        description: { type: String, required: true },
        techStack:   { type: [String], default: [] },
        githubLink:  { type: String, default: '' },
        liveLink:    { type: String, default: '' },
        category:    { type: String, default: 'General' },
        featured:    { type: Boolean, default: false },
      },
      { timestamps: true }
    );

    Project = mongoose.model('Project', projectSchema);
    useMongoose = true;
    console.log('✅ MongoDB connected successfully');

    // Seed initial data if collection is empty
    const count = await Project.countDocuments();
    if (count === 0) {
      await Project.insertMany(projects);
      console.log('🌱 Seeded initial project data into MongoDB');
    }
  } catch (err) {
    console.log('⚠️  MongoDB not available — using in-memory data instead');
  }
}

connectMongo();

// ─── Routes ───────────────────────────────────────────────────────────────────

/** Health check */
app.get('/', (req, res) => {
  res.json({
    message: "Goutham's Portfolio API is running 🚀",
    endpoints: {
      'GET /projects':        'Fetch all projects',
      'GET /projects/:id':    'Fetch single project',
      'POST /projects':       'Add new project (admin)',
      'DELETE /projects/:id': 'Remove project (admin)',
    },
  });
});

/** GET /projects — Fetch all projects */
app.get('/projects', async (req, res) => {
  try {
    if (useMongoose) {
      const data = await Project.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: data.length, data });
    }
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** GET /projects/:id — Fetch single project */
app.get('/projects/:id', async (req, res) => {
  try {
    if (useMongoose) {
      const project = await Project.findById(req.params.id);
      if (!project) return res.status(404).json({ success: false, error: 'Not found' });
      return res.json({ success: true, data: project });
    }
    const project = projects.find((p) => p.id === parseInt(req.params.id));
    if (!project) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** POST /projects — Add new project */
app.post('/projects', async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink, category, featured } =
      req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, error: 'Title and description are required' });
    }

    if (useMongoose) {
      const newProject = await Project.create({
        title, description, techStack, githubLink, liveLink, category, featured,
      });
      return res.status(201).json({ success: true, data: newProject });
    }

    const newProject = {
      id: projects.length + 1,
      title, description,
      techStack: techStack || [],
      githubLink: githubLink || '',
      liveLink:   liveLink   || '',
      category:   category   || 'General',
      featured:   featured   || false,
    };
    projects.push(newProject);
    res.status(201).json({ success: true, data: newProject });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/** POST /contact — Handle contact form submissions */
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required' });
  }
  // In production, integrate nodemailer or a mail service here
  console.log(`📩 New message from ${name} <${email}>: ${message}`);
  res.json({ success: true, message: 'Message received! Goutham will get back to you soon.' });
});

/** DELETE /projects/:id — Remove project (admin) */
app.delete('/projects/:id', async (req, res) => {
  try {
    if (useMongoose) {
      await Project.findByIdAndDelete(req.params.id);
      return res.json({ success: true, message: 'Project deleted' });
    }
    projects = projects.filter((p) => p.id !== parseInt(req.params.id));
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Docs:  http://localhost:${PORT}/\n`);
});
