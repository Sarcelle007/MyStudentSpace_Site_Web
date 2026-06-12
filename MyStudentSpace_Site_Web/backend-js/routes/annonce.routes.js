const express = require('express');
const router = express.Router();
const annonceController = require('../controllers/annonce.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/', annonceController.getAllAnnonces);
router.get('/urgentes', annonceController.getAnnoncesUrgentes);

module.exports = router;