import './styles.css';
import { Cpu, EXAMPLE } from './simulator/cpu';
import { Runner } from './simulator/runner';
import { describeStep, instructionLabel } from './ui/lesson';
import type { LessonStep } from './ui/lesson';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="topbar">
    <a class="brand" href="./"><span class="brand-icon" aria-hidden="true">▦</span> CPU<span class="brand-light">lab</span></a>
    <span class="topbar-label">ARQUITECTURA DE COMPUTADORES</span>
    <span class="educational"><span aria-hidden="true">●</span> Simulación educativa</span>
  </header>
  <main>
    <div class="intro"><div><p class="eyebrow">TU PRIMER VISTAZO AL INTERIOR DE UNA CPU</p>
      <h1 id="intro-title">¿Cómo hace una CPU <span>una suma?</span></h1>
      <p id="intro-help">Vamos a sumar 5 + 3. Avanza paso a paso y mira dónde va cada número.</p>
    </div><div class="hero-device" aria-hidden="true"><div class="chip-orbit"><div class="hero-chip">CPU<span>8 BITS</span></div></div><div class="hero-device-caption">EXPLORA · EJECUTA · APRENDE</div></div></div>
    <section class="lesson-banner" aria-labelledby="lesson-title">
      <div class="lesson-symbol" aria-hidden="true">01<span>LAB</span></div>
      <div class="lesson-copy"><p class="eyebrow">TU MISIÓN · APRENDE HACIENDO</p><h2 id="lesson-title">Vamos a sumar 5 + 3</h2><p id="lesson-help">El ejemplo ya está listo. Pulsa «Comenzar»; no necesitas escribir código.</p></div>
      <div class="lesson-progress"><span id="progress-label">0 de 6 pasos</span><progress id="progress" max="6" value="0" aria-label="Instrucciones ejecutadas"></progress></div>
    </section>
    <div class="workspace">
      <section class="panel editor-panel" aria-labelledby="program-title">
        <div class="panel-heading"><h2 id="program-title"><span class="section-number">01</span> La receta de la CPU</h2><button id="example" class="text-button">Volver al ejemplo ↗</button></div>
        <p class="recipe-help">La CPU sigue estas instrucciones en orden, una por paso.</p>
        <div class="controls"><button id="step" class="button primary">Comenzar →</button><button id="reset" class="button subtle">↺ Reiniciar</button></div>
        <div class="auto-controls"><span>EJECUCIÓN AUTOMÁTICA</span><div><button id="run" class="button small secondary">▶ Ejecutar</button><button id="pause" class="button small subtle">Ⅱ Pausar</button></div><span class="speed">1 paso / segundo</span></div>
        <ol id="recipe" class="recipe" aria-label="Instrucciones del programa cargado"></ol>
        <details id="editor-details" class="editor-details"><summary>Quiero escribir mi propio programa</summary>
        <div class="editor-caption"><label for="editor">INSTRUCCIONES</label><span>programa.asm</span></div>
        <div class="editor-wrap"><div id="line-numbers" class="line-numbers" aria-hidden="true"></div><textarea id="editor" spellcheck="false" aria-describedby="editor-help" aria-label="Editor de instrucciones"></textarea></div>
        <p id="editor-help" class="editor-help">Una instrucción por línea. Termina tu programa con <code>HALT</code>.</p>
        <p class="edit-hint">Para editar después de empezar, pulsa Reiniciar.</p>
        <div class="load-controls"><button id="load" class="button secondary">Cargar programa</button></div>
        </details>
        <div id="error" class="error" role="alert" hidden></div>
        <p id="draft-note" class="draft-note" hidden>Has cambiado el texto. Pulsa «Cargar programa» para poder ejecutarlo.</p>
        <details class="language-details"><summary>¿Qué significan SET, STORE y las demás?</summary><div class="instruction-guide"><h3>Tu pequeño lenguaje</h3><p>Seis instrucciones. Todo lo que necesitas para empezar.</p>
          <dl><div><dt>SET <i>valor</i></dt><dd>Valor → ACC</dd></div><div><dt>LOAD <i>dir</i></dt><dd>RAM → ACC</dd></div><div><dt>STORE <i>dir</i></dt><dd>ACC → RAM</dd></div><div><dt>ADD <i>dir</i></dt><dd>ACC + RAM</dd></div><div><dt>SUB <i>dir</i></dt><dd>ACC − RAM</dd></div><div><dt>HALT</dt><dd>Finalizar</dd></div></dl>
        </div></details>
      </section>
      <div class="machine">
        <section class="panel cpu-panel" aria-labelledby="cpu-title"><div class="panel-heading"><h2 id="cpu-title"><span class="section-number">02</span> Procesador <span class="heading-tag">CPU</span></h2><span id="status" class="status">Listo</span></div>
          <p class="panel-help">La CPU trabaja con un número a la vez. La RAM guarda los números para usarlos después.</p>
          <div class="registers"><div class="register"><div><span>Valor de trabajo</span><abbr title="Acumulador">ACC</abbr></div><strong id="acc">0</strong><small id="acc-change">Aquí hacemos los cálculos</small></div>
          <div class="register"><div><span>Próxima instrucción</span><abbr title="Contador de programa">PC</abbr></div><strong id="pc">0</strong><small id="pc-change">Índice desde cero</small></div>
          <div class="register ir-register"><div><span>Última instrucción</span><abbr title="Registro de instrucción">IR</abbr></div><strong id="ir">—</strong><small id="ir-change">Sin ejecutar</small></div></div>
          <div class="explanation" role="status" aria-live="polite"><span class="explanation-icon" aria-hidden="true">↳</span><div><span id="step-caption">ANTES DE EMPEZAR</span><h3 id="step-title">Todo listo para empezar</h3><p id="explanation"></p></div></div>
          <div id="data-flow" class="data-flow" aria-label="Recorrido del dato">Pulsa Comenzar para seguir el primer número.</div>
          <div id="completion" class="completion" hidden><span class="completion-check" aria-hidden="true">✓</span><div><span class="eyebrow">PROGRAMA COMPLETADO</span><h3>¡Lo has conseguido!</h3><p>Este es el valor final de trabajo. Reinicia para volver a explorar.</p></div><strong id="final-value" aria-label="Valor final de trabajo">0</strong></div>
        </section>
        <div id="connection" class="connection" aria-hidden="true"><span class="bus-line"></span><span class="bus-label"><span class="bus-dot"></span><span id="bus-text">CPU ↕ RAM · RECORRIDO DE LOS DATOS</span></span><span class="bus-line"></span></div>
        <section class="panel ram-panel" aria-labelledby="ram-title"><div class="panel-heading"><h2 id="ram-title"><span class="section-number">03</span> Memoria RAM</h2><span class="ram-meta">64 × 8 bits</span></div>
          <p class="panel-help">Como un conjunto de casillas: arriba está su dirección; debajo, el número guardado.</p>
          <div class="ram-description"><span>Casilla <span class="muted">/ número guardado</span></span><span class="changed-key">△ Cambió · ↳ Se usó</span></div>
          <div id="ram" class="ram-grid" role="group" aria-label="64 celdas de memoria RAM"></div>
          <div class="ram-footer"><span>Direcciones 00–63</span><span>Valores 0–255 · Inicialmente en cero</span></div>
        </section>
      </div>
    </div>
    <footer><span><strong>Un laboratorio, no un procesador real.</strong> El programa se almacena separado de la RAM de datos.</span><span>Cada paso ejecuta una instrucción completa. Aritmética módulo 256.</span></footer>
  </main>`;

function element<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}
const cpu = new Cpu();
const editor = element<HTMLTextAreaElement>('editor');
const buttons = Object.fromEntries(['load', 'step', 'reset', 'run', 'pause', 'example']
  .map(id => [id, element<HTMLButtonElement>(id)]));
const labels = { ready: 'Listo', running: 'Ejecutando', paused: 'Pausado', finished: 'Finalizado', error: 'Error' };
let previous = structuredClone(cpu.state);
let loadedSource = EXAMPLE;
let dirty = false;
let lastStepIndex: number | null = null;
let lessonStep: LessonStep | null = null;

const ramCells = Array.from({ length: 64 }, (_, address) => {
  const cell = document.createElement('div');
  cell.className = 'ram-cell';
  const label = document.createElement('span');
  label.textContent = String(address).padStart(2, '0');
  const value = document.createElement('strong');
  const marker = document.createElement('small');
  marker.textContent = '△';
  marker.setAttribute('aria-hidden', 'true');
  cell.append(label, value, marker);
  element('ram').append(cell);
  return { cell, value };
});

function updateLineNumbers(): void {
  element('line-numbers').textContent = editor.value.split('\n').map((_, index) => String(index + 1).padStart(2, '0')).join('\n');
}

function renderRecipe(): void {
  const rows = cpu.program.map((instruction, index) => {
    const row = document.createElement('li');
    const current = index === lastStepIndex;
    const next = cpu.state.status !== 'finished' && cpu.state.status !== 'error' && index === cpu.state.pc;
    row.className = current ? 'recipe-current' : next ? 'recipe-next' : '';
    if (current) row.setAttribute('aria-current', 'step');
    const number = document.createElement('span');
    number.className = 'recipe-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const copy = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = instructionLabel(instruction);
    const code = document.createElement('code');
    code.textContent = `${instruction.text} · línea ${instruction.line}`;
    copy.append(title, code);
    const marker = document.createElement('span');
    marker.className = 'recipe-marker';
    marker.textContent = current ? '← Último paso' : next ? 'Siguiente' : '';
    row.append(number, copy, marker);
    return row;
  });
  element('recipe').replaceChildren(...rows);
}

function render(): void {
  const state = cpu.state;
  document.body.dataset.state = state.status;
  for (const key of ['acc', 'pc', 'ir'] as const) {
    element(key).textContent = String(state[key] === '' ? '—' : state[key]);
    const changed = state[key] !== previous[key];
    element(key).closest('.register')!.classList.toggle('changed', changed);
    element(`${key}-change`).textContent = changed ? `△ Antes: ${previous[key] === '' ? 'vacío' : previous[key]}` :
      key === 'acc' ? 'Aquí hacemos los cálculos · 0–255' : key === 'pc' ? 'Índice desde cero' : state.ir ? 'Última instrucción ejecutada' : 'Sin ejecutar';
  }
  ramCells.forEach(({ cell, value }, address) => {
    const changed = state.ram[address] !== previous.ram[address];
    value.textContent = String(state.ram[address]);
    cell.classList.toggle('changed', changed);
    const accessed = lessonStep?.address === address;
    cell.classList.toggle('accessed', accessed);
    cell.querySelector('small')!.textContent = changed ? '△' : '↳';
    cell.setAttribute('aria-label', `RAM dirección ${address}: ${state.ram[address]}${changed ? ', modificada en el último paso' : accessed ? ', utilizada en el último paso' : ''}`);
  });
  element('status').textContent = labels[state.status];
  element('status').dataset.state = state.status;
  const isExample = cpu.program.map(instruction => instruction.text).join('\n') === EXAMPLE;
  const count = lastStepIndex === null ? 0 : lastStepIndex + 1;
  element('intro-title').textContent = isExample ? '¿Cómo hace una CPU una suma?' : '¿Cómo ejecuta la CPU tu programa?';
  element('intro-help').textContent = isExample ? 'Vamos a sumar 5 + 3. Avanza paso a paso y mira dónde va cada número.' :
    'Sigue tus instrucciones y observa cómo cambian el valor de trabajo y la memoria.';
  element('lesson-title').textContent = isExample ? 'Vamos a sumar 5 + 3' : 'Exploremos tu programa';
  element('lesson-help').textContent = dirty ? 'Hay cambios sin cargar en el editor. Carga el programa antes de continuar.' :
    state.status === 'finished' ? '¡Lo has conseguido! Mira el resultado y los números guardados en la memoria.' :
    count === 0 ? 'Pulsa «Comenzar» y sigue el recorrido del primer número.' :
    state.status === 'running' ? 'La CPU está avanzando sola. Puedes pausar para mirar cada cambio.' :
    'Lee lo que acaba de pasar y pulsa «Siguiente paso» para continuar.';
  element('progress-label').textContent = `${count} de ${cpu.program.length} pasos${state.status === 'finished' ? ' · Completado' : ''}`;
  const progress = element<HTMLProgressElement>('progress');
  progress.max = cpu.program.length;
  progress.value = count;
  element('step-caption').textContent = count ? `PASO ${count} DE ${cpu.program.length}` : 'ANTES DE EMPEZAR';
  element('step-title').textContent = state.status === 'error' ? 'No se pudo continuar' : lessonStep?.title ?? 'Todo listo para empezar';
  element('explanation').textContent = state.status === 'error' ? state.explanation : lessonStep?.description ??
    'El valor de trabajo y la memoria empiezan en cero. La CPU ejecutará la primera instrucción cuando pulses Comenzar.';
  element('data-flow').textContent = lessonStep?.flow ?? 'Número del programa → CPU → Memoria';
  element('completion').hidden = state.status !== 'finished';
  element('final-value').textContent = String(state.acc);
  element('connection').classList.toggle('bus-active', lessonStep?.address !== undefined);
  const lastOpcode = lastStepIndex === null ? undefined : cpu.program[lastStepIndex]?.opcode;
  element('bus-text').textContent = lessonStep?.address === undefined ? 'CPU ↕ RAM · RECORRIDO DE LOS DATOS' :
    lastOpcode === 'STORE' ? `CPU ↓ RAM · GUARDAMOS EN LA CASILLA ${lessonStep.address}` :
    `RAM ↑ CPU · LEEMOS LA CASILLA ${lessonStep.address}`;
  element('draft-note').hidden = !dirty;
  renderRecipe();
  const running = state.status === 'running';
  const locked = state.status !== 'ready';
  editor.disabled = locked;
  buttons.example.disabled = locked;
  buttons.load.disabled = locked;
  buttons.step.disabled = dirty || running || ['finished', 'error'].includes(state.status);
  buttons.run.disabled = buttons.step.disabled;
  buttons.pause.disabled = !running;
  buttons.step.textContent = count ? 'Siguiente paso →' : 'Comenzar →';
}

function snapshot(): void { previous = structuredClone(cpu.state); }
let observedState = structuredClone(cpu.state);
const runner = new Runner(cpu, () => {
  const executed = cpu.state.pc !== observedState.pc || cpu.state.ir !== observedState.ir;
  if (executed && cpu.state.status !== 'ready' && cpu.state.status !== 'error') {
    previous = observedState;
    lastStepIndex = observedState.pc;
    lessonStep = describeStep(cpu.program[lastStepIndex], observedState, cpu.state);
  }
  render();
  observedState = structuredClone(cpu.state);
});
function clearError(): void { element('error').hidden = true; editor.removeAttribute('aria-invalid'); }
function load(): void {
  try {
    cpu.load(editor.value);
    loadedSource = editor.value;
    dirty = false;
    lastStepIndex = null;
    lessonStep = null;
    previous = structuredClone(cpu.state);
    observedState = structuredClone(cpu.state);
    clearError();
  } catch (error) {
    element('error').textContent = error instanceof Error ? error.message : 'No se pudo cargar el programa.';
    element('error').hidden = false;
    editor.setAttribute('aria-invalid', 'true');
  }
  render();
}
editor.value = EXAMPLE;
cpu.load(EXAMPLE);
previous = structuredClone(cpu.state);
observedState = structuredClone(cpu.state);
updateLineNumbers();
editor.addEventListener('input', () => { dirty = editor.value !== loadedSource; updateLineNumbers(); clearError(); render(); });
editor.addEventListener('scroll', () => { element('line-numbers').scrollTop = editor.scrollTop; });
buttons.load.addEventListener('click', load);
buttons.example.addEventListener('click', () => { editor.value = EXAMPLE; updateLineNumbers(); load(); });
buttons.step.addEventListener('click', () => { runner.step(); });
buttons.run.addEventListener('click', () => { runner.run(); });
buttons.pause.addEventListener('click', () => { runner.pause(); });
buttons.reset.addEventListener('click', () => {
  lastStepIndex = null;
  lessonStep = null;
  runner.reset();
  snapshot();
  observedState = structuredClone(cpu.state);
  dirty = editor.value !== loadedSource;
  clearError();
  render();
});
window.addEventListener('pagehide', () => { runner.dispose(); });
render();
