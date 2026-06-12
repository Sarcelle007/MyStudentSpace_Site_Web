const { findMany, findOne, insertOne, updateOne, deleteOne } = require('../utils/fileDB');

class TutoratController {
    async getAllOffres(req, res) {
        try {
            const offres = await findMany('tutorat', t => t.statut === 'actif' && t.places_disponibles > 0);
            
            for (const offre of offres) {
                const cours = await findOne('cours', c => c.id === offre.id_cours);
                offre.nom_cours = cours?.nom_cours;
                offre.code_cours = cours?.code_cours;
            }
            
            res.json({ success: true, total: offres.length, offres });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async inscrireTutorat(req, res) {
        try {
            const etudiantId = req.user.id;
            const { id_tutorat } = req.body;
            
            const tutorat = await findOne('tutorat', t => t.id === parseInt(id_tutorat));
            
            if (!tutorat) {
                return res.status(404).json({ success: false, message: 'Offre non trouvée' });
            }
            
            if (tutorat.places_disponibles <= 0) {
                return res.status(400).json({ success: false, message: 'Plus de places disponibles' });
            }
            
            const dejaInscrit = await findOne('inscriptions_tutorat', i => i.id_etudiant === etudiantId && i.id_tutorat === parseInt(id_tutorat));
            
            if (dejaInscrit) {
                return res.status(400).json({ success: false, message: 'Déjà inscrit' });
            }
            
            await insertOne('inscriptions_tutorat', {
                id_etudiant: etudiantId,
                id_tutorat: parseInt(id_tutorat),
                date_inscription: new Date().toISOString(),
                statut: 'confirme'
            });
            
            await updateOne('tutorat', tutorat.id, {
                places_disponibles: tutorat.places_disponibles - 1
            });
            
            res.json({ success: true, message: 'Inscription réussie' });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getMesInscriptions(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const inscriptions = await findMany('inscriptions_tutorat', i => i.id_etudiant === etudiantId && i.statut === 'confirme');
            
            for (const inscription of inscriptions) {
                const tutorat = await findOne('tutorat', t => t.id === inscription.id_tutorat);
                const cours = await findOne('cours', c => c.id === tutorat?.id_cours);
                
                inscription.nom_cours = cours?.nom_cours;
                inscription.tuteur_nom = tutorat?.tuteur_nom;
                inscription.horaires = tutorat?.horaires;
                inscription.lieu = tutorat?.lieu;
            }
            
            res.json({ success: true, total: inscriptions.length, inscriptions });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async annulerInscription(req, res) {
        try {
            const etudiantId = req.user.id;
            const id_inscription = parseInt(req.params.id_inscription);
            
            const inscription = await findOne('inscriptions_tutorat', i => i.id === id_inscription && i.id_etudiant === etudiantId);
            
            if (!inscription) {
                return res.status(404).json({ success: false, message: 'Inscription non trouvée' });
            }
            
            const tutorat = await findOne('tutorat', t => t.id === inscription.id_tutorat);
            
            await deleteOne('inscriptions_tutorat', id_inscription);
            
            if (tutorat) {
                await updateOne('tutorat', tutorat.id, {
                    places_disponibles: tutorat.places_disponibles + 1
                });
            }
            
            res.json({ success: true, message: 'Inscription annulée' });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getRecommandations(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const notes = await findMany('notes', n => n.id_etudiant === etudiantId && n.note < 10);
            const coursFaibles = [...new Set(notes.map(n => n.id_cours))];
            
            const recommandations = [];
            for (const id_cours of coursFaibles) {
                const cours = await findOne('cours', c => c.id === id_cours);
                const tutorats = await findMany('tutorat', t => t.id_cours === id_cours && t.statut === 'actif');
                
                if (cours && tutorats.length > 0) {
                    const moyenne = notes.filter(n => n.id_cours === id_cours).reduce((sum, n) => sum + n.note, 0) / notes.filter(n => n.id_cours === id_cours).length;
                    
                    recommandations.push({
                        cours: { id_cours, nom_cours: cours.nom_cours, moyenne: Math.round(moyenne * 100) / 100 },
                        tutorats_disponibles: tutorats
                    });
                }
            }
            
            res.json({ success: true, recommandations });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new TutoratController();