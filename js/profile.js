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
    if (suggestionList && typeof getRandomSuggestions === 'function') {
        const suggestions = getRandomSuggestions(5);
        suggestionList.innerHTML = suggestions.map(suggestion => `
            <li class="suggestion-card">
                <div class="avatar avatar-sm">${suggestion.initials}</div>
                <div class="suggestion-info">
                    <span class="suggestion-name">${suggestion.name}</span>
                    <span class="suggestion-headline">${suggestion.headline}</span>
                    ${suggestion.mutualConnections ? `<span class="suggestion-mutual"><i class="fa-solid fa-user-group"></i> ${suggestion.mutualConnections} mutual</span>` : ''}
                </div>
                <button class="btn-connect">Connect</button>
            </li>
        `).join('');
    }

    // Render activity posts
    const activityPosts = document.getElementById('activity-posts');
    if (activityPosts) {
        const samplePosts = [
            {
                time: '2 days ago',
                content: 'Excited to share that I just completed a major milestone on our latest project! It\'s been a fantastic journey collaborating with an amazing team. Looking forward to what\'s next! 🚀',
                likes: 24,
                comments: [
                    { initials: 'AM', name: 'Alex Marinov', text: 'Congrats! Well deserved 🎉' },
                    { initials: 'ET', name: 'Elena Todorova', text: 'Amazing work, keep it up!' }
                ]
            },
            {
                time: '1 week ago',
                content: 'Just finished reading "Clean Code" by Robert C. Martin. Highly recommend it to every developer out there. Good code is not just about making things work — it\'s about making them readable and maintainable. 📚',
                likes: 41,
                comments: [
                    { initials: 'GS', name: 'Georgi Stoyanov', text: 'One of the best books for any dev!' },
                    { initials: 'MP', name: 'Maria Petrova', text: 'Added it to my reading list 👍' },
                    { initials: 'NP', name: 'Nikola Petrov', text: 'Pair it with "The Pragmatic Programmer" next.' }
                ]
            },
            {
                time: '2 weeks ago',
                content: 'Thrilled to announce I\'ve joined a new role! New challenges, new opportunities. Grateful for everyone who\'s supported me along the way. Let\'s connect if you\'re working on interesting things! 💼',
                likes: 87,
                comments: [
                    { initials: 'IK', name: 'Iva Kostadinova', text: 'Congrats on the new role! 🙌' },
                    { initials: 'SD', name: 'Sofia Dimitrova', text: 'So exciting! Wishing you all the best.' }
                ]
            }
        ];
        const name = currentUser.name || 'You';
        const initials = getInitials(name);
        activityPosts.innerHTML = samplePosts.map(post => `
            <div class="activity-post">
                <div class="activity-post-header">
                    <div class="avatar avatar-sm">${initials}</div>
                    <div>
                        <strong style="font-size:0.88rem">${name}</strong>
                        <div class="activity-post-meta">${post.time} &middot; <i class="fa-solid fa-earth-americas"></i></div>
                    </div>
                </div>
                <div class="activity-post-content">${post.content}</div>
                <div class="activity-post-actions">
                    <span><i class="fa-regular fa-thumbs-up"></i> ${post.likes} Likes</span>
                    <span><i class="fa-regular fa-comment"></i> ${post.comments.length} Comments</span>
                </div>
                <div class="activity-comments">
                    ${post.comments.map(c => `
                        <div class="activity-comment">
                            <div class="avatar avatar-sm">${c.initials}</div>
                            <div class="activity-comment-bubble">
                                <strong>${c.name}</strong>
                                <span>${c.text}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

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