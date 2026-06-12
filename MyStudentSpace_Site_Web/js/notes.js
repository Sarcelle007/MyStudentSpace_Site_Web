if (!authService.isAuthenticated()) window.location.href = '/index.html';

let allNotes = [];
let currentSemestre = 'S1';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadNotes();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    
    document.querySelectorAll('.semestre-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.semestre-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSemestre = btn.dataset.semestre;
            displayNotes();
        });
    });
});

async function loadNotes() {
    try {
        const data = await noteService.getMesNotes();
        if (data.success) {
            document.getElementById('moyenneGenerale').innerHTML = data.moyenne_generale || '--';
            updateMoyenneCircle(data.moyenne_generale || 0);
            allNotes = data.notes_par_cours || [];
            displayNotes();
        }
    } catch (error) {
        console.error('Erreur chargement notes:', error);
    }
}

function updateMoyenneCircle(moyenne) {
    const circle = document.getElementById('moyenneCircle');
    const percentage = (moyenne / 20) * 100;
    let color = '#EF4444';
    if (moyenne >= 16) color = '#10B981';
    else if (moyenne >= 12) color = '#F59E0B';
    else if (moyenne >= 10) color = '#3B82F6';
    circle.style.borderColor = color;
}

function displayNotes() {
    const container = document.getElementById('notesList');
    let filtered = allNotes;
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-chart-line"></i><p>Aucune note disponible</p></div>';
        return;
    }
    
    container.innerHTML = filtered.map(cours => `
        <div class="note-card" onclick="location.href='cours-detail.html?id=${cours.id_cours}'">
            <div class="note-card-header">
                <div><h3>${cours.nom_cours}</h3><p>${cours.code_cours || ''}</p></div>
                <div class="note-value ${getNoteClass(cours.moyenne)}">${cours.moyenne || '--'}/20</div>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width: ${cours.progression || 0}%"></div></div>
            <div class="evaluations-list">
                ${cours.evaluations?.map(ev => `
                    <div class="evaluation-item"><span>${ev.titre}</span><span class="eval-note">${ev.note || '--'}/20 (coef ${ev.coefficient})</span></div>
                `).join('') || '<p class="no-evals">Aucune évaluation</p>'}
            </div>
        </div>
    `).join('');
}

function getNoteClass(note) {
    if (!note) return '';
    if (note >= 16) return 'excellent';
    if (note >= 12) return 'bien';
    if (note >= 10) return 'passable';
    return 'faible';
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