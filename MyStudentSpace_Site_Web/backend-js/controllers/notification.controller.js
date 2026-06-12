const { findMany, findOne, updateOne, deleteOne } = require('../utils/fileDB');  // ← AJOUTER findOne

class NotificationController {
    async getMesNotifications(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const notifications = await findMany('notifications', n => n.id_etudiant === etudiantId);
            notifications.sort((a, b) => new Date(b.date_envoi) - new Date(a.date_envoi));
            
            const nonLues = notifications.filter(n => !n.lue).length;
            
            res.json({
                success: true,
                total: notifications.length,
                non_lues: nonLues,
                notifications
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async countNonLues(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const notifications = await findMany('notifications', n => n.id_etudiant === etudiantId && !n.lue);
            
            res.json({ success: true, non_lues: notifications.length });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async markAsRead(req, res) {
        try {
            const etudiantId = req.user.id;
            const id = parseInt(req.params.id);
            
            const notification = await findOne('notifications', n => n.id === id && n.id_etudiant === etudiantId);
            
            if (!notification) {
                return res.status(404).json({ success: false, message: 'Notification non trouvée' });
            }
            
            await updateOne('notifications', id, { lue: true });
            
            res.json({ success: true, message: 'Notification marquée comme lue' });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async markAllAsRead(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const notifications = await findMany('notifications', n => n.id_etudiant === etudiantId && !n.lue);
            
            for (const notif of notifications) {
                await updateOne('notifications', notif.id, { lue: true });
            }
            
            res.json({ success: true, message: `${notifications.length} notification(s) marquée(s) comme lue(s)` });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new NotificationController();