const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findOne, updateOne } = require('../utils/fileDB');

class AuthController {
    async login(req, res) {
        try {
            const { matricule, mot_de_passe } = req.body;
            
            // Chercher l'étudiant par matricule
            const etudiant = await findOne('etudiants', e => e.matricule === matricule);
            
            if (!etudiant) {
                return res.status(401).json({
                    success: false,
                    message: 'Matricule ou mot de passe incorrect'
                });
            }
            
            // Vérifier le mot de passe
            const isValid = await bcrypt.compare(mot_de_passe, etudiant.mot_de_passe);
            
            if (!isValid) {
                return res.status(401).json({
                    success: false,
                    message: 'Matricule ou mot de passe incorrect'
                });
            }
            
            // Mettre à jour dernière connexion
            await updateOne('etudiants', etudiant.id, {
                derniere_connexion: new Date().toISOString()
            });
            
            // Générer token JWT
            const token = jwt.sign(
                { id: etudiant.id, matricule: etudiant.matricule },
                process.env.JWT_SECRET || 'secret_key',
                { expiresIn: '7d' }
            );
            
            // Retourner les infos (sans mot de passe)
            const { mot_de_passe: _, ...etudiantInfo } = etudiant;
            
            res.json({
                success: true,
                message: 'Connexion réussie',
                token,
                etudiant: etudiantInfo
            });
            
        } catch (error) {
            console.error(error);
            res.status(500).json({
                success: false,
                message: 'Erreur serveur'
            });
        }
    }
    
    async getProfile(req, res) {
        try {
            const etudiant = await findOne('etudiants', e => e.id === req.user.id);
            if (!etudiant) {
                return res.status(404).json({
                    success: false,
                    message: 'Étudiant non trouvé'
                });
            }
            
            const { mot_de_passe, ...etudiantInfo } = etudiant;
            res.json({ success: true, etudiant: etudiantInfo });
            
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    }
}

module.exports = new AuthController();