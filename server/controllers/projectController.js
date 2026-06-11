const db = require('../utils/db');

// Mock Project Templates
const templates = {
  blog: {
    name: 'Modern Blog App',
    description: 'A React-based blog with Express/MySQL backend',
    files: [
      { file_name: 'frontend/App.jsx', code: 'import React from "react";\nexport default function App() { return <h1>My Blog</h1>; }' },
      { file_name: 'backend/server.js', code: 'const express = require("express");\nconst app = express();\napp.listen(3000);' },
      { file_name: 'database/schema.sql', code: 'CREATE TABLE posts (id INT, title VARCHAR(255));' }
    ]
  },
  ecommerce: {
    name: 'E-commerce Platform',
    description: 'A full-stack online store template',
    files: [
      { file_name: 'frontend/Home.jsx', code: 'export default function Home() { return <div>Shop Now</div>; }' },
      { file_name: 'backend/routes/products.js', code: 'router.get("/", (req, res) => res.json([]));' },
      { file_name: 'database/schema.sql', code: 'CREATE TABLE products (id INT, price DECIMAL(10,2));' }
    ]
  },
  taskmanager: {
    name: 'Task Manager',
    description: 'A productivity app with task tracking',
    files: [
      { file_name: 'frontend/Dashboard.jsx', code: 'export default function Dashboard() { return <div>Tasks</div>; }' },
      { file_name: 'backend/controllers/taskCtrl.js', code: 'exports.getTasks = (req, res) => res.json([]);' },
      { file_name: 'database/schema.sql', code: 'CREATE TABLE tasks (id INT, status VARCHAR(50));' }
    ]
  }
};

exports.generateProject = async (req, res) => {
  const { prompt } = req.body;
  const userId = req.user.id;

  try {
    // Basic Keyword matching for "AI" effect
    let selectedTemplate = templates.blog; // default
    if (prompt.toLowerCase().includes('shop') || prompt.toLowerCase().includes('ecommerce')) {
      selectedTemplate = templates.ecommerce;
    } else if (prompt.toLowerCase().includes('task') || prompt.toLowerCase().includes('todo')) {
      selectedTemplate = templates.taskmanager;
    }

    const generatedOutput = JSON.stringify({
      project_name: selectedTemplate.name,
      description: selectedTemplate.description,
      files: selectedTemplate.files
    });

    // Save to prompts table
    await db.execute('INSERT INTO prompts (user_id, prompt_text) VALUES (?, ?)', [userId, prompt]);

    // Save to projects table
    const [result] = await db.execute(
      'INSERT INTO projects (user_id, project_name, description, generated_output) VALUES (?, ?, ?, ?)',
      [userId, selectedTemplate.name, selectedTemplate.description, generatedOutput]
    );

    res.status(201).json({
      id: result.insertId,
      project_name: selectedTemplate.name,
      description: selectedTemplate.description,
      generated_output: JSON.parse(generatedOutput)
    });
  } catch (err) {
    res.status(500).json({ message: 'Generation failed', error: err.message });
  }
};

exports.getUserProjects = async (req, res) => {
  const userId = req.user.id;
  try {
    const [projects] = await db.execute('SELECT * FROM projects WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    res.json(projects.map(p => ({
      ...p,
      generated_output: JSON.parse(p.generated_output)
    })));
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed', error: err.message });
  }
};

exports.getProjectById = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    const [projects] = await db.execute('SELECT * FROM projects WHERE id = ? AND user_id = ?', [id, userId]);
    if (projects.length === 0) return res.status(404).json({ message: 'Project not found' });
    
    const project = projects[0];
    res.json({
      ...project,
      generated_output: JSON.parse(project.generated_output)
    });
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed', error: err.message });
  }
};
