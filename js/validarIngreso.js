document.addEventListener("DOMContentLoaded", () => {
  const inputUser = document.getElementById("usuario");
  const inputPass = document.getElementById("password");
  const btnLogin = document.getElementById("btnIngresar");
  const btnVerClave = document.getElementById("verClave");

  // Recuperar usuario guardado
  const remember = localStorage.getItem("recordar") === "1";
  const usuarioGuardado = localStorage.getItem("usuario");
  if (remember && usuarioGuardado) {
    inputUser.value = usuarioGuardado;
    document.getElementById("recordarme").checked = true;
  }

  // Mostrar/ocultar clave
  btnVerClave.addEventListener("click", () => {
    const tipo = inputPass.type === "password" ? "text" : "password";
    inputPass.type = tipo;
    btnVerClave.textContent = tipo === "password" ? "Ver" : "Ocultar";
  });

  // Evento de login
  btnLogin.addEventListener("click", () => {
    const usuario = inputUser.value.trim();
    const password = inputPass.value.trim();

    if (!usuario || !password) {
      alert("Por favor ingresa tu usuario y contraseña.");
      return;
    }

    if (password === "06102025") {
      localStorage.setItem("usuario", usuario);

      if (document.getElementById("recordarme").checked) {
        localStorage.setItem("recordar", "1");
      } else {
        localStorage.removeItem("recordar");
      }

      // Redirigir al módulo de juicios
      window.location.href = "juiciosAprendicesFicha.html";
    } else {
      alert("⚠️ Usuario o contraseña incorrectos. Intenta de nuevo.");
    }
  });

  // Permitir Enter para ingresar
  inputPass.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btnLogin.click();
  });
});