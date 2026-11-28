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
  rhomboids: 'Romboides (Postura)',
  traps_middle: 'Trapecio Medio',
  delt_posterior: 'Deltoides Posterior',
  erector_spinae: 'Estabilizadores Espalda',
  biceps: 'Bíceps',
};

// Complete 14-exercise Scoliosis-Safe Glutes, Core & Posture Gym Catalog
// with 2 detailed alternatives per exercise (dumbbells / cables / bodyweight)
export const HER_GYM_EXERCISES_CATALOG: HerExerciseDefinition[] = [
  {
    id: 'W1',
    code: 'W1',
    name: 'Hip Thrust en Máquina',
    subtitle: 'Empuje de Cadera · Constructor #1 de Glúteo',
    equipmentLabel: 'Máquina de Hip Thrust',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'El ejercicio más efectivo para aumentar volumen y firmeza de glúteo mayor, aplicando carga horizontal en la cadera sin comprimir la columna.',
    executionSteps: [
      'Apoya la parte baja de los omóplatos en el respaldo acolchado, ajusta el cinturón sobre la pelvis y coloca los pies al ancho de cadera (espinillas verticales arriba).',
      'Mantén el mentón ligeramente hacia el pecho y las costillas abajo (no arquees la espalda baja).',
      'Empuja a través de los talones subiendo la cadera hasta quedar en línea recta con rodillas y hombros; aprieta fuerte los glúteos 1 a 2 segundos arriba.',
      'Baja controlado en 2-3 segundos manteniendo tensión constante en los glúteos.',
    ],
    spineSafetyNote:
      'Ideal para escoliosis: carga horizontal sin peso vertical sobre las vértebras. Evita hiperextender la zona lumbar al llegar arriba.',
    progressionTip:
      'Cuando completes las 4 series de 12 repeticiones con pausa de 1 segundo arriba, sube 5 kg.',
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
          'Replica exactamente el movimiento de la máquina usando un banco estable y una mancuerna apoyada sobre la pelvis.',
        executionSteps: [
          'Siéntate en el suelo con la parte baja de tus omóplatos apoyada en el borde de un banco fijo y coloca una mancuerna pesada (con almohadilla o toalla) sobre tu cadera.',
          'Separa los pies al ancho de cadera de modo que al subir las rodillas formen 90 grados.',
          'Empuja desde los talones mirando al frente (sin tirar la cabeza hacia atrás) y aprieta glúteos 1-2 segundos arriba.',
          'Baja lento y vuelve a subir antes de perder la tensión.',
        ],
        spineSafetyNote:
          'Mantén las costillas abajo y el abdomen activo para que el movimiento salga 100% de la cadera y no de la zona lumbar.',
      },
      {
        id: 'W1-alt2',
        name: 'Puente de Glúteo Unilateral en Colchoneta',
        equipmentLabel: 'Colchoneta + Mancuerna Opcional',
        whyItWorks:
          'Trabaja cada glúteo por separado, ideal para corregir asimetrías de cadera asociadas a la escoliosis.',
        executionSteps: [
          'Acuéstate boca arriba en colchoneta con una pierna flexionada firme en el suelo y la otra elevada o cruzada suavemente.',
          'Activa el abdomen pegando la zona lumbar y empuja con el talón de apoyo elevando la cadera.',
          'Sostén 2 segundos arriba apretando el glúteo de la pierna de apoyo y baja despacio.',
          'Completa todas las repeticiones de un lado antes de cambiar de pierna.',
        ],
        spineSafetyNote:
          'La espalda descansa completamente apoyada en el suelo al bajar; cero estrés axial.',
      },
    ],
  },
  {
    id: 'W2',
    code: 'W2',
    name: 'Prensa de Piernas (Pies Altos)',
    subtitle: 'Énfasis Glúteo y Cadena Posterior con Espalda Apoyada',
    equipmentLabel: 'Máquina Prensa 45° / Sentada',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Permite cargar piernas y glúteos con seguridad absoluta gracias al respaldo completo que estabiliza la columna.',
    executionSteps: [
      'Siéntate pegando completamente glúteos y espalda baja al respaldo; sujeta firmemente las asas laterales.',
      'Coloca los pies en la parte alta de la plataforma (un poco más abiertos que los hombros y puntas ligeramente hacia afuera) para enfocar más el glúteo.',
      'Destraba el seguro y baja la plataforma en 2-3 segundos solo hasta el punto antes de que se despegue tu espalda baja del asiento.',
      'Empuja desde los talones sin bloquear completamente las rodillas al final.',
    ],
    spineSafetyNote:
      'Regla clave para escoliosis: nunca dejes que la cadera se enrosque o se despegue del respaldo al bajar. Baja solo hasta donde mantengas la espalda pegada.',
    progressionTip:
      'Aumenta 5 a 10 kg cuando logres 4×12 con bajada controlada y espalda totalmente estable.',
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
          'Sostener la mancuerna delante del pecho obliga a mantener el torso erguido (excelente contra la joroba) y evita barra sobre la columna.',
        executionSteps: [
          'Sostén una mancuerna verticalmente pegada al pecho con ambas manos y pies al ancho de hombros (puntas ligeramente afuera).',
          'Saca pecho, activa el abdomen y baja llevando la cadera atrás y abajo de forma controlada.',
          'Mantén la espalda erguida y las rodillas siguiendo la línea de las puntas de los pies.',
          'Empuja con los talones para subir apretando glúteos arriba.',
        ],
        spineSafetyNote:
          'Al llevar el peso al frente (no sobre los hombros), reduce la compresión vertebral y entrena la postura erguida.',
      },
      {
        id: 'W2-alt2',
        name: 'Sentadilla Búlgara o Zancada Estática con Mancuernas',
        equipmentLabel: 'Banco + Mancuernas',
        whyItWorks:
          'Foco brutal en glúteo usando mucho menos peso total y corrigiendo desequilibrios entre pierna derecha e izquierda.',
        executionSteps: [
          'Da un paso largo al frente (o apoya el empeine trasero en un banco bajo) con una mancuerna ligera-moderada en cada mano.',
          'Inclina ligeramente el torso hacia adelante (~15°) manteniendo la espalda recta para activar más el glúteo.',
          'Baja en 2-3 segundos cargando el peso sobre la pierna delantera y sube empujando desde el talón delantero.',
          'Haz todas las repeticiones de una pierna y luego cambia.',
        ],
        spineSafetyNote:
          'Permite gran estímulo de glúteo con cargas ligeras que no sobrecargan la columna.',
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
      'Moldea y redondea la parte superior y lateral del glúteo (glúteo medio), además de estabilizar la pelvis.',
    executionSteps: [
      'Siéntate con la espalda recta (o inclina ligeramente el torso hacia adelante sujetándote del marco para mayor activación del glúteo mayor/medio).',
      'Abre las piernas empujando las almohadillas hacia afuera pensando en apretar los laterales del glúteo.',
      'Mantén 1 segundo de pausa en la apertura máxima sin dar tirones.',
      'Cierra lentamente en 2-3 segundos controlando las placas.',
    ],
    spineSafetyNote:
      '100% sentado y sin carga sobre la columna; fortalece la musculatura lateral de cadera que estabiliza la pelvis.',
    progressionTip:
      'Prioriza el rango de 15-20 reps con pausa de 1 segundo afuera antes de subir de placa.',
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
          'Trabaja el glúteo medio de forma unilateral con tensión constante en todo el arco.',
        executionSteps: [
          'Coloca la tobillera en el tobillo más alejado de la polea baja y apóyate con una mano en la estructura para mantener el torso erguido.',
          'Lleva la pierna hacia el costado y ligeramente atrás sin inclinar el torso hacia el lado contrario.',
          'Aprieta el lateral del glúteo 1 segundo arriba y regresa despacio.',
        ],
        spineSafetyNote:
          'Mantén el torso completamente vertical y estable sujetándote de la polea.',
      },
      {
        id: 'W3-alt2',
        name: 'Elevación Lateral de Pierna en Colchoneta (Clamshell / Side Raise)',
        equipmentLabel: 'Colchoneta (+ Banda Opcional)',
        whyItWorks:
          'Aislamiento puro de glúteo medio sin necesidad de máquina.',
        executionSteps: [
          'Acuéstate de lado con la cabeza apoyada en tu brazo y el abdomen activo para que la cadera no gire hacia atrás.',
          'Eleva la pierna superior extendida (o con rodillas flexionadas tipo almeja) apretando el glúteo lateral.',
          'Sostén 1 segundo arriba y baja controlado sin dejar descansar del todo la pierna.',
        ],
        spineSafetyNote:
          'Columna completamente neutra y descargada sobre la colchoneta.',
      },
    ],
  },
  {
    id: 'W4',
    code: 'W4',
    name: 'Patada de Glúteo en Polea Baja',
    subtitle: 'Extensión de Cadera Unilateral con Tobillera',
    equipmentLabel: 'Polea Baja + Tobillera',
    equipmentCategory: 'cable',
    suggestedRepRange: '12-15 reps c/pierna',
    recommendedRestSeconds: 60,
    description:
      'Aislamiento directo de glúteo mayor con tensión continua de cable y trabajo unilateral perfecto para simetría.',
    executionSteps: [
      'Coloca la tobillera en la polea baja, sujétate de la máquina con ambas manos e inclina el torso ligeramente (~25°) con la espalda recta.',
      'Mantén el abdomen firme para que tu espalda baja NO se arquee al patear.',
      'Lleva la pierna hacia atrás y ligeramente en diagonal (con la rodilla casi extendida) apretando el glúteo 1 segundo al final.',
      'Regresa controlado en 2-3 segundos hasta alinear el pie con el otro.',
    ],
    spineSafetyNote:
      'No subas la pierna demasiado alto: detente en cuanto sientas el glúteo apretado al máximo para evitar arquear la lumbar.',
    progressionTip:
      'Controla cada repetición sin impulso; sube 1 placa cuando domines 15 reps limpias por pierna.',
    primaryMuscles: ['glutes_max'],
    secondaryMuscles: ['hamstrings', 'glutes_med'],
    primaryMusclesLabel: 'Glúteo Mayor',
    secondaryMusclesLabel: 'Isquiotibiales, Glúteo Medio',
    alternatives: [
      {
        id: 'W4-alt1',
        name: 'Patada de Glúteo en Máquina (Glute Kickback)',
        equipmentLabel: 'Máquina de Patada de Glúteo',
        whyItWorks:
          'Mismo movimiento con apoyo fijo de torso y recorrido guiado.',
        executionSteps: [
          'Apoya los antebrazos y el pecho en la almohadilla manteniendo la espalda neutra.',
          'Coloca la planta del pie en el pedal y empuja hacia atrás apretando el glúteo 1 segundo.',
          'Regresa lento sin dejar que el peso golpee.',
        ],
        spineSafetyNote:
          'El apoyo del torso bloquea la espalda baja evitando compensaciones.',
      },
      {
        id: 'W4-alt2',
        name: 'Patada de Glúteo en Cuadrupedia (Colchoneta)',
        equipmentLabel: 'Colchoneta (+ Mancuerna tras rodilla o Banda)',
        whyItWorks:
          'Alternativa sin esperas en polea para quemar el glúteo al final de la sesión.',
        executionSteps: [
          'Apóyate en cuatro puntos (manos bajo hombros, rodillas bajo cadera) con el abdomen firme y espalda plana.',
          'Empuja un talón hacia el techo manteniendo la rodilla a 90 grados (o extendida) sin arquear la cintura.',
          'Aprieta el glúteo 1-2 segundos arriba y baja despacio.',
        ],
        spineSafetyNote:
          'Posición en cuadrupedia neutra, excelente para la estabilidad de la columna.',
      },
    ],
  },
  {
    id: 'W5',
    code: 'W5',
    name: 'Curl Femoral Sentado en Máquina',
    subtitle: 'Tonificación de Parte Trasera del Muslo',
    equipmentLabel: 'Máquina Curl Femoral Sentado',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 75,
    description:
      'Esculpe la parte posterior de la pierna (isquiotibiales) y realza visualmente la curva inferior del glúteo.',
    executionSteps: [
      'Ajusta el respaldo para que tu rodilla quede alineada con el eje de giro de la máquina y fija la almohadilla sobre los muslos.',
      'Pega la espalda al respaldo y lleva los talones hacia atrás y abajo flexionando las rodillas.',
      'Aprieta la parte trasera del muslo 1 segundo abajo.',
      'Regresa controlado en 2-3 segundos hasta estirar sin hiperextender la rodilla.',
    ],
    spineSafetyNote:
      'Espalda totalmente respaldada y sin carga vertical; 100% seguro para escoliosis.',
    progressionTip:
      'Sube 1 placa cuando completes 4×15 con control total en la subida.',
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
          'Trabaja el mismo grupo muscular si la versión sentada está ocupada.',
        executionSteps: [
          'Acuéstate boca abajo presionando la pelvis contra el banco (clave para que no se arquee la espalda baja).',
          'Flexiona las rodillas llevando el rodillo hacia los glúteos y sostén 1 segundo.',
          'Baja en 3 segundos controlando el peso.',
        ],
        spineSafetyNote:
          'Mantén la cadera pegada al banco todo el tiempo para proteger la lumbar.',
      },
      {
        id: 'W5-alt2',
        name: 'Curl Femoral con Mancuerna entre los Pies o Puente Deslizante',
        equipmentLabel: 'Banco o Colchoneta + Mancuerna Ligera',
        whyItWorks:
          'Aísla isquiotibiales sin necesidad de máquina.',
        executionSteps: [
          'Acuéstate boca abajo en un banco sujetando una mancuerna ligera entre las plantas de los pies.',
          'Mantén la cadera pegada al banco y flexiona las rodillas subiendo la mancuerna con control.',
          'Baja lento en 3 segundos sin dejarla caer.',
        ],
        spineSafetyNote:
          'Usa peso ligero y controlado con la pelvis firme contra el banco.',
      },
    ],
  },
  {
    id: 'W6',
    code: 'W6',
    name: 'Jalón al Pecho en Polea Alta',
    subtitle: 'Espalda Estilizada y Descompresión de Columna',
    equipmentLabel: 'Polea Alta (Lat Pulldown)',
    equipmentCategory: 'cable',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 75,
    description:
      'Fortalece y estiliza la espalda ayudando a descomprimir la columna y mejorar la postura erguida.',
    executionSteps: [
      'Siéntate con los muslos sujetos bajo el rodillo y toma la barra un poco más abierta que los hombros.',
      'Saca el pecho ligeramente hacia arriba, baja primero los hombros (lejos de las orejas) y tira llevando los codos hacia las costillas.',
      'Toca suavemente la parte alta del pecho apretando la espalda 1 segundo.',
      'Sube lento en 2-3 segundos permitiendo un estiramiento suave y simétrico de la columna.',
    ],
    spineSafetyNote:
      'Excelente para escoliosis: la tracción vertical estira y descomprime suavemente la espalda.',
    progressionTip:
      'Concéntrate en bajar los hombros y sentir ambos lados de la espalda por igual antes de subir de placa.',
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
          'Al trabajar un brazo a la vez, ayuda a equilibrar el lado más débil de la espalda en casos de escoliosis.',
        executionSteps: [
          'Siéntate erguida bajo la polea alta tomando el agarre con una mano.',
          'Tira llevando el codo hacia tu cintura sin inclinar el torso hacia el lado.',
          'Aprieta el dorsal 1 segundo y controla el retorno.',
        ],
        spineSafetyNote:
          'El trabajo unilateral ayuda a corregir desbalances musculares izquierda-derecha.',
      },
      {
        id: 'W6-alt2',
        name: 'Pullover con Mancuerna en Banco Plano',
        equipmentLabel: 'Banco Plano + 1 Mancuerna',
        whyItWorks:
          'Abre la caja torácica y fortalece dorsales sin ocupar la polea alta.',
        executionSteps: [
          'Acuéstate en un banco plano con la espalda apoyada y sostén una mancuerna sobre el pecho con ambas manos.',
          'Baja la mancuerna en arco detrás de la cabeza con codos semiflexionados sintiendo apertura de pecho y espalda.',
          'Regresa sobre el pecho apretando dorsales.',
        ],
        spineSafetyNote:
          'Ayuda a abrir la zona torácica cerrada por la joroba postural.',
      },
    ],
  },
  {
    id: 'W7',
    code: 'W7',
    name: 'Remo en Máquina con Apoyo al Pecho',
    subtitle: 'Anti-Joroba · Fortalece Espalda Media',
    equipmentLabel: 'Máquina de Remo Sentado',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 75,
    description:
      'Ejercicio clave para corregir la joroba: fortalece los músculos entre los omóplatos para jalar los hombros hacia atrás de forma natural.',
    executionSteps: [
      'Ajusta el asiento y apoya el pecho firmemente contra la almohadilla manteniendo el cuello largo y relajado.',
      'Tira de las asas hacia atrás pensando en juntar los omóplatos como si apretaras un lápiz entre ellos.',
      'Mantén los hombros bajos (no los encojas hacia las orejas) y sostén 1-2 segundos atrás.',
      'Regresa lento en 2-3 segundos controlando el peso.',
    ],
    spineSafetyNote:
      'El soporte del pecho elimina toda carga sobre la zona lumbar y la escoliosis.',
    progressionTip:
      'La pausa de 1-2 segundos juntando escápulas vale más que mover mucho peso; sube placa solo con técnica perfecta.',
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
          'Replica exactamente el apoyo de pecho usando mancuernas para trabajar postura con total seguridad.',
        executionSteps: [
          'Recuéstate boca abajo en un banco inclinado a 30 grados con el pecho firme y dos mancuernas colgando.',
          'Tira de las mancuernas hacia las costillas juntando los omóplatos arriba 1 segundo.',
          'Baja controlado en 2-3 segundos.',
        ],
        spineSafetyNote:
          'Cero estrés en columna lumbar al descansar el torso sobre el banco.',
      },
      {
        id: 'W7-alt2',
        name: 'Remo Sentado en Polea Baja (Agarre Neutro)',
        equipmentLabel: 'Polea Baja (Gironda)',
        whyItWorks:
          'Excelente alternativa en polea para entrenar postura erguida y espalda media.',
        executionSteps: [
          'Siéntate con la espalda muy recta, pecho alto y rodillas ligeramente flexionadas.',
          'Tira del agarre hacia el ombligo juntando escápulas sin balancear el torso hacia atrás.',
          'Regresa lento manteniendo la postura alta.',
        ],
        spineSafetyNote:
          'Mantén la columna larga y recta durante todo el recorrido.',
      },
    ],
  },
  {
    id: 'W8',
    code: 'W8',
    name: 'Face Pull en Polea Alta con Cuerda',
    subtitle: 'Ejercicio #1 Contra la Joroba (Postura Abierta)',
    equipmentLabel: 'Polea Alta + Cuerda',
    equipmentCategory: 'cable',
    suggestedRepRange: '15 reps',
    recommendedRestSeconds: 60,
    description:
      'El mejor ejercicio postural de gimnasio: rota externamente los hombros, abre el pecho y revierte la postura encorvada.',
    executionSteps: [
      'Ajusta la polea a la altura de tu frente y toma la cuerda con los pulgares apuntando hacia atrás.',
      'Da un paso atrás con espalda recta y abdomen firme (o hazlo sentada en un banco).',
      'Tira de la cuerda hacia tu frente separando las manos y rotando los antebrazos hacia atrás (como haciendo una pose de doble bíceps abierta).',
      'Sostén 1-2 segundos sintiendo la espalda alta y la parte trasera de los hombros; regresa controlado.',
    ],
    spineSafetyNote:
      'Directamente terapéutico para cifosis postural (joroba): fortalece rotadores externos, romboides y trapecio medio sin cargar la columna.',
    progressionTip:
      'Usa peso ligero-moderado y enfoque 100% en sentir la apertura del pecho y los omóplatos juntos.',
    primaryMuscles: ['delt_posterior', 'rhomboids', 'traps_middle'],
    secondaryMuscles: ['erector_spinae'],
    primaryMusclesLabel: 'Deltoides Posterior, Romboides, Trapecio Medio',
    secondaryMusclesLabel: 'Estabilizadores de Espalda',
    alternatives: [
      {
        id: 'W8-alt1',
        name: 'Band Pull-Apart (Apertura con Banda Elástica)',
        equipmentLabel: 'Banda Elástica Ligera/Media',
        whyItWorks:
          'Mismo estímulo anti-joroba sin necesitar poleas; incluso se puede hacer en casa.',
        executionSteps: [
          'De pie o sentada con espalda recta, sostén una banda elástica al frente a la altura de los hombros con brazos estirados.',
          'Abre los brazos hacia los lados llevando la banda hacia el pecho mientras juntas los omóplatos.',
          'Sostén 1 segundo con el pecho abierto y regresa despacio.',
        ],
        spineSafetyNote:
          'Cero carga vertebral y máxima activación postural.',
      },
      {
        id: 'W8-alt2',
        name: 'Elevaciones en "W" / "Y" Boca Abajo en Banco 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas Muy Ligeras (1-2 kg)',
        whyItWorks:
          'Activa específicamente trapecio medio e inferior para enderezar la espalda alta.',
        executionSteps: [
          'Apoya el pecho en un banco a 30° con mancuernas muy ligeras (o sin peso).',
          'Eleva los brazos formando una "W" (codos doblados y pulgares arriba) apretando entre los omóplatos 2 segundos.',
          'Baja lento y repite con control.',
        ],
        spineSafetyNote:
          'Fortalece exactamente los músculos que enderezan la curva torácica.',
      },
    ],
  },
  {
    id: 'W9',
    code: 'W9',
    name: 'Pájaros en Máquina (Reverse Pec Deck)',
    subtitle: 'Deltoides Posterior y Hombros hacia Atrás',
    equipmentLabel: 'Máquina Reverse Pec Deck',
    equipmentCategory: 'machine',
    suggestedRepRange: '15 reps',
    recommendedRestSeconds: 60,
    description:
      'Complementa el Face Pull fortaleciendo la parte trasera del hombro para una silueta elegante y postura erguida en las fotos.',
    executionSteps: [
      'Siéntate mirando hacia el respaldo con el pecho apoyado y toma las asas con agarre neutro.',
      'Mantén los hombros bajos (lejos de las orejas) y abre los brazos hacia atrás en un arco amplio.',
      'Detente cuando tus brazos queden alineados con tu espalda, sostén 1 segundo y regresa despacio.',
    ],
    spineSafetyNote:
      'Sentada con pecho apoyado: cero carga lumbar.',
    progressionTip:
      'Mantén peso moderado para no compensar con el cuello; sube solo cuando logres 3×15 fluidas.',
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
          'Aísla la parte posterior del hombro sin depender de la máquina.',
        executionSteps: [
          'Recuéstate boca abajo en un banco a 30° con dos mancuernas ligeras.',
          'Abre los brazos hacia los lados en forma de "T" con codos ligeramente doblados.',
          'Aprieta 1 segundo arriba y baja en 2-3 segundos.',
        ],
        spineSafetyNote:
          'Pecho apoyado todo el tiempo para proteger la columna.',
      },
      {
        id: 'W9-alt2',
        name: 'Pájaros Sentada Inclinada con Mancuernas',
        equipmentLabel: 'Banco Plano + Mancuernas Ligeras',
        whyItWorks:
          'Opción rápida que solo requiere un banco y dos mancuernas.',
        executionSteps: [
          'Siéntate en el borde del banco, inclina el torso hacia tus muslos manteniendo la espalda plana.',
          'Eleva las mancuernas hacia los costados sin encoger el cuello y baja controlado.',
        ],
        spineSafetyNote:
          'Espalda siempre recta (no encorvada) y peso ligero.',
      },
    ],
  },
  {
    id: 'W10',
    code: 'W10',
    name: 'Press Pallof en Polea (Anti-Rotación)',
    subtitle: 'Cintura Firme y Estabilidad para Escoliosis',
    equipmentLabel: 'Polea Media + Agarre Individual',
    equipmentCategory: 'cable',
    suggestedRepRange: '12 reps c/lado',
    recommendedRestSeconds: 45,
    description:
      'Uno de los ejercicios más recomendados por fisioterapeutas para escoliosis: tonifica el abdomen y oblicuos enseñando a tu columna a resistir rotaciones.',
    executionSteps: [
      'Ajusta la polea a la altura del pecho, colócate de lado a la máquina y toma el agarre con ambas manos pegadas al centro del pecho.',
      'Separa los pies al ancho de hombros, flexiona muy levemente las rodillas y activa fuerte el abdomen.',
      'Empuja las manos hacia el frente estirando los brazos por completo; resiste la fuerza del cable que intenta girarte durante 2 segundos.',
      'Regresa las manos al pecho con control y repite; luego cambia de lado.',
    ],
    spineSafetyNote:
      'Oro puro para escoliosis: fortalece el corsé abdominal natural sin doblar ni torcer la columna.',
    progressionTip:
      'Aumenta la pausa al frente a 3 segundos o sube 1 placa cuando sientas total estabilidad.',
    primaryMuscles: ['obliques', 'abs_rectus'],
    secondaryMuscles: ['erector_spinae'],
    primaryMusclesLabel: 'Oblicuos, Abdomen Profundo',
    secondaryMusclesLabel: 'Estabilizadores de Columna',
    alternatives: [
      {
        id: 'W10-alt1',
        name: 'Plancha Lateral de Rodillas o Completa',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Activa oblicuos y estabilizadores laterales de la columna igual que el Pallof Press.',
        executionSteps: [
          'Apoya el antebrazo bajo el hombro y eleva la cadera formando una línea recta (puedes apoyar la rodilla inferior para mayor control).',
          'Mantén el abdomen firme durante 25-35 segundos por cada lado sin dejar caer la cadera.',
        ],
        spineSafetyNote:
          'Excelente para equilibrar la musculatura lateral en escoliosis.',
      },
      {
        id: 'W10-alt2',
        name: 'Bird-Dog Controlado (Perro-Pájaro)',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Trabaja abdomen profundo, glúteo y estabilidad lumbar en columna neutra.',
        executionSteps: [
          'En cuatro puntos sobre colchoneta con espalda plana, extiende al mismo tiempo el brazo derecho al frente y la pierna izquierda atrás.',
          'Mantén 2 segundos sin girar la cadera, regresa controlado y alterna de lado.',
        ],
        spineSafetyNote:
          'Clásico de rehabilitación para escoliosis y dolor postural.',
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
      'Activa el transverso abdominal (la faja natural que aplana y tonifica el abdomen) sin doblar la columna.',
    executionSteps: [
      'Apoya los antebrazos en la colchoneta con los codos justo debajo de los hombros.',
      'Estira las piernas atrás, aprieta glúteos y mete suavemente el ombligo hacia adentro formando una línea recta de cabeza a talones.',
      'Empuja ligeramente el suelo con los antebrazos para que los omóplatos no se hundan y respira de forma fluida.',
      'Detente si sientes que la espalda baja empieza a arquearse.',
    ],
    spineSafetyNote:
      'Isométrico 100% neutro para escoliosis: fortalece el abdomen protegiendo los discos vertebrales.',
    progressionTip:
      'Cuando aguantes 45 segundos con forma impecable, sube a 60 segundos o haz toques lentos de hombro.',
    primaryMuscles: ['abs_rectus', 'obliques'],
    secondaryMuscles: ['glutes_max', 'erector_spinae'],
    primaryMusclesLabel: 'Abdomen Profundo / Recto, Oblicuos',
    secondaryMusclesLabel: 'Glúteos, Estabilizadores',
    alternatives: [
      {
        id: 'W11-alt1',
        name: 'Plancha Inclinada en Banco',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Misma activación abdominal con menor carga si sientes tensión en la espalda baja.',
        executionSteps: [
          'Apoya los antebrazos sobre el borde de un banco firme en vez del suelo.',
          'Alinea cuerpo, aprieta glúteos y abdomen durante 40-50 segundos.',
        ],
        spineSafetyNote:
          'Reduce la presión lumbar manteniendo el estímulo abdominal.',
      },
      {
        id: 'W11-alt2',
        name: 'Plancha con Toque de Hombro',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Añade trabajo anti-rotación para afinar aún más la cintura.',
        executionSteps: [
          'En posición de plancha alta (manos bajo hombros, pies un poco separados), toca el hombro contrario lentamente sin mover la cadera.',
          'Alterna lados durante 12-16 repeticiones totales.',
        ],
        spineSafetyNote:
          'Evita balancear la pelvis para entrenar la estabilidad espinal.',
      },
    ],
  },
  {
    id: 'W12',
    code: 'W12',
    name: 'Dead Bug Controlado',
    subtitle: 'Tonificación Abdominal con Espalda Pegada',
    equipmentLabel: 'Colchoneta',
    equipmentCategory: 'bodyweight',
    suggestedRepRange: '12 reps c/lado',
    recommendedRestSeconds: 45,
    description:
      'Tonifica el abdomen bajo y profundo mientras enseña a mantener la espalda completamente protegida y pegada al suelo.',
    executionSteps: [
      'Acuéstate boca arriba en colchoneta, eleva brazos hacia el techo y piernas dobladas a 90 grados en el aire.',
      'Presiona suavemente tu zona lumbar contra la colchoneta (sin hueco debajo de la espalda).',
      'Exhala mientras bajas lentamente el brazo derecho hacia atrás y extiendes la pierna izquierda casi hasta el suelo.',
      'Regresa al centro con control y alterna con el otro lado.',
    ],
    spineSafetyNote:
      'Uno de los ejercicios abdominales más seguros que existen para escoliosis: la espalda nunca se despega del suelo.',
    progressionTip:
      'Haz el movimiento más lento (3 segundos al bajar) o sostén una mancuerna ligera de 2-3 kg en las manos.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques'],
    primaryMusclesLabel: 'Abdomen Profundo / Recto',
    secondaryMusclesLabel: 'Oblicuos',
    alternatives: [
      {
        id: 'W12-alt1',
        name: 'Toe Taps (Toques de Talón Alternos)',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Enfoque directo en abdomen bajo manteniendo la lumbar 100% pegada.',
        executionSteps: [
          'Acostada boca arriba con piernas a 90° y manos a los costados, baja lentamente un pie hasta rozar el suelo con el talón.',
          'Vuelve arriba exhalando y cambia de pierna sin despegar la espalda baja.',
        ],
        spineSafetyNote:
          'Cero flexión de cuello ni carga en columna.',
      },
      {
        id: 'W12-alt2',
        name: 'Elevación de Piernas Acostada en Banco (Rodillas Semiflexionadas)',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Mayor intensidad para la zona baja del abdomen si el Dead Bug ya resulta fácil.',
        executionSteps: [
          'Acuéstate en un banco plano sujetándote detrás de la cabeza y mantén la lumbar pegada.',
          'Eleva las piernas juntas con rodillas ligeramente dobladas y baja despacio solo hasta donde tu espalda baja siga pegada.',
        ],
        spineSafetyNote:
          'Detén la bajada antes de que se arquee la espalda.',
      },
    ],
  },
  {
    id: 'W13',
    code: 'W13',
    name: 'Peso Muerto Rumano con Mancuernas (RDL)',
    subtitle: 'Glúteo Alto e Isquiotibiales · Bisagra de Cadera',
    equipmentLabel: 'Mancuernas',
    equipmentCategory: 'dumbbell',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Estira y fortalece toda la parte trasera (glúteos e isquiotibiales) dando forma firme y levantada al glúteo.',
    executionSteps: [
      'De pie con pies al ancho de cadera y rodillas suavemente desbloqueadas, sostén dos mancuernas pegadas al frente de tus muslos.',
      'Saca pecho, junta ligeramente los omóplatos (cero joroba) y empuja la cadera hacia atrás como si cerraras una puerta con el glúteo.',
      'Desliza las mancuernas pegadas a tus piernas hasta justo debajo de las rodillas (donde sientas estiramiento atrás del muslo).',
      'Empuja la cadera hacia adelante para subir apretando los glúteos arriba sin arquearte hacia atrás.',
    ],
    spineSafetyNote:
      'Usa peso moderado con mancuernas (no barra pesada). Mantén siempre la espalda recta como una tabla; si se redondea, reduce el peso o baja menos.',
    progressionTip:
      'Domina la bisagra de cadera con 3×12 limpias antes de subir 2 kg por mancuerna.',
    primaryMuscles: ['glutes_max', 'hamstrings'],
    secondaryMuscles: ['erector_spinae', 'rhomboids'],
    primaryMusclesLabel: 'Glúteo Mayor, Isquiotibiales',
    secondaryMusclesLabel: 'Espalda Baja y Postura',
    alternatives: [
      {
        id: 'W13-alt1',
        name: 'Hiperextensión de Cadera en Banco 45° (Enfoque Glúteo)',
        equipmentLabel: 'Banco de Hiperextensión 45°',
        whyItWorks:
          'Trabaja glúteo e isquios con soporte de cadera y sin sostener peso pesado con la columna.',
        executionSteps: [
          'Ajusta la almohadilla justo debajo de los huesos de la cadera y gira ligeramente las puntas de los pies hacia afuera.',
          'Baja el torso controlado y sube empujando la cadera contra el cojín apretando los glúteos (sin hiperextender arriba).',
        ],
        spineSafetyNote:
          'Sube solo hasta quedar en línea recta, nunca arquees la espalda hacia atrás.',
      },
      {
        id: 'W13-alt2',
        name: 'Pull-Through en Polea Baja con Cuerda',
        equipmentLabel: 'Polea Baja + Cuerda',
        whyItWorks:
          'Misma bisagra de cadera para glúteo pero jalando desde atrás, con cero carga vertical sobre la columna.',
        executionSteps: [
          'Colócate de espaldas a la polea baja pasando la cuerda entre las piernas con pies separados.',
          'Lleva la cadera hacia atrás manteniendo la espalda recta y los brazos estirados.',
          'Empuja la cadera al frente apretando fuerte los glúteos arriba.',
        ],
        spineSafetyNote:
          'Excelente para escoliosis porque la fuerza es horizontal, no vertical.',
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
      'Trabaja el abdomen inferior de forma intensa mientras el respaldo mantiene la espalda apoyada y descomprimida.',
    executionSteps: [
      'Apoya firmemente la espalda y los antebrazos en la estación de silla romana dejando colgar las piernas (esto descomprime suavemente la columna).',
      'Mantén los hombros bajos (no te hundas entre los hombros) y exhala mientras subes las rodillas hacia el pecho.',
      'Enrosca ligeramente la pelvis arriba apretando el abdomen 1 segundo.',
      'Baja las piernas despacio en 2-3 segundos sin balancearte.',
    ],
    spineSafetyNote:
      'Al colgar con la espalda apoyada, descomprime la columna y evita compresión vertebral.',
    progressionTip:
      'Controla la bajada sin impulso; cuando domines 15 reps, extiende un poco más las piernas.',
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
          'Mismo foco en abdomen bajo si la silla romana está ocupada.',
        executionSteps: [
          'Acuéstate boca arriba en un banco plano sujetándote del borde detrás de tu cabeza.',
          'Sube las rodillas hacia el pecho exhalando y baja lento manteniendo la lumbar apoyada.',
        ],
        spineSafetyNote:
          'Espalda respaldada en el banco en todo momento.',
      },
      {
        id: 'W14-alt2',
        name: 'Dead Bug con Pausa de 2 Segundos',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Alternativa 100% segura en suelo si sientes fatiga en hombros o brazos.',
        executionSteps: [
          'Acostada boca arriba con lumbar pegada, extiende brazo y pierna contrarios y sostén 2 segundos en el punto más bajo.',
          'Regresa al centro exhalando y cambia de lado.',
        ],
        spineSafetyNote:
          'Cero carga cervical o lumbar.',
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
