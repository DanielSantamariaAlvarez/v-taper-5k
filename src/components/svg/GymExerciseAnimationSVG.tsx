import React, { useEffect, useState } from 'react';
import { GymExerciseId } from '../../types/workout';
import { calculateCycleContractionFromTime } from './ExerciseAnimationSVG';

export interface GymExerciseAnimationSVGProps {
  exerciseId: GymExerciseId;
  // 'primary' or alternative id like 'G1-alt1'
  variantId?: string;
  // Optional fixed contraction (0..1) for step-by-step static frames
  contractionProgress?: number;
  // Runs automatic 4s biomechanical loop when true
  autoAnimate?: boolean;
  // Compact mode hides the bottom caption text (used in 3-step storyboard thumbnails)
  compact?: boolean;
  // Highlight phase badge for static frames
  phaseOverride?: 'concentric' | 'eccentric' | 'start';
  className?: string;
}

// Helper: generic gym dumbbell (no "5K" label since weights are progressive)
function renderGymDumbbell(
  cx: number,
  cy: number,
  angleDeg: number = 0,
  accentColor: string = '#38bdf8',
  scale: number = 1
): React.ReactNode {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angleDeg}) scale(${scale})`}>
      <rect x="-15" y="-3" width="30" height="6" rx="2" fill="#94a3b8" />
      <rect
        x="-20"
        y="-10"
        width="9"
        height="20"
        rx="2.5"
        fill="#0f172a"
        stroke={accentColor}
        strokeWidth="2"
      />
      <rect
        x="11"
        y="-10"
        width="9"
        height="20"
        rx="2.5"
        fill="#0f172a"
        stroke={accentColor}
        strokeWidth="2"
      />
    </g>
  );
}

// Helper: gym weight stack column (animated vertical lift with c)
function renderWeightStack(
  x: number,
  topY: number,
  c: number,
  accentColor: string
): React.ReactNode {
  const lift = c * 22;
  return (
    <g>
      <rect
        x={x}
        y={topY}
        width="34"
        height="110"
        rx="5"
        fill="#0f172a"
        stroke="#334155"
        strokeWidth="2"
      />
      <line
        x1={x + 17}
        y1={topY + 6}
        x2={x + 17}
        y2={topY + 104}
        stroke="#1e293b"
        strokeWidth="3"
      />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={x + 4}
          y={topY + 68 - lift + i * 9}
          width="26"
          height="6.5"
          rx="1.5"
          fill="#1e293b"
          stroke={i === 0 ? accentColor : '#475569'}
          strokeWidth="1.2"
        />
      ))}
    </g>
  );
}

// 1. Seated Machine Chest Press (Side view: backrest, weight stack behind, horizontal push forward)
function renderMachineChestPress(c: number, color: string): React.ReactNode {
  const shoulderX = 165;
  const shoulderY = 104;
  const elbowX = 148 + c * 62;
  const elbowY = 122 - c * 14;
  const handX = 186 + c * 74;
  const handY = 104;

  return (
    <g>
      {renderWeightStack(64, 72, c, color)}
      {/* Machine Frame & Seat */}
      <line x1="81" y1="72" x2="170" y2="54" stroke="#475569" strokeWidth="2.5" />
      <rect x="132" y="88" width="14" height="68" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="132" y="152" width="60" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="154" y1="163" x2="154" y2="190" stroke="#475569" strokeWidth="4" />
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />

      {/* Lever Arm */}
      <line x1="170" y1="54" x2={handX} y2={handY} stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <circle cx="170" cy="54" r="5" fill="#fbbf24" />

      {/* Passive Seated Legs (Menisco Cero) */}
      <path d="M 164 152 L 222 152 L 234 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Torso & Head */}
      <path d="M 158 152 L 164 96" stroke="#334155" strokeWidth="24" strokeLinecap="round" />
      <ellipse cx="172" cy="110" rx="10" ry="15" fill={color} opacity={0.3 + c * 0.55} />
      <circle cx="164" cy="70" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Pushing Arm */}
      <path d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${handX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={handX - 5} y={handY - 12} width="10" height="24" rx="4" fill="#0f172a" stroke={color} strokeWidth="2" />
    </g>
  );
}

// 2. Flat Bench Dumbbell Press (Front/Transverse view on bench)
function renderFlatBenchDumbbellPress(c: number, color: string): React.ReactNode {
  const leftElbowX = 114 + c * 32;
  const rightElbowX = 286 - c * 32;
  const elbowY = 160 - c * 42;
  const leftHandX = 118 + c * 42;
  const rightHandX = 282 - c * 42;
  const handY = 132 - c * 62;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      {/* Bench Pad & Legs */}
      <rect x="148" y="160" width="104" height="14" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="168" y1="174" x2="168" y2="190" stroke="#475569" strokeWidth="5" />
      <line x1="232" y1="174" x2="232" y2="190" stroke="#475569" strokeWidth="5" />

      {/* Supine Torso & Pecs */}
      <ellipse cx="200" cy="146" rx="44" ry="18" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <ellipse cx="184" cy="143" rx="16" ry="9" fill={color} opacity={0.28 + c * 0.55} />
      <ellipse cx="216" cy="143" rx="16" ry="9" fill={color} opacity={0.28 + c * 0.55} />
      <circle cx="200" cy="122" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Pressing Arms */}
      <path d={`M 158 144 L ${leftElbowX} ${elbowY} L ${leftHandX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 242 144 L ${rightElbowX} ${elbowY} L ${rightHandX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />

      {renderGymDumbbell(leftHandX, handY, -8 + c * 8, color)}
      {renderGymDumbbell(rightHandX, handY, 8 - c * 8, color)}
    </g>
  );
}

// 3. Incline Press 30° (Machine, Dumbbells, or Smith)
function renderInclinePress(
  c: number,
  color: string,
  mode: 'machine' | 'dumbbell' | 'smith'
): React.ReactNode {
  const shoulderX = 166;
  const shoulderY = 120;
  const elbowX = 160 + c * 22;
  const elbowY = 144 - c * 42;
  const handX = 180 + c * 24;
  const handY = 108 - c * 52;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      {mode === 'machine' && renderWeightStack(62, 72, c, color)}
      {mode === 'smith' && (
        <g>
          <line x1="196" y1="30" x2="196" y2="190" stroke="#475569" strokeWidth="4" />
          <line x1="184" y1="30" x2="208" y2="30" stroke="#64748b" strokeWidth="4" />
        </g>
      )}

      {/* 30° Incline Bench */}
      <path d="M 134 114 L 194 156 L 236 156" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 134 114 L 194 156 L 236 156" fill="none" stroke="#475569" strokeWidth="2" />
      <line x1="160" y1="138" x2="160" y2="190" stroke="#475569" strokeWidth="4" />
      <line x1="226" y1="162" x2="226" y2="190" stroke="#475569" strokeWidth="4" />

      {/* Passive Legs */}
      <path d="M 206 152 L 258 152 L 274 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Inclined Torso & Upper Chest Glow */}
      <path d="M 196 148 L 154 106" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
      <ellipse cx="174" cy="116" rx="14" ry="8" transform="rotate(-35 174 116)" fill={color} opacity={0.3 + c * 0.6} />
      <circle cx="136" cy="90" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Arm */}
      <path d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${handX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />

      {mode === 'dumbbell' ? (
        renderGymDumbbell(handX, handY, 0, color)
      ) : (
        <circle cx={handX} cy={handY} r="10" fill="#0f172a" stroke={color} strokeWidth="3" />
      )}
    </g>
  );
}

// 4. Pec Deck / Seated Cable Fly / Dumbbell Fly (Front view closing arms to midline)
function renderChestFly(
  c: number,
  color: string,
  mode: 'pecdeck' | 'cable' | 'dumbbell'
): React.ReactNode {
  const leftElbowX = 96 + c * 62;
  const rightElbowX = 304 - c * 62;
  const elbowY = 118 + c * 4;
  const leftHandX = 92 + c * 92;
  const rightHandX = 308 - c * 92;
  const handY = 104 + c * 10;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      {/* Backrest & Seat */}
      <rect x="160" y="92" width="80" height="86" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="148" y="176" width="104" height="10" rx="4" fill="#1e293b" stroke="#475569" />

      {mode === 'cable' && (
        <g>
          <rect x="52" y="45" width="12" height="145" rx="3" fill="#1e293b" stroke="#475569" />
          <rect x="336" y="45" width="12" height="145" rx="3" fill="#1e293b" stroke="#475569" />
          <line x1="64" y1="108" x2={leftHandX} y2={handY} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="336" y1="108" x2={rightHandX} y2={handY} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
        </g>
      )}

      {mode === 'pecdeck' && (
        <g>
          <line x1={leftHandX} y1="62" x2={leftHandX} y2="136" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <line x1={rightHandX} y1="62" x2={rightHandX} y2="136" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="54" x2="280" y2="54" stroke="#334155" strokeWidth="4" />
        </g>
      )}

      {/* Arc guide */}
      <path d="M 92 104 Q 140 74 184 114 M 308 104 Q 260 74 216 114" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />

      {/* Torso & Pecs */}
      <path d="M 156 102 L 244 102 L 226 176 L 174 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <ellipse cx="184" cy="122" rx="16" ry="12" fill={color} opacity={0.28 + c * 0.6} />
      <ellipse cx="216" cy="122" rx="16" ry="12" fill={color} opacity={0.28 + c * 0.6} />
      <circle cx="200" cy="76" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Arms */}
      <path d={`M 156 108 L ${leftElbowX} ${elbowY} L ${leftHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 244 108 L ${rightElbowX} ${elbowY} L ${rightHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />

      {mode === 'dumbbell' ? (
        <>
          {renderGymDumbbell(leftHandX, handY, 90, color, 0.9)}
          {renderGymDumbbell(rightHandX, handY, 90, color, 0.9)}
        </>
      ) : (
        <>
          <circle cx={leftHandX} cy={handY} r="6" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <circle cx={rightHandX} cy={handY} r="6" fill="#0f172a" stroke={color} strokeWidth="2.5" />
        </>
      )}
    </g>
  );
}

// 5. Seated Shoulder Press (Machine or Dumbbells)
function renderShoulderPress(
  c: number,
  color: string,
  isMachine: boolean
): React.ReactNode {
  const elbowY = 122 - c * 42;
  const leftElbowX = 124 + c * 16;
  const rightElbowX = 276 - c * 16;
  const handY = 92 - c * 52;
  const leftHandX = 130 + c * 24;
  const rightHandX = 270 - c * 24;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      {isMachine && renderWeightStack(56, 74, c, color)}
      <rect x="155" y="95" width="90" height="86" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="140" y="178" width="120" height="10" rx="4" fill="#1e293b" stroke="#475569" />

      {/* Torso & Delts */}
      <path d="M 156 104 L 244 104 L 226 178 L 174 178 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="200" cy="78" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <circle cx="154" cy="106" r="12" fill={color} opacity={0.35 + c * 0.55} />
      <circle cx="246" cy="106" r="12" fill={color} opacity={0.35 + c * 0.55} />

      {/* Arms */}
      <path d={`M 154 106 L ${leftElbowX} ${elbowY} L ${leftHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 246 106 L ${rightElbowX} ${elbowY} L ${rightHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />

      {isMachine ? (
        <>
          <rect x={leftHandX - 12} y={handY - 4} width="24" height="8" rx="3" fill="#0f172a" stroke={color} strokeWidth="2" />
          <rect x={rightHandX - 12} y={handY - 4} width="24" height="8" rx="3" fill="#0f172a" stroke={color} strokeWidth="2" />
        </>
      ) : (
        <>
          {renderGymDumbbell(leftHandX, handY, 0, color)}
          {renderGymDumbbell(rightHandX, handY, 0, color)}
        </>
      )}
    </g>
  );
}

// 6. Lateral Raise (Machine, Seated Dumbbell, or Unilateral Low Cable)
function renderLateralRaise(
  c: number,
  color: string,
  mode: 'machine' | 'dumbbell' | 'cable'
): React.ReactNode {
  const leftElbowX = 140 - c * 34;
  const leftElbowY = 140 - c * 40;
  const leftHandX = 132 - c * 58;
  const leftHandY = 166 - c * 66;

  const rightElbowX = mode === 'cable' ? 256 : 260 + c * 34;
  const rightElbowY = mode === 'cable' ? 140 : 140 - c * 40;
  const rightHandX = mode === 'cable' ? 248 : 268 + c * 58;
  const rightHandY = mode === 'cable' ? 174 : 166 - c * 66;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="148" y="176" width="104" height="10" rx="4" fill="#1e293b" stroke="#475569" />

      {mode === 'cable' && (
        <g>
          <rect x="322" y="48" width="14" height="142" rx="3" fill="#1e293b" stroke="#475569" />
          <circle cx="322" cy="176" r="6" fill="#fbbf24" />
          <line x1="322" y1="176" x2={leftHandX} y2={leftHandY} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
        </g>
      )}

      {mode === 'machine' && (
        <g>
          <rect x="162" y="96" width="76" height="80" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
          <rect x={leftElbowX - 10} y={leftElbowY - 8} width="20" height="16" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x={rightElbowX - 10} y={rightElbowY - 8} width="20" height="16" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
        </g>
      )}

      {/* Torso & Lateral Delts */}
      <path d="M 154 100 L 246 100 L 224 176 L 176 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="200" cy="74" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <circle cx="152" cy="102" r="12" fill={color} opacity={0.35 + c * 0.6} />
      <circle cx="248" cy="102" r="12" fill={color} opacity={mode === 'cable' ? 0.2 : 0.35 + c * 0.6} />

      {/* Arms */}
      <path d={`M 152 102 L ${leftElbowX} ${leftElbowY} L ${leftHandX} ${leftHandY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 248 102 L ${rightElbowX} ${rightElbowY} L ${rightHandX} ${rightHandY}`} fill="none" stroke={mode === 'cable' ? '#64748b' : color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />

      {mode === 'dumbbell' && (
        <>
          {renderGymDumbbell(leftHandX, leftHandY, -10 * c, color)}
          {renderGymDumbbell(rightHandX, rightHandY, 10 * c, color)}
        </>
      )}
      {mode === 'cable' && (
        <circle cx={leftHandX} cy={leftHandY} r="6" fill="#0f172a" stroke={color} strokeWidth="2.5" />
      )}
    </g>
  );
}

// 7. Lat Pulldown (High Pulley Wide Grip / Convergent)
function renderLatPulldown(c: number, color: string): React.ReactNode {
  const barY = 44 + c * 62;
  const leftHandX = 114 + c * 10;
  const rightHandX = 286 - c * 10;
  const leftElbowX = 132 - c * 4;
  const rightElbowX = 268 + c * 4;
  const elbowY = 74 + c * 64;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      {/* High Pulley Top Frame & Cable */}
      <line x1="120" y1="22" x2="280" y2="22" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <circle cx="200" cy="24" r="6" fill="#fbbf24" />
      <line x1="200" y1="24" x2="200" y2={barY} stroke="#94a3b8" strokeWidth="2.5" />

      {/* Seat & Thigh Pad (Menisco Cero) */}
      <rect x="150" y="176" width="100" height="10" rx="4" fill="#1e293b" stroke="#475569" />
      <rect x="156" y="162" width="88" height="8" rx="4" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />

      {/* Torso & Lats Glow */}
      <path d="M 152 104 L 248 104 L 222 176 L 178 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <path d="M 154 114 L 178 170 L 188 124 Z" fill={color} opacity={0.3 + c * 0.65} />
      <path d="M 246 114 L 222 170 L 212 124 Z" fill={color} opacity={0.3 + c * 0.65} />
      <circle cx="200" cy="80" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Wide Lat Bar */}
      <path d={`M ${leftHandX - 10} ${barY + 6} L ${leftHandX + 12} ${barY} L ${rightHandX - 12} ${barY} L ${rightHandX + 10} ${barY + 6}`} fill="none" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />

      {/* Arms Pulling Down */}
      <path d={`M 154 106 L ${leftElbowX} ${elbowY} L ${leftHandX} ${barY + 3}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 246 106 L ${rightElbowX} ${elbowY} L ${rightHandX} ${barY + 3}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// 8. Flat Bench Dumbbell Pullover (Side view)
function renderBenchPullover(c: number, color: string): React.ReactNode {
  const angleRad = ((-162 + c * 74) * Math.PI) / 180;
  const shoulderX = 148;
  const shoulderY = 136;
  const handX = shoulderX + Math.cos(angleRad) * 66;
  const handY = shoulderY + Math.sin(angleRad) * 66;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {/* Bench */}
      <rect x="96" y="152" width="150" height="12" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="116" y1="164" x2="116" y2="190" stroke="#475569" strokeWidth="5" />
      <line x1="226" y1="164" x2="226" y2="190" stroke="#475569" strokeWidth="5" />

      {/* Arc guide */}
      <path d="M 85 114 Q 108 66 150 70" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

      {/* Supine Body & Legs */}
      <circle cx="116" cy="142" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <rect x="132" y="132" width="90" height="20" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="142" y="135" width="52" height="12" rx="5" fill={color} opacity={0.3 + c * 0.6} />
      <path d="M 222 144 L 270 144 L 284 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Arm + Dumbbell */}
      <line x1={shoulderX} y1={shoulderY} x2={handX} y2={handY} stroke={color} strokeWidth="9" strokeLinecap="round" />
      {renderGymDumbbell(handX, handY, 20, color, 1.05)}
    </g>
  );
}

// 9. Seated Cable Row / Machine Chest-Supported Row (Side view)
function renderHorizontalRow(
  c: number,
  color: string,
  mode: 'cable' | 'machine'
): React.ReactNode {
  const shoulderX = 166;
  const shoulderY = 104;
  const elbowX = 210 - c * 74;
  const elbowY = 122 + c * 2;
  const handX = 258 - c * 72;
  const handY = 124;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {renderWeightStack(304, 72, c, color)}

      {/* Bench / Seat */}
      <rect x="132" y="152" width="64" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="146" y1="163" x2="146" y2="190" stroke="#475569" strokeWidth="4" />
      <line x1="184" y1="163" x2="184" y2="190" stroke="#475569" strokeWidth="4" />

      {mode === 'machine' && (
        /* Chest Support Pad */
        <g>
          <rect x="184" y="96" width="12" height="44" rx="5" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
          <line x1="190" y1="140" x2="190" y2="190" stroke="#475569" strokeWidth="4" />
        </g>
      )}

      {/* Cable Line */}
      <line x1={handX} y1={handY} x2="304" y2="124" stroke="#94a3b8" strokeWidth="2.5" />
      <circle cx="304" cy="124" r="5" fill="#fbbf24" />

      {/* Gently Bent Knees (Menisco Cero) */}
      <path d="M 164 152 L 228 144 L 268 176" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Torso & Back Highlight */}
      <path d="M 160 152 L 166 96" stroke="#334155" strokeWidth="24" strokeLinecap="round" />
      <path d="M 152 146 L 158 100" stroke={color} strokeWidth="9" strokeLinecap="round" opacity={0.3 + c * 0.65} />
      <circle cx="166" cy="70" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Rowing Arm */}
      <path d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${handX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={handX - 4} y={handY - 10} width="8" height="20" rx="3" fill="#0f172a" stroke={color} strokeWidth="2" />
    </g>
  );
}

// 10. Chest-Supported Incline Bench Dumbbell Row / Rear Delt Fly (Side prone view on 30° bench)
function renderProneInclineBenchDumbbell(
  c: number,
  color: string,
  isRearFly: boolean
): React.ReactNode {
  const shoulderX = 224;
  const shoulderY = 104;
  const elbowX = isRearFly ? 228 - c * 18 : 228 - c * 52;
  const elbowY = isRearFly ? 136 - c * 42 : 138 - c * 32;
  const handX = isRearFly ? 232 - c * 28 : 230 - c * 42;
  const handY = isRearFly ? 166 - c * 68 : 168 - c * 42;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {/* 30° Incline Bench */}
      <path d="M 242 114 L 172 156 L 128 156" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="216" y1="138" x2="216" y2="190" stroke="#475569" strokeWidth="4" />
      <line x1="146" y1="162" x2="146" y2="190" stroke="#475569" strokeWidth="4" />

      {/* Relaxed Legs behind bench */}
      <path d="M 164 152 L 116 172 L 94 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Prone Torso on Bench */}
      <path d="M 168 148 L 226 104" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
      <path d="M 176 138 L 222 100" stroke={color} strokeWidth="9" strokeLinecap="round" opacity={0.3 + c * 0.65} />
      <circle cx="246" cy="86" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      {/* Arm + Dumbbell */}
      <path d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${handX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      {renderGymDumbbell(handX, handY, isRearFly ? 0 : 15, color)}
    </g>
  );
}

// 11. Reverse Pec Deck / Seated Cable Face Pull (Rear Delts)
function renderRearDeltMachineOrFacePull(
  c: number,
  color: string,
  isFacePull: boolean
): React.ReactNode {
  if (isFacePull) {
    const shoulderX = 166;
    const shoulderY = 104;
    const elbowX = 216 - c * 52;
    const elbowY = 92 - c * 6;
    const handX = 258 - c * 74;
    const handY = 78;

    return (
      <g>
        <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
        {renderWeightStack(304, 62, c, color)}
        <rect x="134" y="152" width="60" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <line x1="164" y1="163" x2="164" y2="190" stroke="#475569" strokeWidth="4" />

        {/* High Pulley Rope */}
        <line x1={handX} y1={handY} x2="304" y2="74" stroke="#94a3b8" strokeWidth="2.5" />
        <circle cx="304" cy="74" r="5" fill="#fbbf24" />

        <path d="M 164 152 L 222 152 L 234 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 160 152 L 166 96" stroke="#334155" strokeWidth="24" strokeLinecap="round" />
        <circle cx="164" cy="100" r="10" fill={color} opacity={0.35 + c * 0.6} />
        <circle cx="166" cy="70" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

        <path d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${handX} ${handY}`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={handX} cy={handY} r="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
      </g>
    );
  }

  // Reverse Pec Deck (Front/Back view: arms sweeping outward)
  const leftElbowX = 166 - c * 62;
  const rightElbowX = 234 + c * 62;
  const elbowY = 112;
  const leftHandX = 178 - c * 96;
  const rightHandX = 222 + c * 96;
  const handY = 104;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="160" y="92" width="80" height="86" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="148" y="176" width="104" height="10" rx="4" fill="#1e293b" stroke="#475569" />

      <path d="M 156 102 L 244 102 L 226 176 L 174 176 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <path d="M 156 104 L 244 104 L 226 128 L 174 128 Z" fill={color} opacity={0.3 + c * 0.6} />
      <circle cx="200" cy="76" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      <path d={`M 156 108 L ${leftElbowX} ${elbowY} L ${leftHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 244 108 L ${rightElbowX} ${elbowY} L ${rightHandX} ${handY}`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1={leftHandX} y1="74" x2={leftHandX} y2="132" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <line x1={rightHandX} y1="74" x2={rightHandX} y2="132" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

// 12. Biceps Curl (Preacher Machine or Seated/Incline Dumbbell Curl)
function renderBicepsCurl(
  c: number,
  color: string,
  isPreacher: boolean
): React.ReactNode {
  if (isPreacher) {
    const shoulderX = 166;
    const shoulderY = 104;
    const elbowX = 204;
    const elbowY = 128;
    const angleRad = ((28 - c * 118) * Math.PI) / 180;
    const handX = elbowX + Math.cos(angleRad) * 44;
    const handY = elbowY + Math.sin(angleRad) * 44;

    return (
      <g>
        <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
        {renderWeightStack(296, 74, c, color)}
        {/* Seat & Preacher Pad */}
        <rect x="130" y="152" width="58" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <line x1="156" y1="163" x2="156" y2="190" stroke="#475569" strokeWidth="4" />
        <path d="M 188 106 L 222 142" stroke="#0f172a" strokeWidth="14" strokeLinecap="round" />
        <path d="M 188 106 L 222 142" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
        <line x1="208" y1="132" x2="208" y2="190" stroke="#475569" strokeWidth="4" />

        {/* Torso & Legs */}
        <path d="M 164 152 L 214 156 L 224 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 156 152 L 166 98" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
        <circle cx="166" cy="72" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

        {/* Supported Upper Arm + Curling Forearm */}
        <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} stroke="#64748b" strokeWidth="9" strokeLinecap="round" />
        <circle cx="188" cy="112" r={6 + c * 4} fill={color} opacity={0.4 + c * 0.55} />
        <line x1={elbowX} y1={elbowY} x2={handX} y2={handY} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
        <circle cx={elbowX} cy={elbowY} r="4" fill="#fbbf24" />
        <circle cx={handX} cy={handY} r="7" fill="#0f172a" stroke={color} strokeWidth="2.5" />
      </g>
    );
  }

  // Seated / Incline Dumbbell Curl (Front view)
  const leftElbowX = 148;
  const rightElbowX = 252;
  const elbowY = 144;
  const handY = 176 - c * 68;

  return (
    <g>
      <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="155" y="96" width="90" height="84" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="145" y="178" width="110" height="10" rx="4" fill="#1e293b" stroke="#475569" />

      <path d="M 154 100 L 246 100 L 226 178 L 174 178 Z" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <circle cx="200" cy="74" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

      <line x1="154" y1="104" x2={leftElbowX} y2={elbowY} stroke="#475569" strokeWidth="9" strokeLinecap="round" />
      <line x1="246" y1="104" x2={rightElbowX} y2={elbowY} stroke="#475569" strokeWidth="9" strokeLinecap="round" />
      <circle cx="150" cy="124" r={6 + c * 4} fill={color} opacity={0.4 + c * 0.55} />
      <circle cx="250" cy="124" r={6 + c * 4} fill={color} opacity={0.4 + c * 0.55} />

      <line x1={leftElbowX} y1={elbowY} x2={144 + c * 8} y2={handY} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
      <line x1={rightElbowX} y1={elbowY} x2={256 - c * 8} y2={handY} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
      {renderGymDumbbell(144 + c * 8, handY, 0, color)}
      {renderGymDumbbell(256 - c * 8, handY, 0, color)}
    </g>
  );
}

// 13. Triceps (Seated Cable Pushdown, Flat Bench Skull Crusher, or Seated Overhead Extension)
function renderTriceps(
  c: number,
  color: string,
  mode: 'cable' | 'skullcrusher' | 'overhead'
): React.ReactNode {
  if (mode === 'cable') {
    const shoulderX = 166;
    const shoulderY = 104;
    const elbowX = 172;
    const elbowY = 136;
    const angleRad = ((-35 + c * 115) * Math.PI) / 180;
    const handX = elbowX + Math.cos(angleRad) * 44;
    const handY = elbowY + Math.sin(angleRad) * 44;

    return (
      <g>
        <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
        {renderWeightStack(296, 52, c, color)}
        <rect x="132" y="152" width="60" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <line x1="162" y1="163" x2="162" y2="190" stroke="#475569" strokeWidth="4" />

        {/* High Pulley Line */}
        <line x1="296" y1="54" x2={handX} y2={handY} stroke="#94a3b8" strokeWidth="2.5" />
        <circle cx="296" cy="54" r="5" fill="#fbbf24" />

        <path d="M 164 152 L 222 152 L 234 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 160 152 L 166 96" stroke="#334155" strokeWidth="24" strokeLinecap="round" />
        <circle cx="166" cy="70" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

        <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line x1={elbowX} y1={elbowY} x2={handX} y2={handY} stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
        <circle cx={elbowX} cy={elbowY} r="4" fill="#fbbf24" />
        <circle cx={handX} cy={handY} r="6" fill="#0f172a" stroke={color} strokeWidth="2.5" />
      </g>
    );
  }

  if (mode === 'overhead') {
    const shoulderX = 186;
    const shoulderY = 104;
    const elbowX = 186;
    const elbowY = 64;
    const angleRad = ((-165 + c * 75) * Math.PI) / 180;
    const handX = elbowX + Math.cos(angleRad) * 40;
    const handY = elbowY + Math.sin(angleRad) * 40;

    return (
      <g>
        <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
        <rect x="150" y="96" width="14" height="68" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="150" y="156" width="66" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <line x1="180" y1="167" x2="180" y2="190" stroke="#475569" strokeWidth="4" />

        <path d="M 186 154 L 240 154 L 252 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 182 154 L 186 98" stroke="#334155" strokeWidth="24" strokeLinecap="round" />
        <circle cx="186" cy="74" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />

        <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line x1={elbowX} y1={elbowY} x2={handX} y2={handY} stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
        <circle cx={elbowX} cy={elbowY} r="4" fill="#fbbf24" />
        {renderGymDumbbell(handX, handY, 0, color, 0.9)}
      </g>
    );
  }

  // Flat bench skull crusher
  const shoulderX = 152;
  const shoulderY = 136;
  const elbowX = 148;
  const elbowY = 92;
  const angleRad = ((-160 + c * 72) * Math.PI) / 180;
  const handX = elbowX + Math.cos(angleRad) * 42;
  const handY = elbowY + Math.sin(angleRad) * 42;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      <rect x="96" y="152" width="150" height="12" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="116" y1="164" x2="116" y2="190" stroke="#475569" strokeWidth="5" />
      <line x1="226" y1="164" x2="226" y2="190" stroke="#475569" strokeWidth="5" />

      <circle cx="116" cy="142" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <rect x="132" y="132" width="90" height="20" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <path d="M 222 144 L 270 144 L 284 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} stroke={color} strokeWidth="9" strokeLinecap="round" />
      <line x1={elbowX} y1={elbowY} x2={handX} y2={handY} stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
      <circle cx={elbowX} cy={elbowY} r="4" fill="#fbbf24" />
      {renderGymDumbbell(handX, handY, 0, color, 0.9)}
    </g>
  );
}

// 14. Seated Abdominal Crunch (Machine, High Cable Rope, or Mat Dead Bug)
function renderCoreExercise(
  c: number,
  color: string,
  mode: 'machine' | 'cable' | 'deadbug'
): React.ReactNode {
  if (mode === 'deadbug') {
    const handX = 148 - c * 48;
    const handY = 92 + c * 46;
    const footX = 278 + c * 32;
    const footY = 128 + c * 28;

    return (
      <g>
        <rect x="45" y="180" width="310" height="8" rx="4" fill="#1e293b" stroke="#334155" />
        <circle cx="114" cy="166" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <rect x="130" y="156" width="92" height="22" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="150" y="158" width="52" height="12" rx="5" fill={color} opacity={0.35 + c * 0.55} />

        {/* Legs at 90° with controlled reach */}
        <path d={`M 220 166 L 234 128 L ${footX} ${footY}`} fill="none" stroke="#64748b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Arm with dumbbell reaching back */}
        <line x1="148" y1="158" x2={handX} y2={handY} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
        {renderGymDumbbell(handX, handY, 0, color, 0.85)}
      </g>
    );
  }

  // Seated Crunch (Machine or Cable Rope)
  const shoulderX = 166 + c * 42;
  const shoulderY = 98 + c * 26;
  const headX = 166 + c * 52;
  const headY = 72 + c * 30;

  return (
    <g>
      <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
      {renderWeightStack(64, 62, c, color)}

      {/* Seat */}
      <rect x="134" y="152" width="66" height="11" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <line x1="166" y1="163" x2="166" y2="190" stroke="#475569" strokeWidth="4" />

      {mode === 'cable' && (
        <line x1="98" y1="68" x2={headX - 8} y2={headY + 4} stroke="#94a3b8" strokeWidth="2.5" />
      )}

      {/* Passive Legs */}
      <path d="M 166 152 L 228 152 L 240 186" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

      {/* Curling Spine & Abs */}
      <path d={`M 164 152 Q 160 120 ${shoulderX} ${shoulderY}`} fill="none" stroke={color} strokeWidth="20" strokeLinecap="round" />
      <circle cx={headX} cy={headY} r="13" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
      <path d={`M ${shoulderX} ${shoulderY} L ${headX + 4} ${headY + 12}`} stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

// Dispatches any GymExerciseId + variantId to its dedicated biomechanical vector scene
function renderGymScene(
  exerciseId: GymExerciseId,
  variantId: string,
  c: number,
  color: string
): { svg: React.ReactNode; caption: string } {
  // Handle alternatives first
  switch (variantId) {
    case 'G1-alt1':
      return {
        svg: renderFlatBenchDumbbellPress(c, color),
        caption: 'Banco Plano + Mancuernas — Codos a 45° y empuje controlado',
      };
    case 'G1-alt2':
      return {
        svg: renderChestFly(c, color, 'cable'),
        caption: 'Polea Doble Sentado — Tensión constante al frente',
      };
    case 'G2-alt1':
      return {
        svg: renderInclinePress(c, color, 'dumbbell'),
        caption: 'Banco Inclinado 30° + Mancuernas — Énfasis en pecho superior',
      };
    case 'G2-alt2':
      return {
        svg: renderInclinePress(c, color, 'smith'),
        caption: 'Máquina Smith 30° — Recorrido guiado hacia la parte alta del pecho',
      };
    case 'G3-alt1':
      return {
        svg: renderChestFly(c, color, 'dumbbell'),
        caption: 'Aperturas con Mancuernas — Arco amplio con codos semiflexionados',
      };
    case 'G3-alt2':
      return {
        svg: renderChestFly(c, color, 'cable'),
        caption: 'Cruces en Polea Sentado — Cierra al centro apretando 1s',
      };
    case 'G4-alt1':
    case 'G4-alt2':
      return {
        svg: renderShoulderPress(c, color, false),
        caption: 'Press Sentado con Mancuernas — Espalda pegada al respaldo',
      };
    case 'G5-alt1':
      return {
        svg: renderLateralRaise(c, color, 'dumbbell'),
        caption: 'Laterales Sentado con Mancuernas — Eleva hasta 90° sin balanceo',
      };
    case 'G5-alt2':
      return {
        svg: renderLateralRaise(c, color, 'cable'),
        caption: 'Lateral Unilateral en Polea Baja — Tensión desde el inicio',
      };
    case 'G6-alt1':
      return {
        svg: renderLatPulldown(c, color),
        caption: 'Jalón Convergente / Unilateral — Lleva codos hacia las costillas',
      };
    case 'G6-alt2':
      return {
        svg: renderBenchPullover(c, color),
        caption: 'Pullover con Mancuerna en Banco — Estiramiento profundo dorsal',
      };
    case 'G7-alt1':
    case 'G8-alt1':
      return {
        svg: renderProneInclineBenchDumbbell(c, color, false),
        caption: 'Remo Pecho Apoyado en Banco 30° — Cero fatiga lumbar ni en rodillas',
      };
    case 'G7-alt2':
      return {
        svg: renderProneInclineBenchDumbbell(c, color, false),
        caption: 'Remo Unilateral Sentado — Tira hacia la cadera apretando dorsal',
      };
    case 'G8-alt2':
      return {
        svg: renderHorizontalRow(c, color, 'cable'),
        caption: 'Remo en Polea Sentado — Junta escápulas 1s al final',
      };
    case 'G9-alt1':
      return {
        svg: renderProneInclineBenchDumbbell(c, color, true),
        caption: 'Pájaros Pecho Apoyado 30° — Abre brazos en "T" sin encoger hombros',
      };
    case 'G9-alt2':
      return {
        svg: renderRearDeltMachineOrFacePull(c, color, true),
        caption: 'Face Pull Sentado en Polea Alta — Tira la cuerda hacia la frente',
      };
    case 'G10-alt1':
    case 'G10-alt2':
      return {
        svg: renderBicepsCurl(c, color, false),
        caption: 'Curl Sentado con Mancuernas — Codos fijos y bajada controlada',
      };
    case 'G11-alt1':
      return {
        svg: renderTriceps(c, color, 'skullcrusher'),
        caption: 'Press Francés con Mancuernas — Codos fijos apuntando arriba',
      };
    case 'G11-alt2':
      return {
        svg: renderTriceps(c, color, 'overhead'),
        caption: 'Tríceps Tras Nuca Sentado — Estiramiento completo de cabeza larga',
      };
    case 'G12-alt1':
      return {
        svg: renderCoreExercise(c, color, 'cable'),
        caption: 'Crunch en Polea Alta Sentado — Enróllate exhalando sin arrodillarte',
      };
    case 'G12-alt2':
      return {
        svg: renderCoreExercise(c, color, 'deadbug'),
        caption: 'Dead Bug con Mancuerna — Zona lumbar pegada al suelo',
      };
    default:
      break;
  }

  // Primary exercises G1..G12
  switch (exerciseId) {
    case 'G1':
      return {
        svg: renderMachineChestPress(c, color),
        caption: 'Press de Pecho en Máquina — Empuje horizontal guiado sentado',
      };
    case 'G2':
      return {
        svg: renderInclinePress(c, color, 'machine'),
        caption: 'Press Inclinado en Máquina (30°) — Pectoral superior',
      };
    case 'G3':
      return {
        svg: renderChestFly(c, color, 'pecdeck'),
        caption: 'Pec Deck en Máquina — Junta brazos al centro apretando pecho 1s',
      };
    case 'G4':
      return {
        svg: renderShoulderPress(c, color, true),
        caption: 'Press de Hombro en Máquina — Empuje vertical guiado',
      };
    case 'G5':
      return {
        svg: renderLateralRaise(c, color, 'machine'),
        caption: 'Elevación Lateral en Máquina — Eleva codos hasta 90°',
      };
    case 'G6':
      return {
        svg: renderLatPulldown(c, color),
        caption: 'Jalón al Pecho Polea Alta — Lleva codos hacia las costillas',
      };
    case 'G7':
      return {
        svg: renderHorizontalRow(c, color, 'cable'),
        caption: 'Remo Sentado Polea Baja — Rodillas fijas sin empujar',
      };
    case 'G8':
      return {
        svg: renderHorizontalRow(c, color, 'machine'),
        caption: 'Remo en Máquina con Apoyo al Pecho — Carga máxima segura',
      };
    case 'G9':
      return {
        svg: renderRearDeltMachineOrFacePull(c, color, false),
        caption: 'Reverse Pec Deck — Abre hacia atrás activando deltoides posterior',
      };
    case 'G10':
      return {
        svg: renderBicepsCurl(c, color, true),
        caption: 'Curl de Bíceps en Predicador/Máquina — Brazos fijos sin balanceo',
      };
    case 'G11':
      return {
        svg: renderTriceps(c, color, 'cable'),
        caption: 'Tríceps en Polea Alta Sentado — Codos pegados a las costillas',
      };
    case 'G12':
      return {
        svg: renderCoreExercise(c, color, 'machine'),
        caption: 'Crunch Abdominal en Máquina — Flexiona la columna exhalando',
      };
    case 'M1':
      return {
        svg: renderLateralRaise(c, color, 'dumbbell'),
        caption: 'Movilidad de Hombros — Círculos amplios y fluidos sin peso',
      };
    case 'M2':
      return {
        svg: (
          <g>
            <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
            <rect x="148" y="176" width="104" height="10" rx="4" fill="#1e293b" stroke="#475569" />
            <circle cx="200" cy="70" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <path
              d={`M 162 96 L 238 96 L ${226 - c * 10} 142 L 228 176 L 172 176 L ${174 + c * 10} 142 Z`}
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="2"
            />
            <rect
              x={186 + c * 4}
              y="124"
              width={28 - c * 8}
              height="38"
              rx="6"
              fill={color}
              opacity={0.35 + c * 0.6}
            />
            <path
              d={`M ${156 + c * 10} 142 L ${172 + c * 10} 142 M ${244 - c * 10} 142 L ${228 - c * 10} 142`}
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        ),
        caption: 'Vacío Abdominal — Exhala todo el aire y mete el ombligo adentro',
      };
    case 'M3':
      return {
        svg: (
          <g>
            <rect x="45" y="180" width="310" height="8" rx="4" fill="#1e293b" stroke="#334155" />
            <line x1="126" y1={134 - c * 3} x2="298" y2="174" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
            <line x1="162" y1={144 - c * 3} x2="226" y2={158 - c * 3} stroke={color} strokeWidth="12" strokeLinecap="round" opacity={0.55 + c * 0.4} />
            <circle cx="102" cy={126 - c * 3} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <path d={`M 126 ${136 - c * 3} L 126 176 L 158 176`} fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ),
        caption: 'Plancha Frontal — Línea recta, abdomen y glúteos firmes',
      };
    case 'M4':
      return {
        svg: (
          <g>
            <line x1="45" y1="190" x2="355" y2="190" stroke="#334155" strokeWidth="2" />
            <rect x="64" y="48" width="22" height="142" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            <line x1="86" y1="108" x2={188 + c * 52} y2="108" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 2" />
            <circle cx="164" cy="64" r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <line x1="164" y1="84" x2="164" y2="142" stroke="#334155" strokeWidth="22" strokeLinecap="round" />
            <rect x="154" y="106" width="20" height="30" rx="5" fill={color} opacity={0.4 + c * 0.55} />
            <line x1="156" y1="144" x2="150" y2="186" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
            <line x1="172" y1="144" x2="178" y2="186" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
            <line x1="166" y1="108" x2={188 + c * 52} y2="108" stroke={color} strokeWidth="8.5" strokeLinecap="round" />
            <circle cx={188 + c * 52} cy="108" r="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
          </g>
        ),
        caption: 'Press Pallof Ligero — Estira al frente resistiendo el giro',
      };
    case 'M5':
      return {
        svg: (
          <g>
            <line x1="90" y1="30" x2="310" y2="30" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
            <line x1="110" y1="30" x2="110" y2="190" stroke="#334155" strokeWidth="4" />
            <line x1="290" y1="30" x2="290" y2="190" stroke="#334155" strokeWidth="4" />
            <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
            {/* Hanging Arms */}
            <line x1="168" y1="30" x2="174" y2={88 + c * 6} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
            <line x1="232" y1="30" x2="226" y2={88 + c * 6} stroke={color} strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="200" cy={72 + c * 6} r="13" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <path
              d={`M 172 ${90 + c * 6} L 228 ${90 + c * 6} L 216 ${146 + c * 6} L 184 ${146 + c * 6} Z`}
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="2"
            />
            <path d={`M 174 ${96 + c * 6} L 188 ${138 + c * 6} L 194 ${106 + c * 6} Z`} fill={color} opacity={0.4 + c * 0.5} />
            <path d={`M 226 ${96 + c * 6} L 212 ${138 + c * 6} L 206 ${106 + c * 6} Z`} fill={color} opacity={0.4 + c * 0.5} />
            <line x1="190" y1={148 + c * 6} x2="188" y2={176 + c * 4} stroke="#475569" strokeWidth="9" strokeLinecap="round" />
            <line x1="210" y1={148 + c * 6} x2="212" y2={176 + c * 4} stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          </g>
        ),
        caption: 'Dead Hang — Cuelga relajado 20-30s para estirar y descomprimir',
      };
    case 'M6':
      return {
        svg: renderRearDeltMachineOrFacePull(c, color, true),
        caption: 'Face Pull Muy Ligero — Abre el pecho y suelta hombros',
      };
    case 'M7':
      return {
        svg: (
          <g>
            <line x1="90" y1="28" x2="310" y2="28" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
            <line x1="110" y1="28" x2="110" y2="190" stroke="#334155" strokeWidth="4" />
            <line x1="290" y1="28" x2="290" y2="190" stroke="#334155" strokeWidth="4" />
            <line x1="55" y1="190" x2="345" y2="190" stroke="#334155" strokeWidth="2" />
            {/* Hanging Arms & Torso (Side View) */}
            <line x1="196" y1="28" x2="196" y2="78" stroke="#64748b" strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="200" cy="66" r="12" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <line x1="196" y1="80" x2="196" y2="130" stroke="#334155" strokeWidth="20" strokeLinecap="round" />
            <rect x="190" y="100" width="16" height="28" rx="5" fill={color} opacity={0.35 + c * 0.6} />
            {/* Knees Raising Up Toward Chest */}
            <path
              d={`M 196 130 L ${202 + c * 38} ${160 - c * 46} L ${196 + c * 26} ${184 - c * 40}`}
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ),
        caption: 'Elevación de Rodillas Colgado — Sube exhalando sin balancearte',
      };
    default:
      return {
        svg: renderMachineChestPress(c, color),
        caption: 'Ejecución guiada',
      };
  }
}

export const GymExerciseAnimationSVG: React.FC<GymExerciseAnimationSVGProps> = ({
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
          ? '#38bdf8'
          : '#34d399';

  const { svg, caption } = renderGymScene(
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
          <radialGradient id="gymBgGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor={activeColor} stopOpacity="0.10" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="400" height="220" fill="#020617" />
        <rect x="0" y="0" width="400" height="220" fill="url(#gymBgGlow)" />

        {/* Subtle Phase Pill in Top-Right for Live Animation */}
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
              {isEccentric ? 'RETORNO (2-3s)' : 'EMPUJE / TIRÓN (1s)'}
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

// 3-Step Visual Storyboard: shows exact static visual frames for Step 1 (Start), Step 2 (Peak), Step 3 (Controlled Return)
export const GymStepStoryboard: React.FC<{
  exerciseId: GymExerciseId;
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
      phaseTitle: 'Contracción (1s)',
      contraction: 0.96,
      phaseOverride: 'concentric',
      badgeClass: 'bg-sky-500/20 text-sky-300',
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
          <GymExerciseAnimationSVG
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
