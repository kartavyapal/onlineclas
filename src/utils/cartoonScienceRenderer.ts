import { AdultSceneKey } from '../data/adultScienceCourses';
import { LectureLanguageMode } from '../types/course';

function wrapShortText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number = 2
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const cand = current ? `${current} ${w}` : w;
    if (ctx.measureText(cand).width <= maxWidth) {
      current = cand;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function drawGyanDidiCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number,
  isPlaying: boolean,
  quote: string,
  lang: LectureLanguageMode
) {
  const bob = isPlaying ? Math.sin(t * 2.6) * 3 : 0;
  const cy = y + bob;
  const blink = isPlaying && Math.sin(t * 1.3) > 0.96;

  ctx.save();

  // Speech bubble to the left of Gyan Didi
  if (quote) {
    const bx = x - 265;
    const by = cy - 42;
    const bw = 228;
    const bh = 66;
    ctx.fillStyle = '#FEF9C3';
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();

    // Tail pointing to character
    ctx.beginPath();
    ctx.moveTo(bx + bw, by + 26);
    ctx.lineTo(bx + bw + 14, by + 33);
    ctx.lineTo(bx + bw, by + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#713F12';
    ctx.font = '700 12px sans-serif';
    ctx.fillText(lang === 'hi' ? 'ज्ञान दीदी:' : 'Gyan Didi:', bx + 12, by + 19);

    ctx.fillStyle = '#1E293B';
    ctx.font = '600 12.5px sans-serif';
    const qLines = wrapShortText(ctx, quote, bw - 22, 2);
    qLines.forEach((line, idx) => {
      ctx.fillText(line, bx + 12, by + 38 + idx * 16);
    });
  }

  // Shoulders / Kurta
  ctx.fillStyle = '#0284C7';
  ctx.beginPath();
  ctx.roundRect(x - 24, cy + 16, 48, 36, 14);
  ctx.fill();

  // Hair bun
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(x + 18, cy - 22, 11, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.arc(x, cy, 22, 0, Math.PI * 2);
  ctx.fill();

  // Hair crown
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(x, cy - 5, 22, Math.PI, Math.PI * 2);
  ctx.fill();

  // Glasses
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x - 7, cy - 1, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7, cy - 1, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 1, cy - 1);
  ctx.lineTo(x + 1, cy - 1);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#0F172A';
  if (blink) {
    ctx.fillRect(x - 10, cy - 1, 6, 1.8);
    ctx.fillRect(x + 4, cy - 1, 6, 1.8);
  } else {
    ctx.beginPath();
    ctx.arc(x - 7, cy - 1, 2, 0, Math.PI * 2);
    ctx.arc(x + 7, cy - 1, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm Smile
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, cy + 5, 7, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Pointing arm up toward animation stage
  const armWave = isPlaying ? Math.sin(t * 4) * 5 : 0;
  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 20, cy + 24);
  ctx.lineTo(x - 38, cy + 6 + armWave);
  ctx.stroke();

  ctx.restore();
}

export function drawCartoonAdultScienceScene(
  ctx: CanvasRenderingContext2D,
  sceneKey: AdultSceneKey,
  lang: LectureLanguageMode,
  t: number,
  isPlaying: boolean,
  characterQuote: string,
  chapterIndex: number = 1
) {
  const isHi = lang === 'hi';
  // Storybook Panel Frame on Right (x: 790..1240, y: 48..605)
  const px = 790;
  const py = 48;
  const pw = 450;
  const ph = 556;

  ctx.save();
  const cardGrad = ctx.createLinearGradient(px, py, px, py + ph);
  cardGrad.addColorStop(0, '#12223C');
  cardGrad.addColorStop(1, '#0B162B');
  ctx.fillStyle = cardGrad;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 18);
  ctx.fill();
  ctx.stroke();

  // Header Badge inside Cartoon Box
  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 13px monospace';
  ctx.fillText(
    isHi
      ? `कार्टून साइंस स्टोरी · भाग 0${chapterIndex}/08`
      : `CARTOON SCIENCE STORY · 0${chapterIndex}/08`,
    px + 20,
    py + 28
  );

  // Chapter progress step dots
  for (let d = 1; d <= 8; d += 1) {
    const dotX = px + pw - 130 + (d - 1) * 15;
    const dotY = py + 23;
    ctx.fillStyle = d <= chapterIndex ? '#FACC15' : 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.arc(dotX, dotY, d === chapterIndex ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center of animation illustration area
  const cx = px + pw / 2;
  const cy = py + 235;
  const labelY = py + 412;

  ctx.textAlign = 'center';

  switch (sceneKey) {
    case 'body_heart': {
      // Pulsing cartoon heart + oxygen pipe loop
      const pulse = 1 + (isPlaying ? Math.abs(Math.sin(t * 3.8)) * 0.14 : 0.05);
      // Pipe loop
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.roundRect(cx - 140, cy - 95, 280, 190, 48);
      ctx.stroke();

      // Moving blood droplets around loop
      for (let i = 0; i < 6; i += 1) {
        const u = ((isPlaying ? t * 0.35 : 0.1) + i / 6) % 1;
        let dx = cx;
        let dy = cy;
        if (u < 0.25) {
          dx = cx - 140 + (u / 0.25) * 280;
          dy = cy - 95;
        } else if (u < 0.5) {
          dx = cx + 140;
          dy = cy - 95 + ((u - 0.25) / 0.25) * 190;
        } else if (u < 0.75) {
          dx = cx + 140 - ((u - 0.5) / 0.25) * 280;
          dy = cy + 95;
        } else {
          dx = cx - 140;
          dy = cy + 95 - ((u - 0.75) / 0.25) * 190;
        }
        ctx.fillStyle = i % 2 === 0 ? '#EF4444' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(dx, dy, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Heart shape
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.bezierCurveTo(-55, -10, -45, -52, 0, -24);
      ctx.bezierCurveTo(45, -52, 55, -10, 0, 34);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? '72 बार/मिनट पंप + ताज़ा ऑक्सीजन सप्लाई' : '72/min Heart Pump + Fresh Oxygen Flow',
        cx,
        labelY
      );
      break;
    }

    case 'body_digestion': {
      // Friendly food energy factory conveyor
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx - 165, cy - 75, 330, 150, 24);
      ctx.fill();
      ctx.stroke();

      const steps = isHi
        ? ['1. दाँत (मिक्सी)', '2. पेट (जूस)', '3. ऊर्जा']
        : ['1. Teeth (Mixie)', '2. Stomach', '3. Energy'];
      steps.forEach((lbl, i) => {
        const bx = cx - 110 + i * 110;
        const glow = isPlaying && Math.floor(t * 1.2) % 3 === i;
        ctx.fillStyle = glow ? '#F59E0B' : '#334155';
        ctx.beginPath();
        ctx.arc(bx, cy - 8, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = glow ? '#0F172A' : '#F8FAFC';
        ctx.font = '700 13px sans-serif';
        ctx.fillText(lbl, bx, cy + 48);
      });

      // Moving energy packet
      const prog = isPlaying ? (t * 0.4) % 1 : 0.35;
      const fx = cx - 120 + prog * 240;
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(fx, cy - 8, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'खाना → रसोई फैक्ट्री → ताकत' : 'Food → Stomach Factory → Daily Energy',
        cx,
        labelY
      );
      break;
    }

    case 'body_breathing': {
      const expand = 1 + (isPlaying ? Math.sin(t * 2.1) * 0.15 : 0.06);
      // Windpipe
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(cx - 12, cy - 110, 24, 65);
      // Left & Right Lungs
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.ellipse(cx - 52, cy + 5, 42 * expand, 64 * expand, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 52, cy + 5, 42 * expand, 64 * expand, -0.15, 0, Math.PI * 2);
      ctx.fill();

      // O2 rising/falling bubbles
      const offset = isPlaying ? (t * 40) % 70 : 25;
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(cx, cy - 110 + offset, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'फेफड़ों के गुब्बारे: ऑक्सीजन अंदर, CO2 बाहर' : 'Lung Balloons: Oxygen In, CO2 Out',
        cx,
        labelY
      );
      break;
    }

    case 'body_brain': {
      // Glowing sleeping brain + memory stars
      ctx.fillStyle = '#A78BFA';
      ctx.beginPath();
      ctx.arc(cx - 24, cy - 5, 44, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 5, 44, 0, Math.PI * 2);
      ctx.arc(cx, cy - 30, 42, 0, Math.PI * 2);
      ctx.fill();

      // Sparking memory stars
      for (let i = 0; i < 5; i += 1) {
        const ang = (isPlaying ? t * 0.8 : 0.2) + (i * Math.PI * 2) / 5;
        const sx = cx + Math.cos(ang) * 105;
        const sy = cy - 10 + Math.sin(ang) * 85;
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.arc(sx, sy, 7 + Math.sin(t * 3 + i) * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? '7–8 घंटे नींद = दिमाग का मेमोरी बैकअप' : '7-8 Hr Sleep = Brain Night Cleanup & Backup',
        cx,
        labelY
      );
      break;
    }

    case 'body_immunity': {
      // Shield chasing germs
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 75);
      ctx.lineTo(cx + 58, cy - 45);
      ctx.quadraticCurveTo(cx + 52, cy + 35, cx, cy + 68);
      ctx.quadraticCurveTo(cx - 52, cy + 35, cx - 58, cy - 45);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 22px sans-serif';
      ctx.fillText('WBC', cx, cy + 6);

      // Orbiting germs kept outside
      for (let i = 0; i < 4; i += 1) {
        const ang = (isPlaying ? t * 1.4 : 0.5) + i * 1.57;
        const gx = cx + Math.cos(ang) * 115;
        const gy = cy + Math.sin(ang) * 90;
        ctx.fillStyle = '#84CC16';
        ctx.beginPath();
        ctx.arc(gx, gy, 13, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'सफेद सिपाही (WBC) सुरक्षा गार्ड' : 'White Blood Cell Security Guards',
        cx,
        labelY
      );
      break;
    }

    case 'kitchen_heat': {
      // Cartoon Pressure Cooker + bouncing whistle + steam puffs
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(cx - 75, cy - 25, 150, 110, 18);
      ctx.fill();
      // Lid
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx - 82, cy - 38, 164, 18);
      // Bouncing Whistle
      const whistleJump = isPlaying ? Math.abs(Math.sin(t * 5)) * 14 : 0;
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(cx - 12, cy - 64 - whistleJump, 24, 26, 6);
      ctx.fill();

      // Steam puffs
      for (let i = 0; i < 3; i += 1) {
        const rise = isPlaying ? ((t * 45 + i * 24) % 70) : i * 20;
        ctx.fillStyle = 'rgba(248, 250, 252, 0.7)';
        ctx.beginPath();
        ctx.arc(cx - 15 + i * 15, cy - 75 - rise, 11 + i * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flame underneath
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(cx - 28, cy + 102, 12, 0, Math.PI * 2);
      ctx.arc(cx, cy + 104, 15, 0, Math.PI * 2);
      ctx.arc(cx + 28, cy + 102, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'फंसी भाप (120°C) = दाल जल्दी तैयार!' : 'Trapped Steam Pressure (120°C) = Fast Cooking!',
        cx,
        labelY
      );
      break;
    }

    case 'kitchen_acid_base': {
      // pH Balance Seesaw + lemon vs baking soda bubbles
      const tilt = isPlaying ? Math.sin(t * 2) * 0.14 : 0;
      ctx.save();
      ctx.translate(cx, cy + 30);
      ctx.rotate(tilt);
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(-130, -8, 260, 14);
      // Left: Acid (Lemon)
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(-95, -34, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 13px sans-serif';
      ctx.fillText(isHi ? 'एसिड' : 'Acid', -95, -30);

      // Right: Base (Baking Soda)
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(95, -34, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.fillText(isHi ? 'बेस' : 'Base', 95, -30);
      ctx.restore();

      // Fizz bubbles in center
      for (let i = 0; i < 5; i += 1) {
        const yOff = isPlaying ? ((t * 50 + i * 20) % 85) : i * 15;
        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(cx - 24 + i * 12, cy - yOff, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'खट्टा (Acid) + क्षारीय (Base) = शांत संतुलन' : 'Acid + Base = Calm Neutral Balance',
        cx,
        labelY
      );
      break;
    }

    case 'kitchen_soap': {
      // Yellow oil blob lifted by blue soap micelle rings
      const lift = isPlaying ? Math.sin(t * 2.2) * 20 : 0;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx, cy - lift, 34, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 10; i += 1) {
        const ang = (i * Math.PI * 2) / 10 + (isPlaying ? t : 0);
        const sx = cx + Math.cos(ang) * 52;
        const sy = cy - lift + Math.sin(ang) * 52;
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(sx, sy, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'साबुन की दोमुँही टीम: तेल पकड़कर पानी से बहाए' : 'Soap Agents Trap Oil & Wash It Away',
        cx,
        labelY
      );
      break;
    }

    case 'kitchen_ferment': {
      // Batter bowl rising with probiotic bubbles
      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.arc(cx, cy + 25, 92, 0, Math.PI);
      ctx.fill();

      const puff = isPlaying ? Math.abs(Math.sin(t * 1.8)) * 18 : 8;
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16 - puff * 0.5, 84, 34 + puff, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 6; i += 1) {
        const bx = cx - 55 + i * 22;
        const by = cy - 10 - ((isPlaying ? t * 30 + i * 14 : i * 10) % 55);
        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'अच्छे बैक्टीरिया = दही व फूला स्पंजी इडली-डोसा' : 'Friendly Bacteria = Curd & Fluffy Batter',
        cx,
        labelY
      );
      break;
    }

    case 'kitchen_nutrition': {
      // Colorful 4-slice Thali Wheel
      const colors = ['#22C55E', '#F59E0B', '#38BDF8', '#FB7185'];
      const labels = isHi
        ? ['सब्ज़ी', 'दाल', 'रोटी', 'फल']
        : ['Veggies', 'Dal', 'Roti', 'Fruits'];
      const rot = isPlaying ? t * 0.25 : 0;
      for (let i = 0; i < 4; i += 1) {
        const start = rot + (i * Math.PI) / 2;
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, 95, start, start + Math.PI / 2 - 0.06);
        ctx.closePath();
        ctx.fill();

        const mid = start + Math.PI / 4;
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 14px sans-serif';
        ctx.fillText(labels[i], cx + Math.cos(mid) * 56, cy + Math.sin(mid) * 56);
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'रंग-बिरंगी संतुलित थाली = पूरी सेहत' : 'Balanced Colorful Thali = Complete Energy',
        cx,
        labelY
      );
      break;
    }

    case 'tech_electricity': {
      // Closed circuit + MCB switch + glowing bulb + flowing electrons
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cx - 125, cy - 75, 250, 150, 20);
      ctx.stroke();

      // Bulb at top
      const glow = isPlaying ? 0.8 + Math.sin(t * 4) * 0.2 : 0.9;
      ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
      ctx.beginPath();
      ctx.arc(cx, cy - 75, 28, 0, Math.PI * 2);
      ctx.fill();

      // Flowing electrons
      for (let i = 0; i < 5; i += 1) {
        const u = ((isPlaying ? t * 0.45 : 0.1) + i * 0.2) % 1;
        const ex = cx - 125 + u * 250;
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(ex, cy + 75, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'बंद रास्ता = बल्ब जलेगा | MCB = सुरक्षा रक्षक' : 'Closed Circuit = Glow | MCB = Safety Switch',
        cx,
        labelY
      );
      break;
    }

    case 'tech_cooling': {
      // Cold inside vs warm exhaust outside
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.roundRect(cx - 90, cy - 95, 115, 190, 14);
      ctx.fill();
      ctx.fillStyle = '#0369A1';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(isHi ? 'अंदर ठंडा' : 'Cool In', cx - 32, cy);

      // Heat waves escaping back
      for (let i = 0; i < 3; i += 1) {
        const hx = cx + 45 + ((isPlaying ? t * 40 + i * 25 : i * 25) % 85);
        ctx.fillStyle = '#FB923C';
        ctx.beginPath();
        ctx.arc(hx, cy - 40 + i * 40, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'फ्रिज अंदर की गर्मी खींचकर पीछे बाहर फेंकता है' : 'Fridge Pulls Heat Out & Throws It Behind',
        cx,
        labelY
      );
      break;
    }

    case 'tech_wireless': {
      // Tower radiating radio waves to phone
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - 105, cy + 75);
      ctx.lineTo(cx - 90, cy - 60);
      ctx.lineTo(cx - 75, cy + 75);
      ctx.stroke();

      for (let r = 1; r <= 3; r += 1) {
        const rad = r * 28 + (isPlaying ? (t * 32) % 28 : 0);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx - 90, cy - 60, rad, -0.5, 0.7);
        ctx.stroke();
      }

      // Phone on right
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(cx + 65, cy - 55, 68, 120, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'हवा में अदृश्य रेडियो तरंगों से चलता इंटरनेट' : 'Invisible Radio Waves Carry Data & Calls',
        cx,
        labelY
      );
      break;
    }

    case 'tech_motor': {
      // Spinning fan blades
      const spin = isPlaying ? t * 4.5 : 0.3;
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fill();

      for (let b = 0; b < 3; b += 1) {
        const ang = spin + (b * Math.PI * 2) / 3;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.ellipse(58, 0, 44, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'बिजली + चुंबक की धक्का-मुक्की = घूमता पंखा' : 'Electricity + Magnet Push = Spinning Fan',
        cx,
        labelY
      );
      break;
    }

    case 'tech_solar': {
      // Sun rays hitting solar panel lighting house
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 95, cy - 95, 34, 0, Math.PI * 2);
      ctx.fill();

      // Solar Panel
      ctx.fillStyle = '#1D4ED8';
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 65, cy - 10, 130, 75, 8);
      ctx.fill();
      ctx.stroke();

      // Glowing ray dot
      const u = isPlaying ? (t * 0.8) % 1 : 0.4;
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(cx - 95 + u * 95, cy - 95 + u * 95, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'सूरज की धूप → सोलर प्लेट → मुफ्त घर की बिजली' : 'Sunlight → Solar Panel → Clean Free Power',
        cx,
        labelY
      );
      break;
    }

    case 'nature_rain': {
      // Sun + Sea + Cloud + Raindrops
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 115, cy - 95, 28, 0, Math.PI * 2);
      ctx.fill();

      // Cloud
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(cx + 25, cy - 75, 34, 0, Math.PI * 2);
      ctx.arc(cx + 62, cy - 68, 28, 0, Math.PI * 2);
      ctx.arc(cx - 10, cy - 68, 26, 0, Math.PI * 2);
      ctx.fill();

      // Falling rain
      for (let i = 0; i < 4; i += 1) {
        const ry = cy - 30 + ((isPlaying ? t * 75 + i * 24 : i * 20) % 90);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(cx - 5 + i * 22, ry, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sea base
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(cx - 150, cy + 68, 300, 32);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'धूप से भाप → ठंडे बादल → बारिश' : 'Sun Heat → Vapour → Cloud → Rain',
        cx,
        labelY
      );
      break;
    }

    case 'nature_seasons': {
      // Sun in center + Orbiting Earth
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 105, 0, Math.PI * 2);
      ctx.stroke();

      const ang = isPlaying ? t * 0.7 : 0.8;
      const ex = cx + Math.cos(ang) * 105;
      const ey = cy + Math.sin(ang) * 105;
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(ex, ey, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'झुकी धरती के चक्कर से बदलते हैं मौसम' : 'Tilted Earth Orbit Creates Summer & Winter',
        cx,
        labelY
      );
      break;
    }

    case 'nature_lightning': {
      // Dark thundercloud + lightning bolt + safe house
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(cx - 35, cy - 82, 34, 0, Math.PI * 2);
      ctx.arc(cx + 15, cy - 88, 38, 0, Math.PI * 2);
      ctx.arc(cx + 55, cy - 78, 30, 0, Math.PI * 2);
      ctx.fill();

      const flash = !isPlaying || Math.sin(t * 6) > 0;
      if (flash) {
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx + 10, cy - 52);
        ctx.lineTo(cx - 12, cy - 8);
        ctx.lineTo(cx + 14, cy - 8);
        ctx.lineTo(cx - 15, cy + 45);
        ctx.stroke();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'बिजली चमकते समय पक्के घर के अंदर रहें' : 'Stay Inside Pucca Home During Lightning',
        cx,
        labelY
      );
      break;
    }

    case 'nature_plants': {
      // Sun + Green Leaf turning CO2 into O2
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 95, cy - 90, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, 72, 42, -0.35, 0, Math.PI * 2);
      ctx.fill();

      // Rising O2 bubbles
      for (let i = 0; i < 4; i += 1) {
        const y = cy - 20 - ((isPlaying ? t * 40 + i * 18 : i * 16) % 75);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(cx + 20 + i * 16, y, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'धूप + हरा पत्ता = ताज़ी ऑक्सीजन' : 'Sunlight + Green Leaf = Fresh Oxygen',
        cx,
        labelY
      );
      break;
    }

    case 'nature_space':
    default: {
      // Earth + orbiting Moon lit by Sun
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 140, cy, 30, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(cx + 25, cy, 36, 0, Math.PI * 2);
      ctx.fill();

      const ang = isPlaying ? t * 0.9 : 0.6;
      const mx = cx + 25 + Math.cos(ang) * 90;
      const my = cy + Math.sin(ang) * 90;
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(mx, my, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(
        isHi ? 'सूरज की रोशनी से चमकता गोल चाँद' : 'Round Moon Shines by Sunlight Angle',
        cx,
        labelY
      );
      break;
    }
  }

  if (chapterIndex === 5 || chapterIndex === 8) {
    for (let k = 0; k < 6; k += 1) {
      const ang = (isPlaying ? t * 1.8 : 0.4) + k * (Math.PI / 3);
      const sx = cx + Math.cos(ang) * 182;
      const sy = cy - 12 + Math.sin(ang) * 140;
      ctx.fillStyle = k % 2 === 0 ? '#FACC15' : '#34D399';
      ctx.font = '700 16px sans-serif';
      ctx.fillText('✦', sx, sy);
    }
  }

  ctx.textAlign = 'left';

  // Presenter Gyan Didi at bottom-right of Cartoon Card
  drawGyanDidiCharacter(
    ctx,
    px + pw - 54,
    py + ph - 62,
    t,
    isPlaying,
    characterQuote,
    lang
  );

  ctx.restore();
}
