const { findMany, findOne, updateOne } = require('../utils/fileDB');

class PaiementController {
    async getMesPaiements(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const paiements = await findMany('paiements', p => p.id_etudiant === etudiantId);
            
            let totalDu = 0;
            let totalPaye = 0;
            
            for (const p of paiements) {
                totalDu += p.montant_du;
                totalPaye += p.montant_paye;
            }
            
            res.json({
                success: true,
                solde: {
                    total_du: totalDu,
                    total_paye: totalPaye,
                    total_restant: totalDu - totalPaye
                },
                paiements: paiements.map(p => ({
                    ...p,
                    reste_a_payer: p.montant_du - p.montant_paye
                }))
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getMonSolde(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const paiements = await findMany('paiements', p => p.id_etudiant === etudiantId);
            
            let totalDu = 0;
            let totalPaye = 0;
            
            for (const p of paiements) {
                totalDu += p.montant_du;
                totalPaye += p.montant_paye;
            }
            
            res.json({
                success: true,
                solde: {
                    total_du: totalDu,
                    total_paye: totalPaye,
                    total_restant: totalDu - totalPaye
                }
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getProchainesEcheances(req, res) {
        try {
            const etudiantId = req.user.id;
            const limit = parseInt(req.query.limit) || 3;
            
            const paiements = await findMany('paiements', p => p.id_etudiant === etudiantId && p.statut !== 'paye');
            
            const aujourdhui = new Date();
            const echeances = paiements.map(p => {
                const echeanceDate = new Date(p.echeance);
                const joursRestants = Math.ceil((echeanceDate - aujourdhui) / (1000 * 60 * 60 * 24));
                return {
                    ...p,
                    reste_a_payer: p.montant_du - p.montant_paye,
                    jours_restants: joursRestants,
                    urgence: joursRestants <= 7 ? 'critique' : joursRestants <= 30 ? 'attention' : 'normal'
                };
            });
            
            echeances.sort((a, b) => a.jours_restants - b.jours_restants);
            
            res.json({ success: true, echeances: echeances.slice(0, limit) });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async simulerPaiement(req, res) {
        try {
            const etudiantId = req.user.id;
            const { id_paiement, montant } = req.body;
            
            const paiement = await findOne('paiements', p => p.id === parseInt(id_paiement) && p.id_etudiant === etudiantId);
            
            if (!paiement) {
                return res.status(404).json({ success: false, message: 'Paiement non trouvé' });
            }
            
            const nouveauPaye = paiement.montant_paye + montant;
            let nouveauStatut = 'partiel';
            if (nouveauPaye >= paiement.montant_du) {
                nouveauStatut = 'paye';
            }
            
            await updateOne('paiements', paiement.id, {
                montant_paye: nouveauPaye,
                statut: nouveauStatut,
                date_mise_a_jour: new Date().toISOString()
            });
            
            const recu = {
                numero_recu: `REC-${paiement.id}-${Date.now()}`,
                date: new Date().toLocaleDateString('fr-FR'),
                type_frais: paiement.type_frais,
                montant_paye: montant,
                reste: paiement.montant_du - nouveauPaye
            };
            
            res.json({
                success: true,
                message: 'Paiement enregistré',
                recu: recu
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new PaiementController();