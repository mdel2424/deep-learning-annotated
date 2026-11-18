(function(){
'use strict';
const M=window.HistoryModel,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let interval=null,replayTimer=null;
const milestoneUrl=event=>'#milestone-'+event;
let activeLab='gradient';
function modelNote(text) {
  return `<details class="lab-details"><summary>About the model</summary><div><p>${text}</p></div></details>`;
}
let gs,hasRevealed=false,prediction=null,lastReplay=null;
function resetGradient(rate=.1){clearInterval(interval);clearTimeout(replayTimer);interval=null;prediction=null;hasRevealed=false;lastReplay=null;const initial={w:-.6,b:.6,rate,loss:M.loss(-.6,.6)};gs={...initial,history:[{...initial}],running:false};}
resetGradient();
function gradientView() {
  return `
    <div class="lab-stage">
      <div class="plot-heading">
        <span>Fitting a line</span>
        <span class="legend">
          <span><i class="legend-key"></i>Data</span>
          <span><i class="legend-key line"></i>Model</span>
        </span>
      </div>
      <div id="regression-plot"></div>
      <div class="lab-metrics">
        <div class="lab-metric"><span class="metric-label">Mean squared error</span><output id="loss-value" class="lab-accent"></output></div>
        <div class="lab-metric"><span class="metric-label">Updates</span><output id="step-value"></output></div>
        <div class="lab-metric"><span class="metric-label">Slope</span><output id="slope-value"></output></div>
      </div>
      <div class="loss-spark">
        <div class="plot-heading"><span>Error over updates</span><small id="loss-scale"></small></div>
        <div id="loss-history"></div>
      </div>
    </div>
    <div class="lab-controls">
      <div class="lab-field lab-wide">
        <label class="control-label" for="learning-rate">Learning rate <output id="rate-value"></output></label>
        <input id="learning-rate" type="range" min="0.01" max="0.9" step="0.01" value="${gs.rate}">
        <div class="range-ends"><span>Small steps</span><span>Large steps</span></div>
      </div>
      <div class="lab-actions lab-wide">
        <button class="lab-button primary" id="gradient-step">Take one step</button>
        <button class="lab-button" id="gradient-run">Run training</button>
        <button class="lab-button" id="gradient-reset">Reset</button>
      </div>
      <p class="lab-status lab-wide" id="gradient-feedback" role="status">Adjust the learning rate, then take a step.</p>
    </div>
    <details class="lab-details">
      <summary>Predict or replay a step</summary>
      <div>
        <p>Will the next step decrease the error? Try the same starting line at a higher rate.</p>
        <div class="lab-actions">
          <button class="lab-button" data-predict="down" aria-pressed="false">Decrease</button>
          <button class="lab-button" data-predict="up" aria-pressed="false">Increase</button>
          <button class="lab-button" id="unstable-preset">Start at 0.80</button>
          <button class="lab-button" id="gradient-replay" disabled>Replay last step</button>
        </div>
        <code id="fit-equation"></code>
      </div>
    </details>
    ${modelNote('The slope and intercept update using full-batch gradient descent on five fixed teaching points. Large steps can overshoot and push the line outside the plot. Training stops at 300 updates or when the mean squared error exceeds 100 million. Replay displays stored states.')}
    <a class="lab-history" href="${milestoneUrl('descent')}">Gradient descent · 1847 →</a>`;
}

function drawRegression(state = gs) {
  const width = 560, height = 260, left = 40, right = 20, top = 15, bottom = 30;
  const x = value => left + (value + 2.5) / 5 * (width - left - right);
  const y = value => top + (2.5 - value) / 5 * (height - top - bottom);
  const points = M.points.map(([px, py]) => `<circle cx="${x(px)}" cy="${y(py)}" r="5" class="point"/>`).join('');
  const grid = [-2, -1, 0, 1, 2].map(value => `
    <line class="gridline" x1="${x(value)}" y1="${top}" x2="${x(value)}" y2="${height - bottom}"/>
    <line class="gridline" x1="${left}" y1="${y(value)}" x2="${width - right}" y2="${y(value)}"/>
    <text x="${x(value)}" y="${height - 10}" text-anchor="middle">${value}</text>
    <text x="${left - 12}" y="${y(value) + 4}" text-anchor="end">${value}</text>`).join('');
  $('#regression-plot').innerHTML = `
    <svg class="plot" viewBox="0 0 ${width} ${height}" role="img" aria-label="Five observations and the current fitted line">
      <defs><clipPath id="fit-clip"><rect x="${left}" y="${top}" width="${width - left - right}" height="${height - top - bottom}"/></clipPath></defs>
      ${grid}
      <line class="axis" x1="${left}" y1="${y(0)}" x2="${width - right}" y2="${y(0)}"/>
      <line class="axis" x1="${x(0)}" y1="${top}" x2="${x(0)}" y2="${height - bottom}"/>
      <g clip-path="url(#fit-clip)">
        <line x1="${x(-2.5)}" y1="${y(state.w * -2.5 + state.b)}" x2="${x(2.5)}" y2="${y(state.w * 2.5 + state.b)}" class="series"/>
        ${points}
      </g>
      <text x="${width - 13}" y="${height - 10}">x</text><text x="12" y="18">y</text>
    </svg>`;

  $('#loss-value').textContent = number(state.loss);
  $('#step-value').textContent = gs.history.length - 1;
  $('#slope-value').textContent = number(state.w);
  $('#rate-value').textContent = gs.rate.toFixed(2);
  $('#fit-equation').textContent = `prediction = ${number(state.w)} × x ${state.b < 0 ? '−' : '+'} ${number(Math.abs(state.b))}`;

  const history = gs.history;
  const max = Math.max(...history.map(update => update.loss), .001);
  const count = Math.max(history.length - 1, 1);
  const lossX = index => 8 + index / count * 544;
  const lossY = loss => 52 - loss / max * 44;
  $('#loss-history').innerHTML = `
    <svg class="plot" viewBox="0 0 560 60" preserveAspectRatio="none" role="img" aria-label="Mean squared error after each update">
      <path d="M8 52H552" class="gridline" fill="none"/>
      <polyline class="series" points="${history.map((update, index) => `${lossX(index)},${lossY(update.loss)}`).join(' ')}"/>
      <circle class="series-point" cx="${lossX(history.length - 1)}" cy="${lossY(history.at(-1).loss)}" r="3"/>
    </svg>`;
  $('#loss-scale').textContent = `0 to ${number(max)}`;
}
function number(n){if(!Number.isFinite(n))return '∞';return Math.abs(n)>=1e5||Math.abs(n)>0&&Math.abs(n)<.0001?n.toExponential(2):n.toFixed(3);}
function enableGradient(){const atLimit=gs.history.length>=301;$('#gradient-step').disabled=gs.running||atLimit;$('#gradient-run').disabled=atLimit;$('#gradient-replay').disabled=!lastReplay||gs.running;$('#gradient-run').textContent=gs.running?'Pause training':'Run training';}
function takeStep() {
  clearTimeout(replayTimer);
  const {w, b, loss, rate} = gs;
  const before = {w, b, loss, rate};
  const after = M.step(before);
  const feedback = $('#gradient-feedback');
  if (after.stopped) {
    stopTraining();
    feedback.textContent = 'The error exceeded the teaching limit. Reset or use a smaller rate.';
    feedback.classList.add('warning');
    return;
  }

  Object.assign(gs, {w: after.w, b: after.b, loss: after.loss});
  gs.history.push({w: gs.w, b: gs.b, loss: gs.loss, rate});
  lastReplay = {before, after};
  const change = after.loss - before.loss;
  const same = Math.abs(change) < 1e-12;
  const direction = change < 0 ? 'down' : 'up';
  const result = same ? 'stayed the same' : direction === 'down' ? 'decreased' : 'increased';
  const predictionResult = prediction ? (!same && prediction === direction ? 'Prediction matched. ' : 'Compare with your prediction. ') : '';
  feedback.textContent = `${predictionResult}Error ${result}: ${number(before.loss)} → ${number(after.loss)}.`;
  feedback.classList.toggle('warning', !same && change > 0);
  hasRevealed = true;
  prediction = null;
  $$('[data-predict]').forEach(button => button.setAttribute('aria-pressed', 'false'));
  drawRegression();

  if (gs.history.length >= 301) {
    stopTraining();
    setGradientFeedback('300 updates recorded. Reset to train again.');
  }
  enableGradient();
}
function stopTraining(){clearInterval(interval);interval=null;if(gs)gs.running=false;if($('#gradient-run'))enableGradient();}
function mountGradient() {
  drawRegression();
  enableGradient();
  if (hasRevealed) $('#gradient-feedback').textContent = 'Continue training or reset the line.';
  $('#learning-rate').addEventListener('input', e => {
    clearTimeout(replayTimer);
    stopTraining();
    gs.rate = +e.target.value;
    prediction = null;
    $$('[data-predict]').forEach(button => button.setAttribute('aria-pressed', 'false'));
    drawRegression();
    setGradientFeedback('Learning rate changed. Take a step to compare the error.');
  });
  $$('[data-predict]').forEach(button => button.addEventListener('click', () => {
    clearTimeout(replayTimer);
    stopTraining();
    prediction = button.dataset.predict;
    $$('[data-predict]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    setGradientFeedback(`Prediction: error will ${prediction === 'down' ? 'decrease' : 'increase'}.`);
  }));
  $('#gradient-step').addEventListener('click', takeStep);
  $('#gradient-run').addEventListener('click', () => {
    if (gs.running) {
      stopTraining();
      return;
    }
    clearTimeout(replayTimer);
    gs.running = true;
    enableGradient();
    interval = setInterval(takeStep, 240);
  });
  $('#gradient-reset').addEventListener('click', () => restartGradient(gs.rate, 'Line reset. Take a step or run training.'));
  $('#unstable-preset').addEventListener('click', () => restartGradient(.8, 'Line reset at rate 0.80. What happens when you take a step?'));
  $('#gradient-replay').addEventListener('click', () => {
    if (!lastReplay) return;
    clearTimeout(replayTimer);
    drawRegression(lastReplay.before);
    setGradientFeedback('Replaying the last update.');
    const after = lastReplay.after;
    replayTimer = setTimeout(() => {
      if (activeLab === 'gradient' && activeHost) {
        drawRegression(after);
        setGradientFeedback(`Replay complete. Still ${gs.history.length - 1} recorded updates.`);
      }
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650);
  });
}

function setGradientFeedback(message) {
  const status = $('#gradient-feedback');
  status.textContent = message;
  status.classList.remove('warning');
}

function restartGradient(rate, message) {
  resetGradient(rate);
  $('#learning-rate').value = rate;
  $$('[data-predict]').forEach(button => button.setAttribute('aria-pressed', 'false'));
  drawRegression();
  enableGradient();
  setGradientFeedback(message);
}

let memDepth=30,memGain=.5;
function memoryView() {
  return `
    <div class="lab-stage">
      <div class="plot-heading"><span>Gradient magnitude</span><small>Log scale</small></div>
      <div class="legend">
        <span><i class="legend-key line"></i>Your multiplier</span>
        <span><i class="legend-key line dashed"></i>Fixed at 0.99</span>
      </div>
      <div id="memory-plot"></div>
      <div class="lab-metrics">
        <div class="lab-metric"><span class="metric-label">Your path</span><output id="ordinary-value" class="lab-accent"></output></div>
        <div class="lab-metric"><span class="metric-label">Near-unit path</span><output id="gated-value"></output></div>
      </div>
      <p class="lab-status" id="memory-observation" role="status"></p>
    </div>
    <div class="lab-controls">
      <div class="lab-field">
        <label class="control-label" for="memory-depth">Steps back <output id="depth-value"></output></label>
        <input id="memory-depth" type="range" min="1" max="100" step="1" value="${memDepth}">
      </div>
      <div class="lab-field">
        <label class="control-label" for="memory-gain">Multiplier <output id="gain-value"></output></label>
        <input id="memory-gain" type="range" min="0.1" max="1.5" step="0.01" value="${memGain}">
      </div>
      <div class="lab-actions lab-wide" role="group" aria-label="Multiplier examples">
        <button class="lab-button" data-memory-preset=".5">Fade · 0.5</button>
        <button class="lab-button" data-memory-preset="1">Hold · 1</button>
        <button class="lab-button" data-memory-preset="1.1">Grow · 1.1</button>
      </div>
    </div>
    <p class="lab-note">Try a multiplier just below 1, then increase the number of steps. How much signal remains?</p>
    ${modelNote('After n steps the signal is multiplierⁿ. The dashed line uses a fixed multiplier of 0.99 to illustrate a nearly preserved path. An LSTM uses learned gates, additive state updates, and multiple gradient paths.')}
    <a class="lab-history" href="${milestoneUrl('lstm')}">LSTM · 1997 →</a>`;
}

function drawMemory() {
  const path = M.flow(memGain, memDepth);
  const reference = M.flow(.99, memDepth);
  const final = path.at(-1).value;
  const log = Math.log10;
  const low = Math.floor(Math.min(-1, log(final), log(reference.at(-1).value)));
  const high = Math.ceil(Math.max(1, log(final)));
  const width = 560, height = 252, left = 60, right = 20, top = 16, bottom = 30;
  const x = step => left + step / memDepth * (width - left - right);
  const y = value => top + (high - log(value)) / (high - low) * (height - top - bottom);
  const powers = [low, 0, high].filter(power => power === 0 || Math.abs(y(10 ** power) - y(1)) >= 27);
  const steps = [...new Set([0, Math.round(memDepth / 2), memDepth])];
  const grid = powers.map(power => `
    <line class="${power === 0 ? 'axis' : 'gridline'}" x1="${left}" y1="${y(10 ** power)}" x2="${width - right}" y2="${y(10 ** power)}"/>
    <text x="${left - 9}" y="${y(10 ** power) + 5}" text-anchor="end">${power === 0 ? '1' : '1e' + power}</text>`).join('');
  const labels = steps.map(step => `<text x="${x(step)}" y="${height - 7}" text-anchor="middle">${step}</text>`).join('');
  const points = series => series.map(p => `${x(p.step)},${y(p.value)}`).join(' ');
  $('#memory-plot').innerHTML = `
    <svg class="plot" viewBox="0 0 ${width} ${height}" role="img" aria-label="Gradient magnitude over steps back. The final values appear below.">
      ${grid}${labels}
      <polyline points="${points(reference)}" class="series series-reference"/>
      <polyline points="${points(path)}" class="series"/>
    </svg>`;
  $('#ordinary-value').textContent = number(final);
  $('#gated-value').textContent = number(reference.at(-1).value);
  $('#depth-value').textContent = memDepth;
  $('#gain-value').textContent = memGain.toFixed(2);
  let observation = 'A multiplier of 1 preserves the signal at every step.';
  if (memGain < 1) observation = `After ${memDepth} steps, your path retains ${(final * 100).toPrecision(3)}% of its starting signal.`;
  if (memGain > 1) observation = `After ${memDepth} steps, the signal has grown by a factor of ${final.toPrecision(3)}.`;
  $('#memory-observation').textContent = observation;
}

function mountMemory(){$('#memory-depth').addEventListener('input',e=>{memDepth=+e.target.value;drawMemory();});$('#memory-gain').addEventListener('input',e=>{memGain=+e.target.value;drawMemory();});$$('[data-memory-preset]').forEach(b=>b.addEventListener('click',()=>{memGain=+b.dataset.memoryPreset;$('#memory-gain').value=memGain;drawMemory();}));drawMemory();}

let attQuery=1,attTemp=.8,attCausal=false;
function attentionView() {
  return `
    <div class="lab-stage">
      <div class="plot-heading"><span>Choose a query token</span></div>
      <div class="attention-tokens" role="group" aria-label="Query tokens">
        ${M.tokens.map((token, index) => `<button class="token-button" data-query="${index}" aria-pressed="${index === attQuery}" aria-label="${token}, position ${index + 1}">${token}</button>`).join('')}
      </div>
      <div class="plot-heading"><span>Attention weights</span><small id="attention-status" role="status"></small></div>
      <div class="attention-bars" id="attention-bars"></div>
    </div>
    <div class="lab-controls">
      <div class="lab-field">
        <label class="control-label" for="attention-temp">Temperature <output id="temperature-value"></output></label>
        <input id="attention-temp" type="range" min="0.2" max="2" step="0.05" value="${attTemp}">
        <div class="range-ends"><span>Concentrated</span><span>Spread out</span></div>
      </div>
      <div class="lab-field">
        <label class="checkbox-label"><input type="checkbox" id="causal-mask" ${attCausal ? 'checked' : ''}> Mask future tokens</label>
        <p class="lab-status">Enable this to let a token attend only to itself and earlier positions.</p>
      </div>
    </div>
    <details class="lab-details">
      <summary>Inspect the query and full matrix</summary>
      <div>
        <code id="query-vector"></code>
        <div class="attention-extra">
          <div class="matrix-grid" id="attention-matrix" role="img" aria-label="Five by five attention matrix. Rows are queries and columns are keys."></div>
          <p>Brighter cells have higher weights. The outline marks the selected query.</p>
        </div>
      </div>
    </details>
    ${modelNote('The demo computes scaled dot-product attention with softmax over fixed two-dimensional query and key vectors. The temperature control scales the scores before softmax. A full attention head uses the resulting weights to mix value vectors.')}
    <a class="lab-history" href="${milestoneUrl('transformer')}">Transformer · 2017 →</a>`;
}

function drawAttention() {
  const result = M.attention(attQuery, attTemp, attCausal);
  $('#attention-bars').innerHTML = M.tokens.map((token, i) => {
    const weight = result.weights[i] * 100;
    const masked = result.mask[i];
    return `<div class="attention-bar ${masked ? 'masked' : ''}">
      <span>${token}<span class="sr-only"> position ${i + 1}</span></span>
      <div class="weight-track" aria-hidden="true"><div class="weight-fill" style="width:${weight}%"></div></div>
      <span class="weight-value">${masked ? 'masked' : weight.toFixed(1) + '%'}</span>
    </div>`;
  }).join('');
  $('#attention-matrix').innerHTML = result.matrix.map((row, i) => row.map((weight, j) =>
    `<span class="matrix-cell" title="Query ${i + 1} → key ${j + 1}: ${(weight * 100).toFixed(1)}%" style="background:rgba(185,215,239,${.05 + weight * .95});${i === attQuery ? 'border-color:#eeeeee' : ''}"></span>`
  ).join('')).join('');
  $('#query-vector').textContent = `Q(${M.tokens[attQuery]}) = [${M.queries[attQuery].join(', ')}]`;
  $('#temperature-value').textContent = attTemp.toFixed(2);
  const totalWeight = result.weights.reduce((sum, weight) => sum + weight, 0);
  $('#attention-status').textContent = `total ${(totalWeight * 100).toFixed(0)}%`;
  $$('[data-query]').forEach(button => button.setAttribute('aria-pressed', String(+button.dataset.query === attQuery)));
}
function mountAttention(){$$('[data-query]').forEach(b=>b.addEventListener('click',()=>{attQuery=+b.dataset.query;drawAttention();}));$('#attention-temp').addEventListener('input',e=>{attTemp=+e.target.value;drawAttention();});$('#causal-mask').addEventListener('change',e=>{attCausal=e.target.checked;drawAttention();});drawAttention();}

let image=Array.from({length:5},()=>[0,0,1,1,1]),kernelName='vertical',selectedCell=[1,1];
function visionView() {
  return `
    <div class="lab-stage">
      <div class="plot-heading"><span>Shared filter</span><small>Edit pixels or select an output</small></div>
      <div class="convolution-scene">
        <div class="convolution-part">
          <div class="convolution-label">Input · 5×5</div>
          <div class="pixel-grid input">
            ${image.flatMap((row, y) => row.map((_, x) => `<button class="pixel" data-pixel="${y},${x}" aria-label="Pixel row ${y + 1}, column ${x + 1}" aria-pressed="false"></button>`)).join('')}
          </div>
        </div>
        <div class="convolution-part">
          <div class="convolution-label">Filter · 3×3</div>
          <div class="pixel-grid kernel" id="kernel-grid"></div>
        </div>
        <div class="convolution-part">
          <div class="convolution-label">Output · 3×3</div>
          <div class="pixel-grid output">
            ${Array.from({length: 9}, (_, i) => `<button class="pixel" data-output="${Math.floor(i / 3)},${i % 3}" aria-pressed="false"></button>`).join('')}
          </div>
        </div>
      </div>
      <p id="convolution-readout" class="lab-accent" role="status"></p>
      <p class="convolution-equation" id="convolution-equation"></p>
    </div>
    <div class="lab-controls">
      <div class="lab-field">
        <label class="control-label" for="kernel-choice">Filter</label>
        <select id="kernel-choice">
          <option value="vertical" ${kernelName === 'vertical' ? 'selected' : ''}>Vertical edges</option>
          <option value="horizontal" ${kernelName === 'horizontal' ? 'selected' : ''}>Horizontal edges</option>
          <option value="blur" ${kernelName === 'blur' ? 'selected' : ''}>Average / blur</option>
        </select>
      </div>
      <div class="lab-field">
        <span class="control-label">Image</span>
        <div class="lab-actions">
          <button class="lab-button" id="invert-image">Invert</button>
          <button class="lab-button" id="reset-image">Reset</button>
        </div>
      </div>
    </div>
    <p class="lab-note">Select another output cell. The outlined input window moves, and the filter weights stay the same.</p>
    ${modelNote('Each output sums nine pixel–weight products. The demo uses valid 2D cross-correlation, commonly called convolution in neural networks. It uses one channel, stride one, no padding, and fixed Sobel edge filters or a 3×3 average.')}
    <a class="lab-history" href="${milestoneUrl('neocognitron')}">Neocognitron · 1979–80 →</a>`;
}

function drawVision() {
  const kernel = M.kernels[kernelName];
  const result = M.convolve(image, kernel);
  const [selectedY, selectedX] = selectedCell;
  const isAverage = kernelName === 'blur';
  $$('[data-pixel]').forEach(button => {
    const [y, x] = button.dataset.pixel.split(',').map(Number);
    const value = image[y][x];
    const inWindow = y >= selectedY && y < selectedY + 3 && x >= selectedX && x < selectedX + 3;
    button.textContent = value;
    button.classList.toggle('on', value === 1);
    button.classList.toggle('in-window', inWindow);
    button.setAttribute('aria-pressed', String(value === 1));
  });
  $('#kernel-grid').innerHTML = kernel.flat().map(weight => `<span class="pixel">${isAverage ? '1/9' : weight}</span>`).join('');
  $$('[data-output]').forEach(button => {
    const [y, x] = button.dataset.output.split(',').map(Number);
    const value = result[y][x];
    const strength = Math.abs(value) / (isAverage ? 1 : 4);
    const selected = y === selectedY && x === selectedX;
    button.textContent = Number.isInteger(value) ? value : value.toFixed(2);
    button.style.background = value < 0 ? `rgba(125,125,125,${.1 + .35 * strength})` : `rgba(185,215,239,${.04 + .28 * strength})`;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-label', `Output row ${y + 1}, column ${x + 1}: ${button.textContent}`);
    button.setAttribute('aria-pressed', String(selected));
  });
  $('#convolution-readout').textContent = `Output [${selectedY + 1}, ${selectedX + 1}] = ${result[selectedY][selectedX].toFixed(isAverage ? 3 : 0)}`;
  $('#convolution-equation').textContent = kernel.flatMap((row, y) => row.map((weight, x) => {
    const factor = isAverage ? '(1/9)' : weight < 0 ? `(${weight})` : weight;
    return `${image[selectedY + y][selectedX + x]}×${factor}`;
  })).join(' + ');
}
function mountVision(){$$('[data-pixel]').forEach(b=>b.addEventListener('click',()=>{const[y,x]=b.dataset.pixel.split(',').map(Number);image[y][x]=1-image[y][x];drawVision();}));$$('[data-output]').forEach(b=>b.addEventListener('click',()=>{selectedCell=b.dataset.output.split(',').map(Number);drawVision();}));$('#kernel-choice').addEventListener('change',e=>{kernelName=e.target.value;drawVision();});$('#invert-image').addEventListener('click',()=>{image=image.map(r=>r.map(v=>1-v));drawVision();});$('#reset-image').addEventListener('click',()=>{image=Array.from({length:5},()=>[0,0,1,1,1]);drawVision();});drawVision();}
function mountLab(){if(activeLab==='gradient')mountGradient();else if(activeLab==='memory')mountMemory();else if(activeLab==='attention')mountAttention();else mountVision();}
let activeHost=null;
window.ReadingLabs={mount(name,host){stopTraining();clearTimeout(replayTimer);activeLab=name;activeHost=host;host.innerHTML='<div id="lab-panel">'+(name==='gradient'?gradientView():name==='memory'?memoryView():name==='attention'?attentionView():visionView())+'</div>';mountLab();},close(host){if(host===activeHost){stopTraining();clearTimeout(replayTimer);host.innerHTML='';activeHost=null;}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTraining();});
})();
