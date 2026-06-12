const { findMany, findOne } = require('../utils/fileDB');

class NoteController {
    async getMesNotes(req, res) {
        try {
            const etudiantId = req.user.id;
            
            const notes = await findMany('notes', n => n.id_etudiant === etudiantId);
            const inscriptions = await findMany('inscriptions', i => i.id_etudiant === etudiantId);
            
            const notesParCours = [];
            let totalPoints = 0;
            let totalCredits = 0;
            
            for (const inscription of inscriptions) {
                const cours = await findOne('cours', c => c.id === inscription.id_cours);
                if (!cours) continue;
                
                const notesCours = notes.filter(n => n.id_cours === cours.id);
                
                let moyenne = null;
                let totalNote = 0;
                let totalCoef = 0;
                
                for (const note of notesCours) {
                    totalNote += note.note * note.coefficient;
                    totalCoef += note.coefficient;
                }
                
                if (totalCoef > 0) {
                    moyenne = Math.round((totalNote / totalCoef) * 100) / 100;
                    totalPoints += moyenne * cours.credits;
                    totalCredits += cours.credits;
                }
                
                notesParCours.push({
                    id_cours: cours.id,
                    code_cours: cours.code_cours,
                    nom_cours: cours.nom_cours,
                    credits: cours.credits,
                    moyenne: moyenne,
                    progression: notesCours.length > 0 ? Math.min(notesCours.length * 20, 100) : 0,
                    evaluations: notesCours.map(n => ({
                        titre: `Évaluation du ${n.date_evaluation}`,
                        note: n.note,
                        coefficient: n.coefficient
                    }))
                });
            }
            
            const moyenneGenerale = totalCredits > 0 ? Math.round((totalPoints / totalCredits) * 100) / 100 : 0;
            
            res.json({
                success: true,
                moyenne_generale: moyenneGenerale,
                total_credits: totalCredits,
                notes_par_cours: notesParCours
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new NoteController();