import React from 'react';
import { HerMuscleGroupId } from '../../types/workout';
import { HER_MUSCLE_GROUP_LABELS } from '../../data/herGymCatalog';

export interface HerAnatomyMuscleMapSVGProps {
  primaryMuscles: HerMuscleGroupId[];
  secondaryMuscles: HerMuscleGroupId[];
  compact?: boolean;
}

function resolveMuscleStyle(
  muscleId: HerMuscleGroupId,
  primaryMuscles: HerMuscleGroupId[],
  secondaryMuscles: HerMuscleGroupId[]
): { fill: string; stroke: string; filter?: string } {
  if (primaryMuscles.includes(muscleId)) {
    return {
      fill: '#ec4899', // Neon Pink primary
      stroke: '#f9a8d4',
      filter: 'url(#herPrimaryNeonGlow)',
    };
  }
  if (secondaryMuscles.includes(muscleId)) {
    return {
      fill: 'rgba(251, 191, 36, 0.65)', // Amber secondary
      stroke: '#fcd34d',
    };
  }
  return {
    fill: '#1e293b',
    stroke: '#334155',
  };
}

// Full-body anterior + posterior vector anatomy map (focuses on Glutes, Legs, Core & Upper Back Posture)
export const HerAnatomyMuscleMapSVG: React.FC<HerAnatomyMuscleMapSVGProps> = ({
  primaryMuscles,
  secondaryMuscles,
  compact = false,
}) => {
  const s = (id: HerMuscleGroupId) =>
    resolveMuscleStyle(id, primaryMuscles, secondaryMuscles);

  return (
    <div className="flex flex-col gap-3">
      <svg
        viewBox="0 0 480 285"
        className={`w-full h-auto mx-auto ${compact ? 'max-h-48' : 'max-h-72'}`}
        role="img"
        aria-label="Mapa anatómico de cuerpo completo"
      >
        <defs>
          <filter
            id="herPrimaryNeonGlow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Labels */}
        <text
          x="120"
          y="16"
          textAnchor="middle"
          className="fill-slate-400 text-[10px] font-mono font-bold uppercase tracking-wider"
        >
          Vista Frontal
        </text>
        <text
          x="360"
          y="16"
          textAnchor="middle"
          className="fill-slate-400 text-[10px] font-mono font-bold uppercase tracking-wider"
        >
          Vista Posterior
        </text>

        {/* ================= ANTERIOR VIEW (center x=120) ================= */}
        <g transform="translate(0, 6)">
          {/* Head & Neck */}
          <circle cx="120" cy="34" r="13" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          <rect x="114" y="47" width="12" height="10" rx="3" fill="#1e293b" />

          {/* Base Torso Silhouette */}
          <path
            d="M 88 58 L 152 58 L 142 134 L 98 134 Z"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* Biceps (Anterior Arms) */}
          <rect x="74" y="62" width="12" height="40" rx="6" {...s('biceps')} strokeWidth="1.2" />
          <rect x="154" y="62" width="12" height="40" rx="6" {...s('biceps')} strokeWidth="1.2" />
          <rect x="73" y="104" width="10" height="32" rx="5" fill="#1e293b" stroke="#334155" />
          <rect x="157" y="104" width="10" height="32" rx="5" fill="#1e293b" stroke="#334155" />

          {/* Rectus Abdominis (Core) */}
          <rect x="108" y="84" width="24" height="46" rx="6" {...s('abs_rectus')} strokeWidth="1.4" />

          {/* Obliques (Waist) */}
          <path d="M 94 86 L 106 86 L 106 130 L 97 128 Z" {...s('obliques')} strokeWidth="1.2" />
          <path d="M 134 86 L 146 86 L 143 128 L 134 130 Z" {...s('obliques')} strokeWidth="1.2" />

          {/* Gluteus Medius (Outer Hip Cap) */}
          <path d="M 96 132 L 88 152 L 96 160 L 101 136 Z" {...s('glutes_med')} strokeWidth="1.2" />
          <path d="M 144 132 L 152 152 L 144 160 L 139 136 Z" {...s('glutes_med')} strokeWidth="1.2" />

          {/* Quads (Anterior Thighs) */}
          <path d="M 96 138 L 118 138 L 115 212 L 95 212 Z" {...s('quads')} strokeWidth="1.4" />
          <path d="M 122 138 L 144 138 L 145 212 L 125 212 Z" {...s('quads')} strokeWidth="1.4" />

          {/* Lower Legs */}
          <rect x="97" y="216" width="16" height="48" rx="6" fill="#1e293b" stroke="#334155" />
          <rect x="127" y="216" width="16" height="48" rx="6" fill="#1e293b" stroke="#334155" />
        </g>

        {/* ================= POSTERIOR VIEW (center x=360) ================= */}
        <g transform="translate(0, 6)">
          {/* Head & Neck */}
          <circle cx="360" cy="34" r="13" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          <rect x="354" y="47" width="12" height="10" rx="3" fill="#1e293b" />

          {/* Base Back Silhouette */}
          <path
            d="M 326 58 L 394 58 L 382 134 L 338 134 Z"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* Rear Delts */}
          <ellipse cx="326" cy="68" rx="9" ry="11" {...s('delt_posterior')} strokeWidth="1.3" />
          <ellipse cx="394" cy="68" rx="9" ry="11" {...s('delt_posterior')} strokeWidth="1.3" />

          {/* Arms */}
          <rect x="314" y="76" width="11" height="58" rx="5" fill="#1e293b" stroke="#334155" />
          <rect x="395" y="76" width="11" height="58" rx="5" fill="#1e293b" stroke="#334155" />

          {/* Mid Traps & Rhomboids (Posture / Anti-Hunch Zone) */}
          <polygon points="360,56 340,74 360,88 380,74" {...s('traps_middle')} strokeWidth="1.3" />
          <rect x="346" y="72" width="28" height="20" rx="5" {...s('rhomboids')} strokeWidth="1.3" />

          {/* Lats */}
          <path d="M 332 76 L 348 86 L 344 118 L 334 106 Z" {...s('lats')} strokeWidth="1.2" />
          <path d="M 388 76 L 372 86 L 376 118 L 386 106 Z" {...s('lats')} strokeWidth="1.2" />

          {/* Erector Spinae (Spine Stabilizers) */}
          <rect x="351" y="96" width="18" height="34" rx="5" {...s('erector_spinae')} strokeWidth="1.2" />

          {/* Gluteus Medius (Upper Outer Glute) */}
          <path d="M 336 128 L 352 132 L 334 150 L 328 140 Z" {...s('glutes_med')} strokeWidth="1.3" />
          <path d="M 384 128 L 368 132 L 386 150 L 392 140 Z" {...s('glutes_med')} strokeWidth="1.3" />

          {/* Gluteus Maximus (Main Glute Highlight) */}
          <ellipse cx="346" cy="150" rx="15" ry="16" {...s('glutes_max')} strokeWidth="1.6" />
          <ellipse cx="374" cy="150" rx="15" ry="16" {...s('glutes_max')} strokeWidth="1.6" />

          {/* Hamstrings (Posterior Thighs) */}
          <path d="M 335 166 L 357 166 L 354 214 L 336 214 Z" {...s('hamstrings')} strokeWidth="1.4" />
          <path d="M 363 166 L 385 166 L 384 214 L 366 214 Z" {...s('hamstrings')} strokeWidth="1.4" />

          {/* Calves */}
          <rect x="337" y="218" width="16" height="46" rx="6" fill="#1e293b" stroke="#334155" />
          <rect x="367" y="218" width="16" height="46" rx="6" fill="#1e293b" stroke="#334155" />
        </g>
      </svg>

      {/* Primary / Secondary Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-fuchsia-950/30 border border-fuchsia-500/30 px-3 py-2 flex items-start gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899] shrink-0 mt-1" />
          <div>
            <span className="font-bold text-pink-300 block">
              Foco Principal
            </span>
            <span className="text-slate-300 text-[11px]">
              {primaryMuscles.map((m) => HER_MUSCLE_GROUP_LABELS[m]).join(' · ')}
            </span>
          </div>
        </div>
        <div className="rounded-lg bg-amber-950/20 border border-amber-500/25 px-3 py-2 flex items-start gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 mt-1" />
          <div>
            <span className="font-bold text-amber-300 block">
              Sinergistas (Apoyo)
            </span>
            <span className="text-slate-300 text-[11px]">
              {secondaryMuscles
                .map((m) => HER_MUSCLE_GROUP_LABELS[m])
                .join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
