import { HerExerciseId } from '../types/workout';
import { GymPhotoPair } from './gymRealPhotos';

const FREE_EXERCISE_DB_BASE =
  'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

function buildPhotoPair(folderId: string, sourceLabel: string): GymPhotoPair {
  return {
    startImageUrl: `${FREE_EXERCISE_DB_BASE}/${folderId}/0.jpg`,
    peakImageUrl: `${FREE_EXERCISE_DB_BASE}/${folderId}/1.jpg`,
    sourceLabel,
  };
}

// Verified public-domain photos (Step 1: Start / Step 2: Peak) from yuhonas/free-exercise-db
const HER_VARIANT_PHOTOS: Record<string, GymPhotoPair> = {
  // W1 - Hip Thrust
  W1: buildPhotoPair('Barbell_Hip_Thrust', 'Hip Thrust'),
  'W1-alt1': buildPhotoPair('Barbell_Glute_Bridge', 'Hip Thrust / Puente con Carga'),
  'W1-alt2': buildPhotoPair('Single_Leg_Glute_Bridge', 'Puente de Glúteo Unilateral'),

  // W2 - Leg Press
  W2: buildPhotoPair('Leg_Press', 'Prensa de Piernas (Pies Altos)'),
  'W2-alt1': buildPhotoPair('Goblet_Squat', 'Sentadilla Goblet con Mancuerna'),
  'W2-alt2': buildPhotoPair('Split_Squat_with_Dumbbells', 'Sentadilla Búlgara / Zancada con Mancuernas'),

  // W3 - Hip Abduction
  W3: buildPhotoPair('Thigh_Abductor', 'Abducción de Cadera en Máquina'),
  'W3-alt1': buildPhotoPair('Cable_Hip_Adduction', 'Abducción Lateral en Polea'),
  'W3-alt2': buildPhotoPair('Side_Leg_Raises', 'Elevación Lateral en Colchoneta'),

  // W4 - Glute Kickback
  W4: buildPhotoPair('Glute_Kickback', 'Patada de Glúteo'),
  'W4-alt1': buildPhotoPair('Rear_Leg_Raises', 'Patada de Glúteo Guiada'),
  'W4-alt2': buildPhotoPair('Glute_Kickback', 'Patada de Glúteo en Cuadrupedia'),

  // W5 - Seated Leg Curl
  W5: buildPhotoPair('Seated_Leg_Curl', 'Curl Femoral Sentado'),
  'W5-alt1': buildPhotoPair('Lying_Leg_Curls', 'Curl Femoral Acostado'),
  'W5-alt2': buildPhotoPair('Seated_Band_Hamstring_Curl', 'Curl Femoral Alternativo'),

  // W6 - Lat Pulldown
  W6: buildPhotoPair('Wide-Grip_Lat_Pulldown', 'Jalón al Pecho en Polea Alta'),
  'W6-alt1': buildPhotoPair('One_Arm_Lat_Pulldown', 'Jalón Unilateral en Polea Alta'),
  'W6-alt2': buildPhotoPair('Bent-Arm_Dumbbell_Pullover', 'Pullover con Mancuerna'),

  // W7 - Chest-Supported Row
  W7: buildPhotoPair('Leverage_Iso_Row', 'Remo en Máquina con Apoyo al Pecho'),
  'W7-alt1': buildPhotoPair('Dumbbell_Incline_Row', 'Remo Pecho Apoyado en Banco 30°'),
  'W7-alt2': buildPhotoPair('Seated_Cable_Rows', 'Remo Sentado en Polea Baja'),

  // W8 - Face Pull
  W8: buildPhotoPair('Face_Pull', 'Face Pull en Polea Alta con Cuerda'),
  'W8-alt1': buildPhotoPair('Band_Pull_Apart', 'Apertura Postural con Banda'),
  'W8-alt2': buildPhotoPair('Superman', 'Activación Postural Espalda Alta'),

  // W9 - Reverse Pec Deck
  W9: buildPhotoPair('Reverse_Machine_Flyes', 'Pájaros en Máquina (Reverse Pec Deck)'),
  'W9-alt1': buildPhotoPair('Seated_Bent-Over_Rear_Delt_Raise', 'Pájaros con Mancuernas'),
  'W9-alt2': buildPhotoPair('Seated_Bent-Over_Rear_Delt_Raise', 'Pájaros Sentada con Mancuernas'),

  // W10 - Pallof Press
  W10: buildPhotoPair('Pallof_Press', 'Press Pallof en Polea'),
  'W10-alt1': buildPhotoPair('Push_Up_to_Side_Plank', 'Plancha Lateral'),
  'W10-alt2': buildPhotoPair('Superman', 'Bird-Dog / Estabilidad Lumbar'),

  // W11 - Front Plank
  W11: buildPhotoPair('Plank', 'Plancha Frontal Controlada'),
  'W11-alt1': buildPhotoPair('Plank', 'Plancha Inclinada en Banco'),
  'W11-alt2': buildPhotoPair('Plank', 'Plancha con Toque de Hombro'),

  // W12 - Dead Bug
  W12: buildPhotoPair('Dead_Bug', 'Dead Bug Controlado'),
  'W12-alt1': buildPhotoPair('Dead_Bug', 'Toques de Talón Alternos'),
  'W12-alt2': buildPhotoPair('Flat_Bench_Lying_Leg_Raise', 'Elevación de Piernas en Banco'),

  // W13 - Dumbbell RDL
  W13: buildPhotoPair('Stiff-Legged_Dumbbell_Deadlift', 'Peso Muerto Rumano con Mancuernas'),
  'W13-alt1': buildPhotoPair('Hyperextensions_Back_Extensions', 'Hiperextensión de Cadera 45°'),
  'W13-alt2': buildPhotoPair('Romanian_Deadlift', 'Bisagra de Cadera en Polea'),

  // W14 - Supported Knee Raise
  W14: buildPhotoPair('Hanging_Leg_Raise', 'Elevación de Rodillas con Espalda Apoyada'),
  'W14-alt1': buildPhotoPair('Flat_Bench_Lying_Leg_Raise', 'Elevación de Rodillas en Banco'),
  'W14-alt2': buildPhotoPair('Dead_Bug', 'Dead Bug con Pausa'),
};

export function getHerGymRealPhotos(
  exerciseId: HerExerciseId,
  variantId: string = 'primary'
): GymPhotoPair {
  if (variantId !== 'primary' && HER_VARIANT_PHOTOS[variantId]) {
    return HER_VARIANT_PHOTOS[variantId];
  }
  return HER_VARIANT_PHOTOS[exerciseId] ?? HER_VARIANT_PHOTOS.W1;
}
