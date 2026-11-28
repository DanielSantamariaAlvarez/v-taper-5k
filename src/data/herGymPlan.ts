import { HerSessionId, HerSessionTemplate } from '../types/workout';

const SHARED_HER_CARDIO_GUIDANCE: string[] = [
  'Elíptica: mantén la espalda derecha y mueve los brazos activamente en las barras móviles sin apoyarte encorvada.',
  'Zona 2 en smartwatch (125-145 bpm): ritmo fluido donde puedas decir una frase corta sin ahogarte.',
  'Si prefieres bicicleta estática: sillín cómodo, espalda derecha y pedaleo continuo durante 20 a 30 minutos.',
  'Hacer el cardio al final te deja toda la fuerza para el trabajo de glúteos y potencia la quema de grasa.',
];

// 3 flexible Gym sessions: Glutes, Abs, Back & Cardio
export const HER_GYM_SESSIONS: HerSessionTemplate[] = [
  {
    id: 'her_glute_abs',
    sessionNumber: 1,
    shortLabel: 'Sesión 1',
    title: 'Glúteo Intenso + Abdomen',
    subtitle:
      'Enfoque principal en volumen y firmeza de glúteos + trabajo de abdomen',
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
    title: 'Espalda Alta + Core + Glúteo Medio',
    subtitle:
      'Espalda estilizada, hombros alineados, cintura firme y bombeo de glúteo',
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
    title: 'Glúteo + Femoral + Espalda & Abdomen',
    subtitle:
      'Segunda frecuencia fuerte de glúteo y parte trasera de pierna + refuerzo de espalda alta y abdomen bajo',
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
