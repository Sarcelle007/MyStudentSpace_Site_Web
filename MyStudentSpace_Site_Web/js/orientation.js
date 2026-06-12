if (!authService.isAuthenticated()) window.location.href = '/index.html';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadConseils();
    await loadDebouches();
    await loadTemoignages();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    document.getElementById('startTestBtn')?.addEventListener('click', startTest);
});

async function loadConseils() {
    try {
        const data = await apiRequest('/orientation/conseils');
        if (data.success && data.conseils) {
            displayConseils(data.conseils);
        } else {
            document.getElementById('conseilsList').innerHTML = '<div class="empty-state"><i class="fas fa-lightbulb"></i><p>Aucun conseil disponible</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement conseils:', error);
    }
}

function displayConseils(conseils) {
    const container = document.getElementById('conseilsList');
    
    if (!conseils || conseils.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-lightbulb"></i><p>Aucun conseil disponible</p></div>';
        return;
    }
    
    container.innerHTML = conseils.map(c => `
        <div class="conseil-item">
            <i class="fas ${c.type === 'filiere' ? 'fa-graduation-cap' : c.type === 'metier' ? 'fa-briefcase' : 'fa-comment'}"></i>
            <div>
                <h4>${c.titre}</h4>
                <p>${c.description}</p>
            </div>
        </div>
    `).join('');
}

async function loadDebouches() {
    try {
        const data = await apiRequest('/orientation/debouchés/ma-filiere');
        if (data.success && data.debouches) {
            displayDebouches(data.debouches);
        } else {
            document.getElementById('debouchesList').innerHTML = '<div class="empty-state"><i class="fas fa-briefcase"></i><p>Aucun débouché trouvé</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement débouchés:', error);
    }
}

function displayDebouches(debouches) {
    const container = document.getElementById('debouchesList');
    
    if (!debouches || debouches.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-briefcase"></i><p>Aucun débouché trouvé</p></div>';
        return;
    }
    
    container.innerHTML = debouches.map(d => `
        <div class="debouche-item">
            <h4>${d.titre}</h4>
            <p>${d.description}</p>
            <div class="debouche-details">
                <span><i class="fas fa-building"></i> ${d.secteurs || 'Secteurs variés'}</span>
                <span><i class="fas fa-chart-line"></i> ${d.salaire_moyen || 'Salaire compétitif'}</span>
            </div>
        </div>
    `).join('');
}

async function loadTemoignages() {
    try {
        const data = await apiRequest('/orientation/temoignages');
        if (data.success && data.temoignages) {
            displayTemoignages(data.temoignages);
        } else {
            document.getElementById('temoignagesList').innerHTML = '<div class="empty-state"><i class="fas fa-users"></i><p>Aucun témoignage disponible</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement témoignages:', error);
    }
}

function displayTemoignages(temoignages) {
    const container = document.getElementById('temoignagesList');
    
    if (!temoignages || temoignages.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-users"></i><p>Aucun témoignage disponible</p></div>';
        return;
    }
    
    container.innerHTML = temoignages.map(t => `
        <div class="temoignage-item">
            <div class="temoignage-header">
                <i class="fas fa-user-circle"></i>
                <div>
                    <strong>${t.nom_ancien}</strong>
                    <span>${t.filiere} - Promotion ${t.promotion}</span>
                </div>
            </div>
            <p>"${t.temoignage}"</p>
            <div class="temoignage-footer">
                <i class="fas fa-briefcase"></i> ${t.poste_actuel || 'En poste'} ${t.entreprise ? `chez ${t.entreprise}` : ''}
            </div>
        </div>
    `).join('');
}

function startTest() {
    const questions = [
        { id: 'mathematiques', question: 'Aimez-vous les mathématiques ?', options: [1,2,3,4,5] },
        { id: 'programmation', question: 'Êtes-vous intéressé par la programmation ?', options: [1,2,3,4,5] },
        { id: 'reseau', question: 'Les réseaux et télécommunications vous passionnent ?', options: [1,2,3,4,5] },
        { id: 'management', question: 'Aimez-vous manager des équipes ?', options: [1,2,3,4,5] },
        { id: 'commercial', question: 'Le commerce et le marketing vous attirent ?', options: [1,2,3,4,5] }
    ];
    
    let answers = [];
    let currentQuestion = 0;
    
    const modal = document.createElement('div');
    modal.className = 'test-modal';
    modal.innerHTML = `
        <div class="test-modal-content">
            <h3>Test d'orientation</h3>
            <div id="testQuestion"></div>
            <div class="test-options" id="testOptions"></div>
            <div class="test-progress"><span id="testProgress">1/${questions.length}</span></div>
            <button id="testNextBtn" class="btn-primary">Suivant</button>
        </div>
    `;
    document.body.appendChild(modal);
    
    function showQuestion() {
        const q = questions[currentQuestion];
        document.getElementById('testQuestion').innerHTML = `<p>${q.question}</p>`;
        document.getElementById('testProgress').innerHTML = `${currentQuestion + 1}/${questions.length}`;
        
        const optionsContainer = document.getElementById('testOptions');
        optionsContainer.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
            const btn = document.createElement('button');
            btn.className = `test-option ${answers[currentQuestion] === i ? 'selected' : ''}`;
            btn.innerHTML = i === 1 ? 'Pas du tout' : i === 3 ? 'Moyennement' : i === 5 ? 'Beaucoup' : '';
            btn.onclick = () => {
                answers[currentQuestion] = i;
                document.querySelectorAll('.test-option').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            };
            optionsContainer.appendChild(btn);
        }
    }
    
    const nextBtn = document.getElementById('testNextBtn');
    nextBtn.onclick = () => {
        if (!answers[currentQuestion]) {
            alert('Veuillez répondre à la question');
            return;
        }
        
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            // Calculer les résultats
            const scores = {
                'Informatique': answers[0] + answers[1],
                'Réseaux': answers[0] + answers[2],
                'Management': answers[3],
                'Marketing': answers[4]
            };
            
            const sorted = Object.entries(scores).sort((a,b) => b[1] - a[1]);
            const result = sorted[0][0];
            
            modal.innerHTML = `
                <div class="test-modal-content">
                    <i class="fas fa-check-circle" style="font-size: 50px; color: #10B981;"></i>
                    <h3>Test terminé !</h3>
                    <p>Notre recommandation : <strong>${result}</strong></p>
                    <p>Cette filière semble correspondre à vos centres d'intérêt.</p>
                    <button id="testCloseBtn" class="btn-primary">Fermer</button>
                </div>
            `;
            document.getElementById('testCloseBtn').onclick = () => modal.remove();
        }
    };
    
    showQuestion();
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