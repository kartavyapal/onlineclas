import { CourseLesson } from '../types/course';
import { getBackupModuleMetaByLessonId } from '../data/backupCoursesAndScience';
import { LectureSubjectKind } from './class1To10LectureContent';

export type FunSceneKey =
  | 'systems_cloud'
  | 'battery_ions'
  | 'maths_shapes'
  | 'maths_counting'
  | 'maths_fractions'
  | 'maths_algebra_graph'
  | 'science_plants'
  | 'science_body'
  | 'science_animals'
  | 'science_chemistry'
  | 'science_light_sound'
  | 'science_space_force'
  | 'science_electric'
  | 'lang_phonics_varnamala'
  | 'lang_grammar_story'
  | 'social_earth_geo'
  | 'social_history_time'
  | 'social_civics_eco'
  | 'cs_coding_robot';

export function resolveFunSceneKey(
  lesson: CourseLesson,
  subjectKind: LectureSubjectKind
): FunSceneKey {
  const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
  if (backupMeta) return backupMeta.sceneKey;
  if (lesson.id === 'lesson-2-distributed-systems') return 'systems_cloud';
  if (lesson.id === 'lesson-3-battery-chemistry') return 'battery_ions';

  const txt =
    `${lesson.id} ${lesson.title} ${lesson.subtitle} ${lesson.topicContext}`.toLowerCase();

  if (subjectKind === 'maths') {
    if (
      /shape|triangle|circle|quadrilateral|polygon|angle|mensuration|area|perimeter|volume|cone|sphere|symmetry|solid|geometry|euclid|lines/.test(
        txt
      )
    ) {
      return 'maths_shapes';
    }
    if (
      /fraction|decimal|percent|ratio|proportion|profit|loss|discount|interest|money|coin/.test(
        txt
      )
    ) {
      return 'maths_fractions';
    }
    if (
      /algebra|equation|polynomial|quadratic|trigonometry|coordinate|graph|probability|statistic|exponent|progression|linear/.test(
        txt
      )
    ) {
      return 'maths_algebra_graph';
    }
    return 'maths_counting';
  }

  if (subjectKind === 'science') {
    if (
      /plant|seed|forest|crop|photosynthesis|leaf|flower|agriculture|food resource|nutrition in plant/.test(
        txt
      )
    ) {
      return 'science_plants';
    }
    if (
      /human|body|heart|digest|teeth|respir|breath|brain|nervous|skeletal|cell|tissue|reproduc|heredity|adolescence|microorganism|disease|control/.test(
        txt
      )
    ) {
      return 'science_body';
    }
    if (
      /animal|bird|habitat|living organism|food chain|environment|wildlife|conservation/.test(
        txt
      )
    ) {
      return 'science_animals';
    }
    if (
      /acid|base|salt|chem|atom|mole|matter|carbon|metal|combustion|flame|separation|pure|solution|material/.test(
        txt
      )
    ) {
      return 'science_chemistry';
    }
    if (/light|shadow|mirror|lens|eye|sound|wave|reflection|refraction/.test(txt)) {
      return 'science_light_sound';
    }
    if (/electric|magnet|circuit|current|electro/.test(txt)) {
      return 'science_electric';
    }
    return 'science_space_force';
  }

  if (subjectKind === 'hindi' || subjectKind === 'english') {
    if (
      /alphabet|vowel|phonics|cvc|वर्ण|मात्रा|संयुक्ताक्षर|स्वर|व्यंजन|गिनती|rhyming|poem|कविता/.test(
        txt
      )
    ) {
      return 'lang_phonics_varnamala';
    }
    return 'lang_grammar_story';
  }

  if (subjectKind === 'cs') {
    return 'cs_coding_robot';
  }

  // Social Studies
  if (
    /history|revolt|revolution|kingdom|mughal|ashoka|harappa|nationalism|industrial|print|early human|freedom|1857|vedic|sultan/.test(
      txt
    )
  ) {
    return 'social_history_time';
  }
  if (
    /civics|pol sci|democracy|constitution|parliament|government|panchayat|judiciary|rights|economy|economics|money|credit|sector|globalisation|consumer|market|food security/.test(
      txt
    )
  ) {
    return 'social_civics_eco';
  }
  return 'social_earth_geo';
}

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

function getChapterReactionQuote(
  chapterIndex: number,
  isHindi: boolean,
  shortCaption: string
): string {
  if (isHindi) {
    switch (chapterIndex) {
      case 1:
        return 'चलो दोस्तों! आज एक मज़ेदार कहानी से शुरू करते हैं!';
      case 2:
      case 3:
      case 4:
        return 'वाह! चित्र देखकर हर नियम एक सेकंड में याद होगा!';
      case 5:
        return 'शाबाश! अब देखें इसे रोज़मर्रा में कैसे लगाएं!';
      case 6:
        return 'सुपर! दोनों उदाहरण कदम-दर-कदम हल हो गए!';
      case 7:
        return 'सावधान! इन 3 आम गलतियों से हमेशा बचकर रहें!';
      case 8:
      default:
        return 'बधाई चैंपियन! अब 80%+ टेस्ट के लिए तैयार हैं!';
    }
  }

  switch (chapterIndex) {
    case 1:
      return "Let's dive into this fun story adventure together!";
    case 2:
    case 3:
    case 4:
      return 'Look closely at the animation — crystal clear!';
    case 5:
      return 'Awesome! Watch all rules click together now!';
    case 6:
      return 'Boom! Step-by-step solved example unlocked!';
    case 7:
      return 'Alert! Dodge these common test traps!';
    case 8:
    default:
      return shortCaption
        ? 'Champion recap done! Time to ace the 80%+ Test!'
        : 'You mastered every chapter! Ready for the Quiz!';
  }
}

function drawSparkyBuddyCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number,
  isPlaying: boolean,
  quote: string,
  isHindi: boolean,
  chapterIndex: number
) {
  const bob = isPlaying ? Math.sin(t * 3.1) * 3.5 : 0;
  const cy = y + bob;
  const blink = isPlaying && Math.sin(t * 1.4) > 0.96;

  ctx.save();

  // Speech bubble to the left of Mentor Buddy
  if (quote) {
    const bx = x - 275;
    const by = cy - 42;
    const bw = 236;
    const bh = 66;
    ctx.fillStyle = '#FEF9C3';
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx + bw, by + 26);
    ctx.lineTo(bx + bw + 14, by + 33);
    ctx.lineTo(bx + bw, by + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#854D0E';
    ctx.font = '700 11.5px sans-serif';
    ctx.fillText(isHindi ? 'गुरुजी मित्र:' : 'Prof. Sparky:', bx + 12, by + 18);

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 12.5px sans-serif';
    const qLines = wrapShortText(ctx, quote, bw - 22, 2);
    qLines.forEach((line, idx) => {
      ctx.fillText(line, bx + 12, by + 37 + idx * 16);
    });
  }

  // Cheerful Mentor Jacket
  ctx.fillStyle = chapterIndex === 7 ? '#D97706' : '#0EA5E9';
  ctx.beginPath();
  ctx.roundRect(x - 24, cy + 16, 48, 36, 14);
  ctx.fill();

  // Tie / Collar badge
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(x - 6, cy + 16);
  ctx.lineTo(x + 6, cy + 16);
  ctx.lineTo(x, cy + 32);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.arc(x, cy, 22, 0, Math.PI * 2);
  ctx.fill();

  // Fun Graduation / Adventure Cap
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(x, cy - 18, 25, 7, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(x - 14, cy - 26, 28, 10, 4);
  ctx.fill();
  // Cap tassel
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 18, cy - 18);
  ctx.lineTo(x + 22, cy - 6 + Math.sin(t * 4) * 2);
  ctx.stroke();

  // Round glasses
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

  // Cheerful smile
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, cy + 5, 7, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Animated pointer stick waving up
  const wave = isPlaying ? Math.sin(t * 4.5) * 6 : 0;
  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 20, cy + 24);
  ctx.lineTo(x - 36, cy + 7 + wave);
  ctx.stroke();

  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 36, cy + 7 + wave);
  ctx.lineTo(x - 54, cy - 18 + wave);
  ctx.stroke();

  ctx.restore();
}

export function drawFunChapterScene(
  ctx: CanvasRenderingContext2D,
  sceneKey: FunSceneKey,
  subjectKind: LectureSubjectKind,
  isHindi: boolean,
  chapterIndex: number,
  chapterTitle: string,
  t: number,
  isPlaying: boolean
) {
  const px = 786;
  const py = 46;
  const pw = 454;
  const ph = 560;

  ctx.save();

  // Vibrant subject-themed storybook stage background
  const palette: Record<
    LectureSubjectKind,
    { top: string; bot: string; border: string; accent: string }
  > = {
    maths: {
      top: '#172554',
      bot: '#0F172A',
      border: 'rgba(56, 189, 248, 0.55)',
      accent: '#38BDF8',
    },
    science: {
      top: '#064E3B',
      bot: '#0B172A',
      border: 'rgba(52, 211, 153, 0.55)',
      accent: '#34D399',
    },
    english: {
      top: '#3B0764',
      bot: '#17102E',
      border: 'rgba(192, 132, 252, 0.55)',
      accent: '#E879F9',
    },
    hindi: {
      top: '#7C2D12',
      bot: '#1C1427',
      border: 'rgba(251, 191, 36, 0.55)',
      accent: '#FBBF24',
    },
    social: {
      top: '#0C4A6E',
      bot: '#0F172A',
      border: 'rgba(45, 212, 191, 0.55)',
      accent: '#2DD4BF',
    },
    cs: {
      top: '#1E1B4B',
      bot: '#090D24',
      border: 'rgba(129, 140, 248, 0.55)',
      accent: '#818CF8',
    },
  };
  const pal = palette[subjectKind] || palette.science;

  const bgGrad = ctx.createLinearGradient(px, py, px, py + ph);
  bgGrad.addColorStop(0, pal.top);
  bgGrad.addColorStop(1, pal.bot);
  ctx.fillStyle = bgGrad;
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 20);
  ctx.fill();
  ctx.stroke();

  // Gentle twinkling cartoon stars inside panel
  for (let s = 0; s < 10; s += 1) {
    const sx = px + 34 + ((s * 97) % (pw - 68));
    const sy = py + 58 + ((s * 61) % 340);
    const r = 1.6 + (isPlaying ? Math.abs(Math.sin(t * 2 + s)) * 2.2 : 0.8);
    ctx.fillStyle = s % 2 === 0 ? 'rgba(250, 204, 21, 0.45)' : 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Top Header Badge inside Fun Cartoon Box
  ctx.fillStyle = pal.accent;
  ctx.font = '700 13px monospace';
  ctx.fillText(
    isHindi
      ? `मज़ेदार कार्टून दृश्य · भाग 0${chapterIndex}/08`
      : `FUN CARTOON SCENE · 0${chapterIndex}/08`,
    px + 20,
    py + 29
  );

  // Subtle step dots for Chapters 1..8
  for (let d = 1; d <= 8; d += 1) {
    const dotX = px + pw - 134 + (d - 1) * 15;
    const dotY = py + 24;
    ctx.fillStyle = d <= chapterIndex ? '#FACC15' : 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.arc(dotX, dotY, d === chapterIndex ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const cx = px + pw / 2;
  const cy = py + 228;
  const labelY = py + 402;
  ctx.textAlign = 'center';

  switch (sceneKey) {
    case 'systems_cloud': {
      // Load Balancer traffic cop directing glowing packet cars to Servers + Redis Turbo
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx - 165, cy - 34, 90, 68, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 12px sans-serif';
      ctx.fillText('Load', cx - 120, cy - 4);
      ctx.fillText('Balancer', cx - 120, cy + 14);

      // Right server + Redis cache cards
      const nodes = [
        { y: cy - 78, name: 'App Server A', color: '#22C55E' },
        { y: cy, name: 'Redis Cache ⚡', color: '#F59E0B' },
        { y: cy + 78, name: 'DB Replicas', color: '#A855F7' },
      ];
      nodes.forEach((n, idx) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 75, cy);
        ctx.lineTo(cx + 42, n.y);
        ctx.stroke();

        // Moving packet ball along wire
        const u = ((isPlaying ? t * 0.7 : 0.4) + idx * 0.3) % 1;
        const bx = cx - 75 + (cx + 42 - (cx - 75)) * u;
        const by = cy + (n.y - cy) * u;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(cx + 42, n.y - 24, 128, 48, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '700 12.5px sans-serif';
        ctx.fillText(n.name, cx + 106, n.y + 5);
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Fast Traffic Routing + Redis Cache Boost!', cx, labelY);
      break;
    }

    case 'battery_ions': {
      // Anode | Electrolyte | Cathode + cute Li+ ions + smiling glowing bulb
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.roundRect(cx - 155, cy - 80, 56, 160, 10);
      ctx.fill();
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.roundRect(cx + 99, cy - 80, 56, 160, 10);
      ctx.fill();

      // Polymer Separator dashed line
      ctx.strokeStyle = '#FACC15';
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 88);
      ctx.lineTo(cx, cy + 88);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving happy Li+ ions
      for (let i = 0; i < 4; i += 1) {
        const phase = ((isPlaying ? t * 0.45 : 0.35) + i * 0.25) % 1;
        const ix = cx - 80 + phase * 160;
        const iy = cy - 45 + i * 30 + Math.sin(t * 4 + i) * 5;
        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(ix, iy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#052E16';
        ctx.font = '700 10px monospace';
        ctx.fillText('Li+', ix, iy + 3.5);
      }

      // Glowing bulb overhead powered by electron wire
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 127, cy - 80);
      ctx.lineTo(cx - 127, cy - 118);
      ctx.lineTo(cx + 127, cy - 118);
      ctx.lineTo(cx + 127, cy - 80);
      ctx.stroke();

      const glow = 16 + (isPlaying ? Math.sin(t * 5) * 4 : 2);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.beginPath();
      ctx.arc(cx, cy - 118, glow + 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx, cy - 118, glow, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Li+ Ions Flow Inside · Electrons Light the Bulb!', cx, labelY);
      break;
    }

    case 'maths_shapes': {
      // Friendly bouncing shapes with eyes + rotating protractor arc
      const hop = isPlaying ? Math.abs(Math.sin(t * 2.8)) * 14 : 4;
      // Happy Circle
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(cx - 105, cy - hop, 42, 0, Math.PI * 2);
      ctx.fill();
      // Cute eyes
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx - 117, cy - hop - 6, 3.5, 0, Math.PI * 2);
      ctx.arc(cx - 93, cy - hop - 6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx - 105, cy - hop + 4, 11, 0.2, Math.PI - 0.2);
      ctx.stroke();

      // Happy Triangle
      const rot = isPlaying ? Math.sin(t * 1.5) * 0.12 : 0;
      ctx.save();
      ctx.translate(cx + 5, cy - 10);
      ctx.rotate(rot);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(0, -56);
      ctx.lineTo(54, 42);
      ctx.lineTo(-54, 42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-12, 8, 3.5, 0, Math.PI * 2);
      ctx.arc(12, 8, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 16, 10, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.restore();

      // Happy Square
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.roundRect(cx + 76, cy - 38 + hop * 0.5, 76, 76, 14);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx + 101, cy - 10 + hop * 0.5, 3.5, 0, Math.PI * 2);
      ctx.arc(cx + 127, cy - 10 + hop * 0.5, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 114, cy + 4 + hop * 0.5, 10, 0.2, Math.PI - 0.2);
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Shapes, Angles & Area Friends!', cx, labelY);
      break;
    }

    case 'maths_counting': {
      // Colorful Number Train chugging smoothly
      const shift = isPlaying ? Math.sin(t * 2.2) * 14 : 0;
      const colors = ['#EF4444', '#F59E0B', '#22C55E', '#38BDF8'];
      const nums = ['1', '2', '3', '4'];
      // Track
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 180, cy + 56);
      ctx.lineTo(cx + 180, cy + 56);
      ctx.stroke();

      nums.forEach((n, idx) => {
        const bx = cx - 148 + idx * 82 + shift;
        const by = cy - 16 + Math.sin(t * 4 + idx) * 3;
        ctx.fillStyle = colors[idx];
        ctx.beginPath();
        ctx.roundRect(bx, by, 68, 56, 12);
        ctx.fill();

        // Wheels
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(bx + 16, cy + 48, 9, 0, Math.PI * 2);
        ctx.arc(bx + 52, cy + 48, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 24px sans-serif';
        ctx.fillText(n, bx + 34, by + 37);
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Number Train: Count, Add & Multiply!', cx, labelY);
      break;
    }

    case 'maths_fractions': {
      // Spinning colorful pizza with popping fraction slices
      const sliceColors = ['#FACC15', '#FB923C', '#EF4444', '#34D399'];
      const baseRot = isPlaying ? t * 0.4 : 0;
      for (let i = 0; i < 4; i += 1) {
        const a0 = baseRot + i * (Math.PI / 2);
        const a1 = a0 + Math.PI / 2 - 0.08;
        const popOut = i === Math.floor(t) % 4 && isPlaying ? 14 : 4;
        const mid = (a0 + a1) / 2;
        ctx.fillStyle = sliceColors[i];
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(mid) * popOut, cy + Math.sin(mid) * popOut);
        ctx.arc(
          cx + Math.cos(mid) * popOut,
          cy + Math.sin(mid) * popOut,
          84,
          a0,
          a1
        );
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14px monospace';
      ctx.fillText('1/4', cx, cy + 5);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Equal Slices = Fractions, % & Ratios!', cx, labelY);
      break;
    }

    case 'maths_algebra_graph': {
      // Animated LHS = RHS Balance Scale + Glowing Wave
      const tilt = isPlaying ? Math.sin(t * 2) * 0.09 : 0;
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 72);
      ctx.lineTo(cx + 24, cy + 72);
      ctx.lineTo(cx, cy + 16);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy + 16);
      ctx.rotate(tilt);
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-125, 0);
      ctx.lineTo(125, 0);
      ctx.stroke();

      // Left Pan: 2x + 3
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(-145, -52, 74, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 16px monospace';
      ctx.fillText('2x+3', -108, -25);

      // Right Pan: 11
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.roundRect(71, -52, 74, 42, 10);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.fillText('= 11', 108, -25);
      ctx.restore();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Keep Both Sides Balanced: LHS = RHS!', cx, labelY);
      break;
    }

    case 'science_plants': {
      // Smiling Sun + Green Sunflower Leaf + Rising O2 Bubbles
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 105, cy - 82, 30, 0, Math.PI * 2);
      ctx.fill();
      // Stem
      ctx.strokeStyle = '#22C55E';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(cx + 10, cy + 88);
      ctx.lineTo(cx + 10, cy - 16);
      ctx.stroke();
      // Leaves
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(cx - 24, cy + 36, 32, 14, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 44, cy + 20, 32, 14, 0.4, 0, Math.PI * 2);
      ctx.fill();
      // Flower petals
      for (let p = 0; p < 8; p += 1) {
        const ang = (isPlaying ? t * 0.4 : 0) + (p * Math.PI) / 4;
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.arc(
          cx + 10 + Math.cos(ang) * 34,
          cy - 32 + Math.sin(ang) * 34,
          14,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.arc(cx + 10, cy - 32, 24, 0, Math.PI * 2);
      ctx.fill();

      // Rising O2 bubbles
      for (let b = 0; b < 4; b += 1) {
        const by = cy - 40 - ((isPlaying ? t * 38 + b * 24 : b * 20) % 90);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(cx + 75 + b * 14, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 9px monospace';
        ctx.fillText('O₂', cx + 75 + b * 14, by + 3);
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Sunlight + Water → Plant Food & Fresh O₂!', cx, labelY);
      break;
    }

    case 'science_body': {
      // Pulsing cartoon heart + dancing oxygen bubbles
      const pulse = 1 + (isPlaying ? Math.abs(Math.sin(t * 3.8)) * 0.16 : 0.05);
      ctx.save();
      ctx.translate(cx, cy - 12);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(0, 32);
      ctx.bezierCurveTo(-56, -8, -56, -54, -24, -54);
      ctx.bezierCurveTo(-8, -54, 0, -40, 0, -30);
      ctx.bezierCurveTo(0, -40, 8, -54, 24, -54);
      ctx.bezierCurveTo(56, -54, 56, -8, 0, 32);
      ctx.fill();

      // Friendly smile on heart
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-14, -18, 4, 0, Math.PI * 2);
      ctx.arc(14, -18, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -8, 12, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.restore();

      // Orbiting nutrients/oxygen dots
      for (let i = 0; i < 5; i += 1) {
        const a = (isPlaying ? t * 1.4 : 0.5) + i * ((Math.PI * 2) / 5);
        ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#34D399';
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 112, cy - 10 + Math.sin(a) * 76, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Living Body Systems Working in Harmony!', cx, labelY);
      break;
    }

    case 'science_animals': {
      // Cheerful bird flying over rippling pond with swimming fish
      const flap = isPlaying ? Math.sin(t * 7) * 18 : 6;
      const fx = cx - 95 + (isPlaying ? Math.sin(t * 1.4) * 55 : 0);
      // Bird body
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(fx, cy - 58, 28, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      // Wing
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.moveTo(fx - 10, cy - 58);
      ctx.quadraticCurveTo(fx, cy - 90 + flap, fx + 18, cy - 58);
      ctx.fill();
      // Beak
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(fx + 26, cy - 62);
      ctx.lineTo(fx + 39, cy - 57);
      ctx.lineTo(fx + 26, cy - 52);
      ctx.closePath();
      ctx.fill();

      // Water wave & Fish
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath();
      ctx.roundRect(cx - 155, cy + 12, 310, 72, 16);
      ctx.fill();
      const fishX = cx + 40 - (isPlaying ? Math.sin(t * 1.5) * 45 : 0);
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.ellipse(fishX, cy + 48, 30, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fishX + 28, cy + 48);
      ctx.lineTo(fishX + 46, cy + 36);
      ctx.lineTo(fishX + 46, cy + 60);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Animals, Adaptations & Living Habitats!', cx, labelY);
      break;
    }

    case 'science_chemistry': {
      // Bubbling Erlenmeyer beaker + Bohr electron buddies
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 105, cy - 68);
      ctx.lineTo(cx - 105, cy - 26);
      ctx.lineTo(cx - 145, cy + 64);
      ctx.lineTo(cx - 45, cy + 64);
      ctx.lineTo(cx - 85, cy - 26);
      ctx.lineTo(cx - 85, cy - 68);
      ctx.stroke();

      ctx.fillStyle = 'rgba(52, 211, 153, 0.72)';
      ctx.beginPath();
      ctx.moveTo(cx - 135, cy + 20);
      ctx.lineTo(cx - 142, cy + 61);
      ctx.lineTo(cx - 48, cy + 61);
      ctx.lineTo(cx - 55, cy + 20);
      ctx.closePath();
      ctx.fill();

      // Fizzy bubbles rising
      for (let b = 0; b < 5; b += 1) {
        const by = cy + 45 - ((isPlaying ? t * 48 + b * 22 : b * 18) % 95);
        ctx.fillStyle = b % 2 === 0 ? '#FACC15' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(cx - 95 + (b - 2) * 10, by, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting atom on right half
      const ax = cx + 76;
      const ay = cy;
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(ax, ay, 15, 0, Math.PI * 2);
      ctx.fill();
      [48, 78].forEach((r, idx) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ax, ay, r, 0, Math.PI * 2);
        ctx.stroke();
        const ang = (isPlaying ? t * (2 - idx * 0.6) : idx) + idx * 2;
        ctx.fillStyle = idx === 0 ? '#38BDF8' : '#E879F9';
        ctx.beginPath();
        ctx.arc(ax + Math.cos(ang) * r, ay + Math.sin(ang) * r, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Atoms, Molecules & Fun Reactions!', cx, labelY);
      break;
    }

    case 'science_light_sound': {
      // Rainbow Prism + Sound Wave Rings
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - 170, cy);
      ctx.lineTo(cx - 32, cy - 10);
      ctx.stroke();

      // Prism Triangle
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 72);
      ctx.lineTo(cx + 52, cy + 56);
      ctx.lineTo(cx - 68, cy + 56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rainbow beams coming out
      const rainbow = ['#EF4444', '#F59E0B', '#FACC15', '#22C55E', '#38BDF8', '#A855F7'];
      rainbow.forEach((col, i) => {
        const shimmer = isPlaying ? Math.sin(t * 4 + i) * 3 : 0;
        ctx.strokeStyle = col;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 22, cy - 8 + i * 5);
        ctx.lineTo(cx + 168, cy - 44 + i * 20 + shimmer);
        ctx.stroke();
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Light Rays, Rainbow Colours & Sound Waves!', cx, labelY);
      break;
    }

    case 'science_electric': {
      // Glowing Smiling Bulb + Horseshoe Magnet + Zipping Electrons
      const on = !isPlaying || Math.sin(t * 2.5) > -0.6;
      if (on) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
        ctx.beginPath();
        ctx.arc(cx - 72, cy - 28, 62, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = on ? '#FACC15' : '#64748B';
      ctx.beginPath();
      ctx.arc(cx - 72, cy - 28, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx - 88, cy + 12, 32, 22);

      // Magnet on right
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 18;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(cx + 85, cy + 6, 46, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(cx + 30, cy + 6, 18, 42);
      ctx.fillStyle = '#3B82F6';
      ctx.fillRect(cx + 122, cy + 6, 18, 42);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Electric Circuits & Magnetic Power!', cx, labelY);
      break;
    }

    case 'science_space_force': {
      // Smiling Sun + Orbiting Planet + Rocket zooming
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx - 65, cy, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx - 65, cy, 112, 0, Math.PI * 2);
      ctx.stroke();

      const ang = isPlaying ? t * 0.9 : 0.4;
      const ex = cx - 65 + Math.cos(ang) * 112;
      const ey = cy + Math.sin(ang) * 112;
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(ex, ey, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.arc(ex - 5, ey - 4, 7, 0, Math.PI * 2);
      ctx.fill();

      // Cute Rocket on right
      const ry = cy - 10 + (isPlaying ? Math.sin(t * 4) * 12 : 0);
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.ellipse(cx + 122, ry, 18, 40, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(cx + 105, ry - 18);
      ctx.lineTo(cx + 122, ry - 54);
      ctx.lineTo(cx + 139, ry - 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.arc(cx + 122, ry + 48, 10 + (isPlaying ? Math.sin(t * 14) * 3 : 0), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Motion, Gravity & Space Adventure!', cx, labelY);
      break;
    }

    case 'lang_phonics_varnamala': {
      // Bouncing colorful letter blocks
      const blocks = isHindi
        ? [
            { ch: 'अ', col: '#EF4444' },
            { ch: 'आ', col: '#F59E0B' },
            { ch: 'इ', col: '#22C55E' },
            { ch: 'क', col: '#38BDF8' },
          ]
        : [
            { ch: 'A', col: '#EF4444' },
            { ch: 'E', col: '#F59E0B' },
            { ch: 'I', col: '#22C55E' },
            { ch: 'O', col: '#38BDF8' },
          ];
      blocks.forEach((b, i) => {
        const bounce = isPlaying ? Math.abs(Math.sin(t * 3 + i * 0.9)) * 22 : i * 4;
        const bx = cx - 156 + i * 82;
        const by = cy - 28 - bounce;
        ctx.fillStyle = b.col;
        ctx.beginPath();
        ctx.roundRect(bx, by, 68, 68, 16);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 32px sans-serif';
        ctx.fillText(b.ch, bx + 34, by + 45);
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText(
        isHindi ? 'स्वर, मात्राएँ और मधुर कविता पाठ!' : 'Phonics, Vowels & Fun Rhymes!',
        cx,
        labelY
      );
      break;
    }

    case 'lang_grammar_story': {
      // Animated open storybook + glowing sentence cards
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.roundRect(cx - 135, cy - 58, 132, 128, 10);
      ctx.roundRect(cx + 3, cy - 58, 132, 128, 10);
      ctx.fill();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 135, cy - 58, 132, 128);
      ctx.strokeRect(cx + 3, cy - 58, 132, 128);

      // Animated text lines on pages
      ctx.fillStyle = '#0284C7';
      for (let ln = 0; ln < 4; ln += 1) {
        const wLine = 84 + Math.sin(t * 2 + ln) * 10;
        ctx.fillRect(cx - 115, cy - 32 + ln * 24, wLine, 8);
        ctx.fillRect(cx + 22, cy - 32 + ln * 24, wLine, 8);
      }

      // Floating magic star over book
      const floatY = cy - 82 + (isPlaying ? Math.sin(t * 3) * 8 : 0);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx, floatY, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 16px sans-serif';
      ctx.fillText('★', cx, floatY + 6);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText(
        isHindi ? 'सही व्याकरण और कहानी की दुनिया!' : 'Stories, Grammar & Expressive Writing!',
        cx,
        labelY
      );
      break;
    }

    case 'social_earth_geo': {
      // Happy rotating Earth + drifting cloud + compass
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(cx, cy, 74, 0, Math.PI * 2);
      ctx.fill();

      const drift = isPlaying ? Math.sin(t * 0.9) * 20 : 0;
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(cx - 22 + drift * 0.4, cy - 18, 26, 18, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 24 + drift * 0.4, cy + 20, 22, 16, -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Cute cloud floating across
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(cx - 54 + drift, cy - 58, 16, 0, Math.PI * 2);
      ctx.arc(cx - 36 + drift, cy - 64, 20, 0, Math.PI * 2);
      ctx.arc(cx - 18 + drift, cy - 58, 15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Our Living Earth, Maps & Climate!', cx, labelY);
      break;
    }

    case 'social_history_time': {
      // Golden Timeline Scroll with 3 waving milestone flags
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - 155, cy + 24);
      ctx.lineTo(cx + 155, cy + 24);
      ctx.stroke();

      const eras = ['Past', 'Heritage', 'Today'];
      eras.forEach((label, idx) => {
        const fx = cx - 108 + idx * 108;
        const wave = isPlaying ? Math.sin(t * 4 + idx) * 4 : 0;
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(fx, cy + 24);
        ctx.lineTo(fx, cy - 64);
        ctx.stroke();

        ctx.fillStyle = idx === 0 ? '#F97316' : idx === 1 ? '#38BDF8' : '#22C55E';
        ctx.beginPath();
        ctx.roundRect(fx, cy - 64, 58, 30 + wave * 0.2, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px sans-serif';
        ctx.fillText(label, fx + 29, cy - 44);
      });

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Time-Travel Story of Civilisations!', cx, labelY);
      break;
    }

    case 'social_civics_eco': {
      // Democracy Pillars + Spinning Golden Coin
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(cx - 130, cy - 38);
      ctx.lineTo(cx, cy - 88);
      ctx.lineTo(cx + 130, cy - 38);
      ctx.closePath();
      ctx.fill();

      for (let p = -1; p <= 1; p += 1) {
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(cx + p * 74 - 12, cy - 36, 24, 88);
      }
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(cx - 135, cy + 52, 270, 16);

      // Bouncing ₹ coin badge
      const coinBounce = isPlaying ? Math.abs(Math.sin(t * 3.2)) * 10 : 0;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx + 115, cy - 68 - coinBounce, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#713F12';
      ctx.font = '700 18px sans-serif';
      ctx.fillText('₹', cx + 115, cy - 62 - coinBounce);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Democracy, Citizen Rights & Economy!', cx, labelY);
      break;
    }

    case 'cs_coding_robot':
    default: {
      // Cute blinking Byte-Bot Robot with floating { } code tags
      const bob = isPlaying ? Math.sin(t * 3) * 6 : 0;
      // Antenna
      ctx.strokeStyle = '#818CF8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 60 + bob);
      ctx.lineTo(cx, cy - 92 + bob);
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx, cy - 94 + bob, 8, 0, Math.PI * 2);
      ctx.fill();

      // Robot Head
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(cx - 56, cy - 60 + bob, 112, 78, 18);
      ctx.fill();
      // Visor
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(cx - 42, cy - 42 + bob, 84, 34, 10);
      ctx.fill();
      // Glowing Eyes
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(cx - 18, cy - 25 + bob, 7, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy - 25 + bob, 7, 0, Math.PI * 2);
      ctx.fill();

      // Floating code tags
      ctx.fillStyle = '#FACC15';
      ctx.font = '700 22px monospace';
      ctx.fillText('{ }', cx - 122, cy - 20 - bob);
      ctx.fillStyle = '#E879F9';
      ctx.fillText('01', cx + 122, cy - 10 + bob);

      // Robot body
      ctx.fillStyle = '#6366F1';
      ctx.beginPath();
      ctx.roundRect(cx - 44, cy + 24 + bob, 88, 52, 14);
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 15px sans-serif';
      ctx.fillText('Coding, Logic, Algorithms & Cyber Smart!', cx, labelY);
      break;
    }
  }

  // Celebratory golden stars on Worked Example (Ch 6) & Mastery Finale (Ch 8)
  if (chapterIndex === 6 || chapterIndex === 8) {
    for (let k = 0; k < 6; k += 1) {
      const ang = (isPlaying ? t * 1.8 : 0.4) + k * (Math.PI / 3);
      const sx = cx + Math.cos(ang) * 185;
      const sy = cy - 12 + Math.sin(ang) * 145;
      ctx.fillStyle = k % 2 === 0 ? '#FACC15' : '#34D399';
      ctx.font = '700 16px sans-serif';
      ctx.fillText('✦', sx, sy);
    }
  }

  ctx.textAlign = 'left';

  const quote = getChapterReactionQuote(chapterIndex, isHindi, chapterTitle);
  drawSparkyBuddyCharacter(
    ctx,
    px + pw - 54,
    py + ph - 62,
    t,
    isPlaying,
    quote,
    isHindi,
    chapterIndex
  );

  ctx.restore();
}
