if (!authService.isAuthenticated()) window.location.href = '/index.html';

let allPaiements = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadPaiements();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterAndDisplayPaiements();
        });
    });
});

async function loadPaiements() {
    try {
        const data = await paiementService.getMesPaiements();
        if (data.success) {
            // Afficher résumé
            if (data.solde) {
                document.getElementById('totalDu').innerHTML = `${(data.solde.total_du || 0).toLocaleString()} FCFA`;
                document.getElementById('totalPaye').innerHTML = `${(data.solde.total_paye || 0).toLocaleString()} FCFA`;
                document.getElementById('resteAPayer').innerHTML = `${(data.solde.total_restant || 0).toLocaleString()} FCFA`;
            }
            allPaiements = data.paiements || [];
            filterAndDisplayPaiements();
        } else {
            document.getElementById('paiementsList').innerHTML = '<div class="empty-state"><i class="fas fa-receipt"></i><p>Aucun paiement trouvé</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement paiements:', error);
    }
}

function filterAndDisplayPaiements() {
    let filtered = [...allPaiements];
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.statut === currentFilter);
    }
    
    displayPaiements(filtered);
}

function displayPaiements(paiements) {
    const container = document.getElementById('paiementsList');
    
    if (!paiements || paiements.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-receipt"></i><p>Aucun paiement trouvé</p></div>';
        return;
    }
    
    container.innerHTML = paiements.map(p => `
        <div class="paiement-card ${p.statut}">
            <div class="paiement-header">
                <div class="paiement-type">
                    <i class="fas ${getTypeIcon(p.type_frais)}"></i>
                    <h3>${p.type_frais}</h3>
                </div>
                <div class="paiement-status status-${p.statut}">
                    ${getStatusText(p.statut)}
                </div>
            </div>
            <div class="paiement-details">
                <div class="detail-item">
                    <span class="label">Montant total</span>
                    <span class="value">${p.montant_du.toLocaleString()} FCFA</span>
                </div>
                <div class="detail-item">
                    <span class="label">Déjà payé</span>
                    <span class="value">${p.montant_paye.toLocaleString()} FCFA</span>
                </div>
                <div class="detail-item">
                    <span class="label">Reste à payer</span>
                    <span class="value ${p.reste_a_payer > 0 ? 'warning' : 'success'}">${p.reste_a_payer.toLocaleString()} FCFA</span>
                </div>
                <div class="detail-item">
                    <span class="label">Échéance</span>
                    <span class="value">${new Date(p.echeance).toLocaleDateString('fr-FR')}</span>
                </div>
            </div>
            <div class="paiement-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(p.montant_paye / p.montant_du) * 100}%"></div>
                </div>
            </div>
            ${p.statut !== 'payé' ? `
                <button class="btn-simuler" data-id="${p.id_paiement}" data-montant="${p.reste_a_payer}">
                    <i class="fas fa-credit-card"></i> Payer ${p.reste_a_payer.toLocaleString()} FCFA
                </button>
            ` : `
                <button class="btn-recu" data-id="${p.id_paiement}">
                    <i class="fas fa-download"></i> Télécharger reçu
                </button>
            `}
        </div>
    `).join('');
    
    // Ajouter événements
    document.querySelectorAll('.btn-simuler').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const montant = parseFloat(btn.dataset.montant);
            await simulerPaiement(id, montant);
        });
    });
    
    document.querySelectorAll('.btn-recu').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            alert(`Téléchargement du reçu #${id} (fonctionnalité en démo)`);
        });
    });
}

function getTypeIcon(type) {
    const icons = {
        'Frais d\'inscription': 'fa-user-graduate',
        'Scolarité': 'fa-book',
        'Bibliothèque': 'fa-building',
        'Carte d\'étudiant': 'fa-id-card'
    };
    return icons[type] || 'fa-receipt';
}

function getStatusText(status) {
    const texts = {
        'payé': 'Payé ✅',
        'impayé': 'Impayé ❌',
        'partiel': 'Partiel ⚠️'
    };
    return texts[status] || status;
}

async function simulerPaiement(id, montant) {
    if (!confirm(`Confirmer le paiement de ${montant.toLocaleString()} FCFA ?`)) return;
    
    const btn = document.querySelector(`.btn-simuler[data-id="${id}"]`);
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
    btn.disabled = true;
    
    try {
        const data = await apiRequest('/paiements/simuler-paiement', 'POST', { id_paiement: id, montant });
        if (data.success) {
            alert('✅ Paiement enregistré avec succès !');
            await loadPaiements();
        } else {
            alert('❌ Erreur: ' + (data.message || 'Paiement échoué'));
        }
    } catch (error) {
        alert('❌ Erreur de connexion');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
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