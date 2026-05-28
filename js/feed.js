document.addEventListener('DOMContentLoaded', () => {
    // 1. Fetch the logged-in user session from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // 2. Security Guard: If no user is logged in, boot them back to the login page
    if (!currentUser) {
        window.location.href = 'index.html'; 
        return;
    }

    // --- PROFILE INJECTION LOGIC ---
    const getInitials = (name) => {
        if (!name) return "??";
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


    // --- LOGOUT LOGIC ---
    // Target the logout button from your navbar
    const logoutBtn = document.querySelector('.btn-logout');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Remove only the current active session data
            localStorage.removeItem('currentUser');

            // Optional: If you want to wipe everything (including registered accounts), 
            // you would use localStorage.clear(); but removeItem is safer for tests.

            // Redirect back to your sign-in / welcome page
            window.location.href = 'index.html';
        });
    }
});