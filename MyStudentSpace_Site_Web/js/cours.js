if (!authService.isAuthenticated()) {
    window.location.href = '/index.html';
}

let allCours = [];
let currentFilter = 'all';
let searchTerm = '';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadCours();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    
    // Filtres
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterAndDisplayCours();
        });
    });
    
    document.getElementById('searchCours')?.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        filterAndDisplayCours();
    });
});

async function loadCours() {
    try {
        const data = await coursService.getMesCours();
        if (data.success && data.cours) {
            allCours = data.cours;
            filterAndDisplayCours();
        } else {
            document.getElementById('coursList').innerHTML = '<div class="empty-state"><i class="fas fa-book-open"></i><p>Aucun cours trouvé</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement cours:', error);
        document.getElementById('coursList').innerHTML = '<div class="empty-state"><i class="fas fa-exclamation-triangle"></i><p>Erreur de chargement</p></div>';
    }
}

function filterAndDisplayCours() {
    let filtered = [...allCours];
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(c => c.semestre === currentFilter);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(c => 
            c.nom_cours?.toLowerCase().includes(searchTerm) ||
            c.code_cours?.toLowerCase().includes(searchTerm) ||
            c.professeur?.toLowerCase().includes(searchTerm)
        );
    }
    
    displayCours(filtered);
}

function displayCours(cours) {
    const container = document.getElementById('coursList');
    
    if (!cours || cours.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>Aucun cours correspondant</p></div>';
        return;
    }
    
    container.innerHTML = cours.map(c => `
        <div class="cours-card" onclick="location.href='cours-detail.html?id=${c.id_cours}'">
            <div class="cours-card-header">
                <div class="cours-code">${c.code_cours || 'Cours'}</div>
                <div class="cours-semestre ${c.semestre === 'S1' ? 's1' : 's2'}">${c.semestre || 'S1'}</div>
            </div>
            <div class="cours-card-body">
                <h3>${c.nom_cours}</h3>
                <p class="professeur"><i class="fas fa-chalkboard-user"></i> ${c.professeur || 'Professeur'}</p>
                <div class="cours-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${c.progression || 0}%"></div>
                    </div>
                    <span class="progress-text">${c.progression || 0}%</span>
                </div>
            </div>
            <div class="cours-card-footer">
                <span><i class="fas fa-star"></i> ${c.moyenne ? c.moyenne + '/20' : 'Non noté'}</span>
                <span><i class="fas fa-calendar"></i> ${c.credits || 3} crédits</span>
            </div>
        </div>
    `).join('');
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