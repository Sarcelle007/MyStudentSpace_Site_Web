const express = require('express');
const router = express.Router();
const horaireController = require('../controllers/horaire.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/emploi-du-temps', horaireController.getEmploiDuTemps);
router.get('/aujourdhui', horaireController.getCoursAujourdhui);
router.get('/prochains', horaireController.getProchainsCours);

module.exports = router;