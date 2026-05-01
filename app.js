// Task manager API 

require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 6000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors('*'));

// In-memory task storage
let tasks = [];
let nextId = 1;
// Create a new task
app.post('/tasks', (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }
    const task = {
        id: nextId++,
        title,
        description,
        completed: false
    };
    tasks.push(task);
    res.status(201).json(task);
});
// Get all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});
// Get a task by ID
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
});
// Update a task
app.put('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const { title, description, completed } = req.body;
    task.title = title;
    task.description = description;
    task.completed = completed;
    res.json(task);
});
// Delete a task
app.delete('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
    tasks.splice(taskIndex, 1);
    res.json({ message: 'Task deleted' });
});

//error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});