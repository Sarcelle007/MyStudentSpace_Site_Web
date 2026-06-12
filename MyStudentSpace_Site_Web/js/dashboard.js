// Vérifier authentification
if (!authService.isAuthenticated()) {
    window.location.href = '/index.html';
}

// Chargement des données
document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    
    // Afficher nom utilisateur
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = `${user.prenom}`;
    }
    
    // Charger les données
    await loadDashboardData();
    await loadNotificationsCount();
    
    // Initialiser sidebar mobile
    initMobileSidebar();
    
    // Déconnexion
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        authService.logout();
    });
});

async function loadDashboardData() {
    try {
        // Charger les notes
        const notesData = await noteService.getMesNotes();
        if (notesData.success) {
            const moyenne = notesData.moyenne_generale || 0;
            document.getElementById('moyenneGenerale').innerHTML = `${moyenne}/20`;
            initChart(notesData);
        }
        
        // Charger le solde
        const soldeData = await paiementService.getMonSolde();
        if (soldeData.success && soldeData.solde) {
            const solde = soldeData.solde.total_restant || 0;
            document.getElementById('soldeRestant').innerHTML = `${solde.toLocaleString()} FCFA`;
        }
        
        // Charger les cours du jour
        const coursData = await horaireService.getCoursAujourdhui();
        if (coursData.success) {
            displayCoursAujourdhui(coursData.cours_du_jour);
            if (coursData.prochain_cours) {
                const prochain = coursData.prochain_cours;
                document.getElementById('prochainCours').innerHTML = prochain.nom_cours || '--';
            }
        }
        
        // Charger les échéances
        const echeancesData = await paiementService.getProchainesEcheances();
        if (echeancesData.success) {
            displayEcheances(echeancesData.echeances);
        }
        
    } catch (error) {
        console.error('Erreur chargement dashboard:', error);
    }
}

async function loadNotificationsCount() {
    try {
        const data = await notificationService.countNonLues();
        if (data.success) {
            const count = data.non_lues || 0;
            document.getElementById('notifCount').innerHTML = count;
            document.getElementById('notifBadge').innerHTML = count;
            document.getElementById('topNotifBadge').innerHTML = count;
        }
    } catch (error) {
        console.error('Erreur chargement notifications:', error);
    }
}

function displayCoursAujourdhui(cours) {
    const container = document.getElementById('coursAujourdhui');
    
    if (!cours || cours.length === 0) {
        container.innerHTML = '<div class="empty">Aucun cours aujourd\'hui 📚</div>';
        return;
    }
    
    container.innerHTML = cours.map(c => `
        <div class="cours-item">
            <div class="cours-info">
                <h4>${c.nom_cours || 'Cours'}</h4>
                <p><i class="fas fa-clock"></i> ${c.heure_debut?.slice(0,5)} - ${c.heure_fin?.slice(0,5)} | <i class="fas fa-location-dot"></i> ${c.salle || 'Salle'}</p>
            </div>
            <div class="cours-time">
                <span class="badge">${c.type_cours || 'CM'}</span>
            </div>
        </div>
    `).join('');
}

function displayEcheances(echeances) {
    const container = document.getElementById('echeancesList');
    
    if (!echeances || echeances.length === 0) {
        container.innerHTML = '<div class="empty">Aucune échéance à venir ✅</div>';
        return;
    }
    
    container.innerHTML = echeances.map(e => `
        <div class="echeance-item ${e.urgence === 'critique' ? 'urgent' : ''}">
            <div class="echeance-info">
                <h4>${e.type_frais || e.titre || 'Paiement'}</h4>
                <p>Montant: ${e.reste_a_payer?.toLocaleString() || e.montant_du?.toLocaleString()} FCFA</p>
            </div>
            <div class="echeance-date">
                ${e.jours_restants ? `J-${e.jours_restants}` : new Date(e.echeance).toLocaleDateString('fr-FR')}
            </div>
        </div>
    `).join('');
}

let chartInstance = null;

function initChart(notesData) {
    const ctx = document.getElementById('notesChart')?.getContext('2d');
    if (!ctx) return;
    
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    // Données mensuelles (simulation ou réelles)
    const labels = ['Sept', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév'];
    const data = [12, 13, 14, 14.5, 15, notesData.moyenne_generale || 14];
    
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Moyenne',
                data: data,
                borderColor: '#1E3A8A',
                backgroundColor: 'rgba(30, 58, 138, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#1E3A8A',
                pointBorderColor: '#fff',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 20,
                    title: {
                        display: true,
                        text: 'Note /20'
                    }
                }
            }
        }
    });
}

function initMobileSidebar() {
    const toggleBtn = document.getElementById('mobileNavToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    
    if (!toggleBtn || !sidebar || !overlay) return;
    
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    });
    
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
    });
}