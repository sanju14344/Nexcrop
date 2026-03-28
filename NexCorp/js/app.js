// App Logic and Mock Authentication for Employee Portal

document.addEventListener('DOMContentLoaded', () => {
    
    // Elements
    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    const registerAlert = document.getElementById('register-alert');
    const loginAlert = document.getElementById('login-alert');

    // Utility: Show Alert
    const showAlert = (container, message, type) => {
        if (!container) return;
        container.textContent = message;
        container.className = `alert alert-${type}`;
        container.style.display = 'block';
        setTimeout(() => {
            container.style.display = 'none';
        }, 5000);
    };

    // Registration Flow
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            if (!name || !email || !password) {
                showAlert(registerAlert, 'Please fill in all fields.', 'error');
                return;
            }

            // Mock saving user to localStorage (In real app, this goes to backend)
            const users = JSON.parse(localStorage.getItem('nexcorp_users')) || {};
            
            if (users[email]) {
                showAlert(registerAlert, 'Email already registered. Please sign in.', 'error');
                return;
            }

            users[email] = { name, email, password };
            localStorage.setItem('nexcorp_users', JSON.stringify(users));

            // Auto login after registration
            localStorage.setItem('nexcorp_current_user', JSON.stringify(users[email]));
            
            showAlert(registerAlert, 'Registration successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        });
    }

    // Login Flow
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;

            if (!email || !password) {
                showAlert(loginAlert, 'Please enter email and password.', 'error');
                return;
            }

            const users = JSON.parse(localStorage.getItem('nexcorp_users')) || {};
            const user = users[email];

            if (user && user.password === password) {
                localStorage.setItem('nexcorp_current_user', JSON.stringify(user));
                showAlert(loginAlert, 'Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showAlert(loginAlert, 'Invalid email or password.', 'error');
            }
        });
    }

    // Dashboard Logic
    if (window.location.pathname.includes('dashboard.html')) {
        const currentUser = JSON.parse(localStorage.getItem('nexcorp_current_user'));
        
        if (!currentUser) {
            // Force login if not authenticated
            window.location.href = 'login.html';
            return;
        }

        // Populate User Data
        const userNameElement = document.getElementById('profile-name');
        const userEmailElement = document.getElementById('profile-email');
        const userGreetingElement = document.getElementById('user-greeting');
        const avatarInitialElement = document.getElementById('avatar-initial');

        if (userNameElement) userNameElement.textContent = currentUser.name;
        if (userEmailElement) userEmailElement.textContent = currentUser.email;
        if (userGreetingElement) userGreetingElement.textContent = `Hello, ${currentUser.name.split(' ')[0]}`;
        if (avatarInitialElement) avatarInitialElement.textContent = currentUser.name.charAt(0).toUpperCase();

        // Animate progress bars
        setTimeout(() => {
            const progressFills = document.querySelectorAll('.progress-fill');
            progressFills.forEach(fill => {
                const target = fill.getAttribute('data-target');
                if (target) {
                    fill.style.width = target;
                }
            });
        }, 500);

        // Sign Out Logic
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('nexcorp_current_user');
                window.location.href = 'login.html';
            });
        }
    }
});
