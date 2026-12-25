"use client";

import { motion } from "framer-motion";
import { hapticSelection } from "@/lib/telegram";
import { STAR_POINT_POSITIONS, PENTAGRAM_ORDER, type MatrixResult } from "@/lib/matrix";

interface StarChartProps {
  result: MatrixResult;
  onSelectPoint: (value: number) => void;
}

const SIZE_CLASSES: Record<"lg" | "md" | "sm", string> = {
  lg: "w-9 h-9 text-sm",
  md: "w-5 h-5 text-[10px]",
  sm: "w-2.5 h-2.5",
};

// Общий shadow-button (большой блюр под отдельно стоящие CTA-кнопки) на плотном скоплении
// маленьких точек звезды визуально "склеивает" соседей своим свечением — даже без реального
// наложения кружков. Поэтому у md/sm точек тень заметно легче и компактнее.
const SHADOW_CLASSES: Record<"lg" | "md" | "sm", string> = {
  lg: "gem font-serif text-[17px]",
  md: "bg-[radial-gradient(circle_at_50%_35%,#3a2610,#120b06_75%)] text-[#ffe9b8] shadow-[inset_0_0_0_1px_#ffd88c,0_0_8px_rgba(255,190,90,.35)]",
  sm: "bg-[radial-gradient(circle_at_35%_30%,#fff6dc,#ffd88c_45%,#a0702c)] shadow-[0_0_6px_rgba(255,200,110,.7)]",
};

// The glowing star from the Cipher prototype (public/cipher/star.js) is drawn for a 372×342 box
// whose star has its centre at (186, 176) and outer radius 172. Our pentagram has radius 35% of
// the chart around its centre, so the canvas is scaled and placed to put the rays on its points.
const FX_SCALE = 35 / 172;
const FX_BOX = {
  left: `${50 - 186 * FX_SCALE}%`,
  top: `${50 - 176 * FX_SCALE}%`,
  width: `${372 * FX_SCALE}%`,
  height: `${342 * FX_SCALE}%`,
};

// Engraved dial: a ring with tick marks that slowly turns, as around the prototype's star.
function Dial({ r, ticks, len, reverse }: { r: number; ticks: number; len: number; reverse?: boolean }) {
  return (
    <g className={`turn ${reverse ? "r" : ""}`} fill="none" stroke="#efc583" strokeOpacity={0.5}>
      <circle cx="50" cy="50" r={r} strokeWidth={0.25} />
      <circle cx="50" cy="50" r={r - len - 0.6} strokeWidth={0.18} />
      {Array.from({ length: ticks }, (_, i) => (
        <path
          key={i}
          d={`M50 ${50 - r}V${50 - r + (i % 5 ? len * 0.55 : len)}`}
          strokeWidth={i % 5 ? 0.2 : 0.38}
          transform={`rotate(${(i * 360) / ticks} 50 50)`}
        />
      ))}
    </g>
  );
}

const CIRCLE_DURATION = 1.1;
const LINE_START = 1.1;
const LINE_DURATION = 3;

// Порядок появления вершин пентаграммы — совпадает с тем, как рисуется линия.
const PENTAGRAM_UNIQUE_ORDER = Array.from(new Set(PENTAGRAM_ORDER));

const ALL_IDS = Object.keys(STAR_POINT_POSITIONS).map(Number);
const MD_IDS = ALL_IDS.filter((id) => STAR_POINT_POSITIONS[id].size === "md");
const SM_IDS = ALL_IDS.filter((id) => STAR_POINT_POSITIONS[id].size === "sm");

const MD_START = LINE_START + LINE_DURATION;
const MD_STEP = 0.08;
const SM_START = MD_START + MD_IDS.length * MD_STEP + 0.15;
const SM_STEP = 0.035;

function getBadgeDelay(id: number): number {
  const size = STAR_POINT_POSITIONS[id].size;
  if (size === "lg") {
    const order = PENTAGRAM_UNIQUE_ORDER.indexOf(id);
    return LINE_START + (LINE_DURATION * order) / (PENTAGRAM_UNIQUE_ORDER.length - 1);
  }
  if (size === "md") {
    return MD_START + MD_IDS.indexOf(id) * MD_STEP;
  }
  return SM_START + SM_IDS.indexOf(id) * SM_STEP;
}

// Радиусы бейджей в px — должны совпадать с SIZE_CLASSES выше (w-9/5/2.5 => 18/10/5).
const RADIUS_PX: Record<"lg" | "md" | "sm", number> = { lg: 18, md: 10, sm: 5 };
// Условная ширина карты в px для расчёта пересечений — берём с запасом под узкие телефоны,
// чтобы бейджи гарантированно не слипались даже на маленьком экране.
const LAYOUT_REF_PX = 335;
const BADGE_PADDING_PX = 3;

// Раскладка карты повторяет форму звезды с сайта — сдвигать точки целиком нельзя (собьётся форма).
// Поэтому здесь не радиальный сдвиг от центра, а точечное раздвижение конфликтующих бейджей:
// крупные (lg) и средние (md) точки жёстко зафиксированы (иначе ряд из md-точек или пентаграмма
// "перекосится"), а маленькие (sm) точки разъезжаются друг от друга и от соседних md, если реально
// перекрываются по пикселям.
function resolveCollisions(): Record<number, { left: number; top: number }> {
  const nodes = ALL_IDS.map((id) => {
    const p = STAR_POINT_POSITIONS[id];
    return {
      id,
      x: (p.left / 100) * LAYOUT_REF_PX,
      y: (p.top / 100) * LAYOUT_REF_PX,
      r: RADIUS_PX[p.size],
      movable: p.size === "sm",
    };
  });

  for (let iter = 0; iter < 200; iter++) {
    let moved = false;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (!a.movable && !b.movable) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = a.r + b.r + BADGE_PADDING_PX;
        if (dist >= minDist) continue;
        if (dist < 0.01) dist = 0.01;
        const overlap = minDist - dist;
        const nx = dx / dist;
        const ny = dy / dist;
        if (a.movable && b.movable) {
          a.x -= (nx * overlap) / 2;
          a.y -= (ny * overlap) / 2;
          b.x += (nx * overlap) / 2;
          b.y += (ny * overlap) / 2;
        } else if (a.movable) {
          a.x -= nx * overlap;
          a.y -= ny * overlap;
        } else {
          b.x += nx * overlap;
          b.y += ny * overlap;
        }
        moved = true;
      }
    }
    if (!moved) break;
  }

  const result: Record<number, { left: number; top: number }> = {};
  nodes.forEach((n) => {
    result[n.id] = { left: (n.x / LAYOUT_REF_PX) * 100, top: (n.y / LAYOUT_REF_PX) * 100 };
  });
  return result;
}

const DISPLAY_POSITIONS = resolveCollisions();

export default function StarChart({ result, onSelectPoint }: StarChartProps) {
  const pentagramPoints = PENTAGRAM_ORDER.map((id) => STAR_POINT_POSITIONS[id]);
  const polylinePoints = pentagramPoints.map((p) => `${p.left},${p.top}`).join(" ");

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[360px]">
      <canvas data-fx="birth" data-sel="-1" aria-hidden className="pointer-events-none absolute" style={FX_BOX} />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: CIRCLE_DURATION }}>
          <Dial r={48.5} ticks={60} len={2.4} />
          <Dial r={24} ticks={40} len={1.6} reverse />
        </motion.g>
        <motion.polyline
          points={polylinePoints}
          fill="none"
          stroke="#ffe2a6"
          strokeOpacity={0.85}
          strokeWidth="0.5"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 1.2px rgba(255,190,90,.9))" }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: LINE_DURATION, delay: LINE_START, ease: "easeInOut" }}
        />
      </svg>

      {ALL_IDS.map((id) => {
        const pos = DISPLAY_POSITIONS[id];
        const size = STAR_POINT_POSITIONS[id].size;
        const value = result.points[id];
        return (
          <motion.button
            key={id}
            type="button"
            onClick={() => {
              hapticSelection();
              onSelectPoint(value);
            }}
            style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
            initial={{ opacity: 0, scale: 0.3, x: "-50%", y: "-50%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            transition={{ duration: 0.35, delay: getBadgeDelay(id), ease: "backOut" }}
            aria-label={`${value}`}
            data-burst
            className={`tap-scale absolute z-10 flex items-center justify-center rounded-full font-semibold ${
              SIZE_CLASSES[size]
            } ${SHADOW_CLASSES[size]}`}
          >
            {size !== "sm" && value}
          </motion.button>
        );
      })}
    </div>
  );
}
