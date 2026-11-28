import {
  HerExerciseDefinition,
  HerExerciseId,
  HerMuscleGroupId,
} from '../types/workout';

export const HER_MUSCLE_GROUP_LABELS: Record<HerMuscleGroupId, string> = {
  glutes_max: 'Glúteo Mayor',
  glutes_med: 'Glúteo Medio (Lateral)',
  hamstrings: 'Isquiotibiales (Femoral)',
  quads: 'Cuádriceps',
  abs_rectus: 'Abdomen Profundo / Recto',
  obliques: 'Oblicuos y Cintura',
  lats: 'Dorsal Ancho',
  rhomboids: 'Romboides',
  traps_middle: 'Trapecio Medio',
  delt_posterior: 'Deltoides Posterior',
  erector_spinae: 'Espalda Baja',
  biceps: 'Bíceps',
};

// Complete 14-exercise Glutes, Core & Upper Back Gym Catalog
// with 2 alternatives per exercise and concise, natural back-care cues
export const HER_GYM_EXERCISES_CATALOG: HerExerciseDefinition[] = [
  {
    id: 'W1',
    code: 'W1',
    name: 'Hip Thrust en Máquina',
    subtitle: 'Empuje de Cadera · Base de Glúteo',
    equipmentLabel: 'Máquina de Hip Thrust',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'El movimiento más efectivo para dar volumen y firmeza al glúteo mayor, permitiendo subir carga de forma cómoda y controlada.',
    executionSteps: [
      'Apoya la parte baja de los omóplatos en el respaldo, ajusta el cinturón sobre la pelvis y coloca los pies al ancho de cadera.',
      'Mantén el mentón ligeramente hacia el pecho y las costillas abajo.',
      'Empuja desde los talones subiendo la cadera hasta quedar en línea recta y aprieta fuerte los glúteos 1-2 segundos arriba.',
      'Baja controlado en 2-3 segundos manteniendo la tensión.',
    ],
    spineSafetyNote:
      'Mantén costillas abajo y no arquees la zona lumbar al subir; el empuje sale 100% de la cadera.',
    progressionTip:
      'Cuando completes 4×12 con pausa de 1 segundo arriba, sube 5 kg.',
    primaryMuscles: ['glutes_max'],
    secondaryMuscles: ['hamstrings', 'glutes_med', 'abs_rectus'],
    primaryMusclesLabel: 'Glúteo Mayor',
    secondaryMusclesLabel: 'Isquiotibiales, Glúteo Medio, Abdomen',
    alternatives: [
      {
        id: 'W1-alt1',
        name: 'Hip Thrust con Mancuerna en Banco',
        equipmentLabel: 'Banco Plano + 1 Mancuerna Pesada',
        whyItWorks:
          'Replica el mismo empuje de cadera usando un banco estable y una mancuerna sobre la pelvis.',
        executionSteps: [
          'Apoya la parte baja de los omóplatos en el borde de un banco fijo y coloca una mancuerna pesada sobre tu cadera.',
          'Separa los pies al ancho de cadera para formar 90 grados en las rodillas arriba.',
          'Empuja desde los talones mirando al frente y aprieta glúteos 1-2 segundos arriba.',
          'Baja despacio y repite sin perder tensión.',
        ],
        spineSafetyNote:
          'Activa el abdomen para que la espalda baja no se arquee al subir.',
      },
      {
        id: 'W1-alt2',
        name: 'Puente de Glúteo Unilateral en Colchoneta',
        equipmentLabel: 'Colchoneta + Mancuerna Opcional',
        whyItWorks:
          'Trabaja cada glúteo por separado con control total y sin necesidad de máquinas.',
        executionSteps: [
          'Acuéstate boca arriba con una pierna firme en el suelo y la otra elevada.',
          'Empuja desde el talón elevando la cadera y sostén 2 segundos arriba apretando el glúteo.',
          'Baja controlado y completa todas las reps antes de cambiar de lado.',
        ],
        spineSafetyNote:
          'Sube solo hasta alinear cadera con hombros y rodilla, sin forzar la espalda baja.',
      },
    ],
  },
  {
    id: 'W2',
    code: 'W2',
    name: 'Prensa de Piernas (Pies Altos)',
    subtitle: 'Glúteo y Pierna con Espalda Apoyada',
    equipmentLabel: 'Máquina Prensa 45° / Sentada',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Trabaja glúteo y pierna con estabilidad completa gracias al respaldo fijo.',
    executionSteps: [
      'Pega bien glúteos y espalda al respaldo y sujeta las asas laterales.',
      'Coloca los pies en la parte alta de la plataforma, un poco más abiertos que los hombros.',
      'Baja en 2-3 segundos solo hasta el punto antes de que se despegue tu espalda baja.',
      'Empuja desde los talones sin bloquear del todo las rodillas arriba.',
    ],
    spineSafetyNote:
      'Baja solo hasta donde tu espalda baja siga completamente pegada al respaldo.',
    progressionTip:
      'Sube 5 a 10 kg cuando logres 4×12 con bajada controlada.',
    primaryMuscles: ['glutes_max', 'quads'],
    secondaryMuscles: ['hamstrings', 'glutes_med'],
    primaryMusclesLabel: 'Glúteo Mayor, Cuádriceps',
    secondaryMusclesLabel: 'Isquiotibiales, Glúteo Medio',
    alternatives: [
      {
        id: 'W2-alt1',
        name: 'Sentadilla Goblet con Mancuerna',
        equipmentLabel: '1 Mancuerna al Pecho',
        whyItWorks:
          'Llevar la mancuerna al pecho mantiene el torso derecho y trabaja glúteo y pierna con peso manejable.',
        executionSteps: [
          'Sostén una mancuerna pegada al pecho con ambas manos y pies al ancho de hombros.',
          'Baja llevando la cadera atrás y abajo manteniendo el pecho abierto.',
          'Empuja con los talones para subir apretando glúteos arriba.',
        ],
        spineSafetyNote:
          'Usa un peso cómodo que te permita bajar con la espalda recta.',
      },
      {
        id: 'W2-alt2',
        name: 'Sentadilla Búlgara o Zancada con Mancuernas',
        equipmentLabel: 'Banco + Mancuernas',
        whyItWorks:
          'Gran enfoque en glúteo usando mancuernas moderadas y trabajando una pierna a la vez.',
        executionSteps: [
          'Da un paso largo al frente (o apoya el pie trasero en un banco) con una mancuerna en cada mano.',
          'Inclina el torso levemente hacia adelante (~15°) con espalda recta y baja en 2-3 segundos.',
          'Sube empujando desde el talón delantero y cambia de pierna al terminar.',
        ],
        spineSafetyNote:
          'Mantén el pecho abierto y evita cargas excesivas que te doblen hacia adelante.',
      },
    ],
  },
  {
    id: 'W3',
    code: 'W3',
    name: 'Abducción de Cadera en Máquina',
    subtitle: 'Glúteo Medio · Forma Redonda y Lateral',
    equipmentLabel: 'Máquina Abductora',
    equipmentCategory: 'machine',
    suggestedRepRange: '15-20 reps',
    recommendedRestSeconds: 60,
    description:
      'Moldea y redondea la parte superior y lateral del glúteo (glúteo medio).',
    executionSteps: [
      'Siéntate con la espalda recta (o inclina ligeramente el torso al frente sujetándote del marco).',
      'Abre las piernas empujando hacia afuera apretando los laterales del glúteo.',
      'Haz una pausa de 1 segundo en la apertura máxima y cierra en 2-3 segundos.',
    ],
    spineSafetyNote:
      'Mantén el tronco estable sin dar tirones con la espalda.',
    progressionTip:
      'Prioriza 15-20 reps con pausa de 1 segundo afuera antes de subir de placa.',
    primaryMuscles: ['glutes_med'],
    secondaryMuscles: ['glutes_max'],
    primaryMusclesLabel: 'Glúteo Medio (Lateral)',
    secondaryMusclesLabel: 'Glúteo Mayor',
    alternatives: [
      {
        id: 'W3-alt1',
        name: 'Abducción Lateral en Polea Baja (Tobillera)',
        equipmentLabel: 'Polea Baja + Tobillera',
        whyItWorks:
          'Trabaja el glúteo medio unilateralmente con tensión constante.',
        executionSteps: [
          'Coloca la tobillera en el pie más alejado de la polea y apóyate con una mano en la estructura.',
          'Lleva la pierna hacia el costado y ligeramente atrás sin inclinar el torso.',
          'Aprieta 1 segundo arriba y regresa despacio.',
        ],
        spineSafetyNote:
          'Mantén el torso quieto y vertical sin balancearte hacia los lados.',
      },
      {
        id: 'W3-alt2',
        name: 'Elevación Lateral en Colchoneta',
        equipmentLabel: 'Colchoneta (+ Banda Opcional)',
        whyItWorks:
          'Aislamiento directo de glúteo lateral sin necesidad de máquina.',
        executionSteps: [
          'Acuéstate de lado con el abdomen firme para que la cadera no gire hacia atrás.',
          'Eleva la pierna superior apretando el glúteo lateral 1 segundo y baja despacio.',
        ],
        spineSafetyNote:
          'Mantén la cadera alineada y el abdomen activo.',
      },
    ],
  },
  {
    id: 'W4',
    code: 'W4',
    name: 'Patada de Glúteo en Polea Baja',
    subtitle: 'Extensión de Cadera Unilateral',
    equipmentLabel: 'Polea Baja + Tobillera',
    equipmentCategory: 'cable',
    suggestedRepRange: '12-15 reps c/pierna',
    recommendedRestSeconds: 60,
    description:
      'Aislamiento directo de glúteo mayor con tensión continua de polea.',
    executionSteps: [
      'Coloca la tobillera en polea baja, sujétate de la máquina e inclina ligeramente el torso (~25°) con espalda recta.',
      'Lleva la pierna hacia atrás y ligeramente en diagonal apretando el glúteo 1 segundo.',
      'Regresa controlado en 2-3 segundos hasta juntar los pies.',
    ],
    spineSafetyNote:
      'No subas la pierna demasiado alto: detente al sentir el glúteo apretado sin arquear la espalda baja.',
    progressionTip:
      'Sube 1 placa cuando domines 15 reps limpias por pierna sin impulso.',
    primaryMuscles: ['glutes_max'],
    secondaryMuscles: ['hamstrings', 'glutes_med'],
    primaryMusclesLabel: 'Glúteo Mayor',
    secondaryMusclesLabel: 'Isquiotibiales, Glúteo Medio',
    alternatives: [
      {
        id: 'W4-alt1',
        name: 'Patada de Glúteo en Máquina',
        equipmentLabel: 'Máquina de Patada de Glúteo',
        whyItWorks:
          'Mismo movimiento con apoyo fijo de torso y recorrido guiado.',
        executionSteps: [
          'Apoya pecho y antebrazos en la almohadilla con espalda neutra.',
          'Empuja el pedal hacia atrás apretando el glúteo 1 segundo y regresa lento.',
        ],
        spineSafetyNote:
          'Mantén el pecho pegado al soporte para no mover la zona lumbar.',
      },
      {
        id: 'W4-alt2',
        name: 'Patada de Glúteo en Cuadrupedia',
        equipmentLabel: 'Colchoneta (+ Banda o Mancuerna)',
        whyItWorks:
          'Alternativa rápida sin esperas para rematar el glúteo.',
        executionSteps: [
          'En cuatro puntos con abdomen firme, empuja un talón hacia el techo con la rodilla a 90 grados.',
          'Aprieta el glúteo 1-2 segundos arriba y baja despacio.',
        ],
        spineSafetyNote:
          'Evita hundir la espalda baja al subir la pierna.',
      },
    ],
  },
  {
    id: 'W5',
    code: 'W5',
    name: 'Curl Femoral Sentado en Máquina',
    subtitle: 'Parte Trasera del Muslo y Glúteo Bajo',
    equipmentLabel: 'Máquina Curl Femoral Sentado',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 75,
    description:
      'Tonifica la parte posterior del muslo y realza la curva inferior del glúteo.',
    executionSteps: [
      'Ajusta el respaldo para alinear tu rodilla con el eje de la máquina y fija la almohadilla sobre los muslos.',
      'Lleva los talones hacia atrás y abajo flexionando las rodillas; aprieta 1 segundo abajo.',
      'Regresa controlado en 2-3 segundos sin soltar el peso de golpe.',
    ],
    spineSafetyNote:
      'Mantén la espalda bien apoyada contra el respaldo durante toda la serie.',
    progressionTip:
      'Sube 1 placa cuando completes 4×15 con control total.',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['glutes_max'],
    primaryMusclesLabel: 'Isquiotibiales (Femoral)',
    secondaryMusclesLabel: 'Glúteo Bajo',
    alternatives: [
      {
        id: 'W5-alt1',
        name: 'Curl Femoral Acostado en Máquina',
        equipmentLabel: 'Máquina Curl Femoral Acostado',
        whyItWorks:
          'Trabaja el mismo músculo si la máquina sentada está ocupada.',
        executionSteps: [
          'Acuéstate boca abajo manteniendo la cadera pegada al banco.',
          'Flexiona las rodillas llevando el rodillo hacia los glúteos, sostén 1 segundo y baja en 3 segundos.',
        ],
        spineSafetyNote:
          'No despegues la pelvis del banco al subir el peso.',
      },
      {
        id: 'W5-alt2',
        name: 'Curl Femoral con Mancuerna en Banco',
        equipmentLabel: 'Banco + Mancuerna Ligera',
        whyItWorks:
          'Aísla la parte trasera del muslo sin máquina.',
        executionSteps: [
          'Acuéstate boca abajo en un banco sujetando una mancuerna ligera entre los pies.',
          'Flexiona las rodillas de forma controlada y baja lento en 3 segundos.',
        ],
        spineSafetyNote:
          'Usa peso moderado manteniendo la cadera firme sobre el banco.',
      },
    ],
  },
  {
    id: 'W6',
    code: 'W6',
    name: 'Jalón al Pecho en Polea Alta',
    subtitle: 'Espalda Estilizada y Definida',
    equipmentLabel: 'Polea Alta (Lat Pulldown)',
    equipmentCategory: 'cable',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 75,
    description:
      'Estiliza la espalda, afina visualmente la cintura y ayuda a abrir los hombros.',
    executionSteps: [
      'Fija los muslos bajo el rodillo y toma la barra un poco más abierta que los hombros.',
      'Saca pecho, baja primero los hombros y tira llevando los codos hacia las costillas.',
      'Toca suavemente la parte alta del pecho apretando 1 segundo y sube lento en 2-3 segundos.',
    ],
    spineSafetyNote:
      'Evita balancear el torso hacia atrás; usa un peso que puedas jalar con control.',
    progressionTip:
      'Sube 1 placa cuando completes 4×12 limpias sintiendo ambos lados por igual.',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['rhomboids', 'traps_middle', 'biceps'],
    primaryMusclesLabel: 'Dorsal Ancho',
    secondaryMusclesLabel: 'Romboides, Trapecio Medio, Bíceps',
    alternatives: [
      {
        id: 'W6-alt1',
        name: 'Jalón Unilateral en Polea Alta',
        equipmentLabel: 'Polea Alta + Agarre Individual',
        whyItWorks:
          'Trabajar un brazo a la vez equilibra fuerza entre lado izquierdo y derecho.',
        executionSteps: [
          'Siéntate derecha bajo la polea alta tomando el agarre con una mano.',
          'Lleva el codo hacia tu cintura sin inclinar el torso hacia el costado y controla la subida.',
        ],
        spineSafetyNote:
          'Mantén los hombros nivelados y el torso quieto.',
      },
      {
        id: 'W6-alt2',
        name: 'Pullover con Mancuerna en Banco Plano',
        equipmentLabel: 'Banco Plano + 1 Mancuerna',
        whyItWorks:
          'Abre el pecho y trabaja la espalda sin ocupar la polea alta.',
        executionSteps: [
          'Acuéstate en un banco plano sosteniendo una mancuerna sobre el pecho con ambas manos.',
          'Baja en arco detrás de la cabeza con codos semiflexionados y regresa sobre el pecho.',
        ],
        spineSafetyNote:
          'Mantén la espalda apoyada en el banco sin arquear excesivamente.',
      },
    ],
  },
  {
    id: 'W7',
    code: 'W7',
    name: 'Remo en Máquina con Apoyo al Pecho',
    subtitle: 'Espalda Media Firme y Hombros Alineados',
    equipmentLabel: 'Máquina de Remo Sentado',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 75,
    description:
      'Fortalece la parte media de la espalda para llevar los hombros hacia atrás de forma natural y estilizar la silueta.',
    executionSteps: [
      'Apoya el pecho firmemente contra la almohadilla manteniendo el cuello relajado.',
      'Tira de las asas hacia atrás juntando los omóplatos durante 1-2 segundos.',
      'Regresa lento en 2-3 segundos controlando el peso.',
    ],
    spineSafetyNote:
      'Mantén el pecho siempre apoyado en el soporte y los hombros abajo.',
    progressionTip:
      'Prioriza la pausa de 1-2 segundos juntando escápulas antes de subir peso.',
    primaryMuscles: ['rhomboids', 'traps_middle', 'lats'],
    secondaryMuscles: ['delt_posterior', 'biceps'],
    primaryMusclesLabel: 'Romboides, Trapecio Medio, Dorsal',
    secondaryMusclesLabel: 'Deltoides Posterior, Bíceps',
    alternatives: [
      {
        id: 'W7-alt1',
        name: 'Remo con Mancuernas Pecho Apoyado en Banco 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas',
        whyItWorks:
          'Replica el mismo soporte de pecho usando solo un banco inclinado y mancuernas.',
        executionSteps: [
          'Recuéstate boca abajo en un banco a 30 grados con el pecho firme y dos mancuernas.',
          'Tira hacia las costillas juntando los omóplatos 1 segundo arriba y baja en 2-3 segundos.',
        ],
        spineSafetyNote:
          'El apoyo del banco mantiene la espalda baja relajada; evita encoger el cuello.',
      },
      {
        id: 'W7-alt2',
        name: 'Remo Sentado en Polea Baja',
        equipmentLabel: 'Polea Baja (Gironda)',
        whyItWorks:
          'Alternativa clásica en polea para espalda media y dorsales.',
        executionSteps: [
          'Siéntate con espalda derecha, pecho alto y rodillas ligeramente flexionadas.',
          'Tira hacia el ombligo juntando omóplatos sin balancearte hacia atrás y regresa controlado.',
        ],
        spineSafetyNote:
          'Usa un peso que te permita mantener la espalda derecha sin impulso.',
      },
    ],
  },
  {
    id: 'W8',
    code: 'W8',
    name: 'Face Pull en Polea Alta con Cuerda',
    subtitle: 'Espalda Alta y Apertura de Hombros',
    equipmentLabel: 'Polea Alta + Cuerda',
    equipmentCategory: 'cable',
    suggestedRepRange: '15 reps',
    recommendedRestSeconds: 60,
    description:
      'Abre el pecho y fortalece la parte trasera de los hombros y espalda alta para una silueta más erguida.',
    executionSteps: [
      'Ajusta la polea a la altura de tu frente y toma la cuerda con los pulgares hacia atrás.',
      'Con la espalda recta y abdomen firme, tira de la cuerda hacia tu frente separando las manos.',
      'Rota ligeramente los antebrazos hacia atrás, sostén 1-2 segundos y regresa despacio.',
    ],
    spineSafetyNote:
      'Usa peso ligero-moderado: el objetivo es sentir la espalda alta y abrir el pecho, no cargar pesado.',
    progressionTip:
      'Concéntrate en la pausa de 1-2 segundos con el pecho abierto.',
    primaryMuscles: ['delt_posterior', 'rhomboids', 'traps_middle'],
    secondaryMuscles: ['erector_spinae'],
    primaryMusclesLabel: 'Deltoides Posterior, Romboides, Trapecio Medio',
    secondaryMusclesLabel: 'Espalda Alta',
    alternatives: [
      {
        id: 'W8-alt1',
        name: 'Apertura con Banda Elástica (Band Pull-Apart)',
        equipmentLabel: 'Banda Elástica Ligera/Media',
        whyItWorks:
          'Mismo trabajo de espalda alta y hombros sin necesitar poleas.',
        executionSteps: [
          'Sostén una banda elástica al frente a la altura de los hombros con brazos estirados.',
          'Abre los brazos hacia los lados llevando la banda al pecho y juntando los omóplatos.',
          'Sostén 1 segundo y regresa despacio.',
        ],
        spineSafetyNote:
          'Mantén hombros abajo y espalda recta sin arquear las costillas.',
      },
      {
        id: 'W8-alt2',
        name: 'Elevaciones en "W" en Banco Inclinado 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas Ligeras (1-2 kg)',
        whyItWorks:
          'Activa directamente trapecio medio y espalda alta con peso muy ligero.',
        executionSteps: [
          'Apoya el pecho en un banco a 30 grados con mancuernas ligeras.',
          'Eleva los brazos formando una "W" (pulgares arriba) apretando entre los omóplatos 2 segundos y baja lento.',
        ],
        spineSafetyNote:
          'Peso muy ligero y control lento; nunca encoges el cuello.',
      },
    ],
  },
  {
    id: 'W9',
    code: 'W9',
    name: 'Pájaros en Máquina (Reverse Pec Deck)',
    subtitle: 'Deltoides Posterior y Espalda Alta',
    equipmentLabel: 'Máquina Reverse Pec Deck',
    equipmentCategory: 'machine',
    suggestedRepRange: '15 reps',
    recommendedRestSeconds: 60,
    description:
      'Fortalece la parte trasera del hombro y espalda alta para una línea de hombros más estética.',
    executionSteps: [
      'Siéntate mirando hacia el respaldo con el pecho apoyado y toma las asas.',
      'Mantén los hombros bajos y abre los brazos hacia atrás en un arco amplio.',
      'Detente al alinear brazos con espalda, sostén 1 segundo y regresa lento.',
    ],
    spineSafetyNote:
      'Mantén el pecho pegado al apoyo y no uses peso excesivo que tense el cuello.',
    progressionTip:
      'Sube solo cuando logres 3×15 fluidas sin encoger los hombros.',
    primaryMuscles: ['delt_posterior', 'rhomboids'],
    secondaryMuscles: ['traps_middle'],
    primaryMusclesLabel: 'Deltoides Posterior, Romboides',
    secondaryMusclesLabel: 'Trapecio Medio',
    alternatives: [
      {
        id: 'W9-alt1',
        name: 'Pájaros con Mancuernas Pecho Apoyado en Banco 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas Ligeras',
        whyItWorks:
          'Aísla la parte trasera del hombro sin depender de la máquina.',
        executionSteps: [
          'Recuéstate boca abajo en un banco a 30 grados con dos mancuernas ligeras.',
          'Abre los brazos hacia los lados en forma de "T", aprieta 1 segundo arriba y baja en 2-3 segundos.',
        ],
        spineSafetyNote:
          'Mantén el pecho firme en el banco y usa mancuernas ligeras.',
      },
      {
        id: 'W9-alt2',
        name: 'Pájaros Sentada con Mancuernas',
        equipmentLabel: 'Banco Plano + Mancuernas Ligeras',
        whyItWorks:
          'Opción rápida con un banco y dos mancuernas.',
        executionSteps: [
          'Siéntate en el borde del banco e inclina el torso al frente con espalda plana.',
          'Eleva las mancuernas hacia los costados sin encoger el cuello y baja controlado.',
        ],
        spineSafetyNote:
          'Mantén la espalda recta al inclinarte hacia adelante.',
      },
    ],
  },
  {
    id: 'W10',
    code: 'W10',
    name: 'Press Pallof en Polea',
    subtitle: 'Cintura Firme y Core Profundo',
    equipmentLabel: 'Polea Media + Agarre Individual',
    equipmentCategory: 'cable',
    suggestedRepRange: '12 reps c/lado',
    recommendedRestSeconds: 45,
    description:
      'Tonifica la cintura y el abdomen profundo resistiendo la fuerza lateral de la polea.',
    executionSteps: [
      'Colócate de lado a la polea (altura del pecho) sujetando el agarre con ambas manos pegadas al pecho.',
      'Separa los pies al ancho de hombros y activa fuerte el abdomen.',
      'Estira los brazos al frente resistiendo que el cable te gire durante 2 segundos y regresa al pecho.',
    ],
    spineSafetyNote:
      'Trabaja el abdomen sin doblar ni torcer la espalda; mantén los hombros alineados al frente.',
    progressionTip:
      'Sube a 3 segundos de pausa al frente o añade 1 placa cuando te sientas firme.',
    primaryMuscles: ['obliques', 'abs_rectus'],
    secondaryMuscles: ['erector_spinae'],
    primaryMusclesLabel: 'Oblicuos, Abdomen Profundo',
    secondaryMusclesLabel: 'Estabilizadores de Espalda',
    alternatives: [
      {
        id: 'W10-alt1',
        name: 'Plancha Lateral',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Trabaja oblicuos y cintura firme sin necesitar polea.',
        executionSteps: [
          'Apoya el antebrazo bajo el hombro y eleva la cadera en línea recta (puedes apoyar la rodilla inferior).',
          'Mantén 25-35 segundos por cada lado con el abdomen firme.',
        ],
        spineSafetyNote:
          'Evita dejar caer la cadera hacia el suelo.',
      },
      {
        id: 'W10-alt2',
        name: 'Bird-Dog Controlado',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Activa abdomen profundo y glúteo manteniendo la espalda completamente estable.',
        executionSteps: [
          'En cuatro puntos con espalda plana, extiende brazo derecho al frente y pierna izquierda atrás.',
          'Sostén 2 segundos sin girar la cadera, regresa y alterna de lado.',
        ],
        spineSafetyNote:
          'Movimiento lento y controlado sin arquear la espalda baja.',
      },
    ],
  },
  {
    id: 'W11',
    code: 'W11',
    name: 'Plancha Frontal Controlada',
    subtitle: 'Abdomen Plano y Firmeza de Core',
    equipmentLabel: 'Colchoneta',
    equipmentCategory: 'bodyweight',
    suggestedRepRange: '35-45 seg',
    recommendedRestSeconds: 45,
    description:
      'Activa la faja abdominal profunda para aplanar y tonificar el abdomen.',
    executionSteps: [
      'Apoya los antebrazos con los codos justo debajo de los hombros.',
      'Estira las piernas atrás, aprieta glúteos y abdomen formando una línea recta.',
      'Respira fluido y detente si notas que la cadera empieza a bajar.',
    ],
    spineSafetyNote:
      'Aprieta glúteos y abdomen para evitar que la espalda baja se hunda.',
    progressionTip:
      'Cuando domines 45 segundos limpios, sube a 60 segundos.',
    primaryMuscles: ['abs_rectus', 'obliques'],
    secondaryMuscles: ['glutes_max', 'erector_spinae'],
    primaryMusclesLabel: 'Abdomen Profundo / Recto, Oblicuos',
    secondaryMusclesLabel: 'Glúteos, Espalda Baja',
    alternatives: [
      {
        id: 'W11-alt1',
        name: 'Plancha Inclinada en Banco',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Misma activación abdominal con menor tensión si prefieres un ángulo más cómodo.',
        executionSteps: [
          'Apoya los antebrazos sobre el borde de un banco firme.',
          'Alinea el cuerpo y sostén 40-50 segundos apretando abdomen y glúteos.',
        ],
        spineSafetyNote:
          'Mantiene la espalda en línea recta con menos carga lumbar.',
      },
      {
        id: 'W11-alt2',
        name: 'Plancha con Toque de Hombro',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Añade estabilidad lateral para definir aún más la cintura.',
        executionSteps: [
          'En plancha alta con pies un poco separados, toca el hombro contrario despacio sin mover la cadera.',
          'Alterna lados durante 12-16 toques totales.',
        ],
        spineSafetyNote:
          'Mantén la pelvis quieta y el tronco firme.',
      },
    ],
  },
  {
    id: 'W12',
    code: 'W12',
    name: 'Dead Bug Controlado',
    subtitle: 'Abdomen Bajo y Profundo',
    equipmentLabel: 'Colchoneta',
    equipmentCategory: 'bodyweight',
    suggestedRepRange: '12 reps c/lado',
    recommendedRestSeconds: 45,
    description:
      'Tonifica el abdomen bajo y profundo con control total y espalda apoyada.',
    executionSteps: [
      'Acuéstate boca arriba, eleva brazos al techo y piernas dobladas a 90 grados.',
      'Pega suavemente tu zona lumbar contra la colchoneta.',
      'Exhala bajando brazo derecho atrás y estirando pierna izquierda casi hasta el suelo.',
      'Regresa al centro con control y alterna de lado.',
    ],
    spineSafetyNote:
      'No despegues la espalda baja del suelo al extender la pierna.',
    progressionTip:
      'Baja más lento (3 segundos) o sostén una mancuerna ligera de 2-3 kg.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques'],
    primaryMusclesLabel: 'Abdomen Profundo / Recto',
    secondaryMusclesLabel: 'Oblicuos',
    alternatives: [
      {
        id: 'W12-alt1',
        name: 'Toques de Talón Alternos (Toe Taps)',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Enfoque directo en abdomen bajo manteniendo total control.',
        executionSteps: [
          'Acostada boca arriba con piernas a 90 grados, baja lentamente un talón hasta rozar el suelo.',
          'Regresa exhalando y cambia de pierna sin despegar la lumbar.',
        ],
        spineSafetyNote:
          'Mantén la espalda baja pegada al suelo en todo momento.',
      },
      {
        id: 'W12-alt2',
        name: 'Elevación de Piernas en Banco',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Más intensidad para el abdomen bajo si buscas un reto mayor.',
        executionSteps: [
          'Acuéstate en un banco plano sujetándote detrás de la cabeza.',
          'Sube las piernas con rodillas semiflexionadas y baja despacio solo hasta donde la espalda siga apoyada.',
        ],
        spineSafetyNote:
          'Detén la bajada antes de que se arquee la espalda baja.',
      },
    ],
  },
  {
    id: 'W13',
    code: 'W13',
    name: 'Peso Muerto Rumano con Mancuernas (RDL)',
    subtitle: 'Glúteo Alto e Isquiotibiales',
    equipmentLabel: 'Mancuernas',
    equipmentCategory: 'dumbbell',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Estira y fortalece glúteos e isquiotibiales dando forma firme y levantada.',
    executionSteps: [
      'De pie con rodillas suavemente desbloqueadas, sostén dos mancuernas pegadas al frente de tus muslos.',
      'Saca pecho y empuja la cadera hacia atrás deslizando las mancuernas pegadas a las piernas.',
      'Baja hasta justo debajo de las rodillas (donde sientas estiramiento atrás del muslo).',
      'Empuja la cadera al frente para subir apretando fuerte los glúteos arriba.',
    ],
    spineSafetyNote:
      'Usa peso moderado y mantén siempre la espalda recta; si se redondea, baja menos o reduce el peso.',
    progressionTip:
      'Domina 3×12 con técnica impecable antes de subir 2 kg por mancuerna.',
    primaryMuscles: ['glutes_max', 'hamstrings'],
    secondaryMuscles: ['erector_spinae', 'rhomboids'],
    primaryMusclesLabel: 'Glúteo Mayor, Isquiotibiales',
    secondaryMusclesLabel: 'Espalda Baja y Media',
    alternatives: [
      {
        id: 'W13-alt1',
        name: 'Hiperextensión de Cadera 45° (Enfoque Glúteo)',
        equipmentLabel: 'Banco de Hiperextensión 45°',
        whyItWorks:
          'Trabaja glúteo e isquios apoyando la cadera sin sostener peso pesado con los brazos.',
        executionSteps: [
          'Ajusta la almohadilla justo debajo de la cadera con puntas de pies ligeramente hacia afuera.',
          'Baja controlado y sube apretando glúteos solo hasta quedar en línea recta.',
        ],
        spineSafetyNote:
          'Sube solo hasta alinear el cuerpo, sin arquearte hacia atrás.',
      },
      {
        id: 'W13-alt2',
        name: 'Pull-Through en Polea Baja con Cuerda',
        equipmentLabel: 'Polea Baja + Cuerda',
        whyItWorks:
          'Misma bisagra de cadera para glúteo jalando en horizontal sin cargar peso vertical.',
        executionSteps: [
          'De espaldas a la polea baja, pasa la cuerda entre las piernas con brazos estirados.',
          'Lleva la cadera atrás con espalda recta y empuja al frente apretando glúteos arriba.',
        ],
        spineSafetyNote:
          'Mantén el pecho alto y deja que la fuerza salga de la cadera.',
      },
    ],
  },
  {
    id: 'W14',
    code: 'W14',
    name: 'Elevación de Rodillas con Espalda Apoyada',
    subtitle: 'Silla Romana · Abdomen Inferior',
    equipmentLabel: 'Estación de Fondos / Silla Romana',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 45,
    description:
      'Trabaja el abdomen inferior de forma intensa con la espalda completamente respaldada.',
    executionSteps: [
      'Apoya espalda y antebrazos firmemente en la estación dejando colgar las piernas.',
      'Mantén los hombros bajos y exhala subiendo las rodillas hacia el pecho.',
      'Aprieta el abdomen 1 segundo arriba y baja en 2-3 segundos sin balancearte.',
    ],
    spineSafetyNote:
      'Pega bien la espalda al respaldo y evita dar impulso con las piernas.',
    progressionTip:
      'Controla la bajada lenta; cuando domines 15 reps, extiende un poco más las piernas.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques'],
    primaryMusclesLabel: 'Abdomen Inferior / Recto',
    secondaryMusclesLabel: 'Oblicuos',
    alternatives: [
      {
        id: 'W14-alt1',
        name: 'Elevación de Rodillas en Banco Plano',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Mismo enfoque en abdomen bajo si la silla romana está ocupada.',
        executionSteps: [
          'Acuéstate boca arriba en un banco plano sujetándote detrás de la cabeza.',
          'Sube las rodillas al pecho exhalando y baja lento con la lumbar apoyada.',
        ],
        spineSafetyNote:
          'Mantén la espalda respaldada en el banco todo el tiempo.',
      },
      {
        id: 'W14-alt2',
        name: 'Dead Bug con Pausa de 2 Segundos',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Alternativa intensa de abdomen bajo en colchoneta.',
        executionSteps: [
          'Acostada boca arriba con lumbar pegada, extiende brazo y pierna contrarios y sostén 2 segundos.',
          'Regresa al centro exhalando y cambia de lado.',
        ],
        spineSafetyNote:
          'Mantén la zona lumbar pegada al suelo durante cada pausa.',
      },
    ],
  },
];

export function getHerGymExerciseById(
  exerciseId: HerExerciseId
): HerExerciseDefinition {
  const found = HER_GYM_EXERCISES_CATALOG.find((item) => item.id === exerciseId);
  return found ?? HER_GYM_EXERCISES_CATALOG[0];
}
