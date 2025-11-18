// crear-quiz-simulacion.js
// Lógica cliente para la pantalla de simulación (preguntas abiertas, V/F, múltiple)

function showToast(title, message, duration = 2000) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    document.getElementById('app-toast-title').textContent = title;
    document.getElementById('app-toast-message').textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.remove('opacity-0','translate-y-3');
        toast.classList.add('opacity-100','translate-y-0');
    }, 10);
    setTimeout(() => {
        toast.classList.add('opacity-0','translate-y-3');
        setTimeout(()=> toast.classList.add('hidden'), 300);
    }, duration);
}

function uid(prefix='id'){ return prefix + '-' + Math.random().toString(36).slice(2,9); }

const questionsContainer = typeof document !== 'undefined' ? document.getElementById('questions-sim') : null;
const previewContainer = typeof document !== 'undefined' ? document.getElementById('preview-sim') : null;

function renderPreviewSim(){
    if(!questionsContainer || !previewContainer) return;
    const items = Array.from(questionsContainer.querySelectorAll('[data-qid]'));
    if(items.length === 0){ previewContainer.textContent = 'No hay preguntas añadidas.'; return; }
    previewContainer.innerHTML = '';
    items.forEach(q => {
        const type = q.dataset.type;
        const text = q.querySelector('.q-text')?.value || '[sin enunciado]';
        const block = document.createElement('div');
        block.className = 'mb-3';
        const h = document.createElement('div');
        h.className = 'font-medium text-slate-100';
        h.textContent = text + ' (' + type + ')';
        block.appendChild(h);

        if(type === 'open'){
            const p = document.createElement('div'); p.className = 'text-slate-300 text-sm'; p.textContent = 'Respuesta abierta (texto).';
            block.appendChild(p);
        } else if(type === 'truefalse'){
            const ans = q.querySelector('.ans-tf')?.value || 'true';
            const p = document.createElement('div'); p.className = 'text-slate-300 text-sm'; p.textContent = 'Respuesta correcta: ' + ans;
            block.appendChild(p);
        } else if(type === 'multiple'){
            const opts = Array.from(q.querySelectorAll('.opt-text')).map(o=>o.value||'-');
            opts.forEach((o,i)=>{
                const p = document.createElement('div'); p.className = 'text-slate-300 text-sm';
                p.textContent = String.fromCharCode(65+i) + '. ' + o;
                block.appendChild(p);
            });
        }
        previewContainer.appendChild(block);
    });
}

// Creadores de preguntas
function createOpen(){
    if(!questionsContainer) return;
    const qid = uid('q');
    const div = document.createElement('div');
    div.className = 'p-4 rounded-md bg-slate-800 border border-slate-700';
    div.setAttribute('data-qid', qid);
    div.setAttribute('data-type', 'open');
    div.innerHTML = `
        <div class="flex items-start justify-between mb-2">
            <div class="text-sm font-medium">Pregunta abierta</div>
            <div class="flex gap-2">
                <button class="text-xs px-2 py-1 remove-q rounded bg-red-600/80">Eliminar</button>
            </div>
        </div>
        <input class="q-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 mb-2" placeholder="Enunciado de la pregunta abierta" />
        <input class="ans-open w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2" placeholder="Respuesta esperada (opcional)" />
    `;
    questionsContainer.appendChild(div);
    attachSimEvents(div);
    renderPreviewSim();
}

function createTrueFalseSim(){
    if(!questionsContainer) return;
    const qid = uid('q');
    const div = document.createElement('div');
    div.className = 'p-4 rounded-md bg-slate-800 border border-slate-700';
    div.setAttribute('data-qid', qid);
    div.setAttribute('data-type', 'truefalse');
    div.innerHTML = `
        <div class="flex items-start justify-between mb-2">
            <div class="text-sm font-medium">Verdadero / Falso</div>
            <div class="flex gap-2">
                <button class="text-xs px-2 py-1 remove-q rounded bg-red-600/80">Eliminar</button>
            </div>
        </div>
        <input class="q-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 mb-2" placeholder="Enunciado V/F" />
        <div class="flex gap-2 items-center">
            <label class="text-sm text-slate-300">Correcta:</label>
            <select class="ans-tf rounded-md border border-slate-700 bg-slate-900 px-2 py-1">
                <option value="true">Verdadero</option>
                <option value="false">Falso</option>
            </select>
        </div>
    `;
    questionsContainer.appendChild(div);
    attachSimEvents(div);
    renderPreviewSim();
}

function createMultipleSim(){
    if(!questionsContainer) return;
    const qid = uid('q');
    const div = document.createElement('div');
    div.className = 'p-4 rounded-md bg-slate-800 border border-slate-700';
    div.setAttribute('data-qid', qid);
    div.setAttribute('data-type', 'multiple');
    div.innerHTML = `
        <div class="flex items-start justify-between mb-2">
            <div class="text-sm font-medium">Opción múltiple</div>
            <div class="flex gap-2">
                <button class="text-xs px-2 py-1 remove-q rounded bg-red-600/80">Eliminar</button>
            </div>
        </div>
        <input class="q-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 mb-2" placeholder="Enunciado múltiple" />
        <div class="space-y-2 opt-list">
            <div class="flex gap-2 items-center">
                <input class="opt-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2" placeholder="Opción A" />
                <select class="opt-correct text-[12px] rounded-md border border-slate-700 bg-slate-900 px-2 py-1">
                    <option value="0">Incorrecta</option>
                    <option value="1">Correcta</option>
                </select>
            </div>
            <div class="flex gap-2 items-center">
                <input class="opt-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2" placeholder="Opción B" />
                <select class="opt-correct text-[12px] rounded-md border border-slate-700 bg-slate-900 px-2 py-1">
                    <option value="0">Incorrecta</option>
                    <option value="1">Correcta</option>
                </select>
            </div>
        </div>
        <div class="mt-3 flex gap-2">
            <button class="add-opt px-3 py-1 rounded bg-indigo-600/90 text-sm">Agregar opción</button>
        </div>
    `;
    questionsContainer.appendChild(div);
    attachSimEvents(div);
    renderPreviewSim();
}

function attachSimEvents(div){
    if(!div) return;
    // eliminar
    div.querySelectorAll('.remove-q').forEach(btn => btn.addEventListener('click', ()=>{
        div.remove();
        renderPreviewSim();
    }));

    // añadir opción (para múltiple)
    const addOpt = div.querySelector('.add-opt');
    if(addOpt){
        addOpt.addEventListener('click', ()=>{
            const optList = div.querySelector('.opt-list');
            if(!optList) return;
            const row = document.createElement('div');
            row.className = 'flex gap-2 items-center';
            row.innerHTML = `<input class="opt-text w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2" placeholder="Opción" />
                             <select class="opt-correct text-[12px] rounded-md border border-slate-700 bg-slate-900 px-2 py-1">
                                 <option value="0">Incorrecta</option>
                                 <option value="1">Correcta</option>
                             </select>`;
            optList.appendChild(row);
            row.querySelector('.opt-text').addEventListener('input', renderPreviewSim);
            renderPreviewSim();
        });
    }

    // inputs que disparan preview
    div.querySelectorAll('.q-text, .opt-text, .opt-correct, .ans-tf, .ans-open').forEach(inp => inp.addEventListener('input', renderPreviewSim));
}

// Bind botones
if(typeof document !== 'undefined'){
    const btnOpen = document.getElementById('add-open');
    const btnTrue = document.getElementById('add-true-sim');
    const btnMc = document.getElementById('add-mc-sim');
    const saveBtn = document.getElementById('save-quiz-sim');

    if(btnOpen) btnOpen.addEventListener('click', createOpen);
    if(btnTrue) btnTrue.addEventListener('click', createTrueFalseSim);
    if(btnMc) btnMc.addEventListener('click', createMultipleSim);

    if(saveBtn) saveBtn.addEventListener('click', ()=>{
        const title = document.getElementById('quiz-title-sim').value.trim();
        if(!title){ showToast('Error','El título es obligatorio.'); return; }
        const items = questionsContainer.querySelectorAll('[data-qid]');
        if(items.length === 0){ showToast('Error','Agrega al menos una pregunta.'); return; }

        const payload = {
            title,
            course: document.getElementById('quiz-course-sim').value.trim(),
            status: document.getElementById('quiz-status-sim').value,
            time: Number(document.getElementById('quiz-time-sim').value || 0),
            description: document.getElementById('quiz-desc-sim').value.trim(),
            questions: []
        };

        items.forEach(it => {
            const type = it.dataset.type;
            const text = it.querySelector('.q-text')?.value || '';
            const qobj = { type, text };
            if(type === 'open'){
                qobj.answer = it.querySelector('.ans-open')?.value || '';
            } else if(type === 'truefalse'){
                qobj.answer = it.querySelector('.ans-tf')?.value || 'true';
            } else if(type === 'multiple'){
                const opts = Array.from(it.querySelectorAll('.opt-list .flex, .opt-list > div'));
                // soporta tanto .flex wrappers o simples divs; recoger opt-text y opt-correct
                const optionNodes = Array.from(it.querySelectorAll('.opt-list .opt-text, .opt-list .opt-text')) || [];
                // safer approach:
                const optRows = Array.from(it.querySelectorAll('.opt-list > div, .opt-list .flex'));
                qobj.options = optRows.map(row => {
                    const text = row.querySelector('.opt-text')?.value || '';
                    const correct = row.querySelector('.opt-correct')?.value === '1';
                    return { text, correct };
                });
            }
            payload.questions.push(qobj);
        });

        console.log('Simulated payload ):', payload);
        showToast('Guardado','Quiz guardado. Redirigiendo...');
        setTimeout(()=> location.href = 'dashboard-docente.html?created=1', 800);
    });
}

// Inicial render (si hubo preguntas preexistentes)
document.addEventListener('DOMContentLoaded', () => renderPreviewSim());
