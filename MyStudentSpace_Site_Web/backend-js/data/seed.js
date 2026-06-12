const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_PATH = path.join(__dirname);

// Mot de passe hashé pour tous les étudiants
const DEFAULT_PASSWORD = 'password123';
const HASHED_PASSWORD = bcrypt.hashSync(DEFAULT_PASSWORD, 10);

// ============================================
// 1. ÉTUDIANTS (10 étudiants)
// ============================================
const etudiants = [
    { id: 1, matricule: "DB2024001", nom: "Dupont", prenom: "Jean", email: "jean.dupont@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Informatique", niveau: "L3", telephone: "771234567", date_inscription: "2024-09-01", derniere_connexion: null },
    { id: 2, matricule: "DB2024002", nom: "Diallo", prenom: "Aïssatou", email: "aissatou.diallo@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Informatique", niveau: "L2", telephone: "772345678", date_inscription: "2024-09-01", derniere_connexion: null },
    { id: 3, matricule: "DB2024003", nom: "Koné", prenom: "Ibrahim", email: "ibrahim.kone@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Réseaux", niveau: "L3", telephone: "773456789", date_inscription: "2024-09-01", derniere_connexion: null },
    { id: 4, matricule: "DB2024004", nom: "Diop", prenom: "Fatou", email: "fatou.diop@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Génie Logiciel", niveau: "M1", telephone: "774567890", date_inscription: "2024-09-01", derniere_connexion: null },
    { id: 5, matricule: "DB2024005", nom: "Sow", prenom: "Mamadou", email: "mamadou.sow@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Management", niveau: "L3", telephone: "775678901", date_inscription: "2024-09-15", derniere_connexion: null },
    { id: 6, matricule: "DB2024006", nom: "Faye", prenom: "Marième", email: "marieme.faye@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Marketing", niveau: "L2", telephone: "776789012", date_inscription: "2024-09-15", derniere_connexion: null },
    { id: 7, matricule: "DB2024007", nom: "Ndiaye", prenom: "Omar", email: "omar.ndiaye@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Réseaux", niveau: "L2", telephone: "777890123", date_inscription: "2024-09-20", derniere_connexion: null },
    { id: 8, matricule: "DB2024008", nom: "Ba", prenom: "Aminata", email: "aminata.ba@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Génie Logiciel", niveau: "L3", telephone: "778901234", date_inscription: "2024-09-01", derniere_connexion: null },
    { id: 9, matricule: "DB2024009", nom: "Sarr", prenom: "Moussa", email: "moussa.sarr@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Informatique", niveau: "L1", telephone: "779012345", date_inscription: "2024-10-01", derniere_connexion: null },
    { id: 10, matricule: "DB2024010", nom: "Gueye", prenom: "Maimouna", email: "maimouna.gueye@donbosco.edu", mot_de_passe: HASHED_PASSWORD, filiere: "Réseaux", niveau: "L1", telephone: "780123456", date_inscription: "2024-10-01", derniere_connexion: null }
];

// ============================================
// 2. COURS (12 cours)
// ============================================
const cours = [
    { id: 1, code_cours: "INF101", nom_cours: "Algorithmique", description: "Cours fondamental d'algorithmique", professeur: "Pr KOUMA", email_prof: "kouma@donbosco.edu", credits: 4, semestre: "S1", niveau: "L3", filiere: "Informatique" },
    { id: 2, code_cours: "INF102", nom_cours: "Base de données", description: "Bases de données SQL/NoSQL", professeur: "Pr DIARRA", email_prof: "diarra@donbosco.edu", credits: 4, semestre: "S1", niveau: "L3", filiere: "Informatique" },
    { id: 3, code_cours: "INF103", nom_cours: "Réseaux", description: "Fondamentaux des réseaux", professeur: "Pr TRAORE", email_prof: "traore@donbosco.edu", credits: 3, semestre: "S2", niveau: "L3", filiere: "Réseaux" },
    { id: 4, code_cours: "INF104", nom_cours: "Génie Logiciel", description: "Méthodologies de développement", professeur: "Pr SISSOKO", email_prof: "sissoko@donbosco.edu", credits: 5, semestre: "S2", niveau: "M1", filiere: "Génie Logiciel" },
    { id: 5, code_cours: "INF105", nom_cours: "Anglais technique", description: "Anglais appliqué à l'informatique", professeur: "Pr NDIAYE", email_prof: "ndiaye@donbosco.edu", credits: 2, semestre: "S1", niveau: "L3", filiere: "Informatique" },
    { id: 6, code_cours: "INF106", nom_cours: "Mathématiques", description: "Mathématiques appliquées", professeur: "Pr DIALLO", email_prof: "diallo@donbosco.edu", credits: 4, semestre: "S1", niveau: "L2", filiere: "Informatique" },
    { id: 7, code_cours: "INF107", nom_cours: "Programmation Web", description: "Développement web", professeur: "Pr SECK", email_prof: "seck@donbosco.edu", credits: 4, semestre: "S2", niveau: "L2", filiere: "Informatique" },
    { id: 8, code_cours: "INF108", nom_cours: "Cybersécurité", description: "Introduction à la sécurité", professeur: "Pr GUEYE", email_prof: "gueye@donbosco.edu", credits: 3, semestre: "S2", niveau: "L3", filiere: "Réseaux" },
    { id: 9, code_cours: "INF109", nom_cours: "Marketing Digital", description: "Stratégies marketing digitales", professeur: "Pr FALL", email_prof: "fall@donbosco.edu", credits: 3, semestre: "S1", niveau: "L2", filiere: "Marketing" },
    { id: 10, code_cours: "INF110", nom_cours: "Management des équipes", description: "Gestion d'équipe et leadership", professeur: "Pr MBOW", email_prof: "mbow@donbosco.edu", credits: 3, semestre: "S2", niveau: "L3", filiere: "Management" },
    { id: 11, code_cours: "INF111", nom_cours: "Introduction à l'IA", description: "Bases de l'intelligence artificielle", professeur: "Pr LY", email_prof: "ly@donbosco.edu", credits: 3, semestre: "S2", niveau: "L3", filiere: "Informatique" },
    { id: 12, code_cours: "INF112", nom_cours: "Cloud Computing", description: "Infrastructure cloud", professeur: "Pr SENE", email_prof: "sene@donbosco.edu", credits: 3, semestre: "S2", niveau: "M1", filiere: "Génie Logiciel" }
];

// ============================================
// 3. INSCRIPTIONS (liaison étudiants/cours)
// ============================================
const inscriptions = [];

// Étudiant 1 (Informatique L3) - 6 cours
[1, 2, 5, 6, 11].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 1, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 2 (Informatique L2) - 4 cours
[6, 7, 9].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 2, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 3 (Réseaux L3) - 4 cours
[3, 8].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 3, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 4 (Génie Logiciel M1) - 5 cours
[4, 11, 12].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 4, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 5 (Management L3) - 3 cours
[10].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 5, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 6 (Marketing L2) - 3 cours
[9].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 6, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 7 (Réseaux L2) - 3 cours
[3].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 7, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 8 (Génie Logiciel L3) - 5 cours
[1, 2, 4].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 8, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 9 (Informatique L1) - 3 cours
[6].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 9, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// Étudiant 10 (Réseaux L1) - 3 cours
[3].forEach(id_cours => inscriptions.push({ id: inscriptions.length + 1, id_etudiant: 10, id_cours, annee_universitaire: "2024-2025", statut: "inscrit" }));

// ============================================
// 4. NOTES
// ============================================
const notes = [];

// Fonction pour générer une note aléatoire
function randomNote() {
    return Math.round((10 + Math.random() * 9) * 10) / 10;
}

// Notes pour étudiant 1
notes.push({ id: 1, id_etudiant: 1, id_cours: 1, note: 14.5, coefficient: 2, date_evaluation: "2024-10-15" });
notes.push({ id: 2, id_etudiant: 1, id_cours: 1, note: 16.0, coefficient: 3, date_evaluation: "2024-11-20" });
notes.push({ id: 3, id_etudiant: 1, id_cours: 2, note: 15.0, coefficient: 2, date_evaluation: "2024-10-30" });
notes.push({ id: 4, id_etudiant: 1, id_cours: 2, note: 17.5, coefficient: 4, date_evaluation: "2024-12-05" });
notes.push({ id: 5, id_etudiant: 1, id_cours: 5, note: 13.0, coefficient: 1, date_evaluation: "2024-11-10" });
notes.push({ id: 6, id_etudiant: 1, id_cours: 6, note: 11.5, coefficient: 2, date_evaluation: "2024-10-20" });
notes.push({ id: 7, id_etudiant: 1, id_cours: 11, note: 18.0, coefficient: 3, date_evaluation: "2024-12-01" });

// Notes pour étudiant 2
notes.push({ id: 8, id_etudiant: 2, id_cours: 6, note: 15.0, coefficient: 2, date_evaluation: "2024-10-20" });
notes.push({ id: 9, id_etudiant: 2, id_cours: 7, note: 16.5, coefficient: 2, date_evaluation: "2024-11-15" });
notes.push({ id: 10, id_etudiant: 2, id_cours: 9, note: 14.0, coefficient: 2, date_evaluation: "2024-11-25" });

// Notes pour étudiant 3
notes.push({ id: 11, id_etudiant: 3, id_cours: 3, note: 12.5, coefficient: 2, date_evaluation: "2024-10-25" });
notes.push({ id: 12, id_etudiant: 3, id_cours: 8, note: 13.0, coefficient: 2, date_evaluation: "2024-11-20" });

// Notes pour étudiant 4
notes.push({ id: 13, id_etudiant: 4, id_cours: 4, note: 16.0, coefficient: 3, date_evaluation: "2024-11-10" });
notes.push({ id: 14, id_etudiant: 4, id_cours: 11, note: 17.5, coefficient: 2, date_evaluation: "2024-12-01" });
notes.push({ id: 15, id_etudiant: 4, id_cours: 12, note: 15.5, coefficient: 3, date_evaluation: "2024-11-25" });

// Notes pour étudiant 5
notes.push({ id: 16, id_etudiant: 5, id_cours: 10, note: 14.0, coefficient: 2, date_evaluation: "2024-11-15" });

// Notes pour étudiant 6
notes.push({ id: 17, id_etudiant: 6, id_cours: 9, note: 15.5, coefficient: 2, date_evaluation: "2024-11-25" });

// Notes pour étudiant 7
notes.push({ id: 18, id_etudiant: 7, id_cours: 3, note: 11.0, coefficient: 2, date_evaluation: "2024-10-25" });

// Notes pour étudiant 8
notes.push({ id: 19, id_etudiant: 8, id_cours: 1, note: 13.5, coefficient: 2, date_evaluation: "2024-10-15" });
notes.push({ id: 20, id_etudiant: 8, id_cours: 2, note: 14.0, coefficient: 2, date_evaluation: "2024-10-30" });
notes.push({ id: 21, id_etudiant: 8, id_cours: 4, note: 15.0, coefficient: 3, date_evaluation: "2024-11-10" });

// Notes pour étudiant 9
notes.push({ id: 22, id_etudiant: 9, id_cours: 6, note: 12.0, coefficient: 2, date_evaluation: "2024-10-20" });

// Notes pour étudiant 10
notes.push({ id: 23, id_etudiant: 10, id_cours: 3, note: 10.5, coefficient: 2, date_evaluation: "2024-10-25" });

// ============================================
// 5. HORAIRES
// ============================================
const horaires = [
    // Cours 1 - Algorithmique
    { id: 1, id_cours: 1, jour_semaine: "Lundi", heure_debut: "08:00", heure_fin: "10:00", salle: "Amphi A", type_cours: "CM" },
    { id: 2, id_cours: 1, jour_semaine: "Mercredi", heure_debut: "08:00", heure_fin: "10:00", salle: "Salle 101", type_cours: "TD" },
    // Cours 2 - Base de données
    { id: 3, id_cours: 2, jour_semaine: "Lundi", heure_debut: "10:00", heure_fin: "12:00", salle: "Salle 203", type_cours: "CM" },
    { id: 4, id_cours: 2, jour_semaine: "Jeudi", heure_debut: "14:00", heure_fin: "16:00", salle: "Labo Info", type_cours: "TP" },
    // Cours 3 - Réseaux
    { id: 5, id_cours: 3, jour_semaine: "Mardi", heure_debut: "08:00", heure_fin: "10:00", salle: "Amphi B", type_cours: "CM" },
    { id: 6, id_cours: 3, jour_semaine: "Vendredi", heure_debut: "10:00", heure_fin: "12:00", salle: "Labo Réseaux", type_cours: "TP" },
    // Cours 4 - Génie Logiciel
    { id: 7, id_cours: 4, jour_semaine: "Mercredi", heure_debut: "14:00", heure_fin: "17:00", salle: "Salle 308", type_cours: "CM" },
    // Cours 5 - Anglais
    { id: 8, id_cours: 5, jour_semaine: "Mardi", heure_debut: "14:00", heure_fin: "16:00", salle: "Labo Langues", type_cours: "TD" },
    // Cours 6 - Mathématiques
    { id: 9, id_cours: 6, jour_semaine: "Jeudi", heure_debut: "08:00", heure_fin: "10:00", salle: "Salle 102", type_cours: "TD" },
    // Cours 7 - Programmation Web
    { id: 10, id_cours: 7, jour_semaine: "Mardi", heure_debut: "10:00", heure_fin: "12:00", salle: "Labo Info", type_cours: "TP" },
    { id: 11, id_cours: 7, jour_semaine: "Vendredi", heure_debut: "14:00", heure_fin: "16:00", salle: "Salle 201", type_cours: "CM" },
    // Cours 8 - Cybersécurité
    { id: 12, id_cours: 8, jour_semaine: "Lundi", heure_debut: "16:00", heure_fin: "18:00", salle: "Labo Sécurité", type_cours: "CM" },
    // Cours 9 - Marketing Digital
    { id: 13, id_cours: 9, jour_semaine: "Mercredi", heure_debut: "10:00", heure_fin: "12:00", salle: "Salle 301", type_cours: "CM" },
    // Cours 10 - Management
    { id: 14, id_cours: 10, jour_semaine: "Vendredi", heure_debut: "08:00", heure_fin: "10:00", salle: "Amphi C", type_cours: "CM" },
    // Cours 11 - IA
    { id: 15, id_cours: 11, jour_semaine: "Jeudi", heure_debut: "14:00", heure_fin: "16:00", salle: "Labo IA", type_cours: "CM" },
    // Cours 12 - Cloud
    { id: 16, id_cours: 12, jour_semaine: "Vendredi", heure_debut: "10:00", heure_fin: "12:00", salle: "Labo Cloud", type_cours: "CM" }
];

// ============================================
// 6. PAIEMENTS
// ============================================
const paiements = [
    // Étudiant 1
    { id: 1, id_etudiant: 1, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-10-15T10:30:00.000Z" },
    { id: 2, id_etudiant: 1, type_frais: "Scolarité S1", montant_du: 250000, montant_paye: 200000, echeance: "2024-11-30", statut: "partiel", dernier_fichier: null, date_mise_a_jour: "2024-11-20T14:00:00.000Z" },
    { id: 3, id_etudiant: 1, type_frais: "Bibliothèque", montant_du: 25000, montant_paye: 0, echeance: "2024-12-15", statut: "impaye", dernier_fichier: null, date_mise_a_jour: "2024-09-01T08:00:00.000Z" },
    // Étudiant 2
    { id: 4, id_etudiant: 2, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-10-10T09:00:00.000Z" },
    { id: 5, id_etudiant: 2, type_frais: "Scolarité S1", montant_du: 200000, montant_paye: 100000, echeance: "2024-12-20", statut: "partiel", dernier_fichier: null, date_mise_a_jour: "2024-11-01T11:00:00.000Z" },
    // Étudiant 3
    { id: 6, id_etudiant: 3, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 100000, echeance: "2024-10-31", statut: "partiel", dernier_fichier: null, date_mise_a_jour: "2024-10-20T08:00:00.000Z" },
    { id: 7, id_etudiant: 3, type_frais: "Scolarité S1", montant_du: 250000, montant_paye: 0, echeance: "2024-11-30", statut: "impaye", dernier_fichier: null, date_mise_a_jour: "2024-09-01T08:00:00.000Z" },
    // Étudiant 4
    { id: 8, id_etudiant: 4, type_frais: "Frais d'inscription", montant_du: 180000, montant_paye: 180000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-10-05T15:30:00.000Z" },
    { id: 9, id_etudiant: 4, type_frais: "Scolarité M1", montant_du: 350000, montant_paye: 150000, echeance: "2024-12-15", statut: "partiel", dernier_fichier: null, date_mise_a_jour: "2024-11-10T10:00:00.000Z" },
    // Étudiant 5
    { id: 10, id_etudiant: 5, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-09-25T12:00:00.000Z" },
    { id: 11, id_etudiant: 5, type_frais: "Scolarité S1", montant_du: 220000, montant_paye: 220000, echeance: "2024-11-30", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-11-15T14:00:00.000Z" },
    // Étudiant 6
    { id: 12, id_etudiant: 6, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-10-01T09:00:00.000Z" },
    // Étudiant 7
    { id: 13, id_etudiant: 7, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 50000, echeance: "2024-10-31", statut: "partiel", dernier_fichier: null, date_mise_a_jour: "2024-10-15T11:00:00.000Z" },
    // Étudiant 8
    { id: 14, id_etudiant: 8, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-09-20T13:00:00.000Z" },
    { id: 15, id_etudiant: 8, type_frais: "Scolarité S1", montant_du: 250000, montant_paye: 250000, echeance: "2024-11-30", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-11-10T16:00:00.000Z" },
    // Étudiant 9
    { id: 16, id_etudiant: 9, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 150000, echeance: "2024-10-31", statut: "paye", dernier_fichier: null, date_mise_a_jour: "2024-10-20T08:30:00.000Z" },
    // Étudiant 10
    { id: 17, id_etudiant: 10, type_frais: "Frais d'inscription", montant_du: 150000, montant_paye: 0, echeance: "2024-10-31", statut: "impaye", dernier_fichier: null, date_mise_a_jour: "2024-09-15T09:00:00.000Z" }
];

// ============================================
// 7. TUTORAT
// ============================================
const tutorat = [
    { id: 1, id_cours: 1, tuteur_nom: "Marie KONÉ", horaires: "Mercredi 14h-16h", lieu: "Bibliothèque - Salle B", places_disponibles: 5, description: "Aide en algorithmique", statut: "actif" },
    { id: 2, id_cours: 2, tuteur_nom: "Ibrahim SOW", horaires: "Lundi 16h-18h, Jeudi 10h-12h", lieu: "Labo Info - Salle 203", places_disponibles: 3, description: "SQL et optimisation", statut: "actif" },
    { id: 3, id_cours: 3, tuteur_nom: "Fatou DIOP", horaires: "Mardi 14h-16h", lieu: "Salle 105", places_disponibles: 2, description: "Configuration réseau", statut: "actif" },
    { id: 4, id_cours: 4, tuteur_nom: "Oumar NDIAYE", horaires: "Vendredi 9h-11h", lieu: "Salle 308", places_disponibles: 4, description: "Design patterns", statut: "actif" },
    { id: 5, id_cours: 6, tuteur_nom: "Aminata SOW", horaires: "Samedi 10h-12h", lieu: "Bibliothèque - Salle A", places_disponibles: 5, description: "Aide en mathématiques", statut: "actif" },
    { id: 6, id_cours: 7, tuteur_nom: "Cheikh NDIAYE", horaires: "Mercredi 16h-18h", lieu: "Labo Info", places_disponibles: 3, description: "Développement web", statut: "actif" }
];

// ============================================
// 8. INSCRIPTIONS TUTORAT
// ============================================
const inscriptions_tutorat = [
    { id: 1, id_etudiant: 1, id_tutorat: 1, date_inscription: "2024-11-01T10:30:00.000Z", statut: "confirme" },
    { id: 2, id_etudiant: 2, id_tutorat: 2, date_inscription: "2024-11-05T14:15:00.000Z", statut: "confirme" },
    { id: 3, id_etudiant: 3, id_tutorat: 3, date_inscription: "2024-11-10T09:00:00.000Z", statut: "confirme" },
    { id: 4, id_etudiant: 5, id_tutorat: 5, date_inscription: "2024-11-15T11:30:00.000Z", statut: "confirme" },
    { id: 5, id_etudiant: 8, id_tutorat: 1, date_inscription: "2024-11-20T15:00:00.000Z", statut: "confirme" }
];

// ============================================
// 9. ANNONCES
// ============================================
const annonces = [
    { id: 1, titre: "Rentrée académique 2024-2025", contenu: "Les cours reprendront le lundi 2 septembre 2024. Bienvenue à tous les étudiants !", type: "info", cible: "tous", date_publication: "2024-08-25T08:00:00.000Z", expiration: "2024-09-15" },
    { id: 2, titre: "Examens session de décembre", contenu: "Les inscriptions aux examens sont ouvertes du 15 au 30 novembre. Ne tardez pas !", type: "urgent", cible: "etudiants", date_publication: "2024-11-10T09:00:00.000Z", expiration: "2024-11-30" },
    { id: 3, titre: "Conférence sur l'orientation", contenu: "Conférence sur les débouchés professionnels le 10 décembre à 14h en Amphi A.", type: "info", cible: "tous", date_publication: "2024-11-20T10:00:00.000Z", expiration: "2024-12-10" },
    { id: 4, titre: "Rappel frais de scolarité", contenu: "Le paiement du 2ème trimestre est dû avant le 31 janvier 2025.", type: "rappel", cible: "etudiants", date_publication: "2024-12-01T08:00:00.000Z", expiration: "2025-01-31" },
    { id: 5, titre: "Bibliothèque - Horaires exceptionnels", contenu: "Pendant les examens, la bibliothèque sera ouverte jusqu'à 20h.", type: "info", cible: "tous", date_publication: "2024-12-05T14:00:00.000Z", expiration: "2024-12-20" },
    { id: 6, titre: "Hackathon Don Bosco", contenu: "Inscriptions ouvertes jusqu'au 15 janvier. Thème : Innovation numérique.", type: "info", cible: "etudiants", date_publication: "2024-12-10T11:00:00.000Z", expiration: "2025-01-15" }
];

// ============================================
// 10. NOTIFICATIONS
// ============================================
const notifications = [];

// Générer des notifications pour chaque étudiant
for (let i = 1; i <= 10; i++) {
    notifications.push({ id: notifications.length + 1, id_etudiant: i, message: "Nouvelle note publiée", type: "note", lien: "/notes", lue: false, date_envoi: "2024-11-20T10:00:00.000Z" });
    notifications.push({ id: notifications.length + 1, id_etudiant: i, message: "Rappel de paiement", type: "paiement", lien: "/paiements", lue: false, date_envoi: "2024-12-01T09:00:00.000Z" });
}

// Notifications spécifiques
notifications.push({ id: notifications.length + 1, id_etudiant: 1, message: "Tutorat confirmé : Algorithmique", type: "systeme", lien: "/tutorat", lue: false, date_envoi: "2024-11-01T11:00:00.000Z" });
notifications.push({ id: notifications.length + 1, id_etudiant: 1, message: "Cours annulé : Base de données du 15/12", type: "rappel", lien: "/emploi-du-temps", lue: false, date_envoi: "2024-12-10T08:00:00.000Z" });
notifications.push({ id: notifications.length + 1, id_etudiant: 2, message: "Félicitations ! Vous avez réussi votre examen", type: "note", lien: "/notes", lue: false, date_envoi: "2024-12-05T14:00:00.000Z" });
notifications.push({ id: notifications.length + 1, id_etudiant: 4, message: "Inscription tutorat confirmée", type: "systeme", lien: "/tutorat", lue: false, date_envoi: "2024-11-10T16:00:00.000Z" });

// ============================================
// 11. SAUVEGARDE DANS LES FICHIERS
// ============================================
async function saveAll() {
    try {
        await fs.writeFile(path.join(DATA_PATH, 'etudiants.json'), JSON.stringify(etudiants, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'cours.json'), JSON.stringify(cours, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'inscriptions.json'), JSON.stringify(inscriptions, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'notes.json'), JSON.stringify(notes, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'horaires.json'), JSON.stringify(horaires, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'paiements.json'), JSON.stringify(paiements, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'tutorat.json'), JSON.stringify(tutorat, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'inscriptions_tutorat.json'), JSON.stringify(inscriptions_tutorat, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'annonces.json'), JSON.stringify(annonces, null, 2));
        await fs.writeFile(path.join(DATA_PATH, 'notifications.json'), JSON.stringify(notifications, null, 2));
        
        console.log("Base de données remplie avec succès !");
        console.log("Statistiques:");
        console.log(`   - ${etudiants.length} étudiants`);
        console.log(`   - ${cours.length} cours`);
        console.log(`   - ${inscriptions.length} inscriptions`);
        console.log(`   - ${notes.length} notes`);
        console.log(`   - ${horaires.length} horaires`);
        console.log(`   - ${paiements.length} paiements`);
        console.log(`   - ${tutorat.length} offres de tutorat`);
        console.log(`   - ${inscriptions_tutorat.length} inscriptions tutorat`);
        console.log(`   - ${annonces.length} annonces`);
        console.log(`   - ${notifications.length} notifications`);
        
    } catch (error) {
        console.error("Erreur lors de la sauvegarde:", error);
    }
}

// Exécuter le script
saveAll();