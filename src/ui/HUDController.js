import { formatDestDisplayText } from '../world/RouteCatalog.js';

export function selectNearbyMinimapIntersections(majorIntersections, busX, busZ, maxCount = 4) {
  if (!Array.isArray(majorIntersections) || majorIntersections.length === 0) return [];
  const ranked = [];
  for (const item of majorIntersections) {
    if (!item || !item.name || !Number.isFinite(item.x) || !Number.isFinite(item.z)) continue;
    ranked.push({
      ...item,
      distM: Math.hypot(item.x - busX, item.z - busZ),
    });
  }
  ranked.sort((a, b) => a.distM - b.distM);
  return ranked.slice(0, Math.max(1, maxCount));
}

export function formatStopBanner(stopStatus, totalStops) {
  if (!stopStatus?.targetStop) {
    return { text: '', distLabel: '' };
  }
  const st = stopStatus.targetStop;
  const distM = Math.max(0, Math.round(stopStatus.distToStop || 0));

  // 終点到着時：▶ 以降を非表示
  if (st.isTerminal && stopStatus.boardingState !== 'driving') {
    return {
      text: `${totalStops}/${totalStops} ${st.name}`,
      distLabel: '到着',
    };
  }

  // 始点滞在時：1/N 始点 ▶ 2/N 次停留所 (XXXm)
  if (stopStatus.atOrigin) {
    const originName = stopStatus.originStop?.name || '横浜駅西口';
    return {
      text: `1/${totalStops} ${originName} ▶ ${st.index + 1}/${totalStops} ${st.name} (${distM}m)`,
      distLabel: '始発',
    };
  }

  // 途中バス停停車中：i/N 現在 ▶ (i+1)/N 次 (XXXm)
  if (!st.isTerminal && stopStatus.boardingState !== 'driving') {
    const nextSt = stopStatus.nextAfterTarget;
    if (!nextSt) {
      return {
        text: `${st.index + 1}/${totalStops} ${st.name}`,
        distLabel: '停車中',
      };
    }
    const nextDistM = Math.max(0, Math.round(stopStatus.distToNextAfterTarget || 0));
    return {
      text: `${st.index + 1}/${totalStops} ${st.name} ▶ ${nextSt.index + 1}/${totalStops} ${nextSt.name} (${nextDistM}m)`,
      distLabel: '停車中',
    };
  }

  // 走行中（途中区間・終点接近中）：(i-1)/N 前 ▶ i/N 次 (XXXm)
  const prevSt = stopStatus.prevStop;
  const prevLabel = prevSt
    ? `${prevSt.index + 1}/${totalStops} ${prevSt.name}`
    : `1/${totalStops}`;
  return {
    text: `${prevLabel} ▶ ${st.index + 1}/${totalStops} ${st.name} (${distM}m)`,
    distLabel: '',
  };
}

export class HUDController {
  constructor() {
    this.elRouteBadge = document.getElementById('hud-route-badge');
    this.elNextStop = document.getElementById('hud-next-stop');
    this.elStopDist = document.getElementById('hud-stop-dist');
    this.elPassengers = document.getElementById('hud-passengers');
    this.elBoardingInfo = document.getElementById('hud-boarding-info');
    this.elStopReq = document.getElementById('hud-stop-request');
    this.elBoardingLamp = document.getElementById('hud-boarding-lamp');
    this.elKneelingLamp = document.getElementById('hud-kneeling-lamp');
    this.elProgressFill = document.getElementById('hud-progress-fill');
    this.elSpeed = document.getElementById('hud-speed');
    this.elGear = document.getElementById('hud-gear');
    this.elAir = document.getElementById('hud-air');
    this.elGrade = document.getElementById('hud-grade');
    this.elRoadName = document.getElementById('hud-road-name');
    this.elGuidance = document.getElementById('hud-guidance');
    this.elSignalBanner = document.getElementById('hud-signal-banner');
    this.elSafeScore = document.getElementById('hud-safe-score');
    this.elSpeedWarn = document.getElementById('hud-speed-warn');
    this.elEvalPopup = document.getElementById('hud-eval-popup');
    this.elMinimap = document.getElementById('hud-minimap');
    this.minimapCtx = this.elMinimap?.getContext('2d') || null;
    this._evalHideTimer = null;
    this._signalBannerTimer = null;
  }

  showSignalBanner(type, message, durationMs = 3000) {
    if (!this.elSignalBanner) return;
    this.elSignalBanner.textContent = message;
    this.elSignalBanner.className = `hud-signal-banner ${type}`;
    clearTimeout(this._signalBannerTimer);
    this._signalBannerTimer = setTimeout(() => {
      this.elSignalBanner?.classList.add('hidden');
    }, durationMs);
  }

  hideSignalBanner() {
    clearTimeout(this._signalBannerTimer);
    this.elSignalBanner?.classList.add('hidden');
  }

  bindSwitchHandlers(handlers) {
    this._handlers = handlers;
    if (this._switchesBound) return;
    this._switchesBound = true;
    const map = {
      'btn-sw-winker-l': 'winkerLeft',
      'btn-sw-hazard': 'hazard',
      'btn-sw-winker-r': 'winkerRight',
      'btn-sw-front-door': 'frontDoor',
      'btn-sw-mid-door': 'midDoor',
      'btn-sw-kneeling': 'kneeling',
      'btn-sw-exhaust': 'exhaustBrake',
      'btn-sw-dest': 'destination',
      'btn-sw-camera': 'camera',
      'btn-sw-parking': 'parkingBrake',
      'btn-sw-reverse': 'reverseGear',
      'btn-hud-mute': 'mute',
      'btn-hud-reset': 'resetRoad',
      'btn-sw-reset-road': 'resetRoad',
      'btn-hud-menu': 'backToMenu',
      'btn-hud-cal': 'openCalibration',
    };
    for (const [id, fnName] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (!el) continue;
      el.tabIndex = -1;
      el.addEventListener('click', () => {
        this._handlers?.[fnName]?.();
        el.blur?.();
      });
    }
  }

  update(physics, stopStatus, winkerState, routeLoader, destInfo, camLabel, depotState = null) {
    if (this.elSpeed) this.elSpeed.textContent = String(Math.round(Math.abs(physics.speedKmh)));
    if (this.elGear) this.elGear.textContent = physics.reverseMode ? 'R' : `D${physics.gear}`;
    if (this.elAir) this.elAir.textContent = `${Math.round(physics.airPressureKpa)} kPa`;
    if (this.elGrade) {
      const pct = (physics.roadGrade * 100).toFixed(1);
      this.elGrade.textContent = `勾配 ${Number(pct) > 0 ? '+' : ''}${pct}%`;
    }
    if (this.elRouteBadge && destInfo?.routeNo) {
      this.elRouteBadge.textContent = routeLoader?.isDepotYard ? '横浜車庫' : destInfo.routeNo;
    }
    if (this.elRoadName) {
      this.elRoadName.textContent = `${physics.roadSample?.roadName || '相鉄バス'} | ${camLabel} | 幕:${formatDestDisplayText(destInfo)}`;
    }
    if (this.elSpeedWarn) {
      const kmh = Math.abs(physics.speedKmh || 0);
      if (kmh >= 59.5) {
        this.elSpeedWarn.textContent = '速度注意 (60km/h制限)';
        this.elSpeedWarn.classList.remove('hidden');
        this.elSpeedWarn.classList.add('at-limit');
      } else if (kmh > 50.0) {
        this.elSpeedWarn.textContent = '速度注意';
        this.elSpeedWarn.classList.remove('hidden', 'at-limit');
      } else {
        this.elSpeedWarn.classList.add('hidden');
        this.elSpeedWarn.classList.remove('at-limit');
      }
    }
    if (this.elSafeScore && stopStatus?.safeDrivingScore !== undefined) {
      this.elSafeScore.textContent = `安全 ${stopStatus.safeDrivingScore}pt`;
      this.elSafeScore.classList.toggle('danger', (stopStatus.redLightViolations || 0) > 0);
    }

    if (routeLoader?.isDepotYard && depotState) {
      const ts = depotState.targetStall;
      if (this.elNextStop) {
        this.elNextStop.textContent = ts
          ? `横浜営業所 車庫入れ｜指定枠 ${ts.id}（${ts.areaLabel}）`
          : '横浜営業所 車庫入れ検証';
      }
      if (this.elStopDist) {
        this.elStopDist.textContent = depotState.completed ? '完了' : `切り返し ${depotState.reversalCount || 0}回`;
        this.elStopDist.style.display = '';
      }
      if (this.elPassengers) this.elPassengers.style.display = 'none';
      if (this.elStopReq) {
        this.elStopReq.classList.remove('active');
        this.elStopReq.style.display = 'none';
      }
      if (this.elBoardingLamp) {
        this.elBoardingLamp.classList.remove('active');
        this.elBoardingLamp.style.display = 'none';
      }
      if (this.elKneelingLamp) this.elKneelingLamp.classList.add('hidden');
      if (this.elBoardingInfo) this.elBoardingInfo.classList.add('hidden');
      if (this.elProgressFill) {
        this.elProgressFill.style.width = depotState.inAnyEmptyStall ? '100%' : '35%';
      }
      if (this.elGuidance) {
        if (depotState.completed) {
          this.elGuidance.textContent = `✅ 車庫入れ完了（${depotState.matchedStallId}）！リザルトを確認してください`;
          this.elGuidance.className = 'hud-guidance';
        } else if (depotState.inAnyEmptyStall) {
          this.elGuidance.textContent = '🟢 枠内収まりOK（誤差±3°以内）｜駐車ブレーキ[P]または完全停止で完了';
          this.elGuidance.className = 'hud-guidance';
        } else {
          this.elGuidance.textContent = `指定枠 ${ts?.id || '--'}（緑発光枠）へバック入庫｜Rギア[V]・真上俯瞰[T]・駐車[P]`;
          this.elGuidance.className = 'hud-guidance';
        }
      }
    } else if (stopStatus?.disabled) {
      if (this.elNextStop) {
        this.elNextStop.textContent =
          routeLoader.direction === 'inbound'
            ? '狭隘路離合検証（上り：環2市沢下町 → 市沢町）'
            : '狭隘路離合検証（下り：市沢町 → 環2市沢下町）';
      }
      if (this.elStopDist) {
        this.elStopDist.textContent = '';
        this.elStopDist.style.display = 'none';
      }
      if (this.elPassengers) {
        this.elPassengers.style.display = 'none';
      }
      if (this.elStopReq) {
        this.elStopReq.classList.remove('active');
        this.elStopReq.style.display = 'none';
      }
      if (this.elBoardingLamp) {
        this.elBoardingLamp.classList.remove('active');
        this.elBoardingLamp.style.display = 'none';
      }
      if (this.elKneelingLamp) {
        this.elKneelingLamp.classList.add('hidden');
      }
      if (this.elBoardingInfo) {
        this.elBoardingInfo.classList.add('hidden');
      }
      const prog = routeLoader.totalLength > 0 ? Math.max(0, Math.min(1, (physics.roadSample?.s || 0) / routeLoader.totalLength)) : 0;
      if (this.elProgressFill) this.elProgressFill.style.width = `${(prog * 100).toFixed(1)}%`;

      if (this.elGuidance) {
        if (physics.curbScraping) {
          this.elGuidance.textContent = '⚠ 左縁石接触注意！';
          this.elGuidance.className = 'hud-guidance warn';
        } else {
          this.elGuidance.textContent = '離合・走行クリアランス検証中（バス停乗降アクション無効）';
          this.elGuidance.className = 'hud-guidance';
        }
      }
    } else if (stopStatus?.targetStop) {
      const st = stopStatus.targetStop;
      const totalStops = routeLoader.stops.length;
      const banner = formatStopBanner(stopStatus, totalStops);

      if (this.elNextStop) {
        this.elNextStop.textContent = banner.text;
      }
      if (this.elStopDist) {
        this.elStopDist.textContent = banner.distLabel;
        this.elStopDist.style.display = banner.distLabel ? '' : 'none';
      }
      if (this.elPassengers) {
        this.elPassengers.style.display = '';
        this.elPassengers.textContent = `乗客: ${stopStatus.passengersOnBoard ?? 0}名`;
      }
      const kneelOn = Boolean(
        physics.kneelingTarget || (physics.kneelingAmount ?? 0) > 0.1 || stopStatus.kneelingActive
      );
      if (this.elBoardingInfo) {
        const bs = stopStatus.boardingState;
        const kneelSuffix = kneelOn ? '｜ニーリング作動中' : '';
        if (stopStatus.nonServiceMode) {
          this.elBoardingInfo.classList.add('hidden');
        } else if (bs === 'origin_ready' || bs === 'origin_boarding') {
          this.elBoardingInfo.textContent = `始発乗車待ち: ${stopStatus.boardingRemaining ?? 0}名（前扉[1]で乗車）${kneelSuffix}`;
          this.elBoardingInfo.classList.remove('hidden');
        } else if (bs === 'origin_completed') {
          this.elBoardingInfo.textContent = '始発乗車完了（扉を閉めて発進してください）';
          this.elBoardingInfo.classList.remove('hidden');
        } else if (bs === 'stopped_ready' || bs === 'boarding') {
          if (st.isTerminal) {
            this.elBoardingInfo.textContent = `終点降車予定: ${stopStatus.alightingRemaining ?? 0}名（中扉[2]で全員降車）${kneelSuffix}`;
          } else {
            this.elBoardingInfo.textContent = `降車予定: ${stopStatus.alightingRemaining ?? 0}名 / 乗車待ち: ${stopStatus.boardingRemaining ?? 0}名${kneelSuffix}`;
          }
          this.elBoardingInfo.classList.remove('hidden');
        } else if (bs === 'completed_stop') {
          this.elBoardingInfo.textContent = st.isTerminal
            ? '全員降車完了（扉を閉めて運行終了）'
            : '乗降完了（扉を閉めて発進）';
          this.elBoardingInfo.classList.remove('hidden');
        } else {
          this.elBoardingInfo.classList.add('hidden');
        }
      }
      if (this.elStopReq) {
        this.elStopReq.style.display = '';
        this.elStopReq.classList.toggle('active', Boolean(stopStatus.stopRequestActive));
      }
      if (this.elBoardingLamp) {
        if (stopStatus.nonServiceMode) {
          this.elBoardingLamp.classList.remove('active');
          this.elBoardingLamp.style.display = 'none';
        } else {
          this.elBoardingLamp.style.display = '';
          this.elBoardingLamp.classList.toggle('active', Boolean(stopStatus.boardingActive));
        }
      }
      if (this.elKneelingLamp) {
        this.elKneelingLamp.classList.toggle('hidden', !kneelOn);
      }
      const prog = routeLoader.totalLength > 0 ? Math.max(0, Math.min(1, (physics.roadSample?.s || 0) / routeLoader.totalLength)) : 0;
      if (this.elProgressFill) this.elProgressFill.style.width = `${(prog * 100).toFixed(1)}%`;

      if (this.elGuidance) {
        const bs = stopStatus.boardingState;
        const alightRem = stopStatus.alightingRemaining ?? 0;
        const boardRem = stopStatus.boardingRemaining ?? 0;

        if (physics.curbScraping) {
          this.elGuidance.textContent = '⚠ 左縁石接触注意！';
          this.elGuidance.className = 'hud-guidance warn';
        } else if (stopStatus.doorWarning) {
          this.elGuidance.textContent = `⚠ ${stopStatus.doorWarning}`;
          this.elGuidance.className = 'hud-guidance warn';
        } else if (bs === 'origin_ready') {
          this.elGuidance.textContent = `始発バス停：前扉[1]を開けて乗客（${boardRem}名）を乗車させてください`;
          this.elGuidance.className = 'hud-guidance ready';
        } else if (bs === 'origin_boarding') {
          this.elGuidance.textContent = `始発乗車中...（残り ${boardRem}名 / 前扉乗車中）`;
          this.elGuidance.className = 'hud-guidance boarding';
        } else if (bs === 'origin_completed') {
          this.elGuidance.textContent = '始発乗車完了！ 前扉[3]を閉めて発進してください';
          this.elGuidance.className = 'hud-guidance ready';
        } else if (bs === 'stopped_ready' || bs === 'boarding') {
          if (st.isTerminal) {
            this.elGuidance.textContent = `終点到着！ 中扉[2]を開けて全員（残り ${alightRem}名）を降車させてください`;
            this.elGuidance.className = bs === 'boarding' ? 'hud-guidance boarding' : 'hud-guidance ready';
          } else {
            const needMid = alightRem > 0 && !physics.midDoorTarget;
            const needFront = boardRem > 0 && !physics.frontDoorTarget;
            if (needMid && needFront) {
              this.elGuidance.textContent = '停車枠OK！ 前扉[1]（乗車）と中扉[2]（降車）を開けてください';
              this.elGuidance.className = 'hud-guidance ready';
            } else if (needMid) {
              this.elGuidance.textContent = `降車予定 ${alightRem}名：中扉[2]を開けて降車させてください`;
              this.elGuidance.className = 'hud-guidance info';
            } else if (needFront) {
              this.elGuidance.textContent = `乗車待ち ${boardRem}名：前扉[1]を開けて乗車させてください`;
              this.elGuidance.className = 'hud-guidance info';
            } else {
              this.elGuidance.textContent = `乗降中...（残 降車:${alightRem}名 / 乗車:${boardRem}名）`;
              this.elGuidance.className = 'hud-guidance boarding';
            }
          }
        } else if (bs === 'completed_stop') {
          this.elGuidance.textContent = st.isTerminal
            ? '全員降車完了！ 扉を閉めて運行を終了してください'
            : '乗降完了！ 扉を閉めて右ウィンカーで発進してください';
          this.elGuidance.className = 'hud-guidance ready';
        } else if (physics.isDoorInterlocked()) {
          this.elGuidance.textContent = '扉開インターロック中（発進不可）';
          this.elGuidance.className = 'hud-guidance warn';
        } else if (stopStatus.nonServiceMode) {
          this.elGuidance.textContent = '非営業運行中（回送・バス停アラート/乗降無効）';
          this.elGuidance.className = 'hud-guidance';
        } else if (stopStatus.distToStop < 70) {
          this.elGuidance.textContent = `まもなく ${st.name}：左ウィンカーを出して白線枠へ正着してください`;
          this.elGuidance.className = 'hud-guidance info';
        } else {
          this.elGuidance.textContent = '安全運転で走行中';
          this.elGuidance.className = 'hud-guidance';
        }
      }
    }

    // スイッチ発光状態
    const setActive = (id, on) => document.getElementById(id)?.classList.toggle('active', Boolean(on));
    setActive('btn-sw-winker-l', winkerState.left);
    setActive('btn-sw-winker-r', winkerState.right);
    setActive('btn-sw-hazard', winkerState.hazard);
    setActive('btn-sw-front-door', physics.frontDoorTarget);
    setActive('btn-sw-mid-door', physics.midDoorTarget);
    setActive('btn-sw-kneeling', physics.kneelingTarget);
    setActive('btn-sw-exhaust', physics.exhaustBrakeEnabled);
    setActive('btn-sw-parking', physics.parkingBrake);
    setActive('btn-sw-reverse', physics.reverseMode);

    this._drawMinimap(routeLoader, physics, stopStatus?.targetStop, depotState);
  }

  _drawDepotMinimap(ctx, w, h, physics, depotState) {
    const mm = depotState.minimap;
    const yb = mm.meta.yardBounds;
    const minX = yb.minX - 4;
    const maxX = Math.max(yb.maxX + 16, 86);
    const minZ = yb.minZ - 4;
    const maxZ = yb.maxZ + 4;
    const span = Math.max(maxX - minX, maxZ - minZ);
    const pad = 10;
    const scale = (Math.min(w, h) - pad * 2) / span;
    const ox = (w - (maxX - minX) * scale) * 0.5 - minX * scale;
    const oz = (h - (maxZ - minZ) * scale) * 0.5 - minZ * scale;

    ctx.fillStyle = '#293038';
    ctx.fillRect(yb.minX * scale + ox, yb.minZ * scale + oz, (yb.maxX - yb.minX) * scale, (yb.maxZ - yb.minZ) * scale);

    for (const obs of mm.obstacles || []) {
      if (obs.kind === 'fence') continue;
      ctx.fillStyle = obs.kind === 'back_fence' ? '#f97316' : obs.kind === 'building' ? '#cbd5e1' : '#64748b';
      ctx.fillRect(
        (obs.cx - obs.width * 0.5) * scale + ox,
        (obs.cz - obs.depth * 0.5) * scale + oz,
        Math.max(2, obs.width * scale),
        Math.max(2, obs.depth * scale)
      );
    }

    const emptySet = new Set(mm.emptyStallIds || []);
    for (const st of mm.stalls || []) {
      const isTarget = st.id === mm.targetStallId;
      const isEmpty = emptySet.has(st.id);
      ctx.fillStyle = isTarget ? '#22c55e' : isEmpty ? '#38bdf8' : 'rgba(248, 250, 252, 0.5)';
      ctx.beginPath();
      const cs = st.corners;
      for (let i = 0; i < cs.length; i++) {
        const px = cs[i].x * scale + ox;
        const py = cs[i].z * scale + oz;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    const bx = physics.x * scale + ox;
    const bz = physics.z * scale + oz;
    ctx.save();
    ctx.translate(bx, bz);
    ctx.rotate(-physics.heading);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(-4.2, -4.5);
    ctx.lineTo(4.2, -4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  _drawMinimap(routeLoader, physics, targetStop, depotState = null) {
    const ctx = this.minimapCtx;
    if (!ctx || !this.elMinimap) return;
    const w = this.elMinimap.width;
    const h = this.elMinimap.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(10, 20, 18, 0.82)';
    ctx.fillRect(0, 0, w, h);

    if (routeLoader?.isDepotYard && depotState?.minimap) {
      this._drawDepotMinimap(ctx, w, h, physics, depotState);
      return;
    }

    const pts = routeLoader.waypoints;
    if (pts.length < 2) return;

    // バス周囲のローカル回転または全体フィットマップ
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < pts.length; i += 4) {
      minX = Math.min(minX, pts[i].x);
      maxX = Math.max(maxX, pts[i].x);
      minZ = Math.min(minZ, pts[i].z);
      maxZ = Math.max(maxZ, pts[i].z);
    }
    const span = Math.max(200, maxX - minX, maxZ - minZ);
    const pad = 14;
    const scale = (Math.min(w, h) - pad * 2) / span;
    const ox = (w - (maxX - minX) * scale) * 0.5 - minX * scale;
    const oz = (h - (maxZ - minZ) * scale) * 0.5 - minZ * scale;

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 3) {
      const px = pts[i].x * scale + ox;
      const py = pts[i].z * scale + oz;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // バス停ドット
    for (const st of routeLoader.stops) {
      const sx = st.x * scale + ox;
      const sy = st.z * scale + oz;
      ctx.beginPath();
      ctx.arc(sx, sy, targetStop && st.index === targetStop.index ? 4.5 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = targetStop && st.index === targetStop.index ? '#fbbf24' : '#34d399';
      ctx.fill();
    }

    // 主要交差点マーカー＆自車周辺のコンパクト白ラベル表示
    const majorList = Array.isArray(routeLoader.majorIntersections)
      ? routeLoader.majorIntersections
      : [];
    for (const inter of majorList) {
      const ix = inter.x * scale + ox;
      const iy = inter.z * scale + oz;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ix - 2, iy - 2, 4, 4);
    }
    const nearbyInts = selectNearbyMinimapIntersections(majorList, physics.x, physics.z, 4);
    if (nearbyInts.length > 0) {
      ctx.font = 'bold 9px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const placedBoxes = [];
      for (let idx = 0; idx < nearbyInts.length; idx++) {
        const inter = nearbyInts[idx];
        const ix = inter.x * scale + ox;
        const iy = inter.z * scale + oz;
        const textW = Math.min(84, (ctx.measureText ? ctx.measureText(inter.name).width : inter.name.length * 9) + 6);
        const boxH = 12;
        let lx = Math.max(2, Math.min(w - textW - 2, ix + 5));
        let ly = Math.max(boxH * 0.5 + 2, Math.min(h - boxH * 0.5 - 2, iy - 8));

        // 既出ラベルとの重なり回避
        for (let shift = 0; shift < 3; shift++) {
          const overlaps = placedBoxes.some(
            (b) => Math.abs(lx - b.x) < Math.max(textW, b.w) * 0.85 && Math.abs(ly - b.y) < boxH + 1
          );
          if (!overlaps) break;
          ly = Math.max(boxH * 0.5 + 2, Math.min(h - boxH * 0.5 - 2, ly + (shift % 2 === 0 ? 13 : -26)));
        }
        placedBoxes.push({ x: lx, y: ly, w: textW });

        ctx.fillStyle = 'rgba(15, 23, 42, 0.80)';
        ctx.fillRect(lx, ly - boxH * 0.5, textW, boxH);
        ctx.strokeStyle = idx === 0 ? '#7dd3fc' : 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(lx, ly - boxH * 0.5, textW, boxH);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(inter.name, lx + 3, ly + 0.5, textW - 6);
      }
    }

    // 自車マーカー
    const bx = physics.x * scale + ox;
    const bz = physics.z * scale + oz;
    ctx.save();
    ctx.translate(bx, bz);
    ctx.rotate(-physics.heading);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(-4.5, -5);
    ctx.lineTo(4.5, -5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  showEvaluation(rec) {
    if (!this.elEvalPopup) return;
    const gapText =
      rec.curbGapCm < 0
        ? `縁石乗り上げ (${rec.curbGapCm}cm)`
        : `縁石距離 ${rec.curbGapCm} cm`;
    this.elEvalPopup.innerHTML = `
      <div class="eval-rank rank-${rec.rank}">正着判定 ${rec.rank}</div>
      <div class="eval-title">${rec.stopName} 停車評価：<strong>${rec.score}点</strong></div>
      <div class="eval-metrics">
        <span>${gapText}</span>
        <span>停止目標ズレ ${rec.longitudinalErrCm >= 0 ? '+' : ''}${rec.longitudinalErrCm} cm</span>
        ${rec.kneelBonus ? '<span class="eval-bonus">ニーリング +10</span>' : ''}
        ${rec.winkerBonus ? '<span class="eval-bonus">合図 +5</span>' : ''}
      </div>
    `;
    this.elEvalPopup.classList.remove('hidden');
    clearTimeout(this._evalHideTimer);
    this._evalHideTimer = setTimeout(() => {
      this.elEvalPopup.classList.add('hidden');
    }, 5200);
  }

  showRouteResult(summary) {
    const modal = document.getElementById('result-modal');
    const body = document.getElementById('result-body');
    const titleEl = document.getElementById('result-modal-title');
    if (!modal || !body) return;
    if (titleEl && summary.routeTitle) {
      titleEl.textContent = `${summary.routeTitle} 運行完了リザルト`;
    }
    const avg = summary.records.length ? Math.round(summary.totalScore / summary.records.length) : 0;
    const redViolations = summary.redLightViolations || 0;
    const yellowCautions = summary.yellowLightCautions || 0;
    const missedStops = summary.missedStops || 0;
    const safeScore = summary.safeDrivingScore ?? 1000;
    const penaltyTotal = summary.violationPenaltyTotal || 0;
    const totalPassengers = summary.totalPassengersCarried ?? 0;
    body.innerHTML = `
      <div class="result-summary">
        <div>総合スコア: <strong>${summary.totalScore} 点</strong>（平均 ${avg} 点） / 総輸送人数: <strong>${totalPassengers} 名</strong></div>
        <div class="result-violations">
          <span>安全運転スコア: <strong>${safeScore} pt</strong></span>
          <span class="${redViolations > 0 ? 'has-violation' : ''}">信号無視違反: <strong>${redViolations} 回</strong></span>
          <span class="${missedStops > 0 ? 'has-violation' : ''}">バス停通過: <strong>${missedStops} 回</strong>（合計減点 -${penaltyTotal} pt）</span>
          <span>黄色信号進入（注意）: <strong>${yellowCautions} 回</strong></span>
        </div>
      </div>
      <div class="result-list">
        ${summary.records
          .map(
            (r) => `
          <div class="result-row">
            <span>${r.stopName}</span>
            <span>${r.missed ? '停車せず通過 (-300pt)' : `縁石 ${r.curbGapCm}cm / ズレ ${r.longitudinalErrCm}cm`}</span>
            <strong class="rank-${r.rank}">${r.rank} (${r.score}点)</strong>
          </div>
        `
          )
          .join('')}
      </div>
    `;
    modal.classList.remove('hidden');
  }
}
