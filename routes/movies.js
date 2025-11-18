const express = require('express');
const router = express.Router();

// This route is intentionally public (no passport middleware) so the frontend can fetch movies.
const moviesController = require('../controllers/moviesController');

// GET /movies
router.get('/', (req, res) => {
  try {
    const data = moviesController.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
