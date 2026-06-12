const { findMany } = require('../utils/fileDB');

class AnnonceController {
    async getAllAnnonces(req, res) {
        try {
            const aujourdhui = new Date().toISOString().split('T')[0];
            const annonces = await findMany('annonces', a => !a.expiration || a.expiration >= aujourdhui);
            
            annonces.sort((a, b) => {
                if (a.type === 'urgent' && b.type !== 'urgent') return -1;
                if (a.type !== 'urgent' && b.type === 'urgent') return 1;
                return new Date(b.date_publication) - new Date(a.date_publication);
            });
            
            res.json({ success: true, total: annonces.length, annonces });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getAnnoncesUrgentes(req, res) {
        try {
            const aujourdhui = new Date().toISOString().split('T')[0];
            const annonces = await findMany('annonces', a => a.type === 'urgent' && (!a.expiration || a.expiration >= aujourdhui));
            
            res.json({ success: true, total: annonces.length, urgentes: annonces });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new AnnonceController();