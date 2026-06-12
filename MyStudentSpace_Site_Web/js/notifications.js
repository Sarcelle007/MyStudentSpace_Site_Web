if (!authService.isAuthenticated()) window.location.href = '/index.html';

document.addEventListener('DOMContentLoaded', async () => {
    const user = getUser();
    if (user) {
        document.getElementById('userGreeting').innerHTML = `Bonjour, ${user.prenom} ${user.nom}`;
        document.getElementById('userName').innerHTML = user.prenom;
    }
    
    await loadNotifications();
    await loadNotificationsCount();
    initMobileSidebar();
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => authService.logout());
    document.getElementById('markAllReadBtn')?.addEventListener('click', markAllAsRead);
});

async function loadNotifications() {
    try {
        const data = await notificationService.getMesNotifications();
        if (data.success && data.notifications) {
            displayNotifications(data.notifications);
        } else {
            document.getElementById('notificationsList').innerHTML = '<div class="empty-state"><i class="fas fa-bell-slash"></i><p>Aucune notification</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement notifications:', error);
    }
}

function displayNotifications(notifications) {
    const container = document.getElementById('notificationsList');
    
    if (!notifications || notifications.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-bell-slash"></i><p>Aucune notification</p></div>';
        return;
    }
    
    container.innerHTML = notifications.map(n => `
        <div class="notification-item ${!n.lue ? 'unread' : ''}" data-id="${n.id_notification}">
            <div class="notification-icon ${n.type}">
                <i class="fas ${getNotifIcon(n.type)}"></i>
            </div>
            <div class="notification-content">
                <p>${n.message}</p>
                <span class="notification-date">${getRelativeTime(n.date_envoi)}</span>
            </div>
            ${!n.lue ? `<button class="mark-read" data-id="${n.id_notification}"><i class="fas fa-check"></i></button>` : ''}
        </div>
    `).join('');
    
    document.querySelectorAll('.mark-read').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            await markAsRead(id);
        });
    });
    
    document.querySelectorAll('.notification-item').forEach(item => {
        item.addEventListener('click', async () => {
            const id = parseInt(item.dataset.id);
            const isUnread = item.classList.contains('unread');
            if (isUnread) await markAsRead(id);
            if (item.dataset.link) window.location.href = item.dataset.link;
        });
    });
}

function getNotifIcon(type) {
    const icons = {
        'note': 'fa-chart-line',
        'rappel': 'fa-clock',
        'paiement': 'fa-money-bill',
        'annonce': 'fa-bullhorn',
        'systeme': 'fa-bell'
    };
    return icons[type] || 'fa-bell';
}

function getRelativeTime(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'à l\'instant';
    if (diff < 3600) return `il y a ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `il y a ${Math.floor(diff / 3600)} h`;
    return `il y a ${Math.floor(diff / 86400)} j`;
}

async function markAsRead(id) {
    try {
        const data = await notificationService.marquerCommeLue(id);
        if (data.success) {
            await loadNotifications();
            await loadNotificationsCount();
            updateBadges();
        }
    } catch (error) {
        console.error('Erreur marquage lecture:', error);
    }
}

async function markAllAsRead() {
    try {
        const data = await notificationService.toutMarquerCommeLu();
        if (data.success) {
            await loadNotifications();
            await loadNotificationsCount();
            updateBadges();
        }
    } catch (error) {
        console.error('Erreur marquage tout:', error);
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

function updateBadges() {
    const badges = document.querySelectorAll('#notifBadge, #topNotifBadge');
    badges.forEach(badge => badge.innerHTML = '0');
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