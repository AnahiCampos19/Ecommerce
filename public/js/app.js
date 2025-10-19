// app.js
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.querySelector('#registerForm');
  const loginForm = document.querySelector('#loginForm');

  // Función para registrar usuarios
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.querySelector('#registerEmail').value.trim();
    const password = document.querySelector('#registerPassword').value.trim();

    if (!email || !password) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some((user) => user.email === email)) {
      alert('Este correo ya está registrado.');
    } else {
      users.push({ email, password });
      localStorage.setItem('users', JSON.stringify(users));
      alert('¡Registro exitoso!');
      registerForm.reset();
    }
  });

  // Función para iniciar sesión
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value.trim();

    if (!email || !password) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find((user) => user.email === email && user.password === password);

    if (validUser) {
      alert('Inicio de sesión exitoso');
      window.location.href = 'catalogo.html';
    } else {
      alert('Credenciales incorrectas');
    }
  });
});
