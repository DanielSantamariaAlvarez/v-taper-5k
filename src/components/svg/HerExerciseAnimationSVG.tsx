import React, { useEffect, useState } from 'react';
import { HerExerciseId } from '../../types/workout';
import { calculateCycleContractionFromTime } from './ExerciseAnimationSVG';

export interface HerExerciseAnimationSVGProps {
  exerciseId: HerExerciseId;
  variantId?: string;
  contractionProgress?: number;
  autoAnimate?: boolean;
  compact?: boolean;
  phaseOverride?: 'concentric' | 'eccentric' | 'start';
  className?: string;
}

// 1. Hip Thrust / Glute Bridge (Side view: upper back on bench, hips driving upward)
function renderHipThrust(
  c: number,
  color: string,
  onFloor: boolean
): React.ReactNode {
  const hipY = onFloor ? 168 - c * 38 : 154 - c * 42;
  const shoulderY = onFloor ? 168 : 114;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {!onFloor && (
        <g>
          <rect x="84" y="122" width="66" height="14" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <line x1="96" y1="136" x2="96" y2="190" stroke="#475569" strokeWidth="5" />
          <line x1="138" y1="136" x2="138" y2="190" stroke="#475569" strokeWidth="5" />
        </g>
      )}

      {/* Head */}
      <circle cx="112" cy={shoulderY - 12} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Torso from Shoulders to Hips */}
      <line x1="136" y1={shoulderY} x2="206" y2={hipY} stroke="#334155" strokeWidth="20" strokeLinecap="round" />

      {/* Glute Glow at Hip */}
      <circle cx="206" cy={hipY + 4} r="14" fill={color} opacity={0.35 + c * 0.6} />

      {/* Belt / Dumbbell on Pelvis */}
      <rect x="196" y={hipY - 18} width="20" height="12" rx="4" fill="#0f172a" stroke={color} strokeWidth="2.5" />

      {/* Thighs -> Vertical Shins */}
      <path d={`M 206 ${hipY} L 268 124 L 274 186`} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// 2. Leg Press 45° / Goblet Squat / Split Squat
function renderLegPressOrSquat(
  c: number,
  color: string,
  mode: 'legpress' | 'squat'
): React.ReactNode {
  if (mode === 'legpress') {
    const footX = 228 + c * 52;
    const footY = 104 - c * 32;
    const kneeX = 186 + c * 34;
    const kneeY = 122 - c * 18;

    return (
      <g>
        <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
        {/* Backrest + Sled Rail */}
        <path d="M 92 108 L 154 162 L 194 162" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="200" y1="168" x2="328" y2="62" stroke="#334155" strokeWidth="5" />

        {/* Torso & Head */}
        <circle cx="96" cy="88" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="112" y1="106" x2="162" y2="152" stroke="#334155" strokeWidth="20" strokeLinecap="round" />
        <circle cx="162" cy="152" r="12" fill={color} opacity={0.3 + c * 0.6} />

        {/* Pushing Legs */}
        <path d={`M 162 152 L ${kneeX} ${kneeY} L ${footX} ${footY}`} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />

        {/* Footplate */}
        <line x1={footX - 10} y1={footY - 22} x2={footX + 16} y2={footY + 20} stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
      </g>
    );
  }

  // Goblet Squat / Split Squat
  const hipY = 148 - c * 42;
  const shoulderY = 98 - c * 36;
  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <circle cx="200" cy={shoulderY - 22} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <line x1="194" y1={shoulderY} x2="178" y2={hipY} stroke="#334155" strokeWidth="20" strokeLinecap="round" />
      <circle cx="176" cy={hipY} r="12" fill={color} opacity={0.35 + c * 0.6} />
      <path d={`M 178 ${hipY} L 222 ${hipY + 12} L 204 186`} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      {/* Goblet Dumbbell at Chest */}
      <rect x="210" y={shoulderY + 2} width="16" height="22" rx="4" fill="#0f172a" stroke={color} strokeWidth="2.5" />
    </g>
  );
}

// 3. Hip Abduction Machine (Front seated view opening legs outward)
function renderHipAbduction(c: number, color: string): React.ReactNode {
  const leftKneeX = 180 - c * 46;
  const rightKneeX = 220 + c * 46;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="160" y="76" width="80" height="72" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="150" y="144" width="100" height="12" rx="4" fill="#1e293b" stroke="#475569" />

      <circle cx="200" cy="54" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <path d="M 168 74 L 232 74 L 222 144 L 178 144 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />

      {/* Outer Glute Medius Glow */}
      <ellipse cx="172" cy="144" rx="11" ry="13" fill={color} opacity={0.35 + c * 0.6} />
      <ellipse cx="228" cy="144" rx="11" ry="13" fill={color} opacity={0.35 + c * 0.6} />

      {/* Legs Opening Outward */}
      <line x1="184" y1="146" x2={leftKneeX} y2="178" stroke={color} strokeWidth="11" strokeLinecap="round" />
      <line x1="216" y1="146" x2={rightKneeX} y2="178" stroke={color} strokeWidth="11" strokeLinecap="round" />

      {/* Outer Pads */}
      <rect x={leftKneeX - 12} y="168" width="10" height="20" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
      <rect x={rightKneeX + 2} y="168" width="10" height="20" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
    </g>
  );
}

// 4. Glute Kickback (Cable / Machine / Quadruped)
function renderGluteKickback(c: number, color: string): React.ReactNode {
  const kickAngle = ((82 - c * 74) * Math.PI) / 180;
  const hipX = 186;
  const hipY = 114;
  const footX = hipX - Math.cos(kickAngle) * 72;
  const footY = hipY + Math.sin(kickAngle) * 72;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {/* Pulley Tower */}
      <rect x="284" y="42" width="22" height="148" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="284" cy="176" r="5" fill="#fbbf24" />
      <line x1="284" y1="176" x2={footX} y2={footY} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />

      {/* Standing Support Leg */}
      <line x1={hipX} y1={hipY} x2="206" y2="186" stroke="#475569" strokeWidth="10" strokeLinecap="round" />

      {/* Slightly Hinged Torso holding tower */}
      <line x1={hipX} y1={hipY} x2="240" y2="86" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
      <line x1="240" y1="88" x2="282" y2="96" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="256" cy="68" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Glute Highlight */}
      <circle cx={hipX - 4} cy={hipY + 2} r="13" fill={color} opacity={0.35 + c * 0.6} />

      {/* Kicking Leg */}
      <line x1={hipX} y1={hipY} x2={footX} y2={footY} stroke={color} strokeWidth="10" strokeLinecap="round" />
      <circle cx={footX} cy={footY} r="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
    </g>
  );
}

// 5. Seated Leg Curl Machine
function renderSeatedLegCurl(c: number, color: string): React.ReactNode {
  const kneeX = 224;
  const kneeY = 138;
  const angleRad = ((12 + c * 78) * Math.PI) / 180;
  const ankleX = kneeX + Math.cos(angleRad) * 58;
  const ankleY = kneeY + Math.sin(angleRad) * 58;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="134" y="84" width="14" height="66" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="134" y="144" width="76" height="12" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="166" y1="156" x2="166" y2="190" stroke="#475569" strokeWidth="4" />

      <circle cx="164" cy="66" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <line x1="162" y1="84" x2="162" y2="142" stroke="#334155" strokeWidth="20" strokeLinecap="round" />

      {/* Thigh & Hamstring Glow */}
      <line x1="164" y1="140" x2={kneeX} y2={kneeY} stroke="#475569" strokeWidth="12" strokeLinecap="round" />
      <line x1="176" y1="146" x2={kneeX - 6} y2={kneeY + 4} stroke={color} strokeWidth="7" strokeLinecap="round" opacity={0.4 + c * 0.6} />

      {/* Curling Lower Leg */}
      <line x1={kneeX} y1={kneeY} x2={ankleX} y2={ankleY} stroke={color} strokeWidth="10" strokeLinecap="round" />
      <circle cx={kneeX} cy={kneeY} r="4" fill="#fbbf24" />
      <circle cx={ankleX} cy={ankleY} r="7" fill="#0f172a" stroke={color} strokeWidth="2.5" />
    </g>
  );
}

// 6. Upper Back & Posture (Lat Pulldown / Chest-Supported Row / Face Pull / Reverse Pec Deck)
function renderPosturePull(
  c: number,
  color: string,
  mode: 'pulldown' | 'row' | 'facepull' | 'reversefly'
): React.ReactNode {
  if (mode === 'pulldown') {
    const barY = 44 + c * 60;
    const elbowY = 74 + c * 62;
    return (
      <g>
        <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
        <line x1="120" y1="22" x2="280" y2="22" stroke="#475569" strokeWidth="5" />
        <line x1="200" y1="24" x2="200" y2={barY} stroke="#94a3b8" strokeWidth="2.5" />
        <rect x="150" y="176" width="100" height="10" rx="4" fill="#1e293b" stroke="#475569" />
        <path d="M 156 104 L 244 104 L 222 176 L 178 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <path d="M 158 112 L 180 166 L 190 122 Z" fill={color} opacity={0.3 + c * 0.65} />
        <path d="M 242 112 L 220 166 L 210 122 Z" fill={color} opacity={0.3 + c * 0.65} />
        <circle cx="200" cy="80" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="118" y1={barY} x2="282" y2={barY} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
        <path d={`M 156 106 L 134 ${elbowY} L 122 ${barY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M 244 106 L 266 ${elbowY} L 278 ${barY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  if (mode === 'reversefly') {
    const leftHandX = 178 - c * 92;
    const rightHandX = 222 + c * 92;
    return (
      <g>
        <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
        <rect x="150" y="176" width="100" height="10" rx="4" fill="#1e293b" stroke="#475569" />
        <path d="M 158 102 L 242 102 L 224 176 L 176 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <path d="M 158 104 L 242 104 L 224 130 L 176 130 Z" fill={color} opacity={0.35 + c * 0.6} />
        <circle cx="200" cy="76" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="158" y1="108" x2={leftHandX} y2="106" stroke={color} strokeWidth="8.5" strokeLinecap="round" />
        <line x1="242" y1="108" x2={rightHandX} y2="106" stroke={color} strokeWidth="8.5" strokeLinecap="round" />
      </g>
    );
  }

  // Row or Face Pull (Side view pulling toward chest or forehead)
  const targetY = mode === 'facepull' ? 76 : 122;
  const handX = 258 - c * 74;
  const elbowX = 212 - c * 68;
  const elbowY = mode === 'facepull' ? 92 - c * 8 : 122;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="298" y="48" width="22" height="142" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1={handX} y1={targetY} x2="298" y2={targetY} stroke="#94a3b8" strokeWidth="2.5" />
      <circle cx="298" cy={targetY} r="5" fill="#fbbf24" />

      <rect x="134" y="152" width="60" height="11" rx="4" fill="#1e293b" stroke="#475569" />
      <line x1="164" y1="163" x2="164" y2="190" stroke="#475569" strokeWidth="4" />
      <path d="M 164 152 L 222 152 L 234 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 160 152 L 166 96" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
      <path d="M 152 130 L 158 96" stroke={color} strokeWidth="10" strokeLinecap="round" opacity={0.35 + c * 0.6} />
      <circle cx="166" cy="70" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      <path d={`M 166 102 L ${elbowX} ${elbowY} L ${handX} ${targetY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// 7. Core Exercises (Plank, Dead Bug, Pallof Press, Supported Knee Raise)
function renderCoreSafe(
  c: number,
  color: string,
  mode: 'plank' | 'deadbug' | 'pallof' | 'kneeraise'
): React.ReactNode {
  if (mode === 'plank') {
    const breath = c * 3;
    return (
      <g>
        <rect x="45" y="180" width="310" height="8" rx="4" fill="#1e293b" stroke="#334155" />
        {/* Straight Plank Line */}
        <line x1="126" y1={134 - breath} x2="298" y2="174" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
        {/* Core Glow */}
        <line x1="162" y1={144 - breath} x2="226" y2={158 - breath} stroke={color} strokeWidth="12" strokeLinecap="round" opacity={0.55 + c * 0.4} />
        <circle cx="102" cy={126 - breath} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        {/* Forearm Support */}
        <path d={`M 126 ${136 - breath} L 126 176 L 158 176`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  if (mode === 'deadbug') {
    const handX = 148 - c * 46;
    const handY = 92 + c * 46;
    const footX = 276 + c * 34;
    const footY = 128 + c * 30;
    return (
      <g>
        <rect x="45" y="180" width="310" height="8" rx="4" fill="#1e293b" stroke="#334155" />
        <circle cx="114" cy="166" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <rect x="130" y="156" width="92" height="22" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="150" y="158" width="52" height="12" rx="5" fill={color} opacity={0.4 + c * 0.55} />
        <path d={`M 220 166 L 234 128 L ${footX} ${footY}`} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="148" y1="158" x2={handX} y2={handY} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
      </g>
    );
  }

  if (mode === 'pallof') {
    const handX = 188 + c * 52;
    return (
      <g>
        <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
        <rect x="64" y="48" width="22" height="142" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <line x1="86" y1="108" x2={handX} y2="108" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 2" />
        <circle cx="164" cy="64" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="164" y1="84" x2="164" y2="142" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
        <rect x="154" y="106" width="20" height="30" rx="5" fill={color} opacity={0.4 + c * 0.55} />
        <line x1="156" y1="144" x2="150" y2="186" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
        <line x1="172" y1="144" x2="178" y2="186" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
        <line x1="166" y1="108" x2={handX} y2="108" stroke={color} strokeWidth="8.5" strokeLinecap="round" />
        <circle cx={handX} cy="108" r="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
      </g>
    );
  }

  // Supported Knee Raise (Captain's Chair)
  const kneeX = 184 + c * 42;
  const kneeY = 152 - c * 42;
  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="144" y="64" width="14" height="72" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="151" y1="136" x2="151" y2="190" stroke="#475569" strokeWidth="5" />
      <circle cx="176" cy="58" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <line x1="172" y1="78" x2="172" y2="132" stroke="#334155" strokeWidth="20" strokeLinecap="round" />
      <rect x="166" y="102" width="16" height="26" rx="5" fill={color} opacity={0.4 + c * 0.55} />
      <path d={`M 174 130 L ${kneeX} ${kneeY} L ${kneeX - 10} ${kneeY + 38}`} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// 8. Romanian Deadlift (Hip Hinge with Dumbbells)
function renderRDL(c: number, color: string): React.ReactNode {
  // c=0: hinged forward; c=1: standing tall squeezing glutes
  const shoulderX = 236 - c * 46;
  const shoulderY = 104 - c * 28;
  const hipX = 166 + c * 24;
  const hipY = 124;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <path d={`M ${hipX} ${hipY} L 194 156 L 190 186`} fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <line x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} stroke="#334155" strokeWidth="20" strokeLinecap="round" />
      <circle cx={hipX - 2} cy={hipY + 2} r="13" fill={color} opacity={0.35 + c * 0.6} />
      <circle cx={shoulderX + 12} cy={shoulderY - 18} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      {/* Arms hanging straight down with dumbbells close to legs */}
      <line x1={shoulderX} y1={shoulderY + 6} x2={shoulderX - 10} y2={shoulderY + 56} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
      <rect x={shoulderX - 22} y={shoulderY + 50} width="24" height="10" rx="3" fill="#0f172a" stroke={color} strokeWidth="2.5" />
    </g>
  );
}

function renderHerScene(
  exerciseId: HerExerciseId,
  variantId: string,
  c: number,
  color: string
): { svg: React.ReactNode; caption: string } {
  if (variantId === 'W1-alt2') {
    return {
      svg: renderHipThrust(c, color, true),
      caption: 'Puente de Glúteo Unilateral — Espalda apoyada y empuje desde talón',
    };
  }
  if (variantId === 'W2-alt1' || variantId === 'W2-alt2') {
    return {
      svg: renderLegPressOrSquat(c, color, 'squat'),
      caption: 'Sentadilla / Búlgara con Mancuernas — Torso erguido y foco en glúteo',
    };
  }

  switch (exerciseId) {
    case 'W1':
      return {
        svg: renderHipThrust(c, color, false),
        caption: 'Hip Thrust — Empuje de cadera horizontal, pausa 1-2s arriba',
      };
    case 'W2':
      return {
        svg: renderLegPressOrSquat(c, color, 'legpress'),
        caption: 'Prensa de Piernas (Pies Altos) — Espalda 100% pegada al respaldo',
      };
    case 'W3':
      return {
        svg: renderHipAbduction(c, color),
        caption: 'Abducción de Cadera — Abre apretando glúteo medio 1s',
      };
    case 'W4':
      return {
        svg: renderGluteKickback(c, color),
        caption: 'Patada de Glúteo — Extensión controlada sin arquear lumbar',
      };
    case 'W5':
      return {
        svg: renderSeatedLegCurl(c, color),
        caption: 'Curl Femoral — Aprieta parte trasera del muslo 1s abajo',
      };
    case 'W6':
      return {
        svg: renderPosturePull(c, color, 'pulldown'),
        caption: 'Jalón al Pecho — Baja hombros y lleva codos a las costillas',
      };
    case 'W7':
      return {
        svg: renderPosturePull(c, color, 'row'),
        caption: 'Remo Apoyado al Pecho — Junta omóplatos 1-2s contra la joroba',
      };
    case 'W8':
      return {
        svg: renderPosturePull(c, color, 'facepull'),
        caption: 'Face Pull — Tira hacia la frente abriendo el pecho',
      };
    case 'W9':
      return {
        svg: renderPosturePull(c, color, 'reversefly'),
        caption: 'Reverse Pec Deck — Abre brazos fortaleciendo postura erguida',
      };
    case 'W10':
      return {
        svg: renderCoreSafe(c, color, 'pallof'),
        caption: 'Press Pallof — Resiste el giro para estabilizar escoliosis',
      };
    case 'W11':
      return {
        svg: renderCoreSafe(c, color, 'plank'),
        caption: 'Plancha Frontal — Línea recta, glúteos y abdomen firmes',
      };
    case 'W12':
      return {
        svg: renderCoreSafe(c, color, 'deadbug'),
        caption: 'Dead Bug — Zona lumbar pegada al suelo en todo momento',
      };
    case 'W13':
      return {
        svg: renderRDL(c, color),
        caption: 'Peso Muerto Rumano — Cadera atrás con espalda recta como tabla',
      };
    case 'W14':
      return {
        svg: renderCoreSafe(c, color, 'kneeraise'),
        caption: 'Elevación de Rodillas — Sube exhalando con espalda respaldada',
      };
    default:
      return {
        svg: renderHipThrust(c, color, false),
        caption: 'Ejecución guiada y segura para columna',
      };
  }
}

export const HerExerciseAnimationSVG: React.FC<HerExerciseAnimationSVGProps> = ({
  exerciseId,
  variantId = 'primary',
  contractionProgress,
  autoAnimate = false,
  compact = false,
  phaseOverride,
  className = '',
}) => {
  const [previewState, setPreviewState] = useState<{
    contraction: number;
    simulatedPhase: 'concentric' | 'eccentric';
  }>({
    contraction: 0.5,
    simulatedPhase: 'concentric',
  });

  useEffect(() => {
    if (!autoAnimate) {
      return;
    }
    const startTimestamp = performance.now();
    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startTimestamp;
      setPreviewState(calculateCycleContractionFromTime(elapsed));
    }, 80);

    return () => window.clearInterval(intervalId);
  }, [autoAnimate]);

  const effectiveContraction =
    typeof contractionProgress === 'number'
      ? contractionProgress
      : autoAnimate
        ? previewState.contraction
        : 0.7;

  const isEccentric =
    phaseOverride === 'eccentric' ||
    (autoAnimate && previewState.simulatedPhase === 'eccentric');

  const activeColor =
    phaseOverride === 'start'
      ? '#94a3b8'
      : isEccentric
        ? '#fbbf24'
        : variantId === 'primary'
          ? '#ec4899' // Neon pink
          : '#e879f9'; // Neon fuchsia for alternatives

  const { svg, caption } = renderHerScene(
    exerciseId,
    variantId,
    effectiveContraction,
    activeColor
  );

  return (
    <div
      className={`w-full rounded-xl bg-slate-950/90 border border-slate-800/90 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="w-full h-auto block"
        role="img"
        aria-label={caption}
      >
        <defs>
          <radialGradient id="herBgNeonGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor={activeColor} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="400" height="220" fill="#020617" />
        <rect x="0" y="0" width="400" height="220" fill="url(#herBgNeonGlow)" />

        {autoAnimate && !compact && (
          <g>
            <rect
              x="266"
              y="10"
              width="124"
              height="22"
              rx="6"
              fill="#0f172a"
              stroke={activeColor}
              strokeWidth="1"
              opacity="0.9"
            />
            <text
              x="328"
              y="24.5"
              textAnchor="middle"
              fill={activeColor}
              className="text-[10px] font-mono font-bold select-none"
            >
              {isEccentric ? 'RETORNO (2-3s)' : 'CONTRACCIÓN (1-2s)'}
            </text>
          </g>
        )}

        {svg}

        {!compact && (
          <text
            x="200"
            y="210"
            textAnchor="middle"
            className="fill-slate-400 text-[10.5px] select-none"
          >
            {caption}
          </text>
        )}
      </svg>
    </div>
  );
};

// 3-Step Visual Storyboard (swipeable on mobile, 3-col grid on tablet/desktop)
export const HerStepStoryboard: React.FC<{
  exerciseId: HerExerciseId;
  variantId?: string;
}> = ({ exerciseId, variantId = 'primary' }) => {
  const frames: Array<{
    stepLabel: string;
    phaseTitle: string;
    contraction: number;
    phaseOverride: 'start' | 'concentric' | 'eccentric';
    badgeClass: string;
  }> = [
    {
      stepLabel: 'Paso 1',
      phaseTitle: 'Posición Inicial',
      contraction: 0.04,
      phaseOverride: 'start',
      badgeClass: 'bg-slate-800 text-slate-300',
    },
    {
      stepLabel: 'Paso 2',
      phaseTitle: 'Contracción',
      contraction: 0.96,
      phaseOverride: 'concentric',
      badgeClass: 'bg-pink-500/20 text-pink-300',
    },
    {
      stepLabel: 'Paso 3',
      phaseTitle: 'Retorno (2-3s)',
      contraction: 0.45,
      phaseOverride: 'eccentric',
      badgeClass: 'bg-amber-500/20 text-amber-300',
    },
  ];

  return (
    <div className="flex overflow-x-auto snap-x gap-2.5 pb-1 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:pb-0">
      {frames.map((frame) => (
        <div
          key={frame.stepLabel}
          className="min-w-[170px] sm:min-w-0 snap-start bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between gap-1.5 px-0.5">
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap shrink-0 ${frame.badgeClass}`}
            >
              {frame.stepLabel}
            </span>
            <span className="text-[10px] font-bold text-slate-400 truncate">
              {frame.phaseTitle}
            </span>
          </div>
          <HerExerciseAnimationSVG
            exerciseId={exerciseId}
            variantId={variantId}
            contractionProgress={frame.contraction}
            phaseOverride={frame.phaseOverride}
            autoAnimate={false}
            compact={true}
            className="border-slate-800/60"
          />
        </div>
      ))}
    </div>
  );
};
