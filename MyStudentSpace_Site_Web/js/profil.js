if (!authService.isAuthenticated()) window.location.href = '/index.html';

let userData = null;

document.addEventListener('DOMContentLoaded', async () => {
    userData = getUser();
    if (userData) {
        displayProfile();
        await loadAcademicInfo();
        await loadNotificationsCount();
    }
    
    initMobileSidebar();
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    
    document.getElementById('profileForm')?.addEventListener('submit', updateProfile);
    document.getElementById('passwordForm')?.addEventListener('submit', changePassword);
});

function displayProfile() {
    const container = document.getElementById('profileInfo');
    container.innerHTML = `
        <h2>${userData.prenom} ${userData.nom}</h2>
        <p><i class="fas fa-id-card"></i> ${userData.matricule}</p>
        <p><i class="fas fa-envelope"></i> ${userData.email}</p>
        <p><i class="fas fa-graduation-cap"></i> ${userData.filiere}</p>
        <p><i class="fas fa-layer-group"></i> Niveau: ${userData.niveau}</p>
    `;
    
    document.getElementById('email').value = userData.email || '';
    document.getElementById('telephone').value = userData.telephone || '';
}

async function loadAcademicInfo() {
    try {
        const notesData = await noteService.getMesNotes();
        const coursData = await coursService.getMesCours();
        
        if (notesData.success) {
            const moyenne = notesData.moyenne_generale || 0;
            let tauxReussite = 0;
            if (notesData.notes_par_cours && notesData.notes_par_cours.length > 0) {
                const reussis = notesData.notes_par_cours.filter(c => c.moyenne && c.moyenne >= 10).length;
                tauxReussite = Math.round((reussis / notesData.notes_par_cours.length) * 100);
            }
            document.getElementById('tauxReussite').innerHTML = `${tauxReussite}%`;
        }
        
        if (coursData.success && coursData.cours) {
            document.getElementById('nbCours').innerHTML = coursData.cours.length;
        }
        
        document.getElementById('assiduite').innerHTML = '92%';
        
        const academicContainer = document.getElementById('academicInfo');
        academicContainer.innerHTML = `
            <div class="info-row"><span>Filière:</span><strong>${userData.filiere}</strong></div>
            <div class="info-row"><span>Niveau:</span><strong>${userData.niveau}</strong></div>
            <div class="info-row"><span>Année académique:</span><strong>2024-2025</strong></div>
            <div class="info-row"><span>Statut:</span><span class="badge-success">Actif</span></div>
        `;
    } catch (error) {
        console.error('Erreur chargement infos académiques:', error);
    }
}

async function updateProfile(e) {
    e.preventDefault();
    const telephone = document.getElementById('telephone').value;
    
    try {
        const data = await apiRequest('/etudiant/update-profile', 'PUT', { telephone });
        if (data.success) {
            alert('✅ Profil mis à jour avec succès !');
            userData.telephone = telephone;
            localStorage.setItem('user', JSON.stringify(userData));
            displayProfile();
        } else {
            alert('❌ Erreur: ' + (data.message || 'Mise à jour échouée'));
        }
    } catch (error) {
        alert('❌ Erreur de connexion');
    }
}

async function changePassword(e) {
    e.preventDefault();
    const oldPassword = document.getElementById('oldPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        alert('❌ Les nouveaux mots de passe ne correspondent pas');
        return;
    }
    
    if (newPassword.length < 6) {
        alert('❌ Le mot de passe doit contenir au moins 6 caractères');
        return;
    }
    
    try {
        const data = await apiRequest('/auth/change-password', 'POST', { oldPassword, newPassword });
        if (data.success) {
            alert('✅ Mot de passe changé avec succès !');
            document.getElementById('passwordForm').reset();
        } else {
            alert('❌ Erreur: ' + (data.message || 'Ancien mot de passe incorrect'));
        }
    } catch (error) {
        alert('❌ Erreur de connexion');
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