// login.js - Lógica de autenticación contra LDAP API
// El LDAP_API_KEY se inyecta desde el entrypoint del contenedor

const LDAP_API_KEY = "2KDuzNpIWjrSxl2Kc8-IXUtV9ier5Pd7XqSnSnGx6b4";
const LDAP_API_URL = "/ldap"; 

const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const loginResponse = document.getElementById('loginResponse');

const displayLoginResponse = (data, isError = false) => {
    loginResponse.classList.remove('success', 'error');
    loginResponse.classList.add(isError ? 'error' : 'success');
    if (typeof data === 'object') {
        loginResponse.textContent = JSON.stringify(data, null, 2);
    } else {
        loginResponse.textContent = data;
    }
};

const handleLogin = async () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        displayLoginResponse('Debes ingresar usuario y contraseña', true);
        return;
    }

    loginResponse.classList.remove('success', 'error');
    loginResponse.textContent = 'Autenticando...';

    try {
        const response = await fetch(`${LDAP_API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': LDAP_API_KEY
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            displayLoginResponse(
                `Error ${response.status}: ${data.detail || 'Credenciales inválidas'}`,
                true
            );
            return;
        }

        displayLoginResponse(
            `Login exitoso\n\nBienvenido: ${data.username}\nDN: ${data.dn}\n\n` +
            `Redirigiendo a la aplicación...`
        );

        // Redirigir a la app principal después de 1.5 segundos
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);

    } catch (error) {
        displayLoginResponse(`Error de red: ${error.message}`, true);
    }
};

loginBtn.addEventListener('click', handleLogin);

// Permitir Enter en los campos
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') passwordInput.focus();
});
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
});