// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// ===== TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const t = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === t));
    tabPanels.forEach(p => p.classList.toggle('active', p.id === `tab-${t}`));
  });
});

// URL tab param
const urlTab = new URLSearchParams(window.location.search).get('tab');
if (urlTab) {
  const btn = document.querySelector(`[data-tab="${urlTab}"]`);
  if (btn) btn.click();
}

// ===================================================
// ===== MODULE A: LOGIC GATE SIMULATOR =====
// ===================================================
let currentGate = 'AND';
let inputA = 0, inputB = 0;

function computeGate(gate, a, b) {
  switch(gate) {
    case 'AND':  return a & b;
    case 'OR':   return a | b;
    case 'NOT':  return a === 1 ? 0 : 1;
    case 'NAND': return (a & b) === 1 ? 0 : 1;
    case 'NOR':  return (a | b) === 1 ? 0 : 1;
    case 'XOR':  return a ^ b;
    default: return 0;
  }
}

function getExpression(gate) {
  switch(gate) {
    case 'AND':  return 'Y = A · B';
    case 'OR':   return 'Y = A + B';
    case 'NOT':  return 'Y = Ā';
    case 'NAND': return 'Y = ̄(A · B)';
    case 'NOR':  return 'Y = ̄(A + B)';
    case 'XOR':  return 'Y = A ⊕ B';
    default: return '';
  }
}

function updateGateOutput() {
  const output = computeGate(currentGate, inputA, inputB);
  const led = document.getElementById('ledOutput');
  const val = document.getElementById('ledValue');
  const state = document.getElementById('ledState');
  if (led) { led.className = 'led-circle' + (output ? ' on' : ''); }
  if (val) val.textContent = output;
  if (state) state.textContent = output ? 'HIGH' : 'LOW';
  updateGateSVG();
  updateTruthTable();
}

function updateGateSVG() {
  const svg = document.getElementById('gateSVG');
  if (!svg) return;
  const aColor = inputA ? '#c14953' : '#848fa5';
  const bColor = inputB ? '#c14953' : '#848fa5';
  const out = computeGate(currentGate, inputA, inputB);
  const outColor = out ? '#c14953' : '#848fa5';
  const isNot = currentGate === 'NOT';

  let body = '';
  if (currentGate === 'AND' || currentGate === 'NAND') {
    body = `
      <line x1="80" y1="90" x2="160" y2="90" stroke="${aColor}" stroke-width="3"/>
      <line x1="80" y1="130" x2="160" y2="130" stroke="${bColor}" stroke-width="3"/>
      <rect x="160" y="70" width="80" height="80" rx="0" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      <path d="M240 70 L240 150 Q310 150 310 110 Q310 70 240 70Z" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      ${currentGate === 'NAND' ? `<circle cx="320" cy="110" r="8" fill="none" stroke="#4c4c47" stroke-width="2.5"/>` : ''}
      <line x1="${currentGate === 'NAND' ? 328 : 310}" y1="110" x2="420" y2="110" stroke="${outColor}" stroke-width="3"/>
      <text x="195" y="115" fill="#4c4c47" font-family="monospace" font-size="18" text-anchor="middle" font-weight="bold">${currentGate}</text>
      <text x="60" y="95" fill="${aColor}" font-family="monospace" font-size="18" font-weight="bold">A=${inputA}</text>
      <text x="60" y="135" fill="${bColor}" font-family="monospace" font-size="18" font-weight="bold">B=${inputB}</text>
      <circle cx="425" cy="110" r="18" fill="${outColor}" stroke="${outColor}" stroke-width="2" opacity="${out ? 1 : 0.3}"/>
      <text x="425" y="116" fill="white" font-family="monospace" font-size="14" text-anchor="middle" font-weight="bold">${out}</text>
    `;
  } else if (currentGate === 'OR' || currentGate === 'NOR') {
    body = `
      <line x1="80" y1="90" x2="165" y2="90" stroke="${aColor}" stroke-width="3"/>
      <line x1="80" y1="130" x2="165" y2="130" stroke="${bColor}" stroke-width="3"/>
      <path d="M160 70 Q178 70 200 80 Q240 95 ${currentGate === 'NOR' ? 300 : 310} 110 Q240 125 200 140 Q178 150 160 150 Q175 135 175 110 Q175 85 160 70Z" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      ${currentGate === 'NOR' ? `<circle cx="310" cy="110" r="8" fill="none" stroke="#4c4c47" stroke-width="2.5"/>` : ''}
      <line x1="${currentGate === 'NOR' ? 318 : 310}" y1="110" x2="420" y2="110" stroke="${outColor}" stroke-width="3"/>
      <text x="235" y="115" fill="#4c4c47" font-family="monospace" font-size="18" text-anchor="middle" font-weight="bold">${currentGate}</text>
      <text x="60" y="95" fill="${aColor}" font-family="monospace" font-size="18" font-weight="bold">A=${inputA}</text>
      <text x="60" y="135" fill="${bColor}" font-family="monospace" font-size="18" font-weight="bold">B=${inputB}</text>
      <circle cx="425" cy="110" r="18" fill="${outColor}" stroke="${outColor}" stroke-width="2" opacity="${out ? 1 : 0.3}"/>
      <text x="425" y="116" fill="white" font-family="monospace" font-size="14" text-anchor="middle" font-weight="bold">${out}</text>
    `;
  } else if (currentGate === 'NOT') {
    body = `
      <line x1="80" y1="110" x2="160" y2="110" stroke="${aColor}" stroke-width="3"/>
      <polygon points="160,70 300,110 160,150" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      <circle cx="310" cy="110" r="10" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      <line x1="320" y1="110" x2="420" y2="110" stroke="${outColor}" stroke-width="3"/>
      <text x="210" y="115" fill="#4c4c47" font-family="monospace" font-size="18" text-anchor="middle" font-weight="bold">NOT</text>
      <text x="60" y="115" fill="${aColor}" font-family="monospace" font-size="18" font-weight="bold">A=${inputA}</text>
      <circle cx="425" cy="110" r="18" fill="${outColor}" stroke="${outColor}" stroke-width="2" opacity="${out ? 1 : 0.3}"/>
      <text x="425" y="116" fill="white" font-family="monospace" font-size="14" text-anchor="middle" font-weight="bold">${out}</text>
    `;
  } else if (currentGate === 'XOR') {
    body = `
      <line x1="80" y1="90" x2="168" y2="90" stroke="${aColor}" stroke-width="3"/>
      <line x1="80" y1="130" x2="168" y2="130" stroke="${bColor}" stroke-width="3"/>
      <path d="M165 70 Q183 70 205 80 Q240 95 310 110 Q240 125 205 140 Q183 150 165 150 Q180 135 180 110 Q180 85 165 70Z" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      <path d="M150 70 Q165 85 165 110 Q165 135 150 150" fill="none" stroke="#4c4c47" stroke-width="2.5"/>
      <line x1="310" y1="110" x2="420" y2="110" stroke="${outColor}" stroke-width="3"/>
      <text x="238" y="115" fill="#4c4c47" font-family="monospace" font-size="18" text-anchor="middle" font-weight="bold">XOR</text>
      <text x="60" y="95" fill="${aColor}" font-family="monospace" font-size="18" font-weight="bold">A=${inputA}</text>
      <text x="60" y="135" fill="${bColor}" font-family="monospace" font-size="18" font-weight="bold">B=${inputB}</text>
      <circle cx="425" cy="110" r="18" fill="${outColor}" stroke="${outColor}" stroke-width="2" opacity="${out ? 1 : 0.3}"/>
      <text x="425" y="116" fill="white" font-family="monospace" font-size="14" text-anchor="middle" font-weight="bold">${out}</text>
    `;
  }
  svg.innerHTML = body;
}

function updateTruthTable() {
  const table = document.getElementById('dynamicTruthTable');
  if (!table) return;
  const isNot = currentGate === 'NOT';
  let html = `<thead><tr><th>A</th>${!isNot ? '<th>B</th>' : ''}<th>Y</th></tr></thead><tbody>`;
  if (isNot) {
    [0,1].forEach(a => {
      const y = computeGate('NOT', a, 0);
      const isActive = a === inputA;
      html += `<tr class="${isActive ? 'highlight' : ''}">
        <td>${a}</td>
        <td class="${y ? 'td-high' : 'td-low'}">${y}</td>
      </tr>`;
    });
  } else {
    [[0,0],[0,1],[1,0],[1,1]].forEach(([a,b]) => {
      const y = computeGate(currentGate, a, b);
      const isActive = a === inputA && b === inputB;
      html += `<tr class="${isActive ? 'highlight' : ''}">
        <td>${a}</td><td>${b}</td>
        <td class="${y ? 'td-high' : 'td-low'}">${y}</td>
      </tr>`;
    });
  }
  html += '</tbody>';
  table.innerHTML = html;

  const inputBRow = document.getElementById('inputBRow');
  if (inputBRow) inputBRow.style.display = isNot ? 'none' : 'flex';
  const expr = document.getElementById('gateExpression');
  if (expr) expr.textContent = getExpression(currentGate);
}

// Gate buttons
document.querySelectorAll('.gate-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.gate-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentGate = btn.dataset.gate;
    updateGateOutput();
  });
});

// Toggle switches
function setupToggle(id, setter) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', () => {
    const v = el.dataset.value === '1' ? 0 : 1;
    el.dataset.value = v;
    el.querySelector('.toggle-val').textContent = v;
    setter(v);
    updateGateOutput();
  });
}
setupToggle('toggleA', v => inputA = v);
setupToggle('toggleB', v => inputB = v);
updateGateOutput();

// ===================================================
// ===== MODULE B: BOOLEAN SOLVER =====
// ===================================================
const TRUTH_VARS_2 = [[0,0],[0,1],[1,0],[1,1]];
const TRUTH_VARS_3 = [[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]];

function parseBoolExpr(expr, vars) {
  // Replace variable values
  let e = expr.replace(/\s/g, '');
  vars.forEach((v, i) => {
    const name = String.fromCharCode(65 + i);
    const notName = name + "'";
    e = e.replace(new RegExp(notName, 'g'), `(${v ? 0 : 1})`);
    e = e.replace(new RegExp(name, 'g'), v);
  });
  e = e.replace(/·/g, '&').replace(/\+/g, '|');
  try {
    // Safe eval using Function
    return new Function('return !!' + e + ';')() ? 1 : 0;
  } catch {
    return null;
  }
}

function evaluateAll(expr, numVars) {
  const rows = numVars === 2 ? TRUTH_VARS_2 : TRUTH_VARS_3;
  return rows.map(vars => ({ vars, out: parseBoolExpr(expr, vars) }));
}

function buildKmap2(results) {
  // 2-var K-map: A\B | 0 | 1
  const map = {};
  results.forEach(r => map[`${r.vars[0]}${r.vars[1]}`] = r.out);
  return `
    <table class="kmap-table">
      <thead><tr><th>A \\ B</th><th>0</th><th>1</th></tr></thead>
      <tbody>
        <tr><th>0</th>
          <td class="kmap-cell ${map['00'] ? 'val1' : 'val0'}">${map['00']}</td>
          <td class="kmap-cell ${map['01'] ? 'val1' : 'val0'}">${map['01']}</td>
        </tr>
        <tr><th>1</th>
          <td class="kmap-cell ${map['10'] ? 'val1' : 'val0'}">${map['10']}</td>
          <td class="kmap-cell ${map['11'] ? 'val1' : 'val0'}">${map['11']}</td>
        </tr>
      </tbody>
    </table>
  `;
}

function buildKmap3(results) {
  // 3-var K-map: AB\C | 0 | 1 (Gray code: 00,01,11,10)
  const map = {};
  results.forEach(r => map[`${r.vars[0]}${r.vars[1]}${r.vars[2]}`] = r.out);
  const rows = ['00','01','11','10'];
  let html = `<table class="kmap-table"><thead><tr><th>AB \\ C</th><th>0</th><th>1</th></tr></thead><tbody>`;
  rows.forEach(ab => {
    html += `<tr><th>${ab}</th>`;
    ['0','1'].forEach(c => {
      const key = ab + c;
      html += `<td class="kmap-cell ${map[key] ? 'val1' : 'val0'}">${map[key]}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  return html;
}

function buildTruthTableFromResults(results, numVars) {
  const labels = numVars === 2 ? ['A','B'] : ['A','B','C'];
  let html = `<table class="lab-table"><thead><tr>${labels.map(l=>`<th>${l}</th>`).join('')}<th>Y</th></tr></thead><tbody>`;
  results.forEach(r => {
    html += `<tr>${r.vars.map(v=>`<td>${v}</td>`).join('')}<td class="${r.out ? 'td-high' : 'td-low'}">${r.out ?? '?'}</td></tr>`;
  });
  html += '</tbody></table>';
  return html;
}

function getSimplificationSteps(expr, numVars) {
  const steps = [];
  let e = expr;
  steps.push({ text: `Original expression: <code>${e}</code>` });

  // Idempotent law: A+A=A, A·A=A
  const idm = e.replace(/([A-Z]'?)\+\1/g, '$1').replace(/([A-Z]'?)·\1/g, '$1');
  if (idm !== e) { e = idm; steps.push({ text: `Apply Idempotent Law (A+A=A): <code>${e}</code>` }); }

  // Complement: A·A'=0, A+A'=1
  const comp = e.replace(/([A-Z])·\1'/g, '0').replace(/([A-Z])'\·\1/g, '0')
                 .replace(/([A-Z])\+\1'/g, '1').replace(/([A-Z])'\+\1/g, '1');
  if (comp !== e) { e = comp; steps.push({ text: `Apply Complement Law (A·A'=0, A+A'=1): <code>${e}</code>` }); }

  // Double negation: A''=A
  const dn = e.replace(/([A-Z])''/g, '$1');
  if (dn !== e) { e = dn; steps.push({ text: `Apply Double Negation (A''=A): <code>${e}</code>` }); }

  steps.push({ text: `Final simplified expression: <code>${e}</code>` });
  return { steps, simplified: e };
}

document.getElementById('solveBtn').addEventListener('click', () => {
  const expr = document.getElementById('boolInput').value.trim();
  if (!expr) return;
  const numVars = parseInt(document.querySelector('input[name="vars"]:checked').value);
  const results = evaluateAll(expr, numVars);
  const { steps, simplified } = getSimplificationSteps(expr, numVars);
  const kmap = numVars === 2 ? buildKmap2(results) : buildKmap3(results);
  const tt = buildTruthTableFromResults(results, numVars);

  document.getElementById('solverOutput').innerHTML = `
    <div class="solver-result">
      <div class="result-block">
        <h3>Original Expression</h3>
        <div class="result-expr">${expr}</div>
      </div>
      <div class="result-block">
        <h3>Simplification Steps</h3>
        <div class="steps-list">
          ${steps.map((s,i)=>`<div class="step-item"><div class="step-num">${i+1}</div><div class="step-text">${s.text}</div></div>`).join('')}
        </div>
      </div>
      <div class="result-block">
        <h3>K-Map (${numVars} Variables)</h3>
        <div class="kmap-wrap">${kmap}</div>
        <p style="font-size:0.78rem;color:var(--dark);margin-top:8px">Cells with <span style="color:var(--red);font-weight:700">1</span> form minterms. Group adjacent 1s to simplify.</p>
      </div>
      <div class="result-block">
        <h3>Truth Table</h3>
        <div class="table-scroll">${tt}</div>
      </div>
    </div>
  `;
});

document.querySelectorAll('.expr-example').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('boolInput').value = btn.dataset.expr;
  });
});

// ===================================================
// ===== MODULE C: FLIP-FLOP SIMULATOR =====
// ===================================================
let currentFF = 'SR';
let ffQ = 0;
let ffPulse = 0;
let ffHistory = [];
const MAX_HISTORY = 16;

const ffInputDefs = {
  SR: [{ id: 'ffS', label: 'S', default: 0 }, { id: 'ffR', label: 'R', default: 0 }],
  JK: [{ id: 'ffJ', label: 'J', default: 0 }, { id: 'ffK', label: 'K', default: 0 }],
  D:  [{ id: 'ffD', label: 'D', default: 0 }],
  T:  [{ id: 'ffT', label: 'T', default: 0 }]
};

function computeFF(type, inputs, q) {
  switch(type) {
    case 'SR': {
      const s = inputs.ffS, r = inputs.ffR;
      if (s === 1 && r === 1) return { q: q, state: 'INVALID' };
      if (s === 0 && r === 0) return { q: q, state: 'HOLD' };
      if (s === 1 && r === 0) return { q: 1, state: 'SET' };
      return { q: 0, state: 'RESET' };
    }
    case 'JK': {
      const j = inputs.ffJ, k = inputs.ffK;
      if (j === 0 && k === 0) return { q: q, state: 'HOLD' };
      if (j === 0 && k === 1) return { q: 0, state: 'RESET' };
      if (j === 1 && k === 0) return { q: 1, state: 'SET' };
      return { q: q === 0 ? 1 : 0, state: 'TOGGLE' };
    }
    case 'D': {
      return { q: inputs.ffD, state: inputs.ffD ? 'SET' : 'RESET' };
    }
    case 'T': {
      if (inputs.ffT === 0) return { q: q, state: 'HOLD' };
      return { q: q === 0 ? 1 : 0, state: 'TOGGLE' };
    }
    default: return { q: q, state: 'HOLD' };
  }
}

function getFFInputs() {
  const inputs = {};
  ffInputDefs[currentFF].forEach(def => {
    const el = document.getElementById(def.id);
    inputs[def.id] = el ? parseInt(el.dataset.value || 0) : 0;
  });
  return inputs;
}

function renderFFInputArea() {
  const area = document.getElementById('ffInputArea');
  if (!area) return;
  const defs = ffInputDefs[currentFF];
  area.innerHTML = `<div class="sidebar-label">Inputs</div>` +
    defs.map(def => `
      <div class="ff-input-row">
        <span class="ff-input-label">${def.label}</span>
        <div class="toggle-switch" id="${def.id}" data-value="${def.default}">
          <div class="toggle-knob"></div>
          <span class="toggle-val">${def.default}</span>
        </div>
      </div>
    `).join('');

  defs.forEach(def => {
    const el = document.getElementById(def.id);
    if (!el) return;
    el.addEventListener('click', () => {
      const v = el.dataset.value === '1' ? 0 : 1;
      el.dataset.value = v;
      el.querySelector('.toggle-val').textContent = v;
    });
  });
}

function updateFFSVG() {
  const svg = document.getElementById('ffSVG');
  if (!svg) return;
  const inputLabels = ffInputDefs[currentFF].map(d => d.label).join('/');
  const q = ffQ, qb = q ? 0 : 1;
  svg.innerHTML = `
    <rect x="140" y="30" width="160" height="120" rx="6" fill="none" stroke="#848fa5" stroke-width="2.5"/>
    <text x="220" y="85" fill="#e5dcc5" font-family="monospace" font-size="22" text-anchor="middle" font-weight="bold">${currentFF}</text>
    <text x="220" y="108" fill="#848fa5" font-family="monospace" font-size="11" text-anchor="middle">FLIP-FLOP</text>
    ${ffInputDefs[currentFF].map((d, i) => {
      const y = 30 + 30 + i * 35;
      const val = parseInt(document.getElementById(d.id)?.dataset.value || 0);
      return `
        <line x1="30" y1="${y}" x2="140" y2="${y}" stroke="${val ? '#c14953' : '#848fa5'}" stroke-width="2"/>
        <text x="20" y="${y+5}" fill="${val ? '#c14953' : '#848fa5'}" font-family="monospace" font-size="14" font-weight="bold">${d.label}</text>
      `;
    }).join('')}
    <line x1="300" y1="70" x2="400" y2="70" stroke="${q ? '#c14953' : '#848fa5'}" stroke-width="2"/>
    <line x1="300" y1="110" x2="400" y2="110" stroke="${qb ? '#c14953' : '#848fa5'}" stroke-width="2"/>
    <text x="405" y="75" fill="${q ? '#c14953' : '#848fa5'}" font-family="monospace" font-size="14" font-weight="bold">Q=${q}</text>
    <text x="405" y="115" fill="${qb ? '#c14953' : '#848fa5'}" font-family="monospace" font-size="14" font-weight="bold">Q'=${qb}</text>
    <line x1="220" y1="150" x2="220" y2="175" stroke="#c14953" stroke-width="2"/>
    <polygon points="210,175 220,162 230,175" fill="none" stroke="#c14953" stroke-width="1.5"/>
    <text x="220" y="188" fill="#c14953" font-family="monospace" font-size="10" text-anchor="middle">CLK</text>
    <circle cx="420" cy="70" r="14" fill="${q ? '#c14953' : 'rgba(193,73,83,0.2)'}" opacity="${q ? 1 : 0.4}"/>
    <circle cx="420" cy="110" r="14" fill="${qb ? '#c14953' : 'rgba(193,73,83,0.2)'}" opacity="${qb ? 1 : 0.4}"/>
  `;
}

function updateFFDisplay() {
  const q = ffQ, qb = q ? 0 : 1;
  const qEl = document.getElementById('ffQ'); if(qEl) qEl.textContent = q;
  const qbEl = document.getElementById('ffQbar'); if(qbEl) qbEl.textContent = qb;
  const ledQ = document.getElementById('ffLedQ'); if(ledQ) ledQ.className = 'led-circle small' + (q ? ' on' : '');
  const ledQb = document.getElementById('ffLedQbar'); if(ledQb) ledQb.className = 'led-circle small' + (!q ? ' on' : ' off');
  const nq = document.getElementById('nextQ'); if(nq) nq.textContent = q;
  const nqb = document.getElementById('nextQbar'); if(nqb) nqb.textContent = qb;
  updateFFSVG();
  drawFFWaveform();
}

document.getElementById('clkBtn').addEventListener('click', () => {
  const inputs = getFFInputs();
  const prevQ = ffQ;
  const result = computeFF(currentFF, inputs, ffQ);
  ffQ = result.q;
  ffPulse++;

  const inputStr = ffInputDefs[currentFF].map(d => `${d.label}=${inputs[d.id]}`).join(', ');
  ffHistory.push({ pulse: ffPulse, inputs: inputStr, prevQ, newQ: ffQ, state: result.state });
  if (ffHistory.length > MAX_HISTORY) ffHistory.shift();

  updateFFDisplay();
  updateFFHistoryTable();

  const stateVal = document.getElementById('stateValue');
  if (stateVal) {
    stateVal.textContent = result.state;
    stateVal.style.color = result.state === 'INVALID' ? '#ff6b6b' : result.state === 'TOGGLE' ? '#848fa5' : '#c14953';
  }

  // Animate clock button
  const btn = document.getElementById('clkBtn');
  btn.style.background = '#c14953';
  setTimeout(() => btn.style.background = '', 200);
});

document.getElementById('ffResetBtn').addEventListener('click', () => {
  ffQ = 0; ffPulse = 0; ffHistory = [];
  updateFFDisplay();
  updateFFHistoryTable();
  const sv = document.getElementById('stateValue'); if(sv) sv.textContent = 'RESET';
});

function updateFFHistoryTable() {
  const tbody = document.getElementById('ffHistoryBody');
  if (!tbody) return;
  tbody.innerHTML = ffHistory.slice().reverse().map(h => `
    <tr>
      <td>${h.pulse}</td>
      <td style="font-size:0.72rem">${h.inputs}</td>
      <td>${h.prevQ}</td>
      <td class="${h.newQ ? 'td-high' : 'td-low'}">${h.newQ}</td>
      <td style="color:${h.state === 'TOGGLE' ? '#848fa5' : h.state === 'INVALID' ? '#ff6b6b' : '#c14953'}">${h.state}</td>
    </tr>
  `).join('');
}

function drawFFWaveform() {
  const canvas = document.getElementById('ffWaveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const data = ffHistory;
  const cellW = Math.max(28, Math.floor((W - 80) / MAX_HISTORY));
  const startX = 70;

  ctx.font = '10px Space Mono, monospace';
  ctx.fillStyle = 'rgba(132,143,165,0.7)';
  ctx.fillText('CLK', 10, 42);
  ctx.fillText('Q', 10, 90);
  ctx.fillText("Q'", 10, 138);

  // Draw waveforms from history
  const drawSignal = (y, values, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.beginPath();
    let prev = 0;
    ctx.moveTo(startX, y + (prev ? -15 : 15));
    values.forEach((v, i) => {
      const x = startX + i * cellW;
      const nx = x + cellW;
      const cy = y + (v ? -15 : 15);
      const py = y + (prev ? -15 : 15);
      ctx.lineTo(x, py);
      ctx.lineTo(x, cy);
      ctx.lineTo(Math.min(nx, W - 10), cy);
      prev = v;
    });
    ctx.stroke();
  };

  if (data.length === 0) {
    ctx.fillStyle = 'rgba(132,143,165,0.3)';
    ctx.font = '12px Space Mono, monospace';
    ctx.fillText('Press "Pulse Clock" to see waveform...', startX, H / 2);
    return;
  }

  const clkVals = data.map((_, i) => i % 2);
  const qVals = data.map(d => d.newQ);
  const qbVals = data.map(d => d.newQ ? 0 : 1);

  drawSignal(42, clkVals, '#848fa5');
  drawSignal(90, qVals, '#c14953');
  drawSignal(138, qbVals, 'rgba(229,220,197,0.7)');

  // Pulse labels
  ctx.fillStyle = 'rgba(132,143,165,0.5)';
  ctx.font = '8px monospace';
  data.forEach((d, i) => {
    const x = startX + i * cellW + cellW / 2;
    ctx.fillText(d.pulse, x - 4, H - 5);
  });
}

// FF Type buttons
document.querySelectorAll('.ff-type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ff-type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFF = btn.dataset.ff;
    ffQ = 0; ffHistory = [];
    renderFFInputArea();
    updateFFDisplay();
    updateFFHistoryTable();
  });
});

// Init
renderFFInputArea();
updateFFDisplay();