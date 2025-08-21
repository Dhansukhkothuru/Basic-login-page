// Simple client-side validation and UX enhancements
(function () {
    const form = document.getElementById('login-form');
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    const msg = document.querySelector('.form-message');
    const toggle = document.querySelector('.toggle-password');

    function setMessage(text, ok = false) {
        msg.textContent = text;
        msg.classList.toggle('success', ok);
    }

    if (toggle && password) {
        toggle.addEventListener('click', () => {
            const isPwd = password.type === 'password';
            password.type = isPwd ? 'text' : 'password';
            toggle.textContent = isPwd ? 'Hide' : 'Show';
            toggle.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
        });
    }

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        setMessage('');

        const u = username.value.trim();
        const p = password.value;

        if (!u) {
            setMessage('Please enter your username.');
            username.focus();
            return;
        }
        if (!p || p.length < 6) {
            setMessage('Password must be at least 6 characters.');
            password.focus();
            return;
        }

        // Demo success feedback
        setMessage('Logged in successfully (demo).', true);
    });
})();
