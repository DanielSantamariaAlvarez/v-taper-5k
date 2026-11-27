import { GymSessionId, GymSessionTemplate } from '../types/workout';

const SHARED_BIKE_GUIDANCE: string[] = [
  'Sillín alto (Menisco Cero): al punto más bajo del pedal, la rodilla debe quedar casi estirada (~10-15° de flexión) para evitar presión en la rótula y el menisco.',
  'Guíate por tu smartwatch (Zona 2): mantén tus pulsaciones entre 125 y 145 bpm (65-75% de tu FC máxima). Debes poder decir una frase corta sin ahogarte.',
  'Prefiere resistencia ligera-moderada con pedaleo ágil y fluido (~1 vuelta por segundo), sin sentir que empujas pesado con la rodilla ni pedalear de pie.',
  'Referencia de gasto: 8 a 10 kcal/min en Zona 2 es ideal post-pesas para afinar la cintura sin afectar la recuperación muscular.',
];

// 3 flexible Menisco Cero Gym sessions (user chooses which session to perform on each of their 3 weekly gym visits)
export const GYM_SESSIONS: GymSessionTemplate[] = [
  {
    id: 'gym_push',
    sessionNumber: 1,
    shortLabel: 'Sesión 1',
    title: 'Empuje + Hombros',
    subtitle: 'Pecho pesado en máquinas, deltoides lateral para anchura y tríceps en polea',
    estimatedWeightsMinutes: '40 min',
    cardioFinisherMinutes: 20,
    cardioTitle: 'Bicicleta Estática Finisher (20 min)',
    cardioGuidance: SHARED_BIKE_GUIDANCE,
    exercises: [
      {
        exerciseId: 'G1',
        sets: 4,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G2',
        sets: 3,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G4',
        sets: 3,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G5',
        sets: 4,
        targetRepsLabel: '12-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G11',
        sets: 3,
        targetRepsLabel: '10-15',
        defaultReps: 12,
        restSeconds: 60,
      },
    ],
  },
  {
    id: 'gym_pull',
    sessionNumber: 2,
    shortLabel: 'Sesión 2',
    title: 'Tirón + Espalda en V',
    subtitle: 'Amplitud dorsal en polea, densidad con remos apoyados, deltoides posterior y bíceps',
    estimatedWeightsMinutes: '40 min',
    cardioFinisherMinutes: 20,
    cardioTitle: 'Bicicleta Estática Finisher (20 min)',
    cardioGuidance: SHARED_BIKE_GUIDANCE,
    exercises: [
      {
        exerciseId: 'G6',
        sets: 4,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G8',
        sets: 4,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G7',
        sets: 3,
        targetRepsLabel: '10-12',
        defaultReps: 10,
        restSeconds: 75,
      },
      {
        exerciseId: 'G9',
        sets: 4,
        targetRepsLabel: '12-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G10',
        sets: 3,
        targetRepsLabel: '10-12',
        defaultReps: 10,
        restSeconds: 60,
      },
    ],
  },
  {
    id: 'gym_vtaper_full',
    sessionNumber: 3,
    shortLabel: 'Sesión 3',
    title: 'Torso Completo + Hombros 3D',
    subtitle: 'Segunda frecuencia de pecho/espalda, bombeo de hombros, brazos y core con carga',
    estimatedWeightsMinutes: '45 min',
    cardioFinisherMinutes: 20,
    cardioTitle: 'Bicicleta Estática Finisher (20 min)',
    cardioGuidance: SHARED_BIKE_GUIDANCE,
    exercises: [
      {
        exerciseId: 'G2',
        sets: 3,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G6',
        sets: 3,
        targetRepsLabel: '8-12',
        defaultReps: 10,
        restSeconds: 90,
      },
      {
        exerciseId: 'G3',
        sets: 3,
        targetRepsLabel: '12-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G5',
        sets: 4,
        targetRepsLabel: '12-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G9',
        sets: 3,
        targetRepsLabel: '12-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G10',
        sets: 3,
        targetRepsLabel: '10-12',
        defaultReps: 10,
        restSeconds: 60,
      },
      {
        exerciseId: 'G11',
        sets: 3,
        targetRepsLabel: '10-15',
        defaultReps: 12,
        restSeconds: 60,
      },
      {
        exerciseId: 'G12',
        sets: 3,
        targetRepsLabel: '12-15',
        defaultReps: 15,
        restSeconds: 60,
      },
    ],
  },
];

export function getGymSessionById(sessionId: GymSessionId): GymSessionTemplate {
  const found = GYM_SESSIONS.find((s) => s.id === sessionId);
  return found ?? GYM_SESSIONS[0];
}

export function calculateGymSessionTotalSets(session: GymSessionTemplate): number {
  return session.exercises.reduce((acc, item) => acc + item.sets, 0);
}
