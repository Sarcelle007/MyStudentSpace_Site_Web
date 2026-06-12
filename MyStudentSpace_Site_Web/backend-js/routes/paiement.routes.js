const express = require('express');
const router = express.Router();
const paiementController = require('../controllers/paiement.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/mes-paiements', paiementController.getMesPaiements);
router.get('/mon-solde', paiementController.getMonSolde);
router.get('/prochaines-echeances', paiementController.getProchainesEcheances);
router.post('/simuler-paiement', paiementController.simulerPaiement);

module.exports = router;