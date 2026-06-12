const express = require('express');
const router = express.Router();
const tutoratController = require('../controllers/tutorat.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/offres', tutoratController.getAllOffres);
router.post('/inscrire', tutoratController.inscrireTutorat);
router.get('/mes-inscriptions', tutoratController.getMesInscriptions);
router.delete('/annuler/:id_inscription', tutoratController.annulerInscription);
router.get('/recommandations', tutoratController.getRecommandations);

module.exports = router;