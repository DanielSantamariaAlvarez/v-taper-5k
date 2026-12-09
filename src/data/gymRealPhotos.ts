import { GymExerciseId } from '../types/workout';

const FREE_EXERCISE_DB_BASE =
  'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

export interface GymPhotoPair {
  startImageUrl: string;
  peakImageUrl: string;
  sourceLabel: string;
}

function buildPhotoPair(folderId: string, sourceLabel: string): GymPhotoPair {
  return {
    startImageUrl: `${FREE_EXERCISE_DB_BASE}/${folderId}/0.jpg`,
    peakImageUrl: `${FREE_EXERCISE_DB_BASE}/${folderId}/1.jpg`,
    sourceLabel,
  };
}

// Verified real exercise photos (Step 1: Start position / Step 2: Peak contraction)
// from the public-domain yuhonas/free-exercise-db dataset
const GYM_VARIANT_PHOTOS: Record<string, GymPhotoPair> = {
  // G1 - Chest Press
  G1: buildPhotoPair('Machine_Bench_Press', 'Press de Pecho en Máquina'),
  'G1-alt1': buildPhotoPair('Dumbbell_Bench_Press', 'Press Plano con Mancuernas'),
  'G1-alt2': buildPhotoPair('Cable_Chest_Press', 'Press de Pecho en Polea'),

  // G2 - Incline Press
  G2: buildPhotoPair('Leverage_Incline_Chest_Press', 'Press Inclinado en Máquina'),
  'G2-alt1': buildPhotoPair('Incline_Dumbbell_Press', 'Press Inclinado con Mancuernas'),
  'G2-alt2': buildPhotoPair('Smith_Machine_Incline_Bench_Press', 'Press Inclinado en Smith'),

  // G3 - Pec Deck / Fly
  G3: buildPhotoPair('Butterfly', 'Aperturas en Máquina (Pec Deck)'),
  'G3-alt1': buildPhotoPair('Dumbbell_Flyes', 'Aperturas con Mancuernas'),
  'G3-alt2': buildPhotoPair('Cable_Crossover', 'Cruces en Polea'),

  // G4 - Shoulder Press
  G4: buildPhotoPair('Machine_Shoulder_Military_Press', 'Press de Hombro en Máquina'),
  'G4-alt1': buildPhotoPair('Seated_Dumbbell_Press', 'Press Militar Sentado con Mancuernas'),
  'G4-alt2': buildPhotoPair('Arnold_Dumbbell_Press', 'Press Arnold con Mancuernas'),

  // G5 - Lateral Raise
  G5: buildPhotoPair('Side_Lateral_Raise', 'Elevaciones Laterales'),
  'G5-alt1': buildPhotoPair('Seated_Side_Lateral_Raise', 'Elevaciones Laterales Sentado'),
  'G5-alt2': buildPhotoPair('Cable_Seated_Lateral_Raise', 'Elevación Lateral en Polea Sentado'),

  // G6 - Lat Pulldown
  G6: buildPhotoPair('Wide-Grip_Lat_Pulldown', 'Jalón al Pecho Agarre Amplio'),
  'G6-alt1': buildPhotoPair('One_Arm_Lat_Pulldown', 'Jalón Unilateral en Polea'),
  'G6-alt2': buildPhotoPair('Bent-Arm_Dumbbell_Pullover', 'Pullover con Mancuerna en Banco'),

  // G7 - Seated Cable Row
  G7: buildPhotoPair('Seated_Cable_Rows', 'Remo Sentado en Polea Baja'),
  'G7-alt1': buildPhotoPair('Dumbbell_Incline_Row', 'Remo con Mancuernas Pecho Apoyado'),
  'G7-alt2': buildPhotoPair('One-Arm_Dumbbell_Row', 'Remo Unilateral con Mancuerna'),

  // G8 - Chest-Supported Machine Row
  G8: buildPhotoPair('Leverage_Iso_Row', 'Remo en Máquina con Apoyo al Pecho'),
  'G8-alt1': buildPhotoPair('Dumbbell_Incline_Row', 'Remo en Banco Inclinado con Mancuernas'),
  'G8-alt2': buildPhotoPair('Seated_Cable_Rows', 'Remo en Polea Sentado'),

  // G9 - Reverse Pec Deck / Rear Delt
  G9: buildPhotoPair('Reverse_Machine_Flyes', 'Pájaros en Máquina (Reverse Pec Deck)'),
  'G9-alt1': buildPhotoPair('Seated_Bent-Over_Rear_Delt_Raise', 'Pájaros Sentado con Mancuernas'),
  'G9-alt2': buildPhotoPair('Face_Pull', 'Face Pull en Polea Alta'),

  // G10 - Biceps Curl
  G10: buildPhotoPair('Machine_Preacher_Curls', 'Curl de Bíceps en Máquina Predicador'),
  'G10-alt1': buildPhotoPair('Incline_Dumbbell_Curl', 'Curl Inclinado con Mancuernas'),
  'G10-alt2': buildPhotoPair('Hammer_Curls', 'Curl Martillo con Mancuernas'),

  // G11 - Triceps Extension
  G11: buildPhotoPair('Triceps_Pushdown_-_Rope_Attachment', 'Extensión de Tríceps en Polea con Cuerda'),
  'G11-alt1': buildPhotoPair('Lying_Dumbbell_Tricep_Extension', 'Press Francés con Mancuernas'),
  'G11-alt2': buildPhotoPair('Seated_Triceps_Press', 'Extensión de Tríceps Tras Nuca Sentado'),

  // G12 - Abdominal Crunch
  G12: buildPhotoPair('Ab_Crunch_Machine', 'Crunch Abdominal en Máquina'),
  'G12-alt1': buildPhotoPair('Cable_Crunch', 'Crunch en Polea Alta'),
  'G12-alt2': buildPhotoPair('Dead_Bug', 'Dead Bug en Colchoneta'),

  // M1..M6 - Morning Bike Mobility, Core & Posture
  M1: buildPhotoPair('Arm_Circles', 'Movilidad de Hombros'),
  'M1-alt1': buildPhotoPair('Dynamic_Chest_Stretch', 'Apertura Dinámica de Pecho'),
  'M1-alt2': buildPhotoPair('Upper_Back_Stretch', 'Estiramiento de Espalda Alta'),

  M2: buildPhotoPair('Stomach_Vacuum', 'Vacío Abdominal (Stomach Vacuum)'),
  'M2-alt1': buildPhotoPair('Dead_Bug', 'Dead Bug Suave'),
  'M2-alt2': buildPhotoPair('Plank', 'Plancha Corta'),

  M3: buildPhotoPair('Plank', 'Plancha Frontal Controlada'),
  'M3-alt1': buildPhotoPair('Dead_Bug', 'Dead Bug Controlado'),
  'M3-alt2': buildPhotoPair('Plank', 'Plancha Inclinada'),

  M4: buildPhotoPair('Pallof_Press', 'Press Pallof en Polea'),
  'M4-alt1': buildPhotoPair('Stomach_Vacuum', 'Vacío Abdominal Sentado'),
  'M4-alt2': buildPhotoPair('Dead_Bug', 'Dead Bug Lento'),

  M5: buildPhotoPair('Pullups', 'Colgado Pasivo en Barra (Dead Hang)'),
  'M5-alt1': buildPhotoPair('Wide-Grip_Lat_Pulldown', 'Estiramiento Dorsal en Polea'),
  'M5-alt2': buildPhotoPair('Chest_And_Front_Of_Shoulder_Stretch', 'Estiramiento de Pecho en Columna'),

  M6: buildPhotoPair('Face_Pull', 'Face Pull Ligero en Polea'),
  'M6-alt1': buildPhotoPair('Band_Pull_Apart', 'Apertura con Banda Elástica'),
  'M6-alt2': buildPhotoPair('Chest_And_Front_Of_Shoulder_Stretch', 'Estiramiento de Pecho en Columna'),

  M7: buildPhotoPair('Hanging_Leg_Raise', 'Elevación de Rodillas Colgado'),
  'M7-alt1': buildPhotoPair('Flat_Bench_Lying_Leg_Raise', 'Elevación de Rodillas con Apoyo'),
  'M7-alt2': buildPhotoPair('Dead_Bug', 'Dead Bug en Colchoneta'),
};

export function getGymRealPhotos(
  exerciseId: GymExerciseId,
  variantId: string = 'primary'
): GymPhotoPair {
  if (variantId !== 'primary' && GYM_VARIANT_PHOTOS[variantId]) {
    return GYM_VARIANT_PHOTOS[variantId];
  }
  return GYM_VARIANT_PHOTOS[exerciseId] ?? GYM_VARIANT_PHOTOS.G1;
}
