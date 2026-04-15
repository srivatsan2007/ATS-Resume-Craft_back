const express = require('express');
const router = express.Router();
const { getResumes, saveResumes, incrementDownload, unlockPremium } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');

// All resume routes are protected
router.use(protect);

// GET  /api/resumes         — fetch all resumes for logged-in user
router.get('/', getResumes);

// PUT  /api/resumes         — save/overwrite all resumes
router.put('/', saveResumes);

// POST /api/resumes/download — increment download counter
router.post('/download', incrementDownload);

// POST /api/resumes/premium  — unlock premium status
router.post('/premium', unlockPremium);

module.exports = router;
