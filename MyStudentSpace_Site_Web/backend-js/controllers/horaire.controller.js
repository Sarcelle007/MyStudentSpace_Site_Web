const { findMany, findOne } = require('../utils/fileDB');

class HoraireController {
    async getEmploiDuTemps(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const inscriptions = await findMany('inscriptions', i => i.id_etudiant === etudiantId);
            
            const emploiDuTemps = {
                Lundi: [],
                Mardi: [],
                Mercredi: [],
                Jeudi: [],
                Vendredi: [],
                Samedi: [],
                Dimanche: []
            };
            
            for (const inscription of inscriptions) {
                const horaires = await findMany('horaires', h => h.id_cours === inscription.id_cours);
                const cours = await findOne('cours', c => c.id === inscription.id_cours);
                
                for (const horaire of horaires) {
                    emploiDuTemps[horaire.jour_semaine].push({
                        ...horaire,
                        nom_cours: cours?.nom_cours,
                        code_cours: cours?.code_cours
                    });
                }
            }
            
            // Trier par heure
            for (const jour in emploiDuTemps) {
                emploiDuTemps[jour].sort((a, b) => a.heure_debut.localeCompare(b.heure_debut));
            }
            
            res.json({ success: true, emploi_du_temps: emploiDuTemps });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getCoursAujourdhui(req, res) {
        try {
            const etudiantId = req.user.id;
            const joursSemaine = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
            const aujourdhui = joursSemaine[new Date().getDay()];
            
            const inscriptions = await findMany('inscriptions', i => i.id_etudiant === etudiantId);
            
            const coursDuJour = [];
            
            for (const inscription of inscriptions) {
                const horaires = await findMany('horaires', h => h.id_cours === inscription.id_cours && h.jour_semaine === aujourdhui);
                const cours = await findOne('cours', c => c.id === inscription.id_cours);
                
                for (const horaire of horaires) {
                    coursDuJour.push({
                        ...horaire,
                        nom_cours: cours?.nom_cours,
                        code_cours: cours?.code_cours,
                        id_cours: cours?.id
                    });
                }
            }
            
            coursDuJour.sort((a, b) => a.heure_debut.localeCompare(b.heure_debut));
            
            const heureActuelle = new Date().toTimeString().slice(0, 8);
            const prochainCours = coursDuJour.find(c => c.heure_debut > heureActuelle) || coursDuJour[0];
            
            res.json({
                success: true,
                date: new Date().toLocaleDateString('fr-FR'),
                cours_du_jour: coursDuJour,
                prochain_cours: prochainCours || null
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getProchainsCours(req, res) {
        try {
            const etudiantId = req.user.id;
            const limit = parseInt(req.query.limit) || 5;
            
            const inscriptions = await findMany('inscriptions', i => i.id_etudiant === etudiantId);
            
            const tousCours = [];
            
            for (const inscription of inscriptions) {
                const horaires = await findMany('horaires', h => h.id_cours === inscription.id_cours);
                const cours = await findOne('cours', c => c.id === inscription.id_cours);
                
                for (const horaire of horaires) {
                    tousCours.push({
                        ...horaire,
                        nom_cours: cours?.nom_cours,
                        id_cours: cours?.id
                    });
                }
            }
            
            const joursOrdre = { Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6, Dimanche: 7 };
            const aujourdhui = new Date().getDay();
            const aujourdhuiNom = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'][aujourdhui];
            const heureActuelle = new Date().toTimeString().slice(0, 8);
            
            tousCours.sort((a, b) => {
                const jourA = joursOrdre[a.jour_semaine];
                const jourB = joursOrdre[b.jour_semaine];
                if (jourA !== jourB) return jourA - jourB;
                return a.heure_debut.localeCompare(b.heure_debut);
            });
            
            let debut = tousCours.findIndex(c => c.jour_semaine === aujourdhuiNom && c.heure_debut >= heureActuelle);
            if (debut === -1) debut = tousCours.findIndex(c => joursOrdre[c.jour_semaine] > aujourdhui);
            if (debut === -1) debut = 0;
            
            const prochains = tousCours.slice(debut, debut + limit);
            
            res.json({ success: true, prochains_cours: prochains });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new HoraireController();