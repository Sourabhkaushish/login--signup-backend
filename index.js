require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const routes = require('./Routes/UserRoutes');
const verifyToken = require('./Middleware/authMiddleware');

app.use(cors({
    origin: '*'
}));

app.use(express.json()); // body-parser

// Serve frontend files
app.use(express.static(path.join(__dirname, 'frontend')));

app.get("/", (req, res) => {
    res.send("Backend is working ");
});

// Main auth routes -> /pages/signup and /pages/login
app.use('/pages', routes);

// Example of a protected route - only accessible with a valid token
app.get('/pages/profile', verifyToken, (req, res) => {
    res.json({ message: "This is protected data", user: req.user });
});

const PORT = process.env.PORT || 8888;
app.listen(PORT, () => {
    console.log(`Server is running fine at ${PORT}`);
});
