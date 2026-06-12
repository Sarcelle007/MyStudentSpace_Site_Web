const express = require('express');
const router = express.Router();
const coursController = require('../controllers/cours.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/mes-cours', coursController.getMesCours);
router.get('/:id', coursController.getCoursDetails);

module.exports = router;