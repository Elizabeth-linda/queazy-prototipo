// assets/js/ui.js
document.addEventListener('DOMContentLoaded', () => {
  // --- TOAST (como ya te di antes) ---
  const toast = document.getElementById('app-toast');
  const toastTitle = document.getElementById('app-toast-title');
  const toastMessage = document.getElementById('app-toast-message');
  let toastTimeout = null;

  function showToast(title, message) {
    if (!toast) return;
    toastTitle.textContent = title;
    toastMessage.textContent = message;

    toast.classList.remove('hidden', 'opacity-0', 'translate-y-3');
    toast.classList.add('opacity-100', 'translate-y-0');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-3');
      setTimeout(() => toast.classList.add('hidden'), 200);
    }, 2500);
  }

  // --- Resaltar menú según la página ---
  const path = window.location.pathname;
  document.querySelectorAll('nav a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (path.endsWith(href) || path.includes(href)) {
      link.classList.add('text-white');
    }
  });

  // --- Eventos por data-action (quizzes, etc.) ---
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.getAttribute('data-action');
      const quiz = btn.getAttribute('data-quiz') || 'quiz';

      switch (action) {
        case 'ver-analitica':
          showToast('Vista de analítica (demo)', `Aquí se mostrarían las métricas del ${quiz}.`);
          break;
        case 'ver-reporte':
          showToast('Reporte (demo)', `Simulación de generación de reporte para ${quiz}.`);
          break;
        case 'iniciar-quiz':
          showToast('Inicio de quiz (demo)', `Se iniciaría el intento para: ${quiz}.`);
          break;
        case 'reanudar-quiz':
          showToast('Reanudar quiz (demo)', `Continuarías el intento en: ${quiz}.`);
          break;
        case 'ver-resultado':
          showToast('Resultado (demo)', `Se mostraría el detalle de tu calificación en ${quiz}.`);
          break;
        default:
          showToast('Acción simulada', 'Solo demostración visual, sin lógica real.');
      }
    });
  });
});
