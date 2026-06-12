// ============================================
// CONFIGURATION API - VERSION JSON BACKEND
// ============================================

// À modifier selon votre environnement
const API_URL = 'http://localhost:3000/api';

// Pour les tests sur mobile, décommenter et mettre votre IP
// const API_URL = 'http://192.168.1.100:3000/api';

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

function isAuthenticated() {
    return !!getToken();
}

// ============================================
// REQUÊTE API GÉNÉRIQUE
// ============================================

async function apiRequest(endpoint, method = 'GET', body = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getToken()}`
        }
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const data = await response.json();
        
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/index.html';
            return null;
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, message: 'Erreur de connexion au serveur' };
    }
}

// ============================================
// SERVICE AUTHENTIFICATION
// ============================================

const authService = {
    async login(matricule, motDePasse) {
        const data = await apiRequest('/auth/login', 'POST', { matricule, mot_de_passe: motDePasse });
        if (data && data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.etudiant));
        }
        return data;
    },
    
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/index.html';
    },
    
    isAuthenticated() {
        return isAuthenticated();
    },
    
    getCurrentUser() {
        return getUser();
    }
};

// ============================================
// SERVICE COURS
// ============================================

const coursService = {
    async getMesCours() {
        return await apiRequest('/cours/mes-cours');
    },
    
    async getCoursDetails(id) {
        return await apiRequest(`/cours/${id}`);
    },
    
    async getSupports(id) {
        return await apiRequest(`/cours/${id}/supports`);
    },
    
    async getProgressionGlobale() {
        return await apiRequest('/cours/progression/globale');
    }
};

// ============================================
// SERVICE HORAIRES
// ============================================

const horaireService = {
    async getEmploiDuTemps() {
        return await apiRequest('/horaires/emploi-du-temps');
    },
    
    async getCoursAujourdhui() {
        return await apiRequest('/horaires/aujourdhui');
    },
    
    async getProchainsCours(limit = 5) {
        return await apiRequest(`/horaires/prochains?limit=${limit}`);
    },
    
    async getCalendrierExamens() {
        return await apiRequest('/horaires/examens');
    }
};

// ============================================
// SERVICE NOTES
// ============================================

const noteService = {
    async getMesNotes() {
        return await apiRequest('/notes/mes-notes');
    },
    
    async getNotesBySemestre(semestre) {
        return await apiRequest(`/notes/semestre/${semestre}`);
    }
};

// ============================================
// SERVICE PAIEMENTS
// ============================================

const paiementService = {
    async getMesPaiements() {
        return await apiRequest('/paiements/mes-paiements');
    },
    
    async getMonSolde() {
        return await apiRequest('/paiements/mon-solde');
    },
    
    async getProchainesEcheances(limit = 3) {
        return await apiRequest(`/paiements/prochaines-echeances?limit=${limit}`);
    },
    
    async simulerPaiement(id_paiement, montant) {
        return await apiRequest('/paiements/simuler-paiement', 'POST', { id_paiement, montant });
    }
};

// ============================================
// SERVICE TUTORAT
// ============================================

const tutoratService = {
    async getOffres() {
        return await apiRequest('/tutorat/offres');
    },
    
    async inscrire(id_tutorat) {
        return await apiRequest('/tutorat/inscrire', 'POST', { id_tutorat });
    },
    
    async mesInscriptions() {
        return await apiRequest('/tutorat/mes-inscriptions');
    },
    
    async annuler(id_inscription) {
        return await apiRequest(`/tutorat/annuler/${id_inscription}`, 'DELETE');
    },
    
    async getRecommandations() {
        return await apiRequest('/tutorat/recommandations');
    }
};

// ============================================
// SERVICE ANNONCES
// ============================================

const annonceService = {
    async getAllAnnonces() {
        return await apiRequest('/annonces');
    },
    
    async getAnnoncesUrgentes() {
        return await apiRequest('/annonces/urgentes');
    }
};

// ============================================
// SERVICE NOTIFICATIONS
// ============================================

const notificationService = {
    async getMesNotifications() {
        return await apiRequest('/notifications');
    },
    
    async countNonLues() {
        return await apiRequest('/notifications/count-non-lues');
    },
    
    async marquerCommeLue(id) {
        return await apiRequest(`/notifications/lire/${id}`, 'PUT');
    },
    
    async toutMarquerCommeLu() {
        return await apiRequest('/notifications/lire-tout', 'PUT');
    }
};

// ============================================
// SERVICE ORIENTATION (Mock pour l'instant)
// ============================================

const orientationService = {
    async getConseils() {
        return {
            success: true,
            conseils: [
                { titre: "🎯 Choisir sa spécialité en L3", description: "Découvrez les différentes spécialités possibles après votre L2...", type: "conseil" }
            ]
        };
    },
    
    async getDebouches() {
        return {
            success: true,
            debouches: [
                { titre: "Développeur Full Stack", description: "Conception et développement d'applications web.", secteurs: "Tech, Finance", salaire_moyen: "400k - 800k FCFA" }
            ]
        };
    },
    
    async getTemoignages() {
        return {
            success: true,
            temoignages: [
                { nom_ancien: "Aissatou DIALLO", filiere: "Informatique", promotion: "2022", temoignage: "Formation exceptionnelle !", poste_actuel: "Lead Developer", entreprise: "TechLabs" }
            ]
        };
    }
};