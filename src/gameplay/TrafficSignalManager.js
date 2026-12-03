export const RED_LIGHT_PENALTY = 500;

/**
 * 信号機停止線通過判定および信号無視ペナルティ管理クラス
 */
export class TrafficSignalManager {
  constructor(trafficLights = [], audioEngine = null) {
    this.trafficLights = trafficLights;
    this.audio = audioEngine;

    this.redLightViolations = 0;
    this.yellowLightCautions = 0;
    this.violationPenaltyTotal = 0;
    this.violationLog = [];

    this._prevAlongBySignal = new Map();
    this._prevBumper = null;

    this.onRedViolation = null;
    this.onYellowCaution = null;
    this.onGreenPass = null;
  }

  resetTracking() {
    this._prevAlongBySignal.clear();
    this._prevBumper = null;
  }

  update(physics, elapsedSec = 0) {
    const bumper = physics.getBodyGeometryPoints().frontBumperCenter;
    const busForwardX = Math.sin(physics.heading);
    const busForwardZ = Math.cos(physics.heading);

    const isTeleportOrInit =
      !this._prevBumper ||
      Math.hypot(bumper.x - this._prevBumper.x, bumper.z - this._prevBumper.z) > 10.0;

    if (isTeleportOrInit) {
      for (const tl of this.trafficLights) {
        const dx = bumper.x - tl.stopLinePos.x;
        const dz = bumper.z - tl.stopLinePos.z;
        const currAlong = dx * tl.tx + dz * tl.tz;
        this._prevAlongBySignal.set(tl.id, currAlong);
      }
      this._prevBumper = { x: bumper.x, z: bumper.z };
      return {
        redLightViolations: this.redLightViolations,
        yellowLightCautions: this.yellowLightCautions,
        violationPenaltyTotal: this.violationPenaltyTotal,
      };
    }

    for (const tl of this.trafficLights) {
      const dx = bumper.x - tl.stopLinePos.x;
      const dz = bumper.z - tl.stopLinePos.z;
      const currAlong = dx * tl.tx + dz * tl.tz;
      const lat = dx * tl.lx + dz * tl.lz;
      const prevAlong = this._prevAlongBySignal.get(tl.id);
      this._prevAlongBySignal.set(tl.id, currAlong);

      const headingDot = busForwardX * tl.tx + busForwardZ * tl.tz;
      const crossedStopLine =
        prevAlong !== undefined &&
        prevAlong < 0 &&
        currAlong >= 0 &&
        prevAlong > -15 &&
        currAlong < 15 &&
        Math.abs(lat) <= tl.roadHalfWidth + 2.5 &&
        headingDot > 0.3;

      if (!crossedStopLine) continue;

      // 同一信号サイクルでの連続二重判定を防止
      if (tl.triggeredCycleIndex === tl.cycleIndex) continue;
      tl.triggeredCycleIndex = tl.cycleIndex;

      if (tl.state === 'red') {
        this.redLightViolations += 1;
        this.violationPenaltyTotal += RED_LIGHT_PENALTY;
        this.violationLog.push({
          signalId: tl.id,
          crossRoadName: tl.crossRoadName,
          state: 'red',
          penalty: RED_LIGHT_PENALTY,
          elapsedSec,
        });
        this.audio?.playRedLightViolationBuzzer();
        this.onRedViolation?.({
          signal: tl,
          penalty: RED_LIGHT_PENALTY,
          totalViolations: this.redLightViolations,
          violationPenaltyTotal: this.violationPenaltyTotal,
        });
      } else if (tl.state === 'yellow') {
        this.yellowLightCautions += 1;
        this.violationLog.push({
          signalId: tl.id,
          crossRoadName: tl.crossRoadName,
          state: 'yellow',
          penalty: 0,
          elapsedSec,
        });
        this.onYellowCaution?.({
          signal: tl,
          totalCautions: this.yellowLightCautions,
        });
      } else {
        this.onGreenPass?.({ signal: tl });
      }
    }

    this._prevBumper = { x: bumper.x, z: bumper.z };

    return {
      redLightViolations: this.redLightViolations,
      yellowLightCautions: this.yellowLightCautions,
      violationPenaltyTotal: this.violationPenaltyTotal,
    };
  }
}
