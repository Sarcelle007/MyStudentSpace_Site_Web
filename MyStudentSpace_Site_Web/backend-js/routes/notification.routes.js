const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/', notificationController.getMesNotifications);
router.get('/count-non-lues', notificationController.countNonLues);
router.put('/lire/:id', notificationController.markAsRead);
router.put('/lire-tout', notificationController.markAllAsRead);

module.exports = router;