if (!authService.isAuthenticated()) window.location.href = '/index.html';

let currentDate = new Date();

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadEmploiDuTemps();
    await loadExamens();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    document.getElementById('prevWeek')?.addEventListener('click', () => changeWeek(-1));
    document.getElementById('nextWeek')?.addEventListener('click', () => changeWeek(1));
});

async function loadEmploiDuTemps() {
    try {
        const data = await horaireService.getEmploiDuTemps();
        if (data.success && data.emploi_du_temps) {
            displayEmploiDuTemps(data.emploi_du_temps);
        } else {
            document.getElementById('edtGrid').innerHTML = '<div class="empty-state"><i class="fas fa-calendar-times"></i><p>Aucun cours programmé</p></div>';
        }
    } catch (error) {
        console.error('Erreur EDT:', error);
    }
}

function displayEmploiDuTemps(edt) {
    const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const heures = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
    
    let html = '<div class="edt-header"><div class="edt-time-col"></div>';
    jours.forEach(jour => { html += `<div class="edt-day">${jour}</div>`; });
    html += '</div>';
    
    heures.forEach(heure => {
        html += `<div class="edt-row"><div class="edt-time">${heure}</div>`;
        jours.forEach(jour => {
            const cours = edt[jour]?.find(c => c.heure_debut?.slice(0,5) === heure);
            if (cours) {
                html += `<div class="edt-cell has-cours" onclick="location.href='cours-detail.html?id=${cours.id_cours}'">
                            <strong>${cours.nom_cours}</strong><br>
                            <small>${cours.salle} | ${cours.type_cours}</small>
                         </div>`;
            } else {
                html += `<div class="edt-cell empty"></div>`;
            }
        });
        html += '</div>';
    });
    
    document.getElementById('edtGrid').innerHTML = html;
}

async function loadExamens() {
    try {
        const data = await horaireService.getCalendrierExamens();
        if (data.success && data.examens) {
            const container = document.getElementById('examensList');
            if (data.examens.length === 0) {
                container.innerHTML = '<div class="empty-state"><i class="fas fa-check-circle"></i><p>Aucun examen programmé</p></div>';
            } else {
                container.innerHTML = data.examens.map(e => `
                    <div class="examen-item">
                        <div class="examen-date"><i class="fas fa-calendar-day"></i> ${new Date(e.date_evaluation).toLocaleDateString('fr-FR')}</div>
                        <div class="examen-info"><h4>${e.titre}</h4><p>${e.nom_cours} | ${e.salle || 'Salle à définir'}</p></div>
                        <div class="examen-time"><i class="fas fa-clock"></i> ${e.heure_debut?.slice(0,5)}h</div>
                    </div>
                `).join('');
            }
        }
    } catch (error) {}
}

function changeWeek(delta) {
    currentDate.setDate(currentDate.getDate() + delta * 7);
    updateWeekRange();
    loadEmploiDuTemps();
}

function updateWeekRange() {
    const start = new Date(currentDate);
    const end = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay() + 1);
    end.setDate(start.getDate() + 4);
    document.getElementById('weekRange').innerHTML = `${start.toLocaleDateString('fr-FR')} - ${end.toLocaleDateString('fr-FR')}`;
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