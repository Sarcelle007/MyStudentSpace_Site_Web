document.addEventListener('DOMContentLoaded', () => {
    // Si déjà connecté, rediriger vers dashboard
    if (authService.isAuthenticated()) {
        window.location.href = '/dashboard.html';
    }
    
    const form = document.getElementById('loginForm');
    const errorDiv = document.getElementById('errorMessage');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const matricule = document.getElementById('matricule').value.trim();
        const password = document.getElementById('password').value;
        
        // Validation simple
        if (!matricule || !password) {
            showError('Veuillez remplir tous les champs');
            return;
        }
        
        // ============================================
        // MODE DÉMO - À SUPPRIMER EN PRODUCTION
        // Accepte n'importe quel matricule avec mot de passe "demo"
        // ============================================
        if (password === 'demo') {
            const fakeUser = {
                id: 1,
                matricule: matricule,
                nom: 'Utilisateur',
                prenom: 'Test',
                email: `${matricule}@donbosco.edu`,
                filiere: 'Informatique',
                niveau: 'L3',
                telephone: '771234567'
            };
            localStorage.setItem('token', 'fake-token-123');
            localStorage.setItem('user', JSON.stringify(fakeUser));
            
            // Rediriger vers dashboard
            window.location.href = '/dashboard.html';
            return;
        }
        // ============================================
        // FIN MODE DÉMO
        // ============================================
        
        // Désactiver bouton
        const btn = document.getElementById('loginBtn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connexion...';
        
        const result = await authService.login(matricule, password);
        
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Se connecter';
        
        if (result.success) {
            window.location.href = '/dashboard.html';
        } else {
            showError(result.message || 'Matricule ou mot de passe incorrect');
        }
    });
    
    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
        setTimeout(() => {
            errorDiv.classList.add('hidden');
        }, 3000);
    }
});