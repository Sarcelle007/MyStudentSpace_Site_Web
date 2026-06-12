if (!authService.isAuthenticated()) window.location.href = '/index.html';

let currentTab = 'disponibles';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadOffres();
    await loadMesInscriptions();
    await loadRecommandations();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTab = btn.dataset.tab;
            switchTab(currentTab);
        });
    });
});

async function loadOffres() {
    try {
        const data = await apiRequest('/tutorat/offres');
        if (data.success && data.offres) {
            displayOffres(data.offres);
        } else {
            document.getElementById('offresList').innerHTML = '<div class="empty-state"><i class="fas fa-chalkboard-user"></i><p>Aucune offre de tutorat disponible</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement offres:', error);
    }
}

function displayOffres(offres) {
    const container = document.getElementById('offresList');
    
    if (!offres || offres.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-chalkboard-user"></i><p>Aucune offre disponible</p></div>';
        return;
    }
    
    container.innerHTML = offres.map(o => `
        <div class="tutorat-card">
            <div class="tutorat-header">
                <h3>${o.nom_cours}</h3>
                <span class="tutorat-code">${o.code_cours}</span>
            </div>
            <div class="tutorat-body">
                <p><i class="fas fa-chalkboard-user"></i> Tuteur: ${o.tuteur_nom}</p>
                <p><i class="fas fa-clock"></i> Horaires: ${o.horaires}</p>
                <p><i class="fas fa-location-dot"></i> Lieu: ${o.lieu}</p>
                <p><i class="fas fa-users"></i> Places: ${o.places_disponibles}</p>
                <p class="tutorat-desc">${o.description || 'Aide personnalisée'}</p>
            </div>
            <button class="btn-inscrire" data-id="${o.id_tutorat}" ${o.places_disponibles === 0 ? 'disabled' : ''}>
                ${o.places_disponibles > 0 ? 'S\'inscrire' : 'Complet'}
            </button>
        </div>
    `).join('');
    
    document.querySelectorAll('.btn-inscrire').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(btn.dataset.id);
            await inscrireTutorat(id);
        });
    });
}

async function inscrireTutorat(id) {
    if (!confirm('Voulez-vous vous inscrire à ce tutorat ?')) return;
    
    const btn = document.querySelector(`.btn-inscrire[data-id="${id}"]`);
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Inscription...';
    btn.disabled = true;
    
    try {
        const data = await apiRequest('/tutorat/inscrire', 'POST', { id_tutorat: id });
        if (data.success) {
            alert('✅ Inscription réussie !');
            await loadOffres();
            await loadMesInscriptions();
        } else {
            alert('❌ Erreur: ' + (data.message || 'Inscription échouée'));
        }
    } catch (error) {
        alert('❌ Erreur de connexion');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

async function loadMesInscriptions() {
    try {
        const data = await apiRequest('/tutorat/mes-inscriptions');
        if (data.success && data.inscriptions) {
            displayMesInscriptions(data.inscriptions);
        } else {
            document.getElementById('inscriptionsList').innerHTML = '<div class="empty-state"><i class="fas fa-calendar-check"></i><p>Vous n\'êtes inscrit à aucun tutorat</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement inscriptions:', error);
    }
}

function displayMesInscriptions(inscriptions) {
    const container = document.getElementById('inscriptionsList');
    
    if (!inscriptions || inscriptions.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-calendar-check"></i><p>Vous n\'êtes inscrit à aucun tutorat</p></div>';
        return;
    }
    
    container.innerHTML = inscriptions.map(i => `
        <div class="tutorat-card inscribed">
            <div class="tutorat-header">
                <h3>${i.nom_cours}</h3>
                <span class="tutorat-status confirmed">Confirmé</span>
            </div>
            <div class="tutorat-body">
                <p><i class="fas fa-chalkboard-user"></i> Tuteur: ${i.tuteur_nom}</p>
                <p><i class="fas fa-clock"></i> Horaires: ${i.horaires}</p>
                <p><i class="fas fa-location-dot"></i> Lieu: ${i.lieu}</p>
                <p><i class="fas fa-calendar"></i> Inscrit le: ${new Date(i.date_inscription).toLocaleDateString('fr-FR')}</p>
            </div>
            <button class="btn-annuler" data-id="${i.id_inscription_tuto}">Annuler l'inscription</button>
        </div>
    `).join('');
    
    document.querySelectorAll('.btn-annuler').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(btn.dataset.id);
            await annulerInscription(id);
        });
    });
}

async function annulerInscription(id) {
    if (!confirm('Voulez-vous annuler cette inscription ?')) return;
    
    try {
        const data = await apiRequest(`/tutorat/annuler/${id}`, 'DELETE');
        if (data.success) {
            alert('✅ Inscription annulée');
            await loadOffres();
            await loadMesInscriptions();
        } else {
            alert('❌ Erreur lors de l\'annulation');
        }
    } catch (error) {
        alert('❌ Erreur de connexion');
    }
}

async function loadRecommandations() {
    try {
        const data = await apiRequest('/tutorat/recommandations');
        if (data.success && data.recommandations) {
            displayRecommandations(data.recommandations);
        } else {
            document.getElementById('recommandationsList').innerHTML = '<div class="empty-state"><i class="fas fa-thumbs-up"></i><p>Vous êtes sur la bonne voie ! Aucune recommandation pour le moment.</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement recommandations:', error);
    }
}

function displayRecommandations(recommandations) {
    const container = document.getElementById('recommandationsList');
    
    if (!recommandations || recommandations.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-thumbs-up"></i><p>Vous êtes sur la bonne voie !</p></div>';
        return;
    }
    
    container.innerHTML = recommandations.map(r => `
        <div class="recommandation-card">
            <div class="recommandation-header">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>${r.cours.nom_cours}</h3>
            </div>
            <p>Votre moyenne actuelle: <strong>${r.cours.moyenne}/20</strong></p>
            <p class="recommandation-text">Nous vous recommandons un tutorat pour améliorer vos résultats.</p>
            <div class="tutorats-sugg">
                ${r.tutorats_disponibles?.map(t => `
                    <div class="tutorat-sugg-item">
                        <span>👨‍🏫 ${t.tuteur_nom}</span>
                        <button class="btn-inscrire-small" data-id="${t.id_tutorat}">S'inscrire</button>
                    </div>
                `).join('') || '<p>Aucun tutorat disponible pour ce cours</p>'}
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.btn-inscrire-small').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(btn.dataset.id);
            await inscrireTutorat(id);
        });
    });
}

function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (tab === 'disponibles') document.getElementById('offresTab').classList.add('active');
    else if (tab === 'mes-inscriptions') document.getElementById('inscriptionsTab').classList.add('active');
    else if (tab === 'recommandations') document.getElementById('recommandationsTab').classList.add('active');
}

async function loadNotificationsCount() {
    try {
        const data = await notificationService.countNonLues();
        if (data.success) {
            const count = data.non_lues || 0;
            document.getElementById('notifBadge').innerHTML = count;
            document.getElementById('topNotifBadge').innerHTML = count;
        }
    } catch (error) {}
}

function initMobileSidebar() {
    const toggleBtn = document.getElementById('mobileNavToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
        });
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.style.display = 'none';
        });
    }
}