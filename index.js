const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const filmRoutes = require('./routes/filmRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/films', filmRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Film API',
        endpoints: {
            'GET /api/films': 'Get all films',
            'GET /api/films/:id': 'Get film by ID',
            'POST /api/films': 'Create new film',
            'PUT /api/films/:id': 'Update film',
            'DELETE /api/films/:id': 'Delete film'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});