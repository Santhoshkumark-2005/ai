const express = require('express');
const { generateProject, getUserProjects, getProjectById } = require('../controllers/projectController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/generate', auth, generateProject);
router.get('/history', auth, getUserProjects);
router.get('/:id', auth, getProjectById);

module.exports = router;
