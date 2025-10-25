"use strict";
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/project.js');

const app = express();
const port = 3000;

// Connect to MongoDB Atlas
async function connectToMongo() {
    const {MONGO_USER, MONGO_PASSWORD, MONGO_DB, MONGO_CLUSTER} = process.env;
    const uri = `mongodb+srv://${MONGO_USER}:${MONGO_PASSWORD}@${MONGO_CLUSTER}/${MONGO_DB}`;

    try {
        await mongoose.connect(uri);
        console.log(`Connected to MongoDB at ${uri}`);
    } catch (err) {
        console.error(`Error connecting to MongoDB: ${err.message}`);
    }
}

// Initialize MongoDB connection
connectToMongo();

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static assets from frontend directory
app.use(express.static('frontend'));

// Serve node_modules for Bootstrap and Font Awesome
app.use('/node_modules', express.static('node_modules', {
    setHeaders: (res, path) => {
        if (path.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        } else if (path.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }
    }
}));

// Middleware to validate token
function validateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    if(!authHeader || authHeader !== 'Bearer demo-token'){
        return res.status(401).json({error: 'Unauthorized'});
    }
    next();
}

// GET /projects: Retrieve all projects
app.get('/projects', validateToken, async (req, res) => {
    try {
        const projects = await Project.find({});
        res.json(projects);
    } catch (error) {
        console.error(`[ERROR] Error fetching projects: ${error.message}`);
        res.status(500).json({error: 'Internal server error'});
    }
});

// POST /projects: Create a new project
app.post('/projects', validateToken, async (req, res) => {
    const {id, title, description, skills} = req.body;

    try {
        const newProject = await Project.create({id, title, description, skills});
        console.log('[INFO] Inserted new project successfully', newProject);
        res.status(201).json(newProject);
    } catch (error) {
        console.error(`[ERROR] Error creating project: ${error.message}`);
        res.status(500).json({error: 'Internal server error'});
    }
});

// DELETE /projects/:id: Delete a project
app.delete('/projects/:id', validateToken, async (req, res) => {
    const projectId = req.params.id;

    try {
        const result = await Project.findOneAndDelete({id: projectId});
        if (!result) {
            return res.status(404).json({ error: 'Project not found' });
        }
        console.log(`[INFO] Project deleted successfully: ${projectId}`);
        res.status(200).json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error(`[ERROR] Error deleting project: ${error.message}`);
        res.status(500).json({error: 'Internal server error'});
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});