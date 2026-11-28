import { HerSessionId, HerSessionTemplate } from '../types/workout';

const SHARED_HER_CARDIO_GUIDANCE: string[] = [
  'Elíptica (opción favorita): mantén la espalda erguida y usa activamente las barras móviles con los brazos para abrir el pecho y reforzar la postura (no te encorves apoyando peso en las barras fijas).',
  'Guíate por pulsaciones en Zona 2 (125-145 bpm): ritmo continuo y fluido donde puedas decir una frase corta sin ahogarte. Quema grasa sin fatigar tus glúteos para la siguiente sesión.',
  'Si prefieres bicicleta estática: ajusta el sillín cómodo con la espalda recta y pedaleo fluido durante 20 a 30 minutos.',
  'Hacer el cardio AL FINAL (después de las pesas) te da más fuerza para levantar peso en glúteo y acelera la quema de grasa rumbo a febrero.',
];

// 3 flexible Gym sessions tailored for Glutes, Flat/Toned Abs, Posture (Scoliosis / Anti-Hunch) & Fat Loss
export const HER_GYM_SESSIONS: HerSessionTemplate[] = [
  {
    id: 'her_glute_abs',
    sessionNumber: 1,
    shortLabel: 'Sesión 1',
    title: 'Glúteo Intenso + Abdomen',
    subtitle:
      'Enfoque principal en volumen y firmeza de glúteos + core seguro para escoliosis',
    estimatedWeightsMinutes: '50 min',
    cardioFinisherLabel: '20-30 min Elíptica / Bici',
    cardioTitle: 'Elíptica o Bicicleta Finisher (20-30 min)',
    cardioGuidance: SHARED_HER_CARDIO_GUIDANCE,
    exercises: [
      { exerciseId: 'W1', sets: 4, targetRepsLabel: '10-12', restSeconds: 90 },
      { exerciseId: 'W2', sets: 4, targetRepsLabel: '10-12', restSeconds: 90 },
      { exerciseId: 'W3', sets: 4, targetRepsLabel: '15-20', restSeconds: 60 },
      {
        exerciseId: 'W4',
        sets: 3,
        targetRepsLabel: '12-15 c/u',
        restSeconds: 60,
      },
      {
        exerciseId: 'W11',
        sets: 3,
        targetRepsLabel: '35-45s',
        restSeconds: 45,
      },
      {
        exerciseId: 'W12',
        sets: 3,
        targetRepsLabel: '12 c/lado',
        restSeconds: 45,
      },
    ],
  },
  {
    id: 'her_posture_core',
    sessionNumber: 2,
    shortLabel: 'Sesión 2',
    title: 'Postura (Anti-Joroba) + Core + Glúteo Medio',
    subtitle:
      'Espalda estilizada y hombros atrás para las fotos de la boda + cintura firme y bombeo de glúteo',
    estimatedWeightsMinutes: '45 min',
    cardioFinisherLabel: '20-30 min Elíptica / Bici',
    cardioTitle: 'Elíptica o Bicicleta Finisher (20-30 min)',
    cardioGuidance: SHARED_HER_CARDIO_GUIDANCE,
    exercises: [
      { exerciseId: 'W6', sets: 4, targetRepsLabel: '10-12', restSeconds: 75 },
      { exerciseId: 'W7', sets: 4, targetRepsLabel: '10-12', restSeconds: 75 },
      { exerciseId: 'W8', sets: 4, targetRepsLabel: '15', restSeconds: 60 },
      { exerciseId: 'W9', sets: 3, targetRepsLabel: '15', restSeconds: 60 },
      {
        exerciseId: 'W10',
        sets: 3,
        targetRepsLabel: '12 c/lado',
        restSeconds: 45,
      },
      { exerciseId: 'W3', sets: 3, targetRepsLabel: '15-20', restSeconds: 60 },
    ],
  },
  {
    id: 'her_glute_full',
    sessionNumber: 3,
    shortLabel: 'Sesión 3',
    title: 'Glúteo + Femoral + Postura & Abdomen',
    subtitle:
      'Segunda frecuencia fuerte de glúteo y parte trasera de pierna + refuerzo de postura y abdomen bajo',
    estimatedWeightsMinutes: '55 min',
    cardioFinisherLabel: '20-30 min Elíptica / Bici',
    cardioTitle: 'Elíptica o Bicicleta Finisher (20-30 min)',
    cardioGuidance: SHARED_HER_CARDIO_GUIDANCE,
    exercises: [
      { exerciseId: 'W1', sets: 4, targetRepsLabel: '10-12', restSeconds: 90 },
      { exerciseId: 'W5', sets: 4, targetRepsLabel: '12-15', restSeconds: 75 },
      {
        exerciseId: 'W13',
        sets: 3,
        targetRepsLabel: '10-12',
        restSeconds: 90,
      },
      {
        exerciseId: 'W4',
        sets: 3,
        targetRepsLabel: '12-15 c/u',
        restSeconds: 60,
      },
      { exerciseId: 'W8', sets: 3, targetRepsLabel: '15', restSeconds: 60 },
      {
        exerciseId: 'W14',
        sets: 3,
        targetRepsLabel: '12-15',
        restSeconds: 45,
      },
    ],
  },
];

export function getHerGymSessionById(
  sessionId: HerSessionId
): HerSessionTemplate {
  const found = HER_GYM_SESSIONS.find((s) => s.id === sessionId);
  return found ?? HER_GYM_SESSIONS[0];
}

export function calculateHerSessionTotalSets(
  session: HerSessionTemplate
): number {
  return session.exercises.reduce((acc, item) => acc + item.sets, 0);
}
