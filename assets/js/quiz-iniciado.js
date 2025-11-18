// ../assets/js/quiz-iniciado.js
// Quiz iniciado - lógica simple y autocontenida para simulación

(function () {
  if (typeof document === 'undefined') return;

  // --- Datos de ejemplo (simulación) ---
  const quiz = {
    title: 'Introducción a IA',
    timeMin: 30,
    questions: [
      { type: 'multiple', text: '¿Qué es aprendizaje supervisado?', options: ['Un método de entrenamiento con etiquetas', 'Un tipo de hardware', 'Una base de datos'], correct: 0 },
      { type: 'truefalse', text: 'Un perceptrón es una neurona artificial simple.', answer: 'true' },
      { type: 'open', text: 'Menciona una aplicación de redes neuronales.', answer: '' }
    ]
  };

  // --- Referencias DOM (seguras) ---
  const titleEl = document.getElementById('quiz-title-text');
  const timeTextEl = document.getElementById('quiz-time-text');
  const timerEl = document.getElementById('timer');
  const questionTextEl = document.getElementById('question-text');
  const optionsEl = document.getElementById('options');
  const progressEl = document.getElementById('progress');
  const statusEl = document.getElementById('status');
  const btnStart = document.getElementById('btn-start');
  const btnNext = document.getElementById('btn-next');
  const btnFinish = document.getElementById('btn-finish');

  // Si falta algún elemento, abortamos y avisamos por consola (evita errores tipo "xxx is null")
  if (!titleEl || !timeTextEl || !timerEl || !questionTextEl || !optionsEl || !progressEl || !statusEl || !btnStart) {
    console.error('quiz-iniciado.js: faltan elementos DOM esperados. Verifica que el HTML tenga los IDs correctos.');
    return;
  }

  // --- Estado ---
  let currentIndex = -1;
  let remainingSeconds = quiz.timeMin * 60;
  let timerInterval = null;

  // --- Helpers ---
  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function clearOptionsSelection() {
    Array.from(optionsEl.children).forEach(c => c.classList && c.classList.remove('ring-2', 'ring-indigo-400'));
  }

  // --- Render de pregunta ---
  function renderQuestion(idx) {
    const q = quiz.questions[idx];
    if (!q) return;
    questionTextEl.textContent = q.text || '[sin enunciado]';
    optionsEl.innerHTML = '';

    if (q.type === 'multiple') {
      q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'w-full text-left px-3 py-2 rounded-md bg-slate-800 border border-slate-700 hover:bg-slate-700';
        btn.textContent = String.fromCharCode(65 + i) + '. ' + opt;
        btn.addEventListener('click', () => {
          clearOptionsSelection();
          btn.classList.add('ring-2', 'ring-indigo-400');
        });
        optionsEl.appendChild(btn);
      });
    } else if (q.type === 'truefalse') {
      ['Verdadero', 'Falso'].forEach(v => {
        const btn = document.createElement('button');
        btn.className = 'px-3 py-2 rounded-md bg-slate-800 border border-slate-700 hover:bg-slate-700 mr-2';
        btn.textContent = v;
        btn.addEventListener('click', () => {
          clearOptionsSelection();
          btn.classList.add('ring-2', 'ring-indigo-400');
        });
        optionsEl.appendChild(btn);
      });
    } else if (q.type === 'open') {
      const ta = document.createElement('textarea');
      ta.className = 'w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2';
      ta.rows = 3;
      ta.placeholder = 'Escribe tu respuesta...';
      optionsEl.appendChild(ta);
    }

    progressEl.textContent = `${idx + 1}/${quiz.questions.length}`;
  }

  // --- Timer ---
  function startTimer() {
    if (timerInterval) return;
    timerEl.textContent = formatTime(remainingSeconds);
    timerInterval = setInterval(() => {
      remainingSeconds -= 1;
      timerEl.textContent = formatTime(remainingSeconds);
      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        statusEl.textContent = 'Tiempo agotado';
        // acción cuando el tiempo termina 
        // usar confirm/alert mínimo para no bloquear demasiado la UI
        alert('Tiempo agotado. El quiz finalizará.');
        location.href = 'dashboard-docente.html?created=1';
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // --- Flujos de UI ---
  function showFinishFlow() {
    stopTimer();
    statusEl.textContent = 'Finalizado';
    // opcional: podrías recolectar respuestas aquí
    alert('Quiz finalizado. Redirigiendo al dashboard.');
    location.href = 'dashboard-estudiante.html?created=1';
  }

  // --- Event bindings (seguras) ---
  btnStart.addEventListener('click', () => {
    statusEl.textContent = 'En progreso';
    btnStart.classList.add('hidden');
    if (btnNext) btnNext.classList.remove('hidden');
    if (btnFinish) btnFinish.classList.remove('hidden');
    currentIndex = 0;
    renderQuestion(currentIndex);
    startTimer();
  });

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (currentIndex < quiz.questions.length - 1) {
        currentIndex += 1;
        renderQuestion(currentIndex);
      } else {
        showFinishFlow();
      }
    });
  }

  if (btnFinish) {
    btnFinish.addEventListener('click', showFinishFlow);
  }

  // --- Inicialización UI ---
  titleEl.textContent = quiz.title;
  timeTextEl.textContent = quiz.timeMin + ' min';
  progressEl.textContent = `0/${quiz.questions.length}`;
  timerEl.textContent = formatTime(remainingSeconds);
})();
