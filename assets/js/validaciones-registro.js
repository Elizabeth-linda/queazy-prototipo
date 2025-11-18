
// VALIDACIONES DEL FORMULARIO DE REGISTRO


const form = document.getElementById("registroForm");

const nombre  = document.getElementById("nombre");
const correo  = document.getElementById("correo");
const rol     = document.getElementById("rol");
const pass1   = document.getElementById("pass1");
const pass2   = document.getElementById("pass2");

// Helpers para errores
const setError = (idError, mensaje) => {
    const el = document.getElementById(idError);
    if (!el) return;
    el.textContent = mensaje;
    el.classList.remove("hidden");
    el.classList.add("text-red-400");
};

const clearError = (idError) => {
    const el = document.getElementById(idError);
    if (!el) return;
    el.textContent = "";
    el.classList.add("hidden");
};

// Helper para marcar input rojo o normal
const markInvalid = (input) => {
    input.classList.add("border-red-500", "focus:ring-red-500");
    input.classList.remove("border-slate-700", "focus:ring-indigo-500");
};

const markValid = (input) => {
    input.classList.remove("border-red-500", "focus:ring-red-500");
    input.classList.add("border-slate-700", "focus:ring-indigo-500");
};

// Regex sencillo de correo
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validación en vivo del correo
correo.addEventListener("input", () => {
    const value = correo.value.trim();

    if (value === "") {
        setError("error-correo", "El correo es obligatorio.");
        markInvalid(correo);
        return;
    }

    if (!emailRegex.test(value)) {
        setError("error-correo", "Ingrese un correo institucional válido.");
        markInvalid(correo);
    } else {
        clearError("error-correo");
        markValid(correo);
    }
});

//  Validación rápida del nombre 
nombre.addEventListener("input", () => {
    const value = nombre.value.trim();
    if (value.length < 3) {
        setError("error-nombre", "Ingrese un nombre válido (mínimo 3 letras).");
        markInvalid(nombre);
    } else {
        clearError("error-nombre");
        markValid(nombre);
    }
});

// SUBMIT GENERAL
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valido = true;

    // Nombre
    if (nombre.value.trim().length < 3) {
        setError("error-nombre", "Ingrese un nombre válido (mínimo 3 letras).");
        markInvalid(nombre);
        valido = false;
    } else {
        clearError("error-nombre");
        markValid(nombre);
    }

    // Correo
    const correoVal = correo.value.trim();
    if (!correoVal || !emailRegex.test(correoVal)) {
        setError("error-correo", "Ingrese un correo institucional válido.");
        markInvalid(correo);
        valido = false;
    } else {
        clearError("error-correo");
        markValid(correo);
    }

    // Rol
    if (!rol.value) {
        setError("error-rol", "Seleccione un rol.");
        markInvalid(rol);
        valido = false;
    } else {
        clearError("error-rol");
        markValid(rol);
    }

    // Contraseña 1
    if (!pass1.value || pass1.value.length < 6) {
        setError("error-pass1", "La contraseña debe tener al menos 6 caracteres.");
        markInvalid(pass1);
        valido = false;
    } else {
        clearError("error-pass1");
        markValid(pass1);
    }

    // Contraseña 2
    if (pass2.value !== pass1.value || pass2.value.length < 6) {
        setError("error-pass2", "Las contraseñas no coinciden.");
        markInvalid(pass2);
        valido = false;
    } else {
        clearError("error-pass2");
        markValid(pass2);
    }

    if (!valido) return;

    // ÉXITO: alerta + toast
    alert("Registro con éxito.");

    if (typeof showToast === "function") {
        showToast(
            "Registro con éxito",
            "Los datos se han validado correctamente. "
        );
    }

    // Limpiar formulario
    form.reset();

    // Dejar inputs en estado "neutral"
    [nombre, correo, rol, pass1, pass2].forEach((input) => {
        input.classList.remove("border-red-500", "focus:ring-red-500");
        input.classList.add("border-slate-700", "focus:ring-indigo-500");
    });

    clearError("error-nombre");
    clearError("error-correo");
    clearError("error-rol");
    clearError("error-pass1");
    clearError("error-pass2");
});
