document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const getInitials = (name) => {
        if (!name) return '?';
        return name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
    };

    // ── Persistent state ──────────────────────────────────────────────────────
    // connectedIds: suggestion IDs the user has already connected with
    let connectedIds = JSON.parse(localStorage.getItem('connectedIds') || '[]');
    const saveConnectedIds = () => localStorage.setItem('connectedIds', JSON.stringify(connectedIds));

    // ── Stats ─────────────────────────────────────────────────────────────────
    let stats = {
        totalConnections: connectionsData.length + connectedIds.length,
        pendingInvites: 0,
        invitesSent: 0
    };

    const updateStats = () => {
        document.getElementById('stat-total-connections').textContent = stats.totalConnections;
        document.getElementById('stat-pending-invites').textContent = stats.pendingInvites;
        document.getElementById('stat-invites-sent').textContent = stats.invitesSent;
    };

    // ── Profile card ──────────────────────────────────────────────────────────
    document.querySelectorAll('.user-name').forEach(el => el.textContent = currentUser.name);
    document.querySelectorAll('.user-headline').forEach(el => el.textContent = currentUser.headline || 'Professional');
    document.querySelectorAll('.user-avatar').forEach(el => el.textContent = getInitials(currentUser.name));
    document.querySelectorAll('.profile-card-connections strong').forEach(el => el.textContent = stats.totalConnections);

    // ── Connections list ──────────────────────────────────────────────────────
    // Base 7 people: original 5 fixed + the ones the user has connected with from suggestions
    const BASE_CONNECTIONS = connectionsData.slice(0, 5);

    // Build the full visible connections list: base + any suggestion-connected people
    const getSuggestionConnected = () =>
        connectedIds.map(id => allSuggestionsPool.find(p => p.id === id)).filter(Boolean);

    const renderConnections = () => {
        const connectionsList = document.getElementById('connections-list');
        if (!connectionsList) return;

        const allVisible = [...BASE_CONNECTIONS, ...getSuggestionConnected()];

        connectionsList.innerHTML = allVisible.map(c => `
            <article class="connection-card" data-id="${c.id || ''}">
                <div class="connection-avatar avatar avatar-lg">${c.initials}</div>
                <div class="connection-info">
                    <a href="profile.html" class="connection-name">${c.name}</a>
                    <p class="connection-headline">${c.headline}</p>
                    <div class="connection-mutual">
                        <i class="fa-solid fa-circle-check"></i>
                        ${c.mutualConnections} mutual connection${c.mutualConnections !== 1 ? 's' : ''}
                    </div>
                </div>
                <div class="connection-actions">
                    <button class="btn-message"><i class="fa-solid fa-envelope"></i> Message</button>
                    <button class="btn-remove" title="Remove"><i class="fa-solid fa-times"></i></button>
                </div>
            </article>
        `).join('');
    };

    renderConnections();
    updateStats();

    // ── Suggestions ───────────────────────────────────────────────────────────
    const COLLAPSED_COUNT = 3;  // shown by default
    // Full pool for this page load: exclude already-connected IDs, pick up to 12
    const pageSuggestions = getRandomSuggestions(12, connectedIds);
    let expanded = false;

    const renderSuggestions = () => {
        const suggestionList = document.getElementById('suggestion-list');
        if (!suggestionList) return;

        const toShow = expanded ? pageSuggestions : pageSuggestions.slice(0, COLLAPSED_COUNT);

        suggestionList.innerHTML = toShow.map(s => `
            <li class="suggestion-card" data-suggestion-id="${s.id}">
                <div class="avatar avatar-sm">${s.initials}</div>
                <div class="suggestion-info">
                    <span class="suggestion-name">${s.name}</span>
                    <span class="suggestion-headline">${s.headline}</span>
                    ${s.mutualConnections ? `<span class="suggestion-mutual"><i class="fa-solid fa-user-group"></i> ${s.mutualConnections} mutual</span>` : ''}
                </div>
                <button class="btn-connect" data-id="${s.id}">Connect</button>
            </li>
        `).join('');

        // Chevron direction
        const chevron = document.querySelector('#btn-show-more i');
        if (chevron) chevron.className = expanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
    };

    renderSuggestions();

    // Toggle expand/collapse — re-renders list in place, no stacking
    const btnShowMore = document.getElementById('btn-show-more');
    if (btnShowMore) {
        btnShowMore.addEventListener('click', () => {
            expanded = !expanded;
            renderSuggestions();
        });
    }

    // ── Connect button handler ────────────────────────────────────────────────
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-connect');
        if (!btn) return;

        const card = btn.closest('.suggestion-card');
        const id = parseInt(btn.dataset.id, 10);

        // Show "Pending…" immediately, no countdown text
        btn.disabled = true;
        btn.textContent = 'Pending…';
        btn.style.opacity = '0.7';

        stats.pendingInvites++;
        stats.invitesSent++;
        updateStats();

        // Random 6–14s delay — simulates the other person accepting
        const delay = (Math.random() * 8 + 6) * 1000;

        setTimeout(() => {
            // Persist the connection
            if (!connectedIds.includes(id)) {
                connectedIds.push(id);
                saveConnectedIds();
            }

            // Update stats
            stats.pendingInvites--;
            stats.totalConnections++;
            updateStats();
            document.querySelectorAll('.profile-card-connections strong').forEach(el => el.textContent = stats.totalConnections);

            // Show "Connected" on the button — card stays visible until refresh
            btn.textContent = 'Connected';
            btn.style.opacity = '1';
            btn.style.color = 'var(--color-success, #22c55e)';
            btn.style.borderColor = 'var(--color-success, #22c55e)';
            btn.disabled = true;

            // Remove from pageSuggestions so it won't re-appear on toggle
            const idx = pageSuggestions.findIndex(s => s.id === id);
            if (idx !== -1) pageSuggestions.splice(idx, 1);

            // Refresh connections list to include the new connection
            renderConnections();
        }, delay);
    });

    // ── Filter tabs ───────────────────────────────────────────────────────────
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.connection-card').forEach(card => {
                if (tab.dataset.filter !== 'all') {
                    card.style.opacity = '0.5';
                    setTimeout(() => card.style.opacity = '1', 300);
                }
                card.style.display = 'flex';
            });
        });
    });

    // ── Message button ────────────────────────────────────────────────────────
    document.addEventListener('click', (e) => {
        if (e.target.closest('.btn-message')) window.location.href = 'messages.html';
    });

    // ── Remove connection — no confirm, just hide immediately ─────────────────
    document.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.btn-remove');
        if (!removeBtn) return;
        const card = removeBtn.closest('.connection-card');
        card.style.transition = 'opacity 0.25s, transform 0.25s';
        card.style.opacity = '0';
        card.style.transform = 'translateX(20px)';
        setTimeout(() => {
            card.remove();
            stats.totalConnections--;
            updateStats();
            document.querySelectorAll('.profile-card-connections strong').forEach(el => el.textContent = stats.totalConnections);
        }, 250);
    });

    // ── Logout ────────────────────────────────────────────────────────────────
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});
