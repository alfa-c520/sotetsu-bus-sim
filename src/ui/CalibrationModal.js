import { CONTROLLER_PRESETS, ACTION_LABELS, formatGamepadBinding } from '../input/InputManager.js';

export class CalibrationModal {
  constructor(inputManager) {
    this.input = inputManager;
    this.modalEl = document.getElementById('calibration-modal');
    this.isOpen = false;
    this._rafId = null;

    this._bindUI();
    this.input.onButtonLearned = (action, binding, unboundActions = []) => {
      this._renderButtonBindings();
      const status = document.getElementById('cal-learn-status');
      if (status) {
        const label = ACTION_LABELS[action] || action;
        const text = formatGamepadBinding(binding);
        if (unboundActions.length > 0) {
          const cleared = unboundActions.map((a) => ACTION_LABELS[a] || a).join('・');
          status.textContent = `「${label}」を ${text} に割り当てました（重複した「${cleared}」を自動解除）`;
        } else {
          status.textContent = `「${label}」を ${text} に割り当てました`;
        }
      }
    };
  }

  _bindUI() {
    document.getElementById('btn-cal-close')?.addEventListener('click', () => this.close());
    document.getElementById('cal-preset')?.addEventListener('change', (e) => {
      this.input.applyPreset(e.target.value);
      this._syncControlsFromConfig();
      this._renderButtonBindings();
    });
    document.getElementById('cal-device')?.addEventListener('change', (e) => {
      const val = e.target.value === 'auto' ? null : Number(e.target.value);
      this.input.updateConfig((cfg) => {
        cfg.deviceIndex = val;
      });
    });

    const bindAxisControl = (section, key, prop, parser = Number) => {
      const el = document.getElementById(`cal-${section}-${key}`);
      if (!el) return;
      const cfgSection = section === 'steer' ? 'steering' : section;
      const onUpdate = () => {
        const val = el.type === 'checkbox' ? el.checked : parser(el.value);
        this.input.updateConfig((cfg) => {
          cfg[cfgSection][prop] = val;
        });
        const label = document.getElementById(`cal-${section}-${key}-val`);
        if (label) label.textContent = String(val);
      };
      el.addEventListener('input', onUpdate);
      if (el.tagName === 'SELECT' || el.type === 'checkbox') {
        el.addEventListener('change', onUpdate);
      }
    };

    bindAxisControl('steer', 'axis', 'axis');
    bindAxisControl('steer', 'invert', 'invert', Boolean);
    bindAxisControl('steer', 'mode', 'mode', String);
    bindAxisControl('steer', 'deadzone', 'deadzone');
    bindAxisControl('steer', 'gamma', 'gamma');
    bindAxisControl('steer', 'sensitivity', 'sensitivity');

    bindAxisControl('throttle', 'inputType', 'inputType', String);
    bindAxisControl('throttle', 'axis', 'axis');
    bindAxisControl('throttle', 'button', 'button');
    bindAxisControl('throttle', 'invert', 'invert', Boolean);
    bindAxisControl('throttle', 'mode', 'mode', String);
    bindAxisControl('throttle', 'deadzone', 'deadzone');
    bindAxisControl('throttle', 'sensitivity', 'sensitivity');

    bindAxisControl('brake', 'inputType', 'inputType', String);
    bindAxisControl('brake', 'axis', 'axis');
    bindAxisControl('brake', 'button', 'button');
    bindAxisControl('brake', 'invert', 'invert', Boolean);
    bindAxisControl('brake', 'mode', 'mode', String);
    bindAxisControl('brake', 'deadzone', 'deadzone');
    bindAxisControl('brake', 'sensitivity', 'sensitivity');
  }

  _syncControlsFromConfig() {
    const cfg = this.input.config;
    const presetSel = document.getElementById('cal-preset');
    if (presetSel) presetSel.value = cfg.preset;

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = Boolean(val);
      else el.value = String(val);
      const lbl = document.getElementById(`${id}-val`);
      if (lbl) lbl.textContent = String(val);
    };

    setVal('cal-steer-axis', cfg.steering.axis);
    setVal('cal-steer-invert', cfg.steering.invert);
    setVal('cal-steer-mode', cfg.steering.mode);
    setVal('cal-steer-deadzone', cfg.steering.deadzone);
    setVal('cal-steer-gamma', cfg.steering.gamma);
    setVal('cal-steer-sensitivity', cfg.steering.sensitivity);

    setVal('cal-throttle-inputType', cfg.throttle.inputType);
    setVal('cal-throttle-axis', cfg.throttle.axis);
    setVal('cal-throttle-button', cfg.throttle.button);
    setVal('cal-throttle-invert', cfg.throttle.invert);
    setVal('cal-throttle-mode', cfg.throttle.mode);
    setVal('cal-throttle-deadzone', cfg.throttle.deadzone);
    setVal('cal-throttle-sensitivity', cfg.throttle.sensitivity);

    setVal('cal-brake-inputType', cfg.brake.inputType);
    setVal('cal-brake-axis', cfg.brake.axis);
    setVal('cal-brake-button', cfg.brake.button);
    setVal('cal-brake-invert', cfg.brake.invert);
    setVal('cal-brake-mode', cfg.brake.mode);
    setVal('cal-brake-deadzone', cfg.brake.deadzone);
    setVal('cal-brake-sensitivity', cfg.brake.sensitivity);
  }

  _renderButtonBindings() {
    const container = document.getElementById('cal-button-grid');
    if (!container) return;
    container.innerHTML = '';
    for (const [action, label] of Object.entries(ACTION_LABELS)) {
      const boundText = formatGamepadBinding(this.input.config.gamepadBindings?.[action]);
      const isLearning = this.input.learningAction === action;
      const row = document.createElement('div');
      row.className = 'cal-bind-item';
      row.innerHTML = `
        <span class="cal-bind-label">${label}</span>
        <div class="cal-bind-actions">
          <span class="cal-bind-badge">${boundText}</span>
          <button type="button" class="cal-learn-btn ${isLearning ? 'learning' : ''}" data-action="${action}">
            ${isLearning ? '待機中...' : '割り当て変更'}
          </button>
          <button type="button" class="cal-clear-btn" data-unbind="${action}" title="割り当て解除">解除</button>
        </div>
      `;
      row.querySelector('.cal-learn-btn').addEventListener('click', () => {
        this.input.startLearning(action);
        this._renderButtonBindings();
        const status = document.getElementById('cal-learn-status');
        if (status) {
          status.textContent = `「${label}」に割り当てるハンコンのボタンまたは十字キーを押してください...`;
        }
      });
      row.querySelector('.cal-clear-btn').addEventListener('click', () => {
        this.input.unbindGamepadAction(action);
        this._renderButtonBindings();
        const status = document.getElementById('cal-learn-status');
        if (status) {
          status.textContent = `「${label}」の割り当てを解除しました`;
        }
      });
      container.appendChild(row);
    }
  }

  open() {
    if (!this.modalEl) return;
    this.isOpen = true;
    this.input.isModalOpen = true;
    this.input.cancelLearning();
    this._syncControlsFromConfig();
    this._renderButtonBindings();
    this.modalEl.classList.remove('hidden');
    this._startMonitorLoop();
  }

  close() {
    if (!this.modalEl) return;
    this.isOpen = false;
    this.input.isModalOpen = false;
    this.input.cancelLearning();
    this.modalEl.classList.add('hidden');
    if (this._rafId) cancelAnimationFrame(this._rafId);
    document.activeElement?.blur?.();
  }

  _startMonitorLoop() {
    const updateMonitor = () => {
      if (!this.isOpen) return;
      this.input.poll();
      const snap = this.input.lastSnapshot;

      const devSel = document.getElementById('cal-device');
      if (devSel) {
        const currentOpts = Array.from(devSel.options).map((o) => o.value).join(',');
        const nextOpts = ['auto', ...snap.devices.map((d) => String(d.index))].join(',');
        if (currentOpts !== nextOpts) {
          devSel.innerHTML = `<option value="auto">自動選択</option>` + snap.devices.map((d) => `<option value="${d.index}">[${d.index}] ${d.id.slice(0, 32)}</option>`).join('');
          devSel.value = this.input.config.deviceIndex === null ? 'auto' : String(this.input.config.deviceIndex);
        }
      }

      const steerBar = document.getElementById('cal-bar-steer');
      const throtBar = document.getElementById('cal-bar-throttle');
      const brakeBar = document.getElementById('cal-bar-brake');
      if (steerBar) steerBar.style.left = `${(snap.output.steer * 0.5 + 0.5) * 100}%`;
      if (throtBar) throtBar.style.width = `${snap.output.throttle * 100}%`;
      if (brakeBar) brakeBar.style.width = `${snap.output.brake * 100}%`;

      const rawEl = document.getElementById('cal-raw-debug');
      if (rawEl) {
        rawEl.textContent = snap.id
          ? `接続中: ${snap.id.slice(0, 42)} | Axes: [${snap.axes.join(', ')}] | Btn: [${snap.pressedButtons.join(', ')}]`
          : 'コントローラー未接続（PCキーボード操作は常に有効）';
      }

      const liveEl = document.getElementById('cal-live-monitor');
      if (liveEl) {
        const activeStr = snap.activeInputs?.length ? snap.activeInputs.join(', ') : 'なし';
        const lastStr = snap.lastRawInput ? ` / 直前入力: ${snap.lastRawInput}` : '';
        liveEl.textContent = `リアルタイム入力モニター｜押下中: ${activeStr}${lastStr}`;
        liveEl.classList.toggle('active', Boolean(snap.activeInputs?.length));
      }

      this._rafId = requestAnimationFrame(updateMonitor);
    };
    this._rafId = requestAnimationFrame(updateMonitor);
  }
}
