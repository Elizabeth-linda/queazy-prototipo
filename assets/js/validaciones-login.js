// ---------------------------
// VALIDACIONES DEL LOGIN
// ---------------------------

const loginForm   = document.getElementById("loginForm");
const loginCorreo = document.getElementById("login-correo");
const loginPass   = document.getElementById("login-pass");
const loginRol    = document.getElementById("login-rol");

const setError = (id, mensaje) => {
    const el = document.getElementById(id);
    el.textContent = mensaje;
    el.classList.remove("hidden");
    el.classList.add("text-red-400");
};

const clearError = (id) => {
    const el = document.getElementById(id);
    el.textContent = "";
    el.classList.add("hidden");
};

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let valido = true;

    // Correo
    const correoVal = loginCorreo.value.trim();
    if (!correoVal || !correoVal.includes("@") || !correoVal.includes(".")) {
        setError("error-login-correo", "Ingrese un correo institucional válido.");
        valido = false;
    } else {
        clearError("error-login-correo");
    }

    // Contraseña
    const passVal = loginPass.value.trim();
    if (!passVal || passVal.length < 6) {
        setError("error-login-pass", "La contraseña debe tener al menos 6 caracteres.");
        valido = false;
    } else {
        clearError("error-login-pass");
    }

    // Rol
    if (!loginRol.value) {
        setError("error-login-rol", "Seleccione su rol para continuar.");
        valido = false;
    } else {
        clearError("error-login-rol");
    }

    if (!valido) return;

    // Si todo está OK, mostramos toast (función definida en ui.js)
    if (typeof showToast === "function") {
        showToast(
            "Inicio de sesión simulado",
            "Credenciales validadas localmente. Este módulo es solo una maqueta visual."
        );
    } else {
        console.log("Inicio de sesión simulado: formulario válido.");
    }

    // Reset visual (opcional)
    loginForm.reset();
});
