export const STOP_PASS_PENALTY = 300;
export const STOP_PASS_THRESHOLD_M = 10.0;

export class BusStopManager {
  constructor(routeLoader, audioEngine, stopObjects, options = {}) {
    this.route = routeLoader;
    this.audio = audioEngine;
    this.stopObjects = stopObjects;
    this._rng = options.rng || Math.random;
    this.transferInterval = options.transferInterval ?? 0.6;

    this.nextStopIdx = 1; // 起点(0)からスタートするので最初の目標は1番停留所
    this.announcedIdx = -1;
    this.stopRequestActive = false;
    // 'origin_ready' | 'origin_boarding' | 'origin_completed' | 'driving' | 'stopped_ready' | 'boarding' | 'completed_stop' | 'route_finished'
    this.boardingState = 'origin_ready';
    this.boardingTimer = 0;
    this.alightingTimer = 0;

    // 乗客数・スポーン/移動中管理
    this.passengersOnBoard = 0;
    this.totalPassengersCarried = 0;
    this.boardingPlanned = this._randInt(4, 12);
    this.boardingToSpawn = this.boardingPlanned;
    this.boardingInFlight = 0;
    this.boardingRemaining = this.boardingPlanned;
    this.alightingPlanned = 0;
    this.alightingToSpawn = 0;
    this.alightingInFlight = 0;
    this.alightingRemaining = 0;
    this.doorWarning = null;
    this._demandStopIdx = 0;
    this._evaluatedStopIdx = -1;

    this.totalScore = 0;
    this.safeDrivingScore = 1000;
    this.redLightViolations = 0;
    this.yellowLightCautions = 0;
    this.missedStops = 0;
    this.violationPenaltyTotal = 0;
    this.stopRecords = [];
    this.hadHardBrakeInSegment = false;
    this.usedLeftWinkerBeforeStop = false;
    this.lastEvaluation = null;
    this.nonServiceMode = false;
    this.disableStopActions = Boolean(options.disableStopActions);
    if (this.disableStopActions) {
      this.boardingState = 'disabled';
      this.boardingPlanned = 0;
      this.boardingToSpawn = 0;
      this.boardingRemaining = 0;
      this.passengersOnBoard = 0;
      this.stopRequestActive = false;
      this.doorWarning = null;
      this.nonServiceMode = true;
    }

    this.onStateChange = null;
    this.onEvaluation = null;
    this.onStopPassed = null;
    this.onRouteComplete = null;

    if (!this.disableStopActions) {
      this.stopObjects?.prepareStopPassengers?.(0, this.boardingPlanned);
    }
  }

  setNonServiceMode(enabled) {
    const next = Boolean(enabled);
    if (this.nonServiceMode === next) return;
    this.nonServiceMode = next;
    if (next) {
      this.stopRequestActive = false;
      this.doorWarning = null;
      this.boardingPlanned = 0;
      this.boardingToSpawn = 0;
      this.boardingInFlight = 0;
      this.alightingPlanned = 0;
      this.alightingToSpawn = 0;
      this.alightingInFlight = 0;
      this._syncRemaining();
      if (
        this.boardingState === 'origin_ready' ||
        this.boardingState === 'origin_boarding' ||
        this.boardingState === 'origin_completed' ||
        this.boardingState === 'stopped_ready' ||
        this.boardingState === 'boarding' ||
        this.boardingState === 'completed_stop'
      ) {
        this.boardingState = 'driving';
      }
      this.stopObjects?.cancelActiveTransfers?.();
    }
    this.onStateChange?.();
  }

  _randInt(min, max) {
    if (max <= min) return min;
    return min + Math.floor(this._rng() * (max - min + 1));
  }

  recordRedLightViolation(penalty = 500) {
    this.redLightViolations += 1;
    this.violationPenaltyTotal += penalty;
    this.safeDrivingScore -= penalty;
    this.totalScore -= penalty;
  }

  recordYellowLightCaution() {
    this.yellowLightCautions += 1;
  }

  getCurrentTargetStop() {
    return this.route.stops[this.nextStopIdx] || null;
  }

  _syncRemaining() {
    this.boardingRemaining = this.boardingToSpawn + this.boardingInFlight;
    this.alightingRemaining = this.alightingToSpawn + this.alightingInFlight;
  }

  _triggerBoardingOne(stopIndex, busPoints, physics) {
    if (this.boardingToSpawn <= 0) return;
    this.boardingToSpawn -= 1;
    this.boardingInFlight += 1;
    this._syncRemaining();

    const onArrive = () => {
      this.boardingInFlight = Math.max(0, this.boardingInFlight - 1);
      this._syncRemaining();
      this.passengersOnBoard += 1;
      this.totalPassengersCarried += 1;
      this.audio?.playFareBoxChime?.();
      this.onStateChange?.();
    };

    if (typeof this.stopObjects?.spawnBoardingPassenger === 'function') {
      this.stopObjects.spawnBoardingPassenger(stopIndex, busPoints, physics, onArrive);
    } else {
      onArrive();
    }
  }

  _triggerAlightingOne(stopIndex, busPoints, physics) {
    if (this.alightingToSpawn <= 0) return;
    this.alightingToSpawn -= 1;
    this.alightingInFlight += 1;
    this._syncRemaining();

    const onComplete = () => {
      this.alightingInFlight = Math.max(0, this.alightingInFlight - 1);
      this._syncRemaining();
      this.passengersOnBoard = Math.max(0, this.passengersOnBoard - 1);
      this.audio?.playAlightChime?.();
      if (this.alightingRemaining === 0 && this.stopRequestActive) {
        this.stopRequestActive = false;
      }
      this.onStateChange?.();
    };

    if (typeof this.stopObjects?.spawnAlightingPassenger === 'function') {
      this.stopObjects.spawnAlightingPassenger(stopIndex, busPoints, physics, onComplete);
    } else {
      onComplete();
    }
  }

  _buildSummary() {
    return {
      totalScore: this.totalScore,
      safeDrivingScore: this.safeDrivingScore,
      redLightViolations: this.redLightViolations,
      yellowLightCautions: this.yellowLightCautions,
      missedStops: this.missedStops,
      violationPenaltyTotal: this.violationPenaltyTotal,
      totalPassengersCarried: this.totalPassengersCarried,
      records: this.stopRecords,
    };
  }

  _isBoardingActive(physics = null) {
    if (this.disableStopActions || this.nonServiceMode) return false;
    if (
      (this.boardingState === 'origin_boarding' || this.boardingState === 'boarding') &&
      (this.alightingRemaining > 0 || this.boardingRemaining > 0)
    ) {
      return true;
    }
    if (physics && Math.abs(physics.speedKmh || 0) < 0.55) {
      const frontOpen = Boolean(physics.frontDoorTarget) || (physics.frontDoorOpen ?? 0) > 0.15;
      const midOpen = Boolean(physics.midDoorTarget) || (physics.midDoorOpen ?? 0) > 0.15;
      if (this.boardingState === 'origin_ready' && frontOpen && this.boardingRemaining > 0) {
        return true;
      }
      if (
        this.boardingState === 'stopped_ready' &&
        ((midOpen && this.alightingRemaining > 0) || (frontOpen && this.boardingRemaining > 0))
      ) {
        return true;
      }
    }
    return false;
  }

  _buildStatus(target, distToStop, alongError, distToNextAfterTarget = 0, physics = null) {
    const stops = this.route.stops || [];
    const targetIdx = target ? target.index : Math.max(0, stops.length - 1);
    const prevStop = targetIdx > 0 ? stops[targetIdx - 1] : stops[0] || null;
    const nextAfterTarget = targetIdx + 1 < stops.length ? stops[targetIdx + 1] : null;
    const atOrigin =
      this.boardingState === 'origin_ready' ||
      this.boardingState === 'origin_boarding' ||
      this.boardingState === 'origin_completed';

    return {
      targetStop: target,
      prevStop,
      nextAfterTarget,
      distToNextAfterTarget,
      originStop: stops[0] || null,
      atOrigin,
      distToStop,
      alongError,
      stopRequestActive: this.stopRequestActive,
      boardingState: this.boardingState,
      boardingActive: this._isBoardingActive(physics),
      kneelingActive: Boolean(physics && (physics.kneelingTarget || (physics.kneelingAmount ?? 0) > 0.1)),
      passengersOnBoard: this.passengersOnBoard,
      totalPassengersCarried: this.totalPassengersCarried,
      alightingPlanned: this.alightingPlanned,
      alightingRemaining: this.alightingRemaining,
      boardingPlanned: this.boardingPlanned,
      boardingRemaining: this.boardingRemaining,
      doorWarning: this.doorWarning,
      safeDrivingScore: this.safeDrivingScore,
      redLightViolations: this.redLightViolations,
      yellowLightCautions: this.yellowLightCautions,
      missedStops: this.missedStops,
      nonServiceMode: this.nonServiceMode,
    };
  }

  update(dt, physics, winkerState) {
    if (this.disableStopActions) {
      return {
        disabled: true,
        targetStop: null,
        prevStop: null,
        nextAfterTarget: null,
        distToNextAfterTarget: 0,
        originStop: null,
        atOrigin: false,
        distToStop: Infinity,
        alongError: 0,
        stopRequestActive: false,
        boardingState: 'disabled',
        boardingActive: false,
        kneelingActive: false,
        passengersOnBoard: 0,
        totalPassengersCarried: 0,
        alightingPlanned: 0,
        alightingRemaining: 0,
        boardingPlanned: 0,
        boardingRemaining: 0,
        doorWarning: null,
        safeDrivingScore: this.safeDrivingScore,
        redLightViolations: this.redLightViolations,
        yellowLightCautions: this.yellowLightCautions,
        missedStops: 0,
        nonServiceMode: true,
      };
    }

    if (this.boardingState === 'route_finished') {
      return this._buildStatus(this.getCurrentTargetStop(), 0, 0, 0, physics);
    }

    const target = this.getCurrentTargetStop();
    if (!target) {
      this.boardingState = 'route_finished';
      this.onRouteComplete?.(this._buildSummary());
      return this._buildStatus(null, 0, 0, 0, physics);
    }

    if (physics.hardBraking) {
      this.hadHardBrakeInSegment = true;
    }

    const isStopped = Math.abs(physics.speedKmh) < 0.55;
    const effInterval =
      (physics.kneelingAmount ?? 0) > 0.5 ? this.transferInterval * 0.85 : this.transferInterval;

    const busPoints = physics.getBodyGeometryPoints();
    // 進行方向沿いの距離差（正なら手前、負なら通過）
    const dx = target.x - busPoints.centerMidWorld.x;
    const dz = target.z - busPoints.centerMidWorld.z;
    const distToStop = Math.hypot(dx, dz);
    const alongError = dx * target.tx + dz * target.tz; // プラス: まだ手前、マイナス: 行き過ぎ

    // 0) 始点（1/N）での前扉乗車ルール処理（前扉のみ・中扉スポーン無し・完全停止時のみ）
    const isOriginState =
      this.boardingState === 'origin_ready' ||
      this.boardingState === 'origin_boarding' ||
      this.boardingState === 'origin_completed';

    if (isOriginState) {
      const originStop = this.route.stops[0];
      const distToOrigin = originStop
        ? Math.hypot(originStop.x - busPoints.centerMidWorld.x, originStop.z - busPoints.centerMidWorld.z)
        : Infinity;

      if (distToOrigin > 8.0 || this.nonServiceMode) {
        this.boardingState = 'driving';
        this.doorWarning = null;
        this.boardingPlanned = 0;
        this.boardingToSpawn = 0;
        this.boardingInFlight = 0;
        this.alightingPlanned = 0;
        this.alightingToSpawn = 0;
        this.alightingInFlight = 0;
        this._syncRemaining();
      } else {
        const midOpened = Boolean(physics.midDoorTarget) || physics.midDoorOpen > 0.15;
        this.doorWarning = midOpened ? '始発バス停です。前扉を開けて乗車させてください' : null;

        if (this.boardingState === 'origin_ready') {
          if (isStopped && physics.frontDoorOpen > 0.7) {
            this.boardingState = 'origin_boarding';
            this.boardingTimer = effInterval;
            this.onStateChange?.();
          }
        }

        if (this.boardingState === 'origin_boarding') {
          if (isStopped && physics.frontDoorOpen > 0.7 && this.boardingToSpawn > 0) {
            this.boardingTimer += dt;
            while (this.boardingTimer >= effInterval && this.boardingToSpawn > 0) {
              this.boardingTimer -= effInterval;
              this._triggerBoardingOne(0, busPoints, physics);
            }
          }
          this._syncRemaining();
          if (this.boardingToSpawn === 0 && this.boardingInFlight === 0) {
            this.boardingState = 'origin_completed';
            this.onStateChange?.();
          }
        } else if (this.boardingState === 'origin_completed') {
          if (!physics.isDoorInterlocked()) {
            this.boardingState = 'driving';
            this.doorWarning = null;
            this.boardingPlanned = 0;
            this.boardingToSpawn = 0;
            this.boardingInFlight = 0;
            this.alightingPlanned = 0;
            this.alightingToSpawn = 0;
            this.alightingInFlight = 0;
            this._syncRemaining();
            this.onStateChange?.();
          }
        }

        return this._buildStatus(target, distToStop, alongError, 0, physics);
      }
    }

    // 1) 接近チャイム＆降車ボタン（130m手前で発動、回送/非営業時は抑止・車内乗客0名なら押されない）
    if (distToStop < 130 && this.announcedIdx !== this.nextStopIdx) {
      this.announcedIdx = this.nextStopIdx;
      if (this.nonServiceMode) {
        this.stopRequestActive = false;
      } else {
        this.audio?.playAnnouncementChime?.();
        const willRing =
          this.passengersOnBoard > 0 && (target.isTerminal || this._rng() < 0.78);
        this.stopRequestActive = willRing;
        if (willRing && typeof this.audio?.playStopRequestBell === 'function') {
          setTimeout(() => this.audio?.playStopRequestBell?.(), 780);
        }
      }
      this.onStateChange?.();
    }

    // 停車前ウィンカー確認
    if (!this.nonServiceMode && distToStop < 65 && (winkerState.left || winkerState.hazard)) {
      this.usedLeftWinkerBeforeStop = true;
    }

    // 2) 停車枠内の停車判定 & バス停通過(+10m)検知
    const inStopBox = Math.abs(alongError) <= 5.8 && distToStop <= 7.5;
    const busS = physics.roadSample?.s ?? 0;
    const passedAlongS = busS - target.s;
    const passedStop =
      passedAlongS > STOP_PASS_THRESHOLD_M ||
      (-alongError > STOP_PASS_THRESHOLD_M && distToStop < 55 && passedAlongS > -30);

    if (
      (this.boardingState === 'driving' || this.boardingState === 'stopped_ready') &&
      this._evaluatedStopIdx !== target.index &&
      passedStop
    ) {
      if (this.nonServiceMode) {
        // 回送・相鉄バス幕（非営業）：通過アラート・ブザー・減点なしで静かに次停留所へ進める
        this.stopRequestActive = false;
        this.hadHardBrakeInSegment = false;
        this.usedLeftWinkerBeforeStop = false;
        this.doorWarning = null;
        if (this.nextStopIdx < this.route.stops.length - 1) {
          this.nextStopIdx += 1;
          this.boardingState = 'driving';
          this.onStateChange?.();
          const nextTarget = this.getCurrentTargetStop();
          const ndx = nextTarget.x - busPoints.centerMidWorld.x;
          const ndz = nextTarget.z - busPoints.centerMidWorld.z;
          const nextDist = Math.hypot(ndx, ndz);
          const nextAlong = ndx * nextTarget.tx + ndz * nextTarget.tz;
          const afterNext = this.route.stops[nextTarget.index + 1];
          const dAfterNext = afterNext
            ? Math.hypot(afterNext.x - busPoints.centerMidWorld.x, afterNext.z - busPoints.centerMidWorld.z)
            : 0;
          return this._buildStatus(nextTarget, nextDist, nextAlong, dAfterNext, physics);
        }
        return this._buildStatus(target, distToStop, alongError, 0, physics);
      }

      this.missedStops += 1;
      this.violationPenaltyTotal += STOP_PASS_PENALTY;
      this.safeDrivingScore -= STOP_PASS_PENALTY;
      this.totalScore -= STOP_PASS_PENALTY;
      this.stopRecords.push({
        stopName: target.name,
        curbGapCm: 0,
        longitudinalErrCm: 0,
        kneelBonus: 0,
        winkerBonus: 0,
        brakePenalty: 0,
        score: -STOP_PASS_PENALTY,
        rank: 'MISS',
        missed: true,
      });
      this.audio?.playRedLightViolationBuzzer?.();
      this.onStopPassed?.({
        stop: target,
        penalty: STOP_PASS_PENALTY,
        missedStops: this.missedStops,
        safeDrivingScore: this.safeDrivingScore,
      });

      this.stopRequestActive = false;
      this.hadHardBrakeInSegment = false;
      this.usedLeftWinkerBeforeStop = false;
      this.doorWarning = null;

      if (this.nextStopIdx >= this.route.stops.length - 1) {
        this.boardingState = 'route_finished';
        this.onRouteComplete?.(this._buildSummary());
        this.onStateChange?.();
        return this._buildStatus(target, distToStop, alongError, 0, physics);
      }

      this.nextStopIdx += 1;
      this.boardingState = 'driving';
      this.onStateChange?.();

      const nextTarget = this.getCurrentTargetStop();
      const ndx = nextTarget.x - busPoints.centerMidWorld.x;
      const ndz = nextTarget.z - busPoints.centerMidWorld.z;
      const nextDist = Math.hypot(ndx, ndz);
      const nextAlong = ndx * nextTarget.tx + ndz * nextTarget.tz;
      const afterNext = this.route.stops[nextTarget.index + 1];
      const dAfterNext = afterNext
        ? Math.hypot(afterNext.x - busPoints.centerMidWorld.x, afterNext.z - busPoints.centerMidWorld.z)
        : 0;
      return this._buildStatus(nextTarget, nextDist, nextAlong, dAfterNext, physics);
    }

    if (this.boardingState === 'driving') {
      this.doorWarning = null;
      if (!this.nonServiceMode && isStopped && inStopBox) {
        this.boardingState = 'stopped_ready';
        if (this._demandStopIdx !== target.index) {
          this._demandStopIdx = target.index;
          this.boardingTimer = effInterval;
          this.alightingTimer = effInterval;
          if (target.isTerminal) {
            this.alightingPlanned = this.passengersOnBoard;
            this.boardingPlanned = 0;
          } else {
            this.alightingPlanned =
              this.passengersOnBoard > 0 && this.stopRequestActive
                ? this._randInt(1, this.passengersOnBoard)
                : 0;
            this.boardingPlanned = this._randInt(1, 5);
          }
          this.alightingToSpawn = this.alightingPlanned;
          this.alightingInFlight = 0;
          this.boardingToSpawn = this.boardingPlanned;
          this.boardingInFlight = 0;
          this._syncRemaining();
          this.stopObjects?.prepareStopPassengers?.(target.index, this.boardingPlanned);
        }
        this.onStateChange?.();
      }
    } else if (this.boardingState === 'stopped_ready') {
      if (this.nonServiceMode || !isStopped || !inStopBox) {
        this.boardingState = 'driving';
        this.doorWarning = null;
        this.onStateChange?.();
      } else {
        const frontOpening = Boolean(physics.frontDoorTarget) || physics.frontDoorOpen > 0.15;
        const midOpening = Boolean(physics.midDoorTarget) || physics.midDoorOpen > 0.15;

        if (target.isTerminal && this.alightingRemaining > 0 && frontOpening && !midOpening) {
          this.doorWarning = '終点です。中扉[2]を開けて全員降車させてください';
        } else {
          this.doorWarning = null;
        }

        const canStartBoarding =
          target.isTerminal && this.alightingRemaining > 0
            ? physics.midDoorOpen > 0.7
            : physics.frontDoorOpen > 0.7 || physics.midDoorOpen > 0.7;

        if (isStopped && canStartBoarding) {
          this.boardingState = 'boarding';
          if (this._evaluatedStopIdx !== target.index) {
            this._evaluatedStopIdx = target.index;
            this._evaluatePrecision(target, busPoints, alongError, physics);
          }
          this.onStateChange?.();
        }
      }
    }

    if (this.boardingState === 'boarding') {
      if (this.nonServiceMode) {
        this.boardingState = 'driving';
        this.doorWarning = null;
        this.onStateChange?.();
      } else {
        const frontOpening = Boolean(physics.frontDoorTarget) || physics.frontDoorOpen > 0.15;
        const midOpening = Boolean(physics.midDoorTarget) || physics.midDoorOpen > 0.15;

        if (target.isTerminal && this.alightingRemaining > 0 && frontOpening && !midOpening) {
          this.doorWarning = '終点です。中扉[2]を開けて全員降車させてください';
        } else {
          this.doorWarning = null;
        }

        // 中扉開・完全停止時のみ降車スポーン（車内中扉内側 → 歩道外側）
        if (isStopped && physics.midDoorOpen > 0.7 && this.alightingToSpawn > 0) {
          this.alightingTimer += dt;
          while (this.alightingTimer >= effInterval && this.alightingToSpawn > 0) {
            this.alightingTimer -= effInterval;
            this._triggerAlightingOne(target.index, busPoints, physics);
          }
        }

        // 前扉開・完全停止時のみ乗車スポーン（歩道待機列 → 前扉ステップ）
        if (isStopped && physics.frontDoorOpen > 0.7 && this.boardingToSpawn > 0) {
          this.boardingTimer += dt;
          while (this.boardingTimer >= effInterval && this.boardingToSpawn > 0) {
            this.boardingTimer -= effInterval;
            this._triggerBoardingOne(target.index, busPoints, physics);
          }
        }

        this._syncRemaining();
        if (
          this.alightingToSpawn === 0 &&
          this.alightingInFlight === 0 &&
          this.boardingToSpawn === 0 &&
          this.boardingInFlight === 0
        ) {
          if (this.stopRequestActive) {
            this.stopRequestActive = false;
          }
          this.boardingState = 'completed_stop';
          this.doorWarning = null;
          this.onStateChange?.();
        }
      }
    } else if (this.boardingState === 'completed_stop') {
      // 両扉を閉めたら次の停留所へ進行（終点なら運行完了リザルトへ）
      if (this.nonServiceMode || !physics.isDoorInterlocked()) {
        this.stopRequestActive = false;
        this.hadHardBrakeInSegment = false;
        this.usedLeftWinkerBeforeStop = false;
        this.doorWarning = null;

        if (!this.nonServiceMode && this.nextStopIdx >= this.route.stops.length - 1) {
          this.boardingState = 'route_finished';
          this.onRouteComplete?.(this._buildSummary());
        } else {
          if (!this.nonServiceMode) this.nextStopIdx++;
          this.boardingState = 'driving';
        }
        this.onStateChange?.();
      }
    }

    const nextAfterTarget = this.route.stops[target.index + 1] || null;
    const distToNextAfterTarget = nextAfterTarget
      ? Math.hypot(nextAfterTarget.x - busPoints.centerMidWorld.x, nextAfterTarget.z - busPoints.centerMidWorld.z)
      : 0;
    return this._buildStatus(target, distToStop, alongError, distToNextAfterTarget, physics);
  }

  _evaluatePrecision(target, busPoints, alongErrorM, physics) {
    // 左側面（前扉・中扉中間）から左縁石までの距離（cm単位）
    const midLeftX = (busPoints.frontDoorWorld.x + busPoints.midDoorWorld.x) * 0.5;
    const midLeftZ = (busPoints.frontDoorWorld.z + busPoints.midDoorWorld.z) * 0.5;
    const sample = this.route.sampleRoad(midLeftX, midLeftZ, target.waypointIndex, target.heading);

    // curbDistanceLeft は道路左端(-halfW)からの距離。プラス＝道路内側、マイナス＝縁石乗り上げ
    const curbGapM = sample.curbDistanceLeft;
    const curbGapCm = Math.round(curbGapM * 100);
    const longitudinalErrCm = Math.round(alongErrorM * 100);

    // 理想: 縁石から 10〜25cm、前後ズレ ±40cm以内
    const curbDiffFromIdeal = curbGapCm < 0 ? Math.abs(curbGapCm) * 2.5 : Math.max(0, Math.abs(curbGapCm - 18) - 8);
    const longPenalty = Math.max(0, (Math.abs(longitudinalErrCm) - 35) * 0.14);
    const curbPenalty = curbDiffFromIdeal * 0.45;
    const brakePenalty = this.hadHardBrakeInSegment ? 12 : 0;

    let score = 100 - curbPenalty - longPenalty - brakePenalty;
    const kneelBonus = physics.kneelingTarget || physics.kneelingAmount > 0.5 ? 10 : 0;
    const winkerBonus = this.usedLeftWinkerBeforeStop ? 5 : 0;
    score = Math.max(10, Math.min(115, Math.round(score + kneelBonus + winkerBonus)));

    let rank = 'C';
    if (score >= 98) rank = 'S';
    else if (score >= 82) rank = 'A';
    else if (score >= 65) rank = 'B';

    const record = {
      stopName: target.name,
      curbGapCm,
      longitudinalErrCm,
      kneelBonus,
      winkerBonus,
      brakePenalty,
      score,
      rank,
    };

    this.totalScore += score;
    this.stopRecords.push(record);
    this.lastEvaluation = record;
    this.onEvaluation?.(record);
  }
}
