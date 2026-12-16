const STORAGE_KEY = 'sotetsu_bus_sim_controller_v2';
const LEGACY_STORAGE_KEY = 'sotetsu_bus_sim_controller_v1';

export const DEFAULT_KEY_BINDINGS = {
  KeyZ: 'winkerLeft',
  KeyX: 'winkerRight',
  KeyH: 'hazard',
  Digit1: 'frontDoorOpen',
  Digit3: 'frontDoorClose',
  Digit2: 'midDoorOpen',
  Digit4: 'midDoorClose',
  KeyE: 'exhaustBrake',
  KeyK: 'kneeling',
  KeyC: 'camera',
  KeyT: 'topDownCamera',
  KeyM: 'destination',
  KeyP: 'parkingBrake',
  KeyV: 'reverseGear',
  KeyR: 'resetRoad',
  KeyL: 'headlights',
  KeyN: 'mute',
};

export function normalizeGamepadBinding(raw) {
  if (raw === null || raw === undefined || raw === false) return null;
  if (typeof raw === 'number' && Number.isInteger(raw) && raw >= 0) {
    return { type: 'button', index: raw };
  }
  if (typeof raw === 'object') {
    if (raw.type === 'button' && Number.isInteger(raw.index) && raw.index >= 0) {
      return { type: 'button', index: raw.index };
    }
    if (raw.type === 'axis' && Number.isInteger(raw.index) && raw.index >= 0) {
      const dir = raw.dir < 0 ? -1 : 1;
      return { type: 'axis', index: raw.index, dir };
    }
  }
  return null;
}

export function isSameGamepadBinding(a, b) {
  const na = normalizeGamepadBinding(a);
  const nb = normalizeGamepadBinding(b);
  if (!na || !nb) return false;
  if (na.type !== nb.type || na.index !== nb.index) return false;
  if (na.type === 'axis') return na.dir === nb.dir;
  return true;
}

export function formatGamepadBinding(raw) {
  const b = normalizeGamepadBinding(raw);
  if (!b) return '未割当';
  if (b.type === 'button') return `Btn ${b.index}`;
  return `Axis ${b.index} (${b.dir > 0 ? '+' : '-'})`;
}

function digitalInputKey(binding) {
  const b = normalizeGamepadBinding(binding);
  if (!b) return null;
  return b.type === 'button' ? `btn:${b.index}` : `axis:${b.index}:${b.dir}`;
}

export const CONTROLLER_PRESETS = {
  standard: {
    label: '標準パッド / Retroid Pocket 4 Pro',
    steering: { axis: 0, invert: false, mode: 'full', deadzone: 0.08, gamma: 1.6, sensitivity: 1.0 },
    throttle: { inputType: 'button', button: 7, axis: 1, invert: true, mode: 'full', deadzone: 0.05, sensitivity: 1.0 },
    brake: { inputType: 'button', button: 6, axis: 2, invert: true, mode: 'full', deadzone: 0.05, sensitivity: 1.0 },
    buttons: {
      frontDoor: 0,    // A / ×
      midDoor: 2,      // X / □
      kneeling: 1,     // B / ○
      camera: 3,       // Y / △
      winkerLeft: 4,   // L1
      winkerRight: 5,  // R1
      hazard: 8,       // Select / Back
      destination: 9,  // Start
      parkingBrake: 10,
      reverseGear: 11,
      topDownCamera: null,
      resetRoad: null,
    },
  },
  gt_force_combined: {
    label: 'Logicool GT Force（統合Y軸）',
    steering: { axis: 0, invert: false, mode: 'full', deadzone: 0.02, gamma: 1.0, sensitivity: 1.0 },
    throttle: { inputType: 'axis', button: 7, axis: 1, invert: true, mode: 'half', deadzone: 0.05, sensitivity: 1.0 },
    brake: { inputType: 'axis', button: 6, axis: 1, invert: false, mode: 'half', deadzone: 0.05, sensitivity: 1.0 },
    buttons: {
      frontDoor: 0,
      midDoor: 1,
      kneeling: 2,
      camera: 3,
      winkerLeft: 4,
      winkerRight: 5,
      hazard: 6,
      destination: 7,
      parkingBrake: 8,
      reverseGear: 9,
      topDownCamera: null,
      resetRoad: null,
    },
  },
  gt_force_separate: {
    label: 'Logicool GT Force / ハンコン（分離ペダル）',
    steering: { axis: 0, invert: false, mode: 'full', deadzone: 0.02, gamma: 1.0, sensitivity: 1.0 },
    throttle: { inputType: 'axis', button: 7, axis: 1, invert: true, mode: 'full', deadzone: 0.05, sensitivity: 1.0 },
    brake: { inputType: 'axis', button: 6, axis: 2, invert: true, mode: 'full', deadzone: 0.05, sensitivity: 1.0 },
    buttons: {
      frontDoor: 0,
      midDoor: 1,
      kneeling: 2,
      camera: 3,
      winkerLeft: 4,
      winkerRight: 5,
      hazard: 6,
      destination: 7,
      parkingBrake: 8,
      reverseGear: 9,
      topDownCamera: null,
      resetRoad: null,
    },
  },
};

export const ACTION_LABELS = {
  winkerLeft: '左ウィンカー (Z / ←)',
  winkerRight: '右ウィンカー (X / →)',
  hazard: 'ハザード (H)',
  frontDoor: '前扉開閉 (トグル)',
  midDoor: '中扉開閉 (トグル)',
  frontDoorOpen: '前扉 開 (1)',
  frontDoorClose: '前扉 閉 (3)',
  midDoorOpen: '中扉 開 (2)',
  midDoorClose: '中扉 閉 (4)',
  exhaustBrake: '排気ブレーキ (E)',
  kneeling: 'ニーリング (K)',
  camera: '視点切替 (C)',
  destination: '方向幕切替 (M)',
  parkingBrake: 'パーキングブレーキ (P)',
  reverseGear: '後退ギヤ切替 (V)',
  resetRoad: '路面復帰 (R)',
  topDownCamera: '真上俯瞰カメラ (T)',
};

function deduplicateGamepadBindings(rawMap) {
  const clean = {};
  const used = [];
  for (const action of Object.keys(ACTION_LABELS)) {
    const norm = normalizeGamepadBinding(rawMap?.[action]);
    if (norm && !used.some((u) => isSameGamepadBinding(u, norm))) {
      clean[action] = norm;
      used.push(norm);
    } else {
      clean[action] = null;
    }
  }
  return clean;
}

function clonePreset(name) {
  const base = CONTROLLER_PRESETS[name] || CONTROLLER_PRESETS.standard;
  return {
    preset: name in CONTROLLER_PRESETS ? name : 'standard',
    deviceIndex: null,
    steering: { ...base.steering },
    throttle: { ...base.throttle },
    brake: { ...base.brake },
    gamepadBindings: deduplicateGamepadBindings(base.buttons),
  };
}

export class InputManager {
  constructor() {
    this.keys = new Set();
    this.isModalOpen = false;
    this.keyBindings = { ...DEFAULT_KEY_BINDINGS };
    this.config = this._loadConfig();
    this._prevDigitalInputs = new Map();
    this._suppressUntilRelease = new Set();
    this._learnAxisBaseline = [];
    this._gestureNotified = false;
    this._historyLocked = false;
    this.learningAction = null;
    this.onButtonLearned = null;

    this.gamepadConnected = false;
    this.gamepadName = '';

    this.lastSnapshot = {
      devices: [],
      selectedIndex: -1,
      id: '',
      axes: [],
      pressedButtons: [],
      activeInputs: [],
      lastRawInput: '',
      output: { steer: 0, throttle: 0, brake: 0 },
    };

    // アクションコールバック
    this.actions = {};
    this.onFirstUserGesture = null;

    if (typeof window !== 'undefined') {
      this._bindKeyboard();
      this._setupBackButtonGuard();
    }
  }

  _loadConfig() {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEY) || globalThis.localStorage?.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = clonePreset(parsed.preset || 'standard');
        const sourceBindings = parsed.gamepadBindings || parsed.buttons || def.gamepadBindings;
        return {
          preset: parsed.preset || def.preset,
          deviceIndex: typeof parsed.deviceIndex === 'number' ? parsed.deviceIndex : null,
          steering: { ...def.steering, ...(parsed.steering || {}) },
          throttle: { ...def.throttle, ...(parsed.throttle || {}) },
          brake: { ...def.brake, ...(parsed.brake || {}) },
          gamepadBindings: deduplicateGamepadBindings(sourceBindings),
        };
      }
    } catch {
      // ignore
    }
    return clonePreset('standard');
  }

  saveConfig() {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // ignore
    }
  }

  applyPreset(name) {
    const dev = this.config.deviceIndex;
    this.config = clonePreset(name);
    this.config.deviceIndex = dev;
    this.saveConfig();
    return this.config;
  }

  updateConfig(fn) {
    fn(this.config);
    this.saveConfig();
  }

  /**
   * 単一バインディング割り当て：同一入力が他アクションにあれば自動でUnbind（解除）する
   */
  assignGamepadBinding(action, rawBinding) {
    if (!(action in ACTION_LABELS)) return { binding: null, unboundActions: [] };
    const binding = normalizeGamepadBinding(rawBinding);
    const unboundActions = [];
    if (binding) {
      for (const otherAction of Object.keys(ACTION_LABELS)) {
        if (otherAction === action) continue;
        if (isSameGamepadBinding(this.config.gamepadBindings[otherAction], binding)) {
          this.config.gamepadBindings[otherAction] = null;
          unboundActions.push(otherAction);
        }
      }
    }
    this.config.gamepadBindings[action] = binding;
    this.saveConfig();
    return { binding, unboundActions };
  }

  unbindGamepadAction(action) {
    if (!(action in ACTION_LABELS)) return;
    this.config.gamepadBindings[action] = null;
    this.saveConfig();
  }

  startLearning(action) {
    this.learningAction = action;
    const { selected: gp } = this._getSelectedGamepad();
    this._learnAxisBaseline = gp?.axes ? Array.from(gp.axes) : [];
  }

  cancelLearning() {
    this.learningAction = null;
    this._learnAxisBaseline = [];
  }

  _notifyGesture() {
    if (!this._gestureNotified) {
      this._gestureNotified = true;
      this.onFirstUserGesture?.();
    }
  }

  _setupBackButtonGuard() {
    const push = () => {
      try {
        window.history.pushState({ busSimGuard: true }, '', window.location.href);
      } catch {
        // ignore
      }
    };
    push();
    window.addEventListener('popstate', push);
    const lockOnce = () => {
      this._notifyGesture();
      if (!this._historyLocked) {
        this._historyLocked = true;
        push();
      }
    };
    window.addEventListener('pointerdown', lockOnce, { passive: true });
    window.addEventListener('keydown', lockOnce, { passive: true });
  }

  _bindKeyboard() {
    const blockCodes = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'BrowserBack', 'GoBack']);

    window.addEventListener(
      'keydown',
      (e) => {
        this._notifyGesture();
        const tag = document.activeElement?.tagName;
        const editing = tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
        if (!editing && (blockCodes.has(e.code) || blockCodes.has(e.key))) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (this.isModalOpen || editing) {
          if (e.code === 'Escape' && this.isModalOpen) {
            this.actions.closeModal?.();
          }
          return;
        }
        const boundAction = this.keyBindings[e.code];
        if (!e.repeat && boundAction) {
          this.actions[boundAction]?.();
        }
        this.keys.add(e.code);
      },
      { capture: true, passive: false }
    );

    window.addEventListener(
      'keyup',
      (e) => {
        this.keys.delete(e.code);
      },
      { capture: true }
    );

    window.addEventListener('blur', () => this.keys.clear());
    window.addEventListener('gamepadconnected', (e) => {
      this.gamepadConnected = true;
      this.gamepadName = e.gamepad.id || 'Gamepad';
    });
  }

  _getSelectedGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const devices = [];
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (gp && gp.connected) {
        devices.push({ index: i, id: gp.id || `Gamepad ${i}`, gp });
      }
    }
    if (devices.length === 0) {
      this.gamepadConnected = false;
      this.gamepadName = '';
      return { selected: null, selectedIndex: -1, devices: [] };
    }
    const desired = this.config.deviceIndex;
    const chosen = (desired !== null ? devices.find((d) => d.index === desired) : null) || devices[0];
    this.gamepadConnected = true;
    this.gamepadName = chosen.id;
    return {
      selected: chosen.gp,
      selectedIndex: chosen.index,
      devices: devices.map((d) => ({ index: d.index, id: d.id })),
    };
  }

  _evalAxis(axes, cfg) {
    if (!axes || cfg.axis < 0 || cfg.axis >= axes.length) return 0;
    const raw = axes[cfg.axis];
    if (!Number.isFinite(raw)) return 0;
    let v = cfg.mode === 'half' ? raw * 2 - 1 : raw;
    if (cfg.invert) v = -v;
    const dz = Math.max(0, Math.min(0.45, Number(cfg.deadzone) || 0));
    const gm = Math.max(0.5, Math.min(3.0, Number(cfg.gamma) || 1.0));
    const sens = Math.max(0.4, Math.min(2.0, Number(cfg.sensitivity) || 1.0));
    if (Math.abs(v) <= dz) return 0;
    const norm = Math.min(1, (Math.abs(v) - dz) / Math.max(1e-4, 1 - dz));
    return Math.max(-1, Math.min(1, Math.sign(v) * Math.pow(norm, gm) * sens));
  }

  _evalPedal(gp, cfg) {
    let norm = 0;
    if (cfg.inputType === 'button') {
      const btn = gp.buttons?.[cfg.button];
      norm = btn ? (btn.value ?? (btn.pressed ? 1 : 0)) : 0;
    } else {
      const raw = gp.axes?.[cfg.axis];
      if (Number.isFinite(raw)) {
        const v = cfg.invert ? -raw : raw;
        norm = cfg.mode === 'half' ? Math.max(0, v) : (v + 1) * 0.5;
      }
    }
    norm = Math.max(0, Math.min(1, norm));
    const dz = Math.max(0, Math.min(0.45, Number(cfg.deadzone) || 0));
    const sens = Math.max(0.4, Math.min(2.0, Number(cfg.sensitivity) || 1.0));
    if (norm <= dz) return 0;
    return Math.min(1, ((norm - dz) / Math.max(1e-4, 1 - dz)) * sens);
  }

  poll() {
    let kbSteer = 0;
    if (!this.isModalOpen) {
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) kbSteer -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) kbSteer += 1;
    }
    const kbThrottle = !this.isModalOpen && (this.keys.has('KeyW') || this.keys.has('ArrowUp')) ? 1 : 0;
    const kbBrake = !this.isModalOpen && (this.keys.has('KeyS') || this.keys.has('ArrowDown')) ? 1 : 0;
    const kbHandbrake = !this.isModalOpen && this.keys.has('Space');

    let gpSteer = 0;
    let gpThrottle = 0;
    let gpBrake = 0;

    const { selected: gp, selectedIndex, devices } = this._getSelectedGamepad();
    const pressedButtons = [];
    const activeInputs = [];
    let lastRawInput = this.lastSnapshot.lastRawInput || '';

    if (gp) {
      gpSteer = this._evalAxis(gp.axes, this.config.steering);
      gpThrottle = this._evalPedal(gp, this.config.throttle);
      gpBrake = this._evalPedal(gp, this.config.brake);

      const digitalCandidates = [];
      if (gp.buttons) {
        for (let b = 0; b < gp.buttons.length; b++) {
          const btnObj = gp.buttons[b];
          const isPressed = Boolean(btnObj?.pressed || (btnObj?.value ?? 0) > 0.55);
          if (isPressed) pressedButtons.push(b);
          digitalCandidates.push({
            binding: { type: 'button', index: b },
            key: `btn:${b}`,
            isActive: isPressed,
            changedFromBaseline: true,
          });
        }
      }

      // アナログステア・アナログペダルとして割り当て済みの軸はデジタル学習/発火対象から除外
      const analogAxes = new Set([this.config.steering.axis]);
      if (this.config.throttle.inputType === 'axis') analogAxes.add(this.config.throttle.axis);
      if (this.config.brake.inputType === 'axis') analogAxes.add(this.config.brake.axis);

      if (gp.axes) {
        for (let j = 0; j < gp.axes.length; j++) {
          if (analogAxes.has(j)) continue;
          const val = gp.axes[j];
          if (!Number.isFinite(val)) continue;
          const baseVal = Number.isFinite(this._learnAxisBaseline[j]) ? this._learnAxisBaseline[j] : 0;
          for (const dir of [1, -1]) {
            const key = `axis:${j}:${dir}`;
            const wasActive = Boolean(this._prevDigitalInputs.get(key));
            const signed = val * dir;
            const isActive = wasActive ? signed >= 0.4 : signed >= 0.72;
            const changedFromBaseline = Math.abs(val - baseVal) >= 0.35;
            digitalCandidates.push({
              binding: { type: 'axis', index: j, dir },
              key,
              isActive,
              changedFromBaseline,
            });
          }
        }
      }

      for (const cand of digitalCandidates) {
        if (cand.isActive) {
          activeInputs.push(formatGamepadBinding(cand.binding));
        } else {
          this._suppressUntilRelease.delete(cand.key);
        }

        const wasActive = Boolean(this._prevDigitalInputs.get(cand.key));
        this._prevDigitalInputs.set(cand.key, cand.isActive);

        // 立ち上がりエッジ（押された瞬間の1フレームのみ発火）
        if (cand.isActive && !wasActive) {
          this._notifyGesture();
          lastRawInput = formatGamepadBinding(cand.binding);

          if (this.learningAction) {
            if (cand.binding.type === 'button' || cand.changedFromBaseline) {
              const learned = this.learningAction;
              this.learningAction = null;
              this._learnAxisBaseline = [];
              this._suppressUntilRelease.add(cand.key);
              const res = this.assignGamepadBinding(learned, cand.binding);
              this.onButtonLearned?.(learned, res.binding, res.unboundActions);
            }
          } else if (!this.isModalOpen && !this._suppressUntilRelease.has(cand.key)) {
            // 唯一のバインディングマップのみを参照し、一致した単一機能を発火
            for (const [actionName, bound] of Object.entries(this.config.gamepadBindings)) {
              if (isSameGamepadBinding(bound, cand.binding)) {
                this.actions[actionName]?.();
                break;
              }
            }
          }
        }
      }
    } else {
      this._prevDigitalInputs.clear();
      this._suppressUntilRelease.clear();
    }

    const steer = Math.abs(gpSteer) > 0.01 ? gpSteer : kbSteer;
    const throttle = Math.max(kbThrottle, gpThrottle);
    const brake = Math.max(kbBrake, gpBrake);

    this.lastSnapshot = {
      devices,
      selectedIndex,
      id: gp?.id || '',
      axes: gp?.axes ? Array.from(gp.axes, (v) => Number(v.toFixed(3))) : [],
      pressedButtons,
      activeInputs,
      lastRawInput,
      output: { steer, throttle, brake },
    };

    return { steer, throttle, brake, handbrake: kbHandbrake };
  }
}
