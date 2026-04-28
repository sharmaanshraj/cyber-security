document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const authUsername = document.getElementById('auth-username');
    const authPassword = document.getElementById('auth-password');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const authBtn = document.getElementById('auth-submit');
    const logoutBtn = document.getElementById('logout-btn');
    
    let isLoginMode = true;

    // Check if user is already logged in
    const currentUser = localStorage.getItem('cybersec_user');
    if (currentUser) {
        showApp(currentUser);
    }

    tabLogin.addEventListener('click', () => {
        isLoginMode = true;
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        authBtn.textContent = window.currentLang === 'hi' ? dictionary['hi']['loginBtn'] : 'Login';
    });

    tabSignup.addEventListener('click', () => {
        isLoginMode = false;
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        authBtn.textContent = window.currentLang === 'hi' ? 'साइन अप करें' : 'Sign Up';
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = authUsername.value.trim();
        const password = authPassword.value.trim();
        
        if (!username || !password) return;

        if (!isLoginMode) {
            // Simulated signup
            localStorage.setItem(`user_${username}`, JSON.stringify({ password }));
            alert("Signup successful! Please log in.");
            tabLogin.click();
            return;
        }

        // Simulated login
        const storedUser = localStorage.getItem(`user_${username}`);
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            if (userData.password === password) {
                localStorage.setItem('cybersec_user', username);
                showApp(username);
            } else {
                alert("Invalid password");
            }
        } else {
            // For demo purposes, auto-create account if it doesn't exist on login
            localStorage.setItem('cybersec_user', username);
            showApp(username);
        }
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('cybersec_user');
        document.getElementById('auth-view').classList.remove('hidden');
        document.getElementById('app-wrapper').classList.add('hidden');
        authUsername.value = '';
        authPassword.value = '';
    });
});

function showApp(username) {
    document.getElementById('auth-view').classList.add('hidden');
    document.getElementById('app-wrapper').classList.remove('hidden');
    document.getElementById('logged-in-user').textContent = username;
    
    // Trigger global app init
    if (window.initApp) {
        window.initApp();
    }
}
