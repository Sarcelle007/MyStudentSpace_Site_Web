const { findMany, findById, findOne } = require('../utils/fileDB');

class CoursController {
    async getMesCours(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const inscriptions = await findMany('inscriptions', i => i.id_etudiant === etudiantId);
            
            const cours = [];
            for (const inscription of inscriptions) {
                const coursInfo = await findById('cours', inscription.id_cours);
                if (coursInfo) {
                    const notes = await findMany('notes', n => n.id_etudiant === etudiantId && n.id_cours === coursInfo.id);
                    
                    let moyenne = null;
                    let totalPoints = 0;
                    let totalCoef = 0;
                    
                    for (const note of notes) {
                        totalPoints += note.note * note.coefficient;
                        totalCoef += note.coefficient;
                    }
                    
                    if (totalCoef > 0) {
                        moyenne = Math.round((totalPoints / totalCoef) * 100) / 100;
                    }
                    
                    cours.push({
                        ...coursInfo,
                        moyenne: moyenne,
                        progression: notes.length > 0 ? Math.min(notes.length * 20, 100) : 0
                    });
                }
            }
            
            res.json({ success: true, total: cours.length, cours });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
    
    async getCoursDetails(req, res) {
        try {
            const coursId = parseInt(req.params.id);
            const etudiantId = req.user.id;
            
            const inscription = await findOne('inscriptions', i => i.id_etudiant === etudiantId && i.id_cours === coursId);
            
            if (!inscription) {
                return res.status(403).json({ success: false, message: 'Vous n\'êtes pas inscrit à ce cours' });
            }
            
            const cours = await findById('cours', coursId);
            const notes = await findMany('notes', n => n.id_etudiant === etudiantId && n.id_cours === coursId);
            const horaires = await findMany('horaires', h => h.id_cours === coursId);
            
            let moyenne = null;
            let totalPoints = 0;
            let totalCoef = 0;
            
            for (const note of notes) {
                totalPoints += note.note * note.coefficient;
                totalCoef += note.coefficient;
            }
            
            if (totalCoef > 0) {
                moyenne = Math.round((totalPoints / totalCoef) * 100) / 100;
            }
            
            res.json({
                success: true,
                cours: { ...cours, moyenne, progression: Math.min(notes.length * 20, 100) },
                horaires,
                evaluations: notes
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new CoursController();