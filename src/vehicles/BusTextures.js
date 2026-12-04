import * as THREE from 'three';

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

export function createSotetsuSideTexture(spec) {
  const { canvas, ctx } = createCanvas(1024, 384);
  const { bodyWhite, sotetsuGreen, accentMint, darkTrim } = spec.colors;

  // 白ベース車体
  ctx.fillStyle = bodyWhite;
  ctx.fillRect(0, 0, 1024, 384);

  // 相鉄バス特徴のグリーン＆ライムグリーン帯（下部〜中段）
  ctx.fillStyle = sotetsuGreen;
  ctx.fillRect(0, 238, 1024, 58);
  ctx.fillStyle = accentMint;
  ctx.fillRect(0, 296, 1024, 20);
  ctx.fillStyle = darkTrim;
  ctx.fillRect(0, 316, 1024, 68);

  // 前後斜めアクセントグラフィック
  ctx.fillStyle = sotetsuGreen;
  ctx.beginPath();
  ctx.moveTo(0, 212);
  ctx.lineTo(130, 238);
  ctx.lineTo(0, 238);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(1024, 198);
  ctx.lineTo(860, 238);
  ctx.lineTo(1024, 238);
  ctx.closePath();
  ctx.fill();

  // ロゴ＆表記
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Noto Sans JP", sans-serif';
  ctx.fillText('相鉄バス', 410, 278);

  ctx.fillStyle = '#d1fae5';
  ctx.font = 'bold 20px "Inter", sans-serif';
  ctx.fillText('SOTETSU BUS', 572, 277);

  // 車番・ノンステップ表記
  ctx.fillStyle = '#182420';
  ctx.font = 'bold 24px monospace';
  ctx.fillText(spec.fleetNo, 44, 224);
  ctx.fillText(spec.fleetNo, 920, 224);

  ctx.fillStyle = '#0b6b46';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Non-Step Bus', 420, 226);

  // 乗降ピクトグラム（左側面向け）
  ctx.fillStyle = '#0e7490';
  ctx.fillRect(190, 246, 86, 26);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('出口 前扉', 198, 265);

  ctx.fillStyle = '#047857';
  ctx.fillRect(685, 246, 98, 26);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('入口 中扉', 694, 265);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createSotetsuFrontRearTexture(spec, isRear = false) {
  const { canvas, ctx } = createCanvas(512, 512);
  const { bodyWhite, sotetsuGreen, accentMint, darkTrim } = spec.colors;

  ctx.fillStyle = bodyWhite;
  ctx.fillRect(0, 0, 512, 512);

  // 帯ライン
  ctx.fillStyle = sotetsuGreen;
  ctx.fillRect(0, 325, 512, 68);
  ctx.fillStyle = accentMint;
  ctx.fillRect(0, 393, 512, 24);
  ctx.fillStyle = darkTrim;
  ctx.fillRect(0, 417, 512, 95);

  // ナンバープレート「横浜 200 か 43-17」
  ctx.fillStyle = '#166534';
  ctx.fillRect(192, 434, 128, 52);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(195, 437, 122, 46);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('横浜 200 か', 256, 454);
  ctx.font = 'bold 21px monospace';
  ctx.fillText(spec.plate.split(' ').slice(-1)[0], 256, 478);

  if (!isRear) {
    // 前面「SOTETSU」＆バスマスク
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('SOTETSU', 256, 368);

    // 車番
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(spec.fleetNo, 28, 310);

    // ノンステップマーク
    ctx.fillStyle = '#059669';
    ctx.textAlign = 'right';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('ノンステップバス', 484, 310);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('相鉄バス', 256, 368);

    // 乗降中表示器枠（リア上）
    ctx.fillStyle = '#111827';
    ctx.fillRect(160, 272, 192, 34);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('乗降中・追越注意', 256, 295);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class DynamicDestinationSign {
  constructor() {
    const { canvas, ctx } = createCanvas(512, 128);
    this.canvas = canvas;
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.update({ routeNo: '浜7', text: '横浜車庫', sub: '三ツ沢公園経由' });
  }

  update(dest) {
    const { ctx, canvas } = this;
    ctx.fillStyle = '#090b0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // LEDドットマトリクス背景格子
    ctx.fillStyle = '#14181b';
    for (let y = 4; y < canvas.height; y += 6) {
      for (let x = 4; x < canvas.width; x += 6) {
        ctx.fillRect(x, y, 3, 3);
      }
    }

    // 左側：系統番号オレンジ枠
    ctx.fillStyle = '#ff9818';
    ctx.fillRect(14, 14, 112, 100);
    ctx.fillStyle = '#0a0a0a';
    ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(dest.routeNo, 70, 66);

    const viaBadge = dest?.viaBadge || '';
    if (viaBadge) {
      const chars = Array.from(viaBadge);
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 26px "Noto Sans JP", sans-serif';
      if (chars.length >= 2) {
        ctx.fillText(chars[0], 150, 42);
        ctx.fillText(chars[1], 150, 84);
      } else if (chars.length === 1) {
        ctx.fillText(chars[0], 150, 64);
      }
    }

    // 右側：行先（白色LED風）
    const destCenterX = viaBadge ? 340 : 320;
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 52px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(dest.text, destCenterX, 54);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 20px "Noto Sans JP", sans-serif';
    ctx.fillText(dest.sub || '', destCenterX, 98);

    this.texture.needsUpdate = true;
  }
}

/**
 * GLB車両モデル(sotetsu_bus.glb) 前面・側面・背面のLED方向幕を任意路線・行先で動的描画するemissiveMap生成クラス
 */
export class DynamicGlbEmissiveSign {
  constructor() {
    const { canvas, ctx } = createCanvas(1024, 1024);
    this.canvas = canvas;
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.flipY = false;
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.update({ routeNo: '浜7', text: '横浜車庫', sub: '三ツ沢公園経由' });
  }

  _drawFlippedText(text, cx, cy, font, color, maxWidth = undefined) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, -1);
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (maxWidth) ctx.fillText(text, 0, 0, maxWidth);
    else ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  _drawHorizontalLed(x, y, w, h, routeNo, destText, viaBadge = '') {
    const { ctx } = this;
    ctx.fillStyle = '#050709';
    ctx.fillRect(x, y, w, h);

    const hasVia = Boolean(viaBadge);
    const routeW = Math.round(w * (hasVia ? 0.25 : 0.27));
    const padY = Math.max(2, Math.round(h * 0.08));
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x + 2, y + padY, routeW, h - padY * 2);

    const routeFontSize = Math.round(h * (routeNo.length >= 3 ? 0.35 : 0.44));
    this._drawFlippedText(
      routeNo,
      x + 2 + routeW * 0.5,
      y + h * 0.5,
      `bold ${routeFontSize}px "Noto Sans JP", sans-serif`,
      '#09090b',
      routeW - 4
    );

    let viaAreaW = 0;
    if (hasVia) {
      viaAreaW = Math.round(w * 0.14);
      const viaCx = x + 3 + routeW + viaAreaW * 0.5;
      const chars = Array.from(viaBadge);
      const viaFontSize = Math.max(7, Math.round(h * (chars.length >= 2 ? 0.26 : 0.34)));
      if (chars.length >= 2) {
        // flipY=false のY反転系では大きいyが上側になるため chars[0] を上・chars[1] を下へ配置
        this._drawFlippedText(
          chars[0],
          viaCx,
          y + h * 0.68,
          `bold ${viaFontSize}px "Noto Sans JP", sans-serif`,
          '#fde68a',
          viaAreaW - 2
        );
        this._drawFlippedText(
          chars[1],
          viaCx,
          y + h * 0.32,
          `bold ${viaFontSize}px "Noto Sans JP", sans-serif`,
          '#fde68a',
          viaAreaW - 2
        );
      } else if (chars.length === 1) {
        this._drawFlippedText(
          chars[0],
          viaCx,
          y + h * 0.5,
          `bold ${viaFontSize}px "Noto Sans JP", sans-serif`,
          '#fde68a',
          viaAreaW - 2
        );
      }
    }

    const destAreaW = w - routeW - viaAreaW - 6;
    const destFontSize = Math.round(h * (destText.length >= 7 ? 0.30 : destText.length >= 5 ? 0.36 : 0.46));
    this._drawFlippedText(
      destText,
      x + 4 + routeW + viaAreaW + destAreaW * 0.5,
      y + h * 0.5,
      `bold ${destFontSize}px "Noto Sans JP", sans-serif`,
      '#ffffff',
      destAreaW - 4
    );
  }

  update(dest) {
    const { ctx, canvas } = this;
    const routeNo = dest?.routeNo || '浜7';
    const destText = dest?.text || '横浜車庫';
    const subText = dest?.sub || '';
    const viaBadge = dest?.viaBadge || '';

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 純正リアコンビランプ内側・常時尾灯（控えめな赤、2048px座標系の0.5倍）
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(388, 635, 12, 20);
    ctx.fillRect(548, 635, 12, 20);

    // 1) 前面LED（2048px: x=206..540, y=1528..1624 → 0.5倍）
    this._drawHorizontalLed(103, 764, 167, 48, routeNo, destText, viaBadge);

    // 2) 左側面LED（2048px: x=684..812, y=904..996 → 0.5倍）
    const sx = 342;
    const sy = 452;
    const sw = 64;
    const sh = 46;
    ctx.fillStyle = '#050709';
    ctx.fillRect(sx, sy, sw, sh);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(sx + 3, sy + sh - 15, sw - 6, 12);
    this._drawFlippedText(routeNo, sx + sw * 0.5, sy + sh - 9, 'bold 9px "Noto Sans JP", sans-serif', '#09090b', sw - 8);
    this._drawFlippedText(destText, sx + sw * 0.5, sy + 18, 'bold 11px "Noto Sans JP", sans-serif', '#ffffff', sw - 6);
    const sideSub = viaBadge ? `${viaBadge}経由` : subText;
    if (sideSub) {
      this._drawFlippedText(sideSub, sx + sw * 0.5, sy + 7, 'bold 7px "Noto Sans JP", sans-serif', '#fbbf24', sw - 6);
    }

    // 3) 背面LED（2048px: x=818..1088, y=1516..1572 → 0.5倍）
    this._drawHorizontalLed(409, 758, 135, 28, routeNo, destText, viaBadge);

    this.texture.needsUpdate = true;
  }
}

export class DynamicDashboardPanel {
  constructor(specId = 'erga') {
    this.specId = specId;
    const { canvas, ctx } = createCanvas(512, 224);
    this.canvas = canvas;
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this._lastDrawTime = 0;
  }

  _drawDial(cx, cy, r, valueRatio, maxLabel, unit, title, accentColor) {
    const { ctx } = this;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0d1117';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    const startA = Math.PI * 0.75;
    const endA = Math.PI * 2.25;
    const span = endA - startA;

    // 目盛
    for (let i = 0; i <= 10; i++) {
      const a = startA + (i / 10) * span;
      const inner = i % 2 === 0 ? r * 0.74 : r * 0.82;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx.lineTo(cx + Math.cos(a) * (r * 0.92), cy + Math.sin(a) * (r * 0.92));
      ctx.strokeStyle = i >= 8 ? '#ef4444' : '#cbd5e1';
      ctx.lineWidth = i % 2 === 0 ? 2.5 : 1.5;
      ctx.stroke();
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, cx, cy - r * 0.34);
    ctx.fillText(unit, cx, cy + r * 0.54);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(maxLabel, cx + r * 0.48, cy + r * 0.32);

    // 針
    const clamped = Math.max(0, Math.min(1, valueRatio));
    const needleA = startA + clamped * span;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(needleA) * (r * 0.82), cy + Math.sin(needleA) * (r * 0.82));
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.restore();
  }

  update(state, force = false) {
    const now = performance.now();
    if (!force && now - this._lastDrawTime < 33) return;
    this._lastDrawTime = now;

    const { ctx, canvas } = this;
    ctx.fillStyle = '#070a0d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const speedKmh = Math.abs(state.speedKmh || 0);
    const rpm = state.rpm || 600;
    const airKpa = state.airPressureKpa || 800;

    if (this.specId === 'erga') {
      // エルガ：左タコ・中央液晶・右スピード＋下部エア圧バー
      this._drawDial(98, 108, 76, rpm / 3000, '30', 'x100rpm', 'TACHO', '#38bdf8');
      this._drawDial(414, 108, 76, speedKmh / 100, '100', 'km/h', 'SPEED', '#fb923c');

      // 中央マルチ液晶
      ctx.fillStyle = '#0b2239';
      ctx.fillRect(190, 32, 132, 134);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(190, 32, 132, 134);

      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`GEAR: D${state.gear || 1}`, 256, 56);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 28px monospace';
      ctx.fillText(`${Math.round(speedKmh)} km/h`, 256, 92);

      // エア圧表示
      ctx.fillStyle = airKpa < 550 ? '#f87171' : '#34d399';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`AIR ${Math.round(airKpa)}kPa`, 256, 124);

      // ドア / ニーリングインジケータ
      ctx.fillStyle = state.doorOpen ? '#ef4444' : '#22c55e';
      ctx.fillRect(198, 138, 56, 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(state.doorOpen ? '扉開' : '閉鎖', 226, 152);

      ctx.fillStyle = state.kneeling ? '#f59e0b' : '#334155';
      ctx.fillRect(260, 138, 54, 20);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('KNL', 287, 152);
    } else {
      // エアロスター：左大型タコ＋右大型スピード＋中央下デュアルエア圧針計
      ctx.fillStyle = '#0b1914';
      ctx.fillRect(8, 8, 496, 208);

      this._drawDial(104, 102, 74, rpm / 3000, '30', 'rpm', 'FUSO TACHO', '#4ade80');
      this._drawDial(408, 102, 74, speedKmh / 100, '100', 'km/h', 'SPEED', '#facc15');
      this._drawDial(256, 146, 52, (airKpa - 300) / 700, '1000', 'kPa', 'AIR', '#f87171');

      ctx.fillStyle = '#bbf7d0';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`AT-${state.gear || 1}  ${Math.round(speedKmh)}km/h`, 256, 46);
      ctx.fillStyle = state.doorOpen ? '#ef4444' : '#10b981';
      ctx.fillRect(206, 58, 100, 22);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(state.doorOpen ? 'DOOR OPEN' : 'INTERLOCK OK', 256, 73);
    }

    // 上部ウィンカー / ハザード表示灯
    if (state.winkerLeft || state.hazard) {
      ctx.fillStyle = state.winkerBlink ? '#22c55e' : '#14532d';
      ctx.fillRect(22, 12, 34, 14);
    }
    if (state.winkerRight || state.hazard) {
      ctx.fillStyle = state.winkerBlink ? '#22c55e' : '#14532d';
      ctx.fillRect(456, 12, 34, 14);
    }

    this.texture.needsUpdate = true;
  }
}

export class DynamicFareDisplay {
  constructor() {
    const { canvas, ctx } = createCanvas(512, 192);
    this.canvas = canvas;
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.update({ stopName: '横浜駅西口', nextStopName: '岡野町', stopRequest: false });
  }

  update({
    stopName,
    nextStopName,
    stopRequest,
    fare = 220,
    routeLabel = '相鉄バス',
    isVerification = false,
  }) {
    const { ctx, canvas } = this;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0b6b46';
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isVerification ? '相鉄バス  狭隘路離合検証' : routeLabel, 18, 31);

    if (isVerification) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('検証ルート / VERIFICATION', 20, 78);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 30px "Noto Sans JP", sans-serif';
      ctx.fillText(stopName || '市沢町 ⇔ 環2市沢下町', 20, 120);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(16, 138, 480, 42);
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('バス停乗降アクション無効', 256, 165);

      this.texture.needsUpdate = true;
      return;
    }

    ctx.textAlign = 'right';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`運賃 ¥${fare}`, 492, 31);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('つぎは / NEXT', 20, 78);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px "Noto Sans JP", sans-serif';
    ctx.fillText(nextStopName || stopName || '終点', 20, 120);

    if (stopRequest) {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(16, 138, 480, 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('● つぎ とまります ●', 256, 167);
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(16, 138, 480, 42);
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('降車の際はブザーをお押しください', 256, 165);
    }

    this.texture.needsUpdate = true;
  }
}
