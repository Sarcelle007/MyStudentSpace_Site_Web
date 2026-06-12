const express = require('express');
const router = express.Router();
const noteController = require('../controllers/note.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/mes-notes', noteController.getMesNotes);

module.exports = router;