import * as THREE from 'three';
import './style.css';
import { BUS_SPECS } from './vehicles/BusSpecs.js';
import { RouteLoader } from './world/RouteLoader.js';
import {
  ROUTE_CATALOG,
  getRouteById,
  getDestinationOptionsForRoute,
} from './world/RouteCatalog.js';
import { WorldBuilder } from './world/WorldBuilder.js';
import { BusStopObjects } from './world/BusStopObjects.js';
import { buildBusModel } from './vehicles/BusModelBuilder.js';
import {
  BusPhysics,
  FIXED_DT,
  MAX_FRAME_DT,
  FixedTimestepRunner,
} from './vehicles/BusPhysics.js';
import { CameraController, CAMERA_LABELS } from './camera/CameraController.js';
import { BusAudioEngine } from './audio/BusAudioEngine.js';
import { InputManager } from './input/InputManager.js';
import { BusStopManager } from './gameplay/BusStopManager.js';
import { TrafficSignalManager } from './gameplay/TrafficSignalManager.js';
import { HUDController } from './ui/HUDController.js';
import { CalibrationModal } from './ui/CalibrationModal.js';
import { registerServiceWorker } from './pwa/registerSW.js';
import { createIchizawaVerificationRoutes } from './verification/IchizawaCorridor.js';
import { PassingVerificationManager } from './verification/PassingVerificationManager.js';
import { ClearanceTracker } from './verification/ClearanceTracker.js';
import { DepotYardRoute, DEPOT_SPAWN_POSE } from './verification/YokohamaDepotLayout.js';
import { YokohamaDepotManager } from './verification/YokohamaDepotManager.js';

class SotetsuBusSimApp {
  constructor() {
    this.routeCache = new Map();
    this.selectedRouteId = 'hama7';
    this.outboundRouteData = null;
    this.inboundRouteData = null;
    this.selectedDirection = 'outbound';
    this.selectedPassingDirection = 'outbound';
    this.selectedPassingStart = 'after_turn';
    this.selectedBusId = 'erga';
    this.selectedQuality = 'auto';
    this.mirrorHalfRate = /Android|Retroid|Mobile/i.test(navigator.userAgent);

    this.input = new InputManager();
    this.audio = new BusAudioEngine();
    this.hud = new HUDController();
    this.calibrationModal = new CalibrationModal(this.input);

    this.session = null;
    this.rafId = null;
    this.ichizawaObstaclesData = null;

    this._initStartMenu();
    this._bindGlobalControls();
    this._loadRouteData();
    this._preloadIchizawaObstacles();
    this._initVersionBadge();
    this._initPWA();
  }

  async _preloadIchizawaObstacles() {
    try {
      const res = await fetch('./data/ichizawa_obstacles.json');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data?.obstacles)) {
        this.ichizawaObstaclesData = data.obstacles;
      }
    } catch {
      // オフラインや未生成時は DEFAULT_ICHIZAWA_OBSTACLES へフォールバック
    }
  }

  _initVersionBadge() {
    const el = document.getElementById('app-version-badge');
    if (!el) return;
    if (typeof __APP_VERSION__ !== 'undefined') {
      el.textContent = __APP_VERSION__;
      return;
    }
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    el.textContent =
      `v${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}-` +
      `${pad(now.getHours())}${pad(now.getMinutes())}`;
  }

  _initPWA() {
    const badge = document.getElementById('sw-status-badge');
    registerServiceWorker((info) => {
      if (!badge) return;
      badge.textContent = info.text;
      badge.dataset.state = info.state;
    });
  }

  async _loadRouteData(routeId = this.selectedRouteId) {
    const infoEl = document.getElementById('route-load-status');
    const startBtn = document.getElementById('btn-start-sim');
    const entry = getRouteById(routeId);

    this._syncRouteLabels(entry);
    if (startBtn) startBtn.disabled = true;

    try {
      let cached = this.routeCache.get(entry.id);
      if (!cached) {
        if (infoEl) infoEl.textContent = `${entry.routeNo}系統 路線データ読込中...`;
        if (entry.outbound.file === entry.inbound.file) {
          const res = await fetch(entry.outbound.file);
          if (!res.ok) throw new Error(`Route HTTP ${res.status}`);
          const loopData = await res.json();
          cached = { outboundData: loopData, inboundData: loopData };
        } else {
          const [outRes, inRes] = await Promise.all([
            fetch(entry.outbound.file),
            fetch(entry.inbound.file),
          ]);
          if (!outRes.ok) throw new Error(`Outbound HTTP ${outRes.status}`);
          if (!inRes.ok) throw new Error(`Inbound HTTP ${inRes.status}`);
          const [outboundData, inboundData] = await Promise.all([outRes.json(), inRes.json()]);
          cached = { outboundData, inboundData };
        }
        this.routeCache.set(entry.id, cached);
      }

      if (this.selectedRouteId !== entry.id) return;
      this.outboundRouteData = cached.outboundData;
      this.inboundRouteData = cached.inboundData;
      const m = this.outboundRouteData.meta;
      const mIn = this.inboundRouteData.meta;
      if (infoEl) {
        infoEl.textContent = entry.isLoop
          ? `${entry.routeNo}データ読込完了: 循環${(m.totalLength / 1000).toFixed(2)}km (${this.outboundRouteData.stops.length}停) / 建物${m.buildingCount}棟`
          : `${entry.routeNo}データ読込完了: 往路${(m.totalLength / 1000).toFixed(2)}km (${this.outboundRouteData.stops.length}停) / 復路${(mIn.totalLength / 1000).toFixed(2)}km (${this.inboundRouteData.stops.length}停) / 建物${m.buildingCount}棟`;
      }
      if (startBtn) startBtn.disabled = false;
    } catch (err) {
      if (infoEl) infoEl.textContent = `路線データ読込エラー: ${err.message}`;
    }
  }

  _syncRouteLabels(entry) {
    const outTitle = document.getElementById('dir-out-title');
    const outSub = document.getElementById('dir-out-sub');
    const inTitle = document.getElementById('dir-in-title');
    const inSub = document.getElementById('dir-in-sub');
    if (outTitle) outTitle.textContent = entry.outbound.dirTitle;
    if (outSub) outSub.textContent = entry.outbound.dirSub;
    if (inTitle) inTitle.textContent = entry.inbound.dirTitle;
    if (inSub) inSub.textContent = entry.inbound.dirSub;
    const outBtn = document.querySelector('[data-dir="outbound"]');
    const inBtn = document.querySelector('[data-dir="inbound"]');
    if (entry.isLoop) {
      inBtn?.classList.add('hidden');
      this.selectedDirection = 'outbound';
      outBtn?.classList.add('selected');
      inBtn?.classList.remove('selected');
    } else {
      inBtn?.classList.remove('hidden');
    }
  }

  _initStartMenu() {
    // 系統選択
    const routeSel = document.getElementById('route-select');
    if (routeSel) {
      routeSel.value = this.selectedRouteId;
      routeSel.addEventListener('change', (e) => {
        this.selectedRouteId = e.target.value;
        this._loadRouteData(this.selectedRouteId);
      });
    }

    // 方向選択
    document.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedDirection = btn.dataset.dir;
        document.querySelectorAll('[data-dir]').forEach((b) => b.classList.toggle('selected', b === btn));
      });
    });

    // 車種選択
    document.querySelectorAll('[data-bus]').forEach((card) => {
      card.addEventListener('click', () => {
        this.selectedBusId = card.dataset.bus;
        document.querySelectorAll('[data-bus]').forEach((c) => c.classList.toggle('selected', c === card));
      });
    });

    // 画質選択
    const qSel = document.getElementById('quality-select');
    if (qSel) {
      qSel.addEventListener('change', (e) => {
        this.selectedQuality = e.target.value;
      });
    }

    // ミラー30fps間引きオプション
    const mirrorHalfChk = document.getElementById('mirror-half-rate');
    if (mirrorHalfChk) {
      mirrorHalfChk.checked = this.mirrorHalfRate;
      mirrorHalfChk.addEventListener('change', (e) => {
        this.mirrorHalfRate = Boolean(e.target.checked);
      });
    }

    document.getElementById('btn-start-sim')?.addEventListener('click', () => this.startSimulation());
    const passStartRow = document.getElementById('passing-start-row');
    document.querySelectorAll('[data-pass-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedPassingDirection = btn.dataset.passDir;
        document.querySelectorAll('[data-pass-dir]').forEach((b) => b.classList.toggle('selected', b === btn));
        passStartRow?.classList.toggle('dimmed', this.selectedPassingDirection !== 'outbound');
      });
    });
    document.querySelectorAll('[data-pass-start]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedPassingStart = btn.dataset.passStart;
        document.querySelectorAll('[data-pass-start]').forEach((b) => b.classList.toggle('selected', b === btn));
      });
    });
    document.getElementById('btn-start-passing-mode')?.addEventListener('click', () =>
      this.startSimulation({
        mode: 'passing',
        direction: this.selectedPassingDirection,
        startPoint: this.selectedPassingStart,
      })
    );
    document.getElementById('btn-start-depot-mode')?.addEventListener('click', () =>
      this.startSimulation({
        mode: 'depot_parking',
      })
    );
    document.getElementById('btn-menu-cal')?.addEventListener('click', () => this.calibrationModal.open());
    document.getElementById('btn-result-menu')?.addEventListener('click', () => {
      document.getElementById('result-modal')?.classList.add('hidden');
      this.stopSimulation();
    });
  }

  _bindGlobalControls() {
    const toggleFullscreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch {
        // ignore fullscreen rejection
      }
    };
    document.getElementById('btn-menu-fullscreen')?.addEventListener('click', toggleFullscreen);
    document.getElementById('btn-hud-fullscreen')?.addEventListener('click', toggleFullscreen);

    this.input.onFirstUserGesture = () => {
      this.audio.resume();
    };
  }

  _resolveQuality() {
    if (this.selectedQuality !== 'auto') return this.selectedQuality;
    const isAndroidOrHandheld = /Android|Retroid|Mobile/i.test(navigator.userAgent);
    return isAndroidOrHandheld ? 'low' : 'standard';
  }

  startSimulation(options = {}) {
    const isPassingMode = options.mode === 'passing';
    const isDepotMode = options.mode === 'depot_parking';
    const simDir = isPassingMode ? options.direction || this.selectedPassingDirection || 'outbound' : this.selectedDirection;
    let routeEntry;
    let routeData;
    let oppRouteData = null;
    let allPolylines = [];

    if (isDepotMode) {
      routeEntry = {
        id: 'yokohama_depot_parking',
        routeNo: '横浜車庫',
        title: '相鉄バス 横浜営業所 車庫入れ',
        outbound: { destText: '回送', viaBadge: '', sub: 'Yokohama Depot' },
        inbound: { destText: '横浜車庫', viaBadge: '', sub: 'Yokohama Depot' },
      };
      routeData = null;
    } else if (isPassingMode) {
      const ichizawa = createIchizawaVerificationRoutes();
      routeEntry = ichizawa.entry;
      routeData = ichizawa[simDir];
      oppRouteData = ichizawa[simDir === 'outbound' ? 'inbound' : 'outbound'];
      allPolylines = [ichizawa.outbound.waypoints, ichizawa.inbound.waypoints];
    } else {
      routeEntry = getRouteById(this.selectedRouteId);
      const effectiveDir = routeEntry.isLoop ? 'outbound' : simDir;
      routeData = effectiveDir === 'inbound' ? this.inboundRouteData : this.outboundRouteData;
      if (!routeData) return;
      allPolylines = routeEntry.isLoop
        ? [routeData?.waypoints || []].filter((arr) => arr.length >= 2)
        : [
            this.outboundRouteData?.waypoints || [],
            this.inboundRouteData?.waypoints || [],
          ].filter((arr) => arr.length >= 2);
    }

    this.stopSimulation();

    const quality = this._resolveQuality();
    const spec = BUS_SPECS[this.selectedBusId] || BUS_SPECS.erga;
    const routeLoader = isDepotMode ? new DepotYardRoute() : new RouteLoader(routeData, simDir);
    const oppRouteLoader = oppRouteData ? new RouteLoader(oppRouteData, simDir === 'outbound' ? 'inbound' : 'outbound') : null;

    const startPoints = routeData?.meta?.startPoints || {};
    let passingStartPoint =
      simDir === 'outbound' ? options.startPoint || this.selectedPassingStart || 'after_turn' : 'default';
    const resolvePassingStartS = () => {
      if (!isPassingMode) return null;
      if (Number.isFinite(startPoints[passingStartPoint])) return startPoints[passingStartPoint];
      if (Number.isFinite(startPoints.after_turn)) return startPoints.after_turn;
      return Number.isFinite(startPoints.default) ? startPoints.default : null;
    };
    let passingStartS = resolvePassingStartS();

    const hideDoors = isPassingMode || isDepotMode;
    const isCompactViewport = () =>
      typeof window !== 'undefined' && (window.innerWidth <= 960 || window.innerHeight <= 600);
    let verifyPanelCollapsed = isCompactViewport();
    document.activeElement?.blur?.();
    document.getElementById('start-screen')?.classList.add('hidden');
    document.getElementById('hud-root')?.classList.remove('hidden');
    document.querySelector('.next-stop-box')?.classList.toggle('compact-verify-mode', isPassingMode || isDepotMode);
    document.getElementById('passing-measure-hud')?.classList.toggle('hidden', !isPassingMode);
    document.getElementById('passing-panel')?.classList.toggle('hidden', !isPassingMode || verifyPanelCollapsed);
    document.getElementById('btn-pass-expand')?.classList.toggle('hidden', !isPassingMode || !verifyPanelCollapsed);
    document.getElementById('depot-measure-hud')?.classList.toggle('hidden', !isDepotMode);
    document.getElementById('depot-panel')?.classList.toggle('hidden', !isDepotMode || verifyPanelCollapsed);
    document.getElementById('btn-depot-expand')?.classList.toggle('hidden', !isDepotMode || !verifyPanelCollapsed);
    document.getElementById('btn-sw-front-door')?.classList.toggle('hidden', hideDoors);
    document.getElementById('btn-sw-mid-door')?.classList.toggle('hidden', hideDoors);

    const canvas = document.getElementById('sim-canvas');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: quality !== 'low',
      powerPreference: 'high-performance',
    });
    const maxDpr = quality === 'low' ? 1.0 : quality === 'standard' ? 1.35 : 2.0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = quality !== 'low';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const world = isDepotMode ? null : new WorldBuilder(scene, routeLoader, quality, allPolylines);
    world?.build();

    const stopObjects = isDepotMode
      ? null
      : new BusStopObjects(scene, routeLoader, world.roadMask, world.filteredSideRoads, {
          disablePassengers: isPassingMode,
        });
    const busModel = buildBusModel(spec);
    scene.add(busModel.root);

    const physics = new BusPhysics(spec, routeLoader);
    if (isPassingMode && Number.isFinite(passingStartS)) {
      physics.resetToS(passingStartS);
    }

    let depotAreaFilter = this.selectedDepotArea || 'all';
    const depotManager = isDepotMode
      ? new YokohamaDepotManager(scene, spec, routeLoader, quality, { areaFilter: depotAreaFilter })
      : null;
    if (depotManager) {
      depotManager.resetEgoToSpawn(physics);
    }

    world?.update(0, physics);
    const mirrorFrameSkip = this.mirrorHalfRate || quality === 'low' ? 2 : 1;
    const cameraCtrl = new CameraController(renderer, scene, busModel, spec, quality, {
      mirrorFrameSkip,
      initialTopDown: isPassingMode || isDepotMode,
      orthoHeightM: isDepotMode ? 36.0 : 32.0,
      orthoPitchDeg: isDepotMode ? 84.0 : 80.0,
      orthoZoom: isDepotMode ? 24.0 : 15.0,
    });

    const passingManager =
      isPassingMode && oppRouteLoader
        ? new PassingVerificationManager(scene, spec, routeLoader, oppRouteLoader, routeEntry, {
            obstaclesData: this.ichizawaObstaclesData,
            baseOutboundRoute: simDir === 'outbound' ? routeLoader : oppRouteLoader,
            startS: passingStartS,
          })
        : null;

    this.audio.init(spec);
    this.audio.resume();
    physics.onAirBrakeRelease = () => this.audio.playAirBrakeRelease();
    physics.onShiftShock = () => this.audio.playShiftShock();

    const destOptions = getDestinationOptionsForRoute(routeEntry);

    const stopManager = new BusStopManager(routeLoader, this.audio, stopObjects, {
      disableStopActions: isPassingMode || isDepotMode,
    });
    stopManager.onEvaluation = (rec) => this.hud.showEvaluation(rec);
    stopManager.onStopPassed = ({ stop, penalty }) => {
      this.hud.showSignalBanner(
        'red',
        `🚨 バス停通過！（${stop.name}バス停を通過しました -${penalty}pt）`,
        3000
      );
    };
    stopManager.onRouteComplete = (summary) =>
      this.hud.showRouteResult({
        ...summary,
        routeTitle: routeEntry.title,
      });

    this.hud.hideSignalBanner();
    const signalManager = isDepotMode
      ? { update() {}, resetTracking() {}, trafficLights: [] }
      : new TrafficSignalManager(world.trafficLights, this.audio);
    signalManager.onRedViolation = ({ penalty }) => {
      stopManager.recordRedLightViolation(penalty);
      this.hud.showSignalBanner('red', '🚨 信号無視！運行評価大幅減点（-500pt）', 3000);
    };
    signalManager.onYellowCaution = () => {
      stopManager.recordYellowLightCaution();
      this.hud.showSignalBanner('yellow', '⚠ 黄色信号進入（注意）', 2500);
    };

    // 初期方向幕を路線系統・方向に合わせて設定（車庫入れモードは「回送」）
    let destIndex = isDepotMode ? 2 : simDir === 'outbound' ? 0 : 1;
    busModel.destSign.update(destOptions[destIndex]);
    stopManager.setNonServiceMode(Boolean(destOptions[destIndex]?.isNonService));

    const winkerState = {
      left: false,
      right: false,
      hazard: false,
      headlights: true,
      braking: false,
      handbrake: false,
      boardingActive: false,
    };

    const updateFareBoard = (status) => {
      if (isDepotMode) {
        busModel.fareDisplay.update({
          stopName: `横浜営業所 車庫入れ（${depotManager?.layout?.targetStallId || '--'}）`,
          nextStopName: '',
          stopRequest: false,
          isVerification: true,
        });
        return;
      }
      if (isPassingMode) {
        busModel.fareDisplay.update({
          stopName: '市沢町 ⇔ 環2市沢下町',
          nextStopName: '',
          stopRequest: false,
          isVerification: true,
        });
        return;
      }

      const target = stopManager.getCurrentTargetStop();
      const bs = stopManager.boardingState;
      const isOrigin = bs === 'origin_ready' || bs === 'origin_boarding' || bs === 'origin_completed';
      const isDocked = bs === 'stopped_ready' || bs === 'boarding' || bs === 'completed_stop';
      const stops = routeLoader.stops || [];
      let currentName = stops[0]?.name || '横浜駅西口';
      let nextName = target?.name || '終点';

      if (isOrigin) {
        currentName = stops[0]?.name || currentName;
        nextName = target?.name || '次停留所';
      } else if (isDocked && target) {
        currentName = target.name;
        nextName = target.isTerminal ? '終点' : (stops[target.index + 1]?.name || '終点');
      } else if (target) {
        currentName = stops[Math.max(0, target.index - 1)]?.name || currentName;
        nextName = target.name;
      }

      const routeLabel = routeEntry?.routeNo ? `相鉄バス  ${routeEntry.routeNo}系統` : '相鉄バス';
      busModel.fareDisplay.update({
        stopName: currentName,
        nextStopName: nextName,
        stopRequest: Boolean(status?.stopRequestActive),
        routeLabel,
      });
    };
    let autoSwitchedDest = false;
    stopManager.onStateChange = () => {
      const autoSwitchIdx = routeEntry?.autoSwitchDestAfterStopIndex;
      if (
        !isPassingMode &&
        Number.isInteger(autoSwitchIdx) &&
        !autoSwitchedDest &&
        destIndex === 0 &&
        stopManager.nextStopIdx > autoSwitchIdx
      ) {
        autoSwitchedDest = true;
        destIndex = 1;
        busModel.destSign.update(destOptions[destIndex]);
        stopManager.setNonServiceMode(Boolean(destOptions[destIndex]?.isNonService));
        const switchedLabel = `${destOptions[destIndex].routeNo} ${destOptions[destIndex].text}`;
        this.hud.showSignalBanner('info', `🔄 方向幕自動切替：${switchedLabel}（星川ランプ折り返し）`, 3500);
      }
      updateFareBoard({ stopRequestActive: stopManager.stopRequestActive });
    };
    updateFareBoard({ stopRequestActive: false });

    const stepper = new FixedTimestepRunner(FIXED_DT, MAX_FRAME_DT);
    const clearanceTracker = new ClearanceTracker(spec, routeLoader, { isPassingMode });
    let lastStopStatus = stopManager.update(0, physics, winkerState);
    let simPaused = false;

    const elMirrorLeft = document.getElementById('hud-mirror-left');
    const elMirrorRight = document.getElementById('hud-mirror-right');
    const elBackMonitor = document.getElementById('hud-back-monitor');
    const elProximityAlert = document.getElementById('hud-proximity-alert');
    const elProximityCm = document.getElementById('hud-proximity-cm');
    const elProximityDetail = document.getElementById('hud-proximity-detail');
    const elClearanceModal = document.getElementById('clearance-result-modal');
    const elClearanceBody = document.getElementById('clearance-result-body');
    const elClearanceCloseBtn = document.getElementById('btn-clearance-close');
    const elClearanceRetryBtn = document.getElementById('btn-clearance-retry');

    const hideClearanceResultModal = () => {
      elClearanceModal?.classList.add('hidden');
    };
    const showClearanceResultModal = () => {
      const sum = clearanceTracker.getSummary();
      clearanceTracker.markResultShown();
      if (elClearanceBody) {
        const minText = sum.minClearanceCm !== null ? `${sum.minClearanceCm} cm` : '-- cm';
        const minCls = sum.minClearanceCm !== null && sum.minClearanceCm < 30 ? 'danger' : '';
        const cntCls = sum.contactCount > 0 ? 'danger' : '';
        const targetsText = sum.contactTargets.length > 0 ? `接触対象: ${sum.contactTargets.join('・')}` : '接触なし（クリア走行）';
        elClearanceBody.innerHTML = `
          <div class="cr-grid">
            <div class="cr-item">
              <span>最小クリアランス</span>
              <strong class="${minCls}">${minText}</strong>
              <small>${sum.targetLabel}（${sum.busPartLabel}）</small>
            </div>
            <div class="cr-item">
              <span>接触回数</span>
              <strong class="${cntCls}">${sum.contactCount} 回</strong>
              <small>${targetsText}</small>
            </div>
          </div>
        `;
      }
      elClearanceModal?.classList.remove('hidden');
    };
    const performPassingReset = () => {
      simPaused = false;
      stepper.reset();
      clearanceTracker.reset();
      hideClearanceResultModal();
      passingManager?.reset(physics);
      signalManager.resetTracking();
      cameraCtrl.resetToOverhead();
      syncPassingPanelState();
    };

    const elPassCurbCm = document.getElementById('pass-curb-cm');
    const elPassTireStatus = document.getElementById('pass-tire-status');
    const elPassOncomingCm = document.getElementById('pass-oncoming-cm');
    const elPassOncomingKind = document.getElementById('pass-oncoming-kind');
    const elPassObstacleCm = document.getElementById('pass-obstacle-cm');
    const elPassObstacleStatus = document.getElementById('pass-obstacle-status');
    const elPassRoadW = document.getElementById('pass-road-width');
    const elPassAiStatus = document.getElementById('pass-ai-status');
    const elPassTopdownBtn = document.getElementById('btn-pass-topdown');
    const elPassFollowBtn = document.getElementById('btn-pass-follow');
    const elPassOverlayBtn = document.getElementById('btn-pass-overlay');
    const elPassPauseBtn = document.getElementById('btn-pass-pause');
    const elPassSweepMetrics = document.getElementById('pass-sweep-metrics');
    const elPassStaticRow = document.getElementById('pass-static-row');
    const elPassStaticSlider = document.getElementById('pass-static-slider');
    const elPassStaticVal = document.getElementById('pass-static-val');
    const elPassMirrorLeftSlider = document.getElementById('pass-mirror-left-slider');
    const elPassMirrorLeftVal = document.getElementById('pass-mirror-left-val');
    const elPassMirrorRightSlider = document.getElementById('pass-mirror-right-slider');
    const elPassMirrorRightVal = document.getElementById('pass-mirror-right-val');
    const elPassObstaclesBtn = document.getElementById('btn-pass-obstacles');
    const elPassPoleEditor = document.getElementById('pass-pole-editor');
    const elPassPoleSelect = document.getElementById('pass-pole-select');
    const elPassPoleOffsetSlider = document.getElementById('pass-pole-offset-slider');
    const elPassPoleOffsetVal = document.getElementById('pass-pole-offset-val');
    const elPassPoleSSlider = document.getElementById('pass-pole-s-slider');
    const elPassPoleSVal = document.getElementById('pass-pole-s-val');
    const elPassStartRow = document.getElementById('pass-start-panel-row');

    const elDepotModal = document.getElementById('depot-result-modal');
    const elDepotBody = document.getElementById('depot-result-body');
    const hideDepotResultModal = () => {
      elDepotModal?.classList.add('hidden');
    };
    const showDepotResultModal = (sum) => {
      if (!sum || !elDepotModal || !elDepotBody) return;
      const targetNote = sum.isDesignatedTarget
        ? `指定枠 ${sum.matchedStallId} へ入庫完了`
        : `空き枠 ${sum.matchedStallId} へ入庫（指定枠: ${sum.targetStallId}）`;
      const minCmText = sum.minClearanceCm >= 999 ? '-- cm' : `${sum.minClearanceCm} cm`;
      const minCls = sum.minClearanceCm < 30 ? 'danger' : '';
      const cntCls = sum.contactCount > 0 ? 'danger' : '';
      const contactDetail =
        sum.contactCount > 0 ? `接触対象: ${sum.contactTargets.join('・')}` : '無接触（ノーミス）';
      elDepotBody.innerHTML = `
        <div class="cr-grid">
          <div class="cr-item">
            <span>入庫判定</span>
            <strong>${sum.matchedStallId}</strong>
            <small>${targetNote}（誤差 ${sum.angleErrDeg.toFixed(1)}°）</small>
          </div>
          <div class="cr-item">
            <span>所要時間 / 切り返し</span>
            <strong>${sum.elapsedSec.toFixed(1)} 秒</strong>
            <small>切り返し ${sum.reversalCount} 回（エリア: ${sum.areaLabel}）</small>
          </div>
          <div class="cr-item">
            <span>最小クリアランス</span>
            <strong class="${minCls}">${minCmText}</strong>
            <small>対象: ${sum.minClearanceTarget}</small>
          </div>
          <div class="cr-item">
            <span>接触回数</span>
            <strong class="${cntCls}">${sum.contactCount} 回</strong>
            <small>${contactDetail}</small>
          </div>
        </div>
      `;
      elDepotModal.classList.remove('hidden');
    };
    if (depotManager) {
      depotManager.onComplete = (sum) => {
        this.hud.showSignalBanner('info', `🎉 横浜営業所 車庫入れ完了（${sum.matchedStallId} / ${sum.elapsedSec.toFixed(1)}秒）！`, 4000);
        showDepotResultModal(sum);
      };
    }

    const elDepotAdjCm = document.getElementById('depot-adj-cm');
    const elDepotAdjSub = document.getElementById('depot-adj-sub');
    const elDepotBackCm = document.getElementById('depot-back-cm');
    const elDepotBackSub = document.getElementById('depot-back-sub');
    const elDepotObsCm = document.getElementById('depot-obs-cm');
    const elDepotObsSub = document.getElementById('depot-obs-sub');
    const elDepotTargetLbl = document.getElementById('depot-target-label');
    const elDepotStatusSub = document.getElementById('depot-status-sub');
    const elDepotPauseBtn = document.getElementById('btn-depot-pause');
    const elDepotTopdownBtn = document.getElementById('btn-depot-topdown');
    const elDepotFollowBtn = document.getElementById('btn-depot-follow');
    const elDepotOverlayBtn = document.getElementById('btn-depot-overlay');
    const elDepotSweepMetrics = document.getElementById('depot-sweep-metrics');

    const togglePassingPause = () => {
      if (!isPassingMode && !isDepotMode) return;
      simPaused = !simPaused;
      stepper.reset();
      if (simPaused) {
        this.hud.showSignalBanner('info', '⏸ 一時停止中（俯瞰切替 [T]・ズーム・カメラ移動可）', 2200);
      } else {
        this.hud.showSignalBanner('info', '▶ 運行再開', 1200);
      }
      syncPassingPanelState();
    };

    const actionHandlers = {
      winkerLeft: () => {
        winkerState.left = !winkerState.left;
        if (winkerState.left) winkerState.right = false;
      },
      winkerRight: () => {
        winkerState.right = !winkerState.right;
        if (winkerState.right) winkerState.left = false;
      },
      hazard: () => {
        winkerState.hazard = !winkerState.hazard;
      },
      frontDoor: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.toggleFrontDoor()) {
          this.audio.playDoorOperation(physics.frontDoorTarget);
        }
      },
      frontDoorOpen: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.setFrontDoor(true)) {
          this.audio.playDoorOperation(true);
        }
      },
      frontDoorClose: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.setFrontDoor(false)) {
          this.audio.playDoorOperation(false);
        }
      },
      midDoor: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.toggleMidDoor()) {
          this.audio.playDoorOperation(physics.midDoorTarget);
        }
      },
      midDoorOpen: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.setMidDoor(true)) {
          this.audio.playDoorOperation(true);
        }
      },
      midDoorClose: () => {
        if (isPassingMode || isDepotMode) return;
        if (physics.setMidDoor(false)) {
          this.audio.playDoorOperation(false);
        }
      },
      exhaustBrake: () => {
        physics.toggleExhaustBrake();
      },
      kneeling: () => {
        if (physics.toggleKneeling()) {
          this.audio.playKneelingSound(physics.kneelingTarget);
        }
      },
      camera: () => {
        cameraCtrl.toggleMode();
        syncPassingPanelState();
      },
      topDownCamera: () => {
        cameraCtrl.toggleTopDown();
        syncPassingPanelState();
      },
      destination: () => {
        destIndex = (destIndex + 1) % destOptions.length;
        busModel.destSign.update(destOptions[destIndex]);
        stopManager.setNonServiceMode(Boolean(destOptions[destIndex]?.isNonService));
        lastStopStatus = stopManager.update(0, physics, winkerState);
      },
      parkingBrake: () => {
        if (isPassingMode) {
          togglePassingPause();
        } else {
          physics.parkingBrake = !physics.parkingBrake;
        }
      },
      reverseGear: () => {
        physics.toggleReverse();
      },
      headlights: () => {
        winkerState.headlights = !winkerState.headlights;
      },
      mute: () => {
        const muted = this.audio.toggleMute();
        const btn = document.getElementById('btn-hud-mute');
        if (btn) btn.textContent = muted ? '🔇' : '🔊';
      },
      resetRoad: () => {
        stepper.reset();
        if (isDepotMode && depotManager) {
          hideDepotResultModal();
          depotManager.resetSameLayout(physics);
          cameraCtrl.resetToOverhead();
          syncPassingPanelState();
          this.hud.showSignalBanner('info', '↺ 進入ゲート前へ車両を戻しました', 1800);
          return;
        }
        physics.resetToNearestRoad();
        signalManager.resetTracking();
        if (passingManager) {
          passingManager.refreshMeasurement(physics);
        }
        this.hud.showSignalBanner('info', '↺ 現在位置の路面上に復帰しました', 1800);
      },
      openCalibration: () => {
        this.calibrationModal.open();
      },
      closeModal: () => {
        this.calibrationModal.close();
      },
      backToMenu: () => {
        this.stopSimulation();
      },
    };

    const syncPassingPanelState = () => {
      elPassTopdownBtn?.classList.toggle('active', cameraCtrl.topDownActive);
      elPassFollowBtn?.classList.toggle('active', cameraCtrl.orthoFollow);
      if (elPassFollowBtn) {
        elPassFollowBtn.textContent = cameraCtrl.orthoFollow ? '追従' : '固定';
      }
      elPassPauseBtn?.classList.toggle('active', simPaused);
      if (elPassPauseBtn) {
        elPassPauseBtn.textContent = simPaused ? '▶ 再開' : '⏸ 一時停止';
      }
      if (depotManager) {
        elDepotTopdownBtn?.classList.toggle('active', cameraCtrl.topDownActive);
        elDepotFollowBtn?.classList.toggle('active', cameraCtrl.orthoFollow);
        if (elDepotFollowBtn) {
          elDepotFollowBtn.textContent = cameraCtrl.orthoFollow ? '追従' : '固定';
        }
        elDepotPauseBtn?.classList.toggle('active', simPaused);
        if (elDepotPauseBtn) {
          elDepotPauseBtn.textContent = simPaused ? '▶ 再開' : '⏸ 一時停止';
        }
        elDepotOverlayBtn?.classList.toggle('active', depotManager.overlayVisible);
        document.querySelectorAll('[data-depot-area]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.depotArea === depotManager.areaFilter);
        });
        document.querySelectorAll('[data-depot-sweep-toggle]').forEach((btn) => {
          const k = btn.dataset.depotSweepToggle;
          btn.classList.toggle('active', Boolean(depotManager.sweepOverlay?.toggles?.[k]));
        });
      }
      if (passingManager) {
        elPassStartRow?.classList.toggle('hidden', !(isPassingMode && simDir === 'outbound'));
        document.querySelectorAll('[data-pass-panel-start]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.passPanelStart === passingStartPoint);
        });
        elPassOverlayBtn?.classList.toggle('active', passingManager.overlayVisible);
        const curMode = passingManager.controller.mode;
        document.querySelectorAll('[data-pass-mode]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.passMode === curMode);
        });
        document.querySelectorAll('[data-sweep-toggle]').forEach((btn) => {
          const k = btn.dataset.sweepToggle;
          btn.classList.toggle('active', Boolean(passingManager.sweepOverlay?.toggles?.[k]));
        });
        elPassStaticRow?.classList.toggle('dimmed', curMode !== 'static');
        if (elPassMirrorLeftSlider) {
          elPassMirrorLeftSlider.value = passingManager.mirrorConfig.leftProtrusion.toFixed(2);
        }
        if (elPassMirrorLeftVal) {
          elPassMirrorLeftVal.textContent = `+${passingManager.mirrorConfig.leftProtrusion.toFixed(2)}m`;
        }
        if (elPassMirrorRightSlider) {
          elPassMirrorRightSlider.value = passingManager.mirrorConfig.rightProtrusion.toFixed(2);
        }
        if (elPassMirrorRightVal) {
          elPassMirrorRightVal.textContent = `+${passingManager.mirrorConfig.rightProtrusion.toFixed(2)}m`;
        }
        if (elPassObstaclesBtn) {
          elPassObstaclesBtn.classList.toggle('active', passingManager.obstaclesEnabled);
          elPassObstaclesBtn.textContent = passingManager.obstaclesEnabled
            ? '🚧 電柱・標識: ON'
            : '🚧 電柱・標識: OFF';
        }
        elPassPoleEditor?.classList.toggle('dimmed', !passingManager.obstaclesEnabled);
        if (elPassPoleSelect) {
          const poles = passingManager.getPoles();
          if (elPassPoleSelect.options.length !== poles.length) {
            elPassPoleSelect.innerHTML = poles
              .map((p) => `<option value="${p.id}">${p.label}</option>`)
              .join('');
          }
          const selId = passingManager.obstacleManager?.selectedPoleId || poles[0]?.id;
          if (selId) elPassPoleSelect.value = selId;
          const activePole = poles.find((p) => p.id === selId);
          if (activePole) {
            const co = Number(activePole.curbOffsetM || 0);
            const so = Number(activePole.sOffsetM || 0);
            if (elPassPoleOffsetSlider) elPassPoleOffsetSlider.value = co.toFixed(2);
            if (elPassPoleOffsetVal) elPassPoleOffsetVal.textContent = `${co >= 0 ? '+' : ''}${co.toFixed(2)}m`;
            if (elPassPoleSSlider) elPassPoleSSlider.value = so.toFixed(1);
            if (elPassPoleSVal) elPassPoleSVal.textContent = `${so >= 0 ? '+' : ''}${so.toFixed(1)}m`;
          }
        }
      }
    };

    const passingAbort = new AbortController();
    const syncVerifyPanelCollapse = () => {
      if (isPassingMode) {
        document.getElementById('passing-panel')?.classList.toggle('hidden', verifyPanelCollapsed);
        document.getElementById('btn-pass-expand')?.classList.toggle('hidden', !verifyPanelCollapsed);
      }
      if (isDepotMode) {
        document.getElementById('depot-panel')?.classList.toggle('hidden', verifyPanelCollapsed);
        document.getElementById('btn-depot-expand')?.classList.toggle('hidden', !verifyPanelCollapsed);
      }
    };
    const collapseSig = { signal: passingAbort.signal };
    document.getElementById('btn-pass-collapse')?.addEventListener('click', () => {
      verifyPanelCollapsed = true;
      syncVerifyPanelCollapse();
    }, collapseSig);
    document.getElementById('btn-pass-expand')?.addEventListener('click', () => {
      verifyPanelCollapsed = false;
      syncVerifyPanelCollapse();
    }, collapseSig);
    document.getElementById('btn-depot-collapse')?.addEventListener('click', () => {
      verifyPanelCollapsed = true;
      syncVerifyPanelCollapse();
    }, collapseSig);
    document.getElementById('btn-depot-expand')?.addEventListener('click', () => {
      verifyPanelCollapsed = false;
      syncVerifyPanelCollapse();
    }, collapseSig);
    syncVerifyPanelCollapse();
    elClearanceCloseBtn?.addEventListener('click', () => hideClearanceResultModal(), { signal: passingAbort.signal });
    elClearanceRetryBtn?.addEventListener('click', () => performPassingReset(), { signal: passingAbort.signal });
    if (isDepotMode && depotManager) {
      const sig = { signal: passingAbort.signal };
      const performDepotReroll = (nextArea = depotManager.areaFilter) => {
        simPaused = false;
        stepper.reset();
        hideDepotResultModal();
        depotAreaFilter = nextArea;
        this.selectedDepotArea = nextArea;
        depotManager.reroll(nextArea, physics);
        cameraCtrl.resetToOverhead();
        updateFareBoard();
        syncPassingPanelState();
        this.hud.showSignalBanner(
          'info',
          `🎲 枠を再抽選しました：指定枠 ${depotManager.layout.targetStallId}（${depotManager.layout.targetStall.areaLabel}）`,
          2800
        );
      };
      const performDepotRetry = () => {
        simPaused = false;
        stepper.reset();
        hideDepotResultModal();
        depotManager.resetSameLayout(physics);
        cameraCtrl.resetToOverhead();
        syncPassingPanelState();
      };
      elDepotPauseBtn?.addEventListener('click', () => togglePassingPause(), sig);
      document.getElementById('btn-depot-reset')?.addEventListener('click', performDepotRetry, sig);
      document.getElementById('btn-depot-reroll')?.addEventListener('click', () => performDepotReroll(), sig);
      document.querySelectorAll('[data-depot-area]').forEach((btn) => {
        btn.addEventListener('click', () => performDepotReroll(btn.dataset.depotArea), sig);
      });
      elDepotTopdownBtn?.addEventListener('click', () => actionHandlers.topDownCamera(), sig);
      document.getElementById('btn-depot-zoom-in')?.addEventListener('click', () => cameraCtrl.adjustOrthoZoom(0.8), sig);
      document.getElementById('btn-depot-zoom-out')?.addEventListener('click', () => cameraCtrl.adjustOrthoZoom(1.25), sig);
      elDepotFollowBtn?.addEventListener(
        'click',
        () => {
          cameraCtrl.toggleOrthoFollow();
          syncPassingPanelState();
        },
        sig
      );
      elDepotOverlayBtn?.addEventListener(
        'click',
        () => {
          depotManager.setOverlayVisible(!depotManager.overlayVisible);
          syncPassingPanelState();
        },
        sig
      );
      document.querySelectorAll('[data-depot-sweep-toggle]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const key = btn.dataset.depotSweepToggle;
            const cur = Boolean(depotManager.sweepOverlay?.toggles?.[key]);
            depotManager.setSweepToggle(key, !cur);
            syncPassingPanelState();
          },
          sig
        );
      });
      document.getElementById('btn-depot-result-close')?.addEventListener('click', () => hideDepotResultModal(), sig);
      document.getElementById('btn-depot-result-retry')?.addEventListener('click', performDepotRetry, sig);
      document.getElementById('btn-depot-result-reroll')?.addEventListener('click', () => performDepotReroll(), sig);
    }
    if (isPassingMode && passingManager) {
      const sig = { signal: passingAbort.signal };
      elPassPauseBtn?.addEventListener('click', () => togglePassingPause(), sig);
      document.querySelectorAll('[data-pass-panel-start]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            if (simDir !== 'outbound') return;
            passingStartPoint = btn.dataset.passPanelStart;
            passingStartS = resolvePassingStartS();
            passingManager.setStartS(passingStartS);
            performPassingReset();
          },
          sig
        );
      });
      document.getElementById('btn-pass-reset')?.addEventListener(
        'click',
        () => {
          if (clearanceTracker.hasMoved && !clearanceTracker.resultShown) {
            simPaused = true;
            syncPassingPanelState();
            showClearanceResultModal();
            return;
          }
          performPassingReset();
        },
        sig
      );
      elPassTopdownBtn?.addEventListener('click', () => actionHandlers.topDownCamera(), sig);
      document.getElementById('btn-pass-zoom-in')?.addEventListener(
        'click',
        () => cameraCtrl.adjustOrthoZoom(0.8),
        sig
      );
      document.getElementById('btn-pass-zoom-out')?.addEventListener(
        'click',
        () => cameraCtrl.adjustOrthoZoom(1.25),
        sig
      );
      elPassFollowBtn?.addEventListener(
        'click',
        () => {
          cameraCtrl.toggleOrthoFollow();
          syncPassingPanelState();
        },
        sig
      );
      elPassOverlayBtn?.addEventListener(
        'click',
        () => {
          passingManager.setOverlayVisible(!passingManager.overlayVisible);
          syncPassingPanelState();
        },
        sig
      );
      document.querySelectorAll('[data-sweep-toggle]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            const key = btn.dataset.sweepToggle;
            const cur = Boolean(passingManager.sweepOverlay?.toggles?.[key]);
            passingManager.setSweepToggle(key, !cur);
            syncPassingPanelState();
          },
          sig
        );
      });
      document.querySelectorAll('[data-pass-mode]').forEach((btn) => {
        btn.addEventListener(
          'click',
          () => {
            passingManager.setMode(btn.dataset.passMode);
            passingManager.refreshMeasurement(physics);
            syncPassingPanelState();
          },
          sig
        );
      });
      elPassStaticSlider?.addEventListener(
        'input',
        (e) => {
          const pct = Number(e.target.value);
          if (elPassStaticVal) elPassStaticVal.textContent = `${pct}%`;
          if (passingManager.controller.mode !== 'static') {
            passingManager.setMode('static');
          }
          passingManager.setStaticProgress(pct);
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      elPassMirrorLeftSlider?.addEventListener(
        'input',
        (e) => {
          passingManager.setMirrorProtrusion('left', Number(e.target.value));
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      elPassMirrorRightSlider?.addEventListener(
        'input',
        (e) => {
          passingManager.setMirrorProtrusion('right', Number(e.target.value));
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      elPassObstaclesBtn?.addEventListener(
        'click',
        () => {
          passingManager.setObstaclesEnabled(!passingManager.obstaclesEnabled);
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      elPassPoleSelect?.addEventListener(
        'change',
        (e) => {
          passingManager.setSelectedPoleId(e.target.value);
          syncPassingPanelState();
        },
        sig
      );
      elPassPoleOffsetSlider?.addEventListener(
        'input',
        (e) => {
          const poleId = elPassPoleSelect?.value;
          if (!poleId) return;
          passingManager.updatePoleConfig(poleId, { curbOffsetM: Number(e.target.value) });
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      elPassPoleSSlider?.addEventListener(
        'input',
        (e) => {
          const poleId = elPassPoleSelect?.value;
          if (!poleId) return;
          passingManager.updatePoleConfig(poleId, { sOffsetM: Number(e.target.value) });
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      document.getElementById('btn-pass-pole-reset')?.addEventListener(
        'click',
        () => {
          passingManager.resetObstacleConfigs();
          passingManager.refreshMeasurement(physics);
          syncPassingPanelState();
        },
        sig
      );
      document.getElementById('btn-pass-pole-export')?.addEventListener(
        'click',
        async () => {
          const jsonText = passingManager.exportObstacleConfigJson();
          try {
            await navigator.clipboard?.writeText(jsonText);
            this.hud.showSignalBanner('info', '📋 電柱・障害物設定JSONをクリップボードにコピーしました', 2200);
          } catch {
            console.log(jsonText);
            this.hud.showSignalBanner('info', '電柱・障害物設定JSONをコンソールへ出力しました', 2200);
          }
        },
        sig
      );
    }

    document.getElementById('btn-sw-topdown')?.addEventListener(
      'click',
      () => actionHandlers.topDownCamera(),
      { signal: passingAbort.signal }
    );

    let isPanningOrtho = false;
    let lastPanX = 0;
    let lastPanY = 0;
    canvas.addEventListener(
      'wheel',
      (e) => {
        if (!cameraCtrl.topDownActive) return;
        e.preventDefault();
        cameraCtrl.adjustOrthoZoom(e.deltaY > 0 ? 1.12 : 0.89);
      },
      { passive: false, signal: passingAbort.signal }
    );
    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (!cameraCtrl.topDownActive) return;
        isPanningOrtho = true;
        lastPanX = e.clientX;
        lastPanY = e.clientY;
      },
      { signal: passingAbort.signal }
    );
    window.addEventListener(
      'pointermove',
      (e) => {
        if (!isPanningOrtho || !cameraCtrl.topDownActive) return;
        const dx = e.clientX - lastPanX;
        const dy = e.clientY - lastPanY;
        lastPanX = e.clientX;
        lastPanY = e.clientY;
        cameraCtrl.panOrtho(dx, dy, window.innerHeight);
        syncPassingPanelState();
      },
      { signal: passingAbort.signal }
    );
    window.addEventListener(
      'pointerup',
      () => {
        isPanningOrtho = false;
      },
      { signal: passingAbort.signal }
    );

    syncPassingPanelState();

    this.input.actions = actionHandlers;
    this.hud.bindSwitchHandlers(actionHandlers);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      cameraCtrl.onResize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let prevTime = performance.now();
    let elapsed = 0;
    let depotBeepCooldown = 0;

    const tick = (now) => {
      if (!this.session) return;
      const rawFrameDt = (now - prevTime) / 1000;
      prevTime = now;
      const frameDt = Math.min(MAX_FRAME_DT, Math.max(0, rawFrameDt));
      if (depotBeepCooldown > 0) depotBeepCooldown = Math.max(0, depotBeepCooldown - frameDt);

      const input = this.input.poll();

      // 物理・サスペンション・ゲーム進行は 60Hz 固定タイムステップで更新（一時停止P中は停止しつつ俯瞰カメラ操作のみ継続）
      let alpha = 1;
      if (!simPaused) {
        const res = stepper.advance(frameDt, (fixedDt) => {
          elapsed += fixedDt;
          physics.step(fixedDt, input);
          if (passingManager) {
            passingManager.update(fixedDt, physics);
          }
          if (depotManager) {
            depotManager.update(fixedDt, physics);
          }
          signalManager.update(physics, elapsed);
          lastStopStatus = stopManager.update(fixedDt, physics, winkerState);
          stopObjects?.update(fixedDt);
        });
        alpha = res.alpha;
      }

      const activeBrake = simPaused ? (Number(input.brake) || 0) : physics.effectiveBrake;
      winkerState.handbrake = Boolean(input.handbrake);
      winkerState.braking = activeBrake > 0.05 || Boolean(physics.parkingBrake) || winkerState.handbrake;

      const renderPose = simPaused ? physics : physics.getInterpolatedState(alpha);
      world?.update(elapsed, renderPose);

      const blinkOn = Math.floor(elapsed / 0.375) % 2 === 0;
      winkerState.boardingActive = Boolean(!isPassingMode && !isDepotMode && lastStopStatus?.boardingActive);
      busModel.updateVisuals(renderPose, winkerState, blinkOn);
      if (depotManager) {
        depotManager.updateVisuals(renderPose, cameraCtrl.topDownActive, elapsed);
        const sm = depotManager.getSweepMetrics();
        if (elDepotSweepMetrics) {
          elDepotSweepMetrics.textContent = sm?.active
            ? `内輪差 ${Math.round(sm.innerWheelDiffM * 100)}cm / 尻振り ${Math.round(sm.tailSwingM * 100)}cm`
            : '直進中（操舵で掃過帯表示）';
        }
        const dm = depotManager.lastMeasurement || depotManager.refreshMeasurement(physics);
        if (dm) {
          if (elDepotAdjCm) {
            elDepotAdjCm.textContent = dm.adjacentBus.distanceCm >= 999 ? '10m+' : `${dm.adjacentBus.distanceCm} cm`;
            elDepotAdjCm.className = `pm-value ${dm.adjacentBus.isCollision ? 'danger' : dm.adjacentBus.isDanger ? 'warn' : ''}`;
          }
          if (elDepotAdjSub) {
            elDepotAdjSub.textContent = dm.adjacentBus.partLabel || '車体/ミラー';
            elDepotAdjSub.className = `pm-sub ${dm.adjacentBus.isCollision ? 'danger' : dm.adjacentBus.isDanger ? 'warn' : ''}`;
          }
          if (elDepotBackCm) {
            elDepotBackCm.textContent = dm.backFence.distanceCm >= 999 ? '10m+' : `${dm.backFence.distanceCm} cm`;
            elDepotBackCm.className = `pm-value ${dm.backFence.isCollision ? 'danger' : dm.backFence.isDanger ? 'warn' : ''}`;
          }
          if (elDepotBackSub) {
            elDepotBackSub.textContent = dm.backFence.targetLabel || '背面フェンス';
            elDepotBackSub.className = `pm-sub ${dm.backFence.isCollision ? 'danger' : dm.backFence.isDanger ? 'warn' : ''}`;
          }
          if (elDepotObsCm) {
            elDepotObsCm.textContent = dm.otherObstacle.distanceCm >= 999 ? '10m+' : `${dm.otherObstacle.distanceCm} cm`;
            elDepotObsCm.className = `pm-value ${dm.otherObstacle.isCollision ? 'danger' : dm.otherObstacle.isDanger ? 'warn' : ''}`;
          }
          if (elDepotObsSub) {
            elDepotObsSub.textContent = dm.otherObstacle.targetLabel || '庁舎/駐車場/洗車機';
          }
          if (elDepotTargetLbl) {
            elDepotTargetLbl.textContent = `${depotManager.layout?.targetStallId || '--'} / ${depotManager.reversalCount}回`;
          }
          if (elDepotStatusSub) {
            const ang = depotManager.lastCompletion?.angleErrDeg;
            elDepotStatusSub.textContent = Number.isFinite(ang) && ang < 90
              ? `角度差 ${ang.toFixed(1)}° / 接触 ${depotManager.contactCount}回`
              : `接触 ${depotManager.contactCount}回 / ${depotManager.elapsedSec.toFixed(0)}秒`;
          }
        }
      }
      if (passingManager) {
        passingManager.updateVisuals(renderPose, blinkOn, cameraCtrl.topDownActive);
        const sm = passingManager.getSweepMetrics();
        if (elPassSweepMetrics) {
          elPassSweepMetrics.textContent = sm?.active
            ? `内輪差 ${Math.round(sm.innerWheelDiffM * 100)}cm / 尻振り ${Math.round(sm.tailSwingM * 100)}cm`
            : '直進中（操舵で掃過帯表示）';
        }
        const m = passingManager.lastMeasurement || passingManager.refreshMeasurement(physics);
        if (m) {
          if (elPassCurbCm) {
            elPassCurbCm.textContent = `${m.leftCurb.distanceCm} cm`;
            elPassCurbCm.className = `pm-value ${m.leftCurb.isMounted ? 'danger' : m.leftCurb.isContact ? 'warn' : ''}`;
          }
          if (elPassTireStatus) {
            elPassTireStatus.textContent = physics.tireCurbStatus?.anyMounted
              ? '⚠ 縁石乗り上げ！'
              : physics.tireCurbStatus?.anyContact
                ? '縁石接触注意'
                : 'タイヤ正常';
            elPassTireStatus.className = `pm-sub ${physics.tireCurbStatus?.anyMounted ? 'danger' : ''}`;
          }
          if (elPassOncomingCm) {
            elPassOncomingCm.textContent = `${m.oncoming.distanceCm} cm`;
            elPassOncomingCm.className = `pm-value ${m.oncoming.isCollision ? 'danger' : m.oncoming.isDanger ? 'warn' : ''}`;
          }
          if (elPassOncomingKind) {
            elPassOncomingKind.textContent = m.oncoming.isCollision
              ? '⚠ 対向接触！'
              : m.oncoming.closestKind === 'mirror'
                ? '最短: ミラー先端'
                : '最短: 車体側面';
            elPassOncomingKind.className = `pm-sub ${m.oncoming.isCollision ? 'danger' : ''}`;
          }
          if (elPassObstacleCm) {
            if (!m.obstacle?.enabled) {
              elPassObstacleCm.textContent = 'OFF';
              elPassObstacleCm.className = 'pm-value';
            } else {
              elPassObstacleCm.textContent = m.obstacle.distanceCm >= 999 ? '10m+' : `${m.obstacle.distanceCm} cm`;
              elPassObstacleCm.className = `pm-value ${m.obstacle.isCollision ? 'danger' : m.obstacle.isWarn ? 'warn' : ''}`;
            }
          }
          if (elPassObstacleStatus) {
            if (!m.obstacle?.enabled) {
              elPassObstacleStatus.textContent = '障害物判定OFF';
              elPassObstacleStatus.className = 'pm-sub';
            } else if (m.obstacle.isCollision) {
              elPassObstacleStatus.textContent = `🚨 ${m.obstacle.contactLabel}！`;
              elPassObstacleStatus.className = 'pm-sub danger';
            } else if (m.obstacle.isWarn) {
              elPassObstacleStatus.textContent = `⚠ 接近: ${m.obstacle.obstacleLabel}`;
              elPassObstacleStatus.className = 'pm-sub warn';
            } else {
              elPassObstacleStatus.textContent = m.obstacle.obstacleLabel || '電柱/標識/ミラー';
              elPassObstacleStatus.className = 'pm-sub';
            }
          }
          if (elPassRoadW) {
            elPassRoadW.textContent = `${(physics.roadSample.roadHalfWidth * 2).toFixed(2)} m`;
          }
          if (elPassAiStatus) {
            const ctrl = passingManager.controller;
            elPassAiStatus.textContent =
              ctrl.mode === 'limit'
                ? `理論限界(左${Math.round(ctrl.leftCurbClearanceM * 100)}cm)`
                : ctrl.mode === 'ai'
                  ? ctrl.aiWaiting
                    ? '通常AI: 左寄せ待機中'
                    : '通常AI: 40cm走行'
                  : `固定停止(${Math.round(ctrl.staticProgressPct)}%)`;
          }
        }
      }
      cameraCtrl.update(renderPose, frameDt > 0 ? frameDt : FIXED_DT);

      if (isDepotMode && depotManager) {
        const near = depotManager.lastMeasurement?.nearestAny;
        const showAlert = Boolean(near && near.distanceCm <= 100);
        const isDanger = Boolean(near && near.distanceCm < 30);
        if (elProximityAlert) {
          if (showAlert) {
            elProximityAlert.classList.remove('hidden');
            elProximityAlert.classList.toggle('danger', isDanger);
            if (elProximityCm) elProximityCm.textContent = `最接近：あと ${near.distanceCm} cm`;
            if (elProximityDetail) elProximityDetail.textContent = `${near.targetLabel}（${near.busPartLabel}）`;
          } else {
            elProximityAlert.classList.add('hidden');
            elProximityAlert.classList.remove('danger');
          }
        }
        if (isDanger && !simPaused && depotBeepCooldown <= 0) {
          this.audio.playProximityBeep(near.distanceCm);
          depotBeepCooldown = 0.45;
        }
      } else {
        const prox = clearanceTracker.update(
          simPaused ? 0 : (frameDt > 0 ? frameDt : FIXED_DT),
          physics,
          passingManager?.lastMeasurement || null
        );
        if (elProximityAlert) {
          if (prox.showAlert) {
            elProximityAlert.classList.remove('hidden');
            elProximityAlert.classList.toggle('danger', prox.isDanger);
            if (elProximityCm) {
              elProximityCm.textContent = `最接近：あと ${prox.distanceCm} cm`;
            }
            if (elProximityDetail) {
              elProximityDetail.textContent = `${prox.targetLabel}（${prox.busPartLabel}）`;
            }
          } else {
            elProximityAlert.classList.add('hidden');
            elProximityAlert.classList.remove('danger');
          }
        }
        if (prox.shouldBeep && !simPaused) {
          this.audio.playProximityBeep(prox.distanceCm);
        }
        if (prox.narrowJustCompleted && !clearanceTracker.resultShown) {
          showClearanceResultModal();
        }
      }

      if (frameDt > 0) {
        this.audio.update(frameDt, {
          rpm: physics.rpm,
          throttle: physics.smoothedThrottle,
          speedKmh: physics.speedKmh,
          winkerLeft: winkerState.left,
          winkerRight: winkerState.right,
          hazard: winkerState.hazard,
        });
      }

      const depotHudState = depotManager
        ? {
            targetStall: depotManager.layout?.targetStall,
            completed: depotManager.completed,
            matchedStallId: depotManager.lastCompletion?.matchedStall?.id || depotManager.layout?.targetStallId,
            inAnyEmptyStall: Boolean(depotManager.lastCompletion?.inAnyEmptyStall),
            reversalCount: depotManager.reversalCount,
            minimap: depotManager.getMinimapData(),
          }
        : null;

      this.hud.update(
        physics,
        lastStopStatus,
        winkerState,
        routeLoader,
        destOptions[destIndex],
        CAMERA_LABELS[cameraCtrl.getActiveModeKey()] || cameraCtrl.mode,
        depotHudState
      );

      const showHudMirrors = cameraCtrl.isHudMirrorsVisible();
      const showBackMonitor = cameraCtrl.isBackMonitorVisible(physics);
      elMirrorLeft?.classList.toggle('hidden', !showHudMirrors);
      elMirrorRight?.classList.toggle('hidden', !showHudMirrors);
      elBackMonitor?.classList.toggle('hidden', !showBackMonitor);

      renderer.render(scene, cameraCtrl.getActiveCamera());
      if (showHudMirrors) {
        const viewW = window.innerWidth;
        const viewH = window.innerHeight;
        let rects = null;
        if (elMirrorLeft && elMirrorRight) {
          const rL = elMirrorLeft.getBoundingClientRect();
          const rR = elMirrorRight.getBoundingClientRect();
          if (rL.width > 4 && rL.height > 4 && rR.width > 4 && rR.height > 4) {
            rects = {
              left: {
                x: Math.round(rL.left),
                y: Math.round(viewH - rL.bottom),
                width: Math.round(rL.width),
                height: Math.round(rL.height),
              },
              right: {
                x: Math.round(rR.left),
                y: Math.round(viewH - rR.bottom),
                width: Math.round(rR.width),
                height: Math.round(rR.height),
              },
            };
          }
        }
        cameraCtrl.renderHudMirrors(viewW, viewH, rects);
      }
      if (showBackMonitor) {
        const viewW = window.innerWidth;
        const viewH = window.innerHeight;
        let backRect = null;
        if (elBackMonitor) {
          const rB = elBackMonitor.getBoundingClientRect();
          if (rB.width > 4 && rB.height > 4) {
            backRect = {
              x: Math.round(rB.left),
              y: Math.round(viewH - rB.bottom),
              width: Math.round(rB.width),
              height: Math.round(rB.height),
            };
          }
        }
        cameraCtrl.renderBackMonitor(viewW, viewH, backRect, physics);
      }
      this.rafId = requestAnimationFrame(tick);
    };

    this.session = { renderer, cameraCtrl, passingManager, depotManager, passingAbort, onResize };
    this.rafId = requestAnimationFrame(tick);
  }

  stopSimulation() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.session) {
      window.removeEventListener('resize', this.session.onResize);
      this.session.passingAbort?.abort();
      this.session.passingManager?.dispose();
      this.session.depotManager?.dispose();
      this.session.cameraCtrl.dispose();
      this.session.renderer.dispose();
      this.session = null;
    }
    document.querySelector('.next-stop-box')?.classList.remove('compact-verify-mode');
    document.getElementById('passing-measure-hud')?.classList.add('hidden');
    document.getElementById('passing-panel')?.classList.add('hidden');
    document.getElementById('btn-pass-expand')?.classList.add('hidden');
    document.getElementById('depot-measure-hud')?.classList.add('hidden');
    document.getElementById('depot-panel')?.classList.add('hidden');
    document.getElementById('btn-depot-expand')?.classList.add('hidden');
    document.getElementById('depot-result-modal')?.classList.add('hidden');
    document.getElementById('hud-mirror-left')?.classList.add('hidden');
    document.getElementById('hud-mirror-right')?.classList.add('hidden');
    document.getElementById('hud-back-monitor')?.classList.add('hidden');
    document.getElementById('hud-proximity-alert')?.classList.add('hidden');
    document.getElementById('clearance-result-modal')?.classList.add('hidden');
    document.getElementById('btn-sw-front-door')?.classList.remove('hidden');
    document.getElementById('btn-sw-mid-door')?.classList.remove('hidden');
    this.hud.hideSignalBanner();
    document.getElementById('hud-root')?.classList.add('hidden');
    document.getElementById('start-screen')?.classList.remove('hidden');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new SotetsuBusSimApp();
});
