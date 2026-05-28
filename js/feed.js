document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {
        window.location.href = 'index.html'; 
        return;
    }

    const getInitials = (name) => {
        if (!name) return "?";
        const parts = name.split(' ');
        return parts.map(p => p[0]).join('').toUpperCase().slice(0, 2);
    };

    const nameElements = document.querySelectorAll('.user-name');
    const headlineElements = document.querySelectorAll('.user-headline');
    const avatarElements = document.querySelectorAll('.user-avatar');

    nameElements.forEach(el => el.textContent = currentUser.name);
    headlineElements.forEach(el => el.textContent = currentUser.headline || "Professional");
    
    const userInitials = getInitials(currentUser.name);
    avatarElements.forEach(el => el.textContent = userInitials);


    const logoutBtn = document.querySelector('.btn-logout');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});