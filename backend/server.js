const express = require('express');
const cors = require('cors');

require('dotenv').config();
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 5000;
const Task = require('./models/Task');
// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Smart Task Marketplace API' });
});
app.post('/api/tasks', async (req, res) => {
    try {
    const newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            dueDate: req.body.dueDate,
            createdBy: "65d1a2b3c4d5e6f7a8b9c0d1", // సాంపుల్ MongoDB ObjectId
            assignedTo: "65d1a2b3c4d5e6f7a8b9c0d2" // సాంపుల్ MongoDB ObjectId
        });

        console.log('Task Data Prepared:', newTask);

        // Here you would normally save the task to the database, but for this example, we'll just return the prepared task data
            res.status(201).json({ message: "Task model layout validated successfully!", taskData: newTask });
            taskData: newTask
        res.json({ message: "Task model layout validated successfully!", taskData: newTask });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    if (res.headersSent) {
        return next(err);
    }
    res.status(500).json({ error: 'Something went wrong!' });
});
app.put('/api/users/:id', (req, res) => {
    // Handle user update logic here
    const userId = req.params.id;
    const updatedData = req.body;
    console.log(`Updating user ID: ${userId}`);
    console.log('New Data:', updatedData);
    res.json({ message: `User with ID ${userId} updated successfully`, updatedData: updatedData });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});