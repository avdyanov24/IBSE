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

    // Update connection count in profile card
    const connectionCountElements = document.querySelectorAll('.profile-card-connections strong');
    if (connectionCountElements.length > 0 && typeof connectionsData !== 'undefined') {
        connectionCountElements.forEach(el => el.textContent = connectionsData.length);
    }

    // Render suggestions from data
    const suggestionList = document.getElementById('suggestion-list');
    if (suggestionList && typeof suggestionsData !== 'undefined') {
        suggestionList.innerHTML = suggestionsData.map(suggestion => `
            <li class="suggestion-card">
                <div class="avatar avatar-sm">${suggestion.initials}</div>
                <div class="suggestion-info">
                    <span class="suggestion-name">${suggestion.name}</span>
                    <span class="suggestion-headline">${suggestion.headline}</span>
                </div>
                <button class="btn-connect">Connect</button>
            </li>
        `).join('');
    }

    // Handle connect buttons (add event listeners dynamically)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-connect')) {
            const name = e.target.parentElement.querySelector('.suggestion-name').textContent;
            e.target.textContent = 'Pending';
            e.target.disabled = true;
            e.target.style.opacity = '0.6';
            setTimeout(() => {
                e.target.textContent = 'Connected';
                e.target.style.color = '#22c55e';
                e.target.style.borderColor = '#22c55e';
            }, 1500);
        }
    });

    const logoutBtn = document.querySelector('.btn-logout');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});
