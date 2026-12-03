const STORAGE_KEY = 'sotetsu_bus_sim_controller_v1';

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
    },
  },
  gt_force_separate: {
    label: 'Logicool GT Force / ハンコン（分離ペダル）',
    steering: { axis: 0, invert: false, mode: 'full', deadzone: 0.02, gamma: 1.0, sensitivity: 1.0 },
    throttle: { inputType: 'axis', button: 7, axis: 1, invert: true, mode: 'full', deadzone: 0.04, sensitivity: 1.0 },
    brake: { inputType: 'axis', button: 6, axis: 2, invert: true, mode: 'full', deadzone: 0.04, sensitivity: 1.0 },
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
    },
  },
};

export const ACTION_LABELS = {
  winkerLeft: '左ウィンカー (Z / ←)',
  winkerRight: '右ウィンカー (X / →)',
  hazard: 'ハザード (H)',
  frontDoor: '前扉開閉 (1)',
  midDoor: '中扉開閉 (2)',
  kneeling: 'ニーリング (K)',
  camera: '視点切替 (C)',
  destination: '方向幕切替 (M)',
  parkingBrake: 'パーキングブレーキ (P)',
  reverseGear: '後退ギヤ切替 (V)',
  resetRoad: '路面復帰 (R)',
  topDownCamera: '真上俯瞰カメラ (T)',
};

function clonePreset(name) {
  const base = CONTROLLER_PRESETS[name] || CONTROLLER_PRESETS.standard;
  return {
    preset: name in CONTROLLER_PRESETS ? name : 'standard',
    deviceIndex: null,
    steering: { ...base.steering },
    throttle: { ...base.throttle },
    brake: { ...base.brake },
    buttons: { ...base.buttons },
  };
}

export class InputManager {
  constructor() {
    this.keys = new Set();
    this.isModalOpen = false;
    this.config = this._loadConfig();
    this._prevGpButtons = new Map();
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
      output: { steer: 0, throttle: 0, brake: 0 },
    };

    // アクションコールバック
    this.actions = {};
    this.onFirstUserGesture = null;

    this._bindKeyboard();
    this._setupBackButtonGuard();
  }

  _loadConfig() {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = clonePreset(parsed.preset || 'standard');
        return {
          preset: parsed.preset || def.preset,
          deviceIndex: typeof parsed.deviceIndex === 'number' ? parsed.deviceIndex : null,
          steering: { ...def.steering, ...(parsed.steering || {}) },
          throttle: { ...def.throttle, ...(parsed.throttle || {}) },
          brake: { ...def.brake, ...(parsed.brake || {}) },
          buttons: { ...def.buttons, ...(parsed.buttons || {}) },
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
    const keyMap = {
      KeyZ: 'winkerLeft',
      KeyX: 'winkerRight',
      KeyH: 'hazard',
      Digit1: 'frontDoor',
      Digit2: 'midDoor',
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
        if (!e.repeat && keyMap[e.code]) {
          this.actions[keyMap[e.code]]?.();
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

    if (gp) {
      gpSteer = this._evalAxis(gp.axes, this.config.steering);
      gpThrottle = this._evalPedal(gp, this.config.throttle);
      gpBrake = this._evalPedal(gp, this.config.brake);

      if (gp.buttons) {
        for (let b = 0; b < gp.buttons.length; b++) {
          const isPressed = Boolean(gp.buttons[b]?.pressed);
          const wasPressed = Boolean(this._prevGpButtons.get(b));
          if (isPressed) pressedButtons.push(b);

          if (isPressed && !wasPressed) {
            this._notifyGesture();
            if (this.learningAction) {
              this.config.buttons[this.learningAction] = b;
              this.saveConfig();
              const learned = this.learningAction;
              this.learningAction = null;
              this.onButtonLearned?.(learned, b);
            } else if (!this.isModalOpen) {
              for (const [actionName, btnIdx] of Object.entries(this.config.buttons)) {
                if (btnIdx === b) {
                  this.actions[actionName]?.();
                }
              }
            }
          }
          this._prevGpButtons.set(b, isPressed);
        }
      }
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
      output: { steer, throttle, brake },
    };

    return { steer, throttle, brake, handbrake: kbHandbrake };
  }
}
