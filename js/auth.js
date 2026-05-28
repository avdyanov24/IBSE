document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.login-form');
    const registerForm = document.querySelector('.register-form');
    const errorText = document.querySelector('.auth-error');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = registerForm.name.value.trim();
            const headline = registerForm.headline.value.trim();
            const email = registerForm.email.value.trim().toLowerCase();
            const password = registerForm.password.value;

            const users = JSON.parse(localStorage.getItem('users')) || [];

            const userExists = users.some(user => user.email === email);
            if (userExists) {
                errorText.textContent = "An account with this email already exists.";
                return;
            }

            users.push({ name, headline, email, password });
            localStorage.setItem('users', JSON.stringify(users));

            localStorage.setItem('currentUser', JSON.stringify({ name, headline, email }));

            window.location.href = 'feed.html'; 
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = loginForm.email.value.trim().toLowerCase();
            const password = loginForm.password.value;

            const users = JSON.parse(localStorage.getItem('users')) || [];

            const authenticatedUser = users.find(user => user.email === email && user.password === password);

            if (authenticatedUser) {
                localStorage.setItem('currentUser', JSON.stringify({
                    name: authenticatedUser.name,
                    headline: authenticatedUser.headline,
                    email: authenticatedUser.email
                }));
                
                window.location.href = 'feed.html';
            } else {
                errorText.textContent = "Invalid email or password.";
            }
        });
    }
});