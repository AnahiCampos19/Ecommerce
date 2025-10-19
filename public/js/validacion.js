document.addEventListener('DOMContentLoaded', () => {
    // Función para validar un campo
    const validateField = (field, errorSpan, condition, message) => {
      if (condition) {
        field.classList.add('error');
        errorSpan.textContent = message;
        return false;
      } else {
        field.classList.remove('error');
        errorSpan.textContent = '';
        return true;
      }
    };
  
    // Registro
    const registerForm = document.querySelector('#registerForm');
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const emailField = document.querySelector('#registerEmail');
      const passwordField = document.querySelector('#registerPassword');
      const emailError = document.querySelector('#registerEmailError');
      const passwordError = document.querySelector('#registerPasswordError');
  
      // Validaciones
      const emailValid = validateField(
        emailField,
        emailError,
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim()),
        'Por favor, introduce un email válido.'
      );
  
      const passwordValid = validateField(
        passwordField,
        passwordError,
        passwordField.value.trim().length < 6,
        'La contraseña debe tener al menos 6 caracteres.'
      );
  
      // Si todas las validaciones son correctas
      if (emailValid && passwordValid) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.some((user) => user.email === emailField.value.trim());
  
        if (userExists) {
          alert('Este correo ya está registrado.');
        } else {
          users.push({ email: emailField.value.trim(), password: passwordField.value.trim() });
          localStorage.setItem('users', JSON.stringify(users));
          alert('¡Registro exitoso!');
          registerForm.reset();
        }
      }
    });
  });
  