import { GymSessionId, GymSessionTemplate } from '../types/workout';

const SHARED_BIKE_GUIDANCE: string[] = [
  'Sillín alto (Menisco Cero): al punto más bajo del pedal, la rodilla debe quedar casi estirada (~10-15° de flexión) para evitar presión en la rótula y el menisco.',
  'Guíate por tu smartwatch (Zona 2): mantén tus pulsaciones entre 125 y 145 bpm (65-75% de tu FC máxima). Debes poder decir una frase corta sin ahogarte.',
  'Prefiere resistencia ligera-moderada con pedaleo ágil y fluido (~1 vuelta por segundo), sin sentir que empujas pesado con la rodilla ni pedalear de pie.',
  'Referencia de gasto: 8 a 10 kcal/min en Zona 2 es ideal post-pesas para afinar la cintura sin afectar la recuperación muscular.',
];

const MORNING_BIKE_GUIDANCE: string[] = [
  'Zona 2 cómoda (125-140 bpm): como vas todos los días en la mañana, mantén un ritmo fluido y sostenible que queme grasa sin cansarte para la noche.',
  'Sillín alto con pedaleo ágil y resistencia ligera-moderada durante 20 a 30 minutos.',
  'Haz primero los 3 min de movilidad, luego la bicicleta, y al bajarte el bloque corto de core/postura.',
];

// 3 flexible Night Weight Sessions + 2 Morning Bike Sessions
export const GYM_SESSIONS: GymSessionTemplate[] = [
  {
    id: 'gym_push',
    sessionNumber: 1,
    shortLabel: 'Sesión 1',
    title: 'Empuje + Hombros',
    subtitle: 'Pecho pesado en máquinas, deltoides lateral para anchura y tríceps en polea',
    sessionKind: 'weights',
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
  {
    id: 'gym_morning_light',
    sessionNumber: 4,
    shortLabel: 'Mañana · Día de Pesas',
    title: 'Bici Mañana + Hábitos Diarios',
    subtitle:
      'Para los días que entrenas pesas en la noche: movilidad, 20-30 min bici, vacío abdominal y colgado suave',
    sessionKind: 'morning',
    estimatedWeightsMinutes: '6 min extra',
    cardioFinisherMinutes: 25,
    cardioTitle: 'Bicicleta Estática en Mañana (20-30 min)',
    cardioGuidance: MORNING_BIKE_GUIDANCE,
    exercises: [
      {
        exerciseId: 'M1',
        sets: 2,
        targetRepsLabel: '30s c/mov.',
        defaultReps: 30,
        restSeconds: 15,
        timingLabel: 'Antes de la bici',
      },
      {
        exerciseId: 'M2',
        sets: 3,
        targetRepsLabel: '15-20s',
        defaultReps: 20,
        restSeconds: 30,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M5',
        sets: 2,
        targetRepsLabel: '20s suave',
        defaultReps: 20,
        restSeconds: 45,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M6',
        sets: 1,
        targetRepsLabel: '30s est. c/lado',
        defaultReps: 30,
        restSeconds: 20,
        timingLabel: 'Después de la bici',
      },
    ],
  },
  {
    id: 'gym_morning_full',
    sessionNumber: 5,
    shortLabel: 'Mañana · Día Libre',
    title: 'Bici Mañana + Core & Postura',
    subtitle:
      'Para los días que NO haces pesas en la noche: 20-30 min bici + abdomen colgado, plancha, postura y descompresión',
    sessionKind: 'morning',
    estimatedWeightsMinutes: '12 min extra',
    cardioFinisherMinutes: 25,
    cardioTitle: 'Bicicleta Estática en Mañana (20-30 min)',
    cardioGuidance: MORNING_BIKE_GUIDANCE,
    exercises: [
      {
        exerciseId: 'M1',
        sets: 2,
        targetRepsLabel: '30s c/mov.',
        defaultReps: 30,
        restSeconds: 15,
        timingLabel: 'Antes de la bici',
      },
      {
        exerciseId: 'M7',
        sets: 3,
        targetRepsLabel: '10-12',
        defaultReps: 10,
        restSeconds: 60,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M3',
        sets: 2,
        targetRepsLabel: '35-45s',
        defaultReps: 40,
        restSeconds: 45,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M4',
        sets: 2,
        targetRepsLabel: '12 c/lado',
        defaultReps: 12,
        restSeconds: 45,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M5',
        sets: 2,
        targetRepsLabel: '25-30s',
        defaultReps: 25,
        restSeconds: 45,
        timingLabel: 'Después de la bici',
      },
      {
        exerciseId: 'M6',
        sets: 2,
        targetRepsLabel: '15 + 30s est.',
        defaultReps: 15,
        restSeconds: 45,
        timingLabel: 'Después de la bici',
      },
    ],
  },
];

export const GYM_WEIGHT_SESSIONS = GYM_SESSIONS.filter(
  (s) => s.sessionKind !== 'morning'
);

export const GYM_MORNING_SESSIONS = GYM_SESSIONS.filter(
  (s) => s.sessionKind === 'morning'
);

export function getGymSessionById(sessionId: GymSessionId): GymSessionTemplate {
  const found = GYM_SESSIONS.find((s) => s.id === sessionId);
  return found ?? GYM_SESSIONS[0];
}

export function calculateGymSessionTotalSets(session: GymSessionTemplate): number {
  return session.exercises.reduce((acc, item) => acc + item.sets, 0);
}
