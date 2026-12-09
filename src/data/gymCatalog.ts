import { GymExerciseDefinition, GymExerciseId } from '../types/workout';

// Complete 12-exercise Menisco Cero V-Taper Gym Catalog with full step-by-step alternatives
// (dumbbells / cables / bench) for when a machine is occupied.
export const GYM_EXERCISES_CATALOG: GymExerciseDefinition[] = [
  {
    id: 'G1',
    code: 'G1',
    name: 'Press de Pecho en Máquina',
    subtitle: 'Chest Press Convergente o Sentado',
    equipmentLabel: 'Máquina de Pecho',
    equipmentCategory: 'machine',
    suggestedRepRange: '8-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Empuje horizontal guiado que permite mover cargas progresivas altas en el pectoral mayor con estabilidad total y cero carga sobre las rodillas.',
    executionSteps: [
      'Ajusta el asiento para que las empuñaduras queden a la altura media del pecho y apoya los pies firmes sin empujar con la rodilla.',
      'Retrae las escápulas contra el respaldo (pecho arriba, hombros atrás y abajo).',
      'Empuja al frente en 1 segundo acercando los brazos sin bloquear completamente los codos.',
      'Regresa controlando el peso en 2 a 3 segundos hasta sentir un estiramiento cómodo en el pectoral sin que choquen las placas.',
    ],
    meniscusSafetyNote:
      'Ejecución 100% sentado con respaldo fijo. Evita hacer empuje agresivo con las piernas; apoya los pies de forma neutra para mantener el menisco sin tensión.',
    progressionTip:
      'Cuando completes las 4 series de 12 repeticiones con técnica limpia, sube una placa (2.5 a 5 kg) y vuelve a trabajar hacia 8-10 reps.',
    primaryMuscles: ['chest_major', 'chest_inner_upper'],
    secondaryMuscles: ['delt_anterior', 'triceps'],
    primaryMusclesLabel: 'Pectoral Mayor',
    secondaryMusclesLabel: 'Deltoides Anterior, Tríceps',
    alternatives: [
      {
        id: 'G1-alt1',
        name: 'Press Plano con Mancuernas en Banco',
        equipmentLabel: 'Banco Plano + Mancuernas',
        whyItWorks:
          'Replica el mismo patrón de empuje horizontal con mayor rango de estiramiento en el pectoral y trabajo estabilizador.',
        executionSteps: [
          'Siéntate en el borde del banco con las mancuernas apoyadas verticalmente sobre tus muslos (cerca de la cadera, no sobre la rodilla).',
          'Recuéstate hacia atrás en un solo movimiento llevando las mancuernas al pecho con los codos a 45 grados del torso.',
          'Empuja las mancuernas hacia arriba describiendo un ligero arco hacia el centro sin chocarlas bruscamente arriba.',
          'Baja en 2-3 segundos hasta que los codos queden ligeramente por debajo del nivel del banco y vuelve a empujar.',
        ],
        meniscusSafetyNote:
          'Al terminar la serie, lleva las mancuernas al pecho y sube el torso sentándote antes de dejarlas en el suelo; nunca gires las rodillas cargando peso.',
      },
      {
        id: 'G1-alt2',
        name: 'Press de Pecho en Polea Doble Sentado',
        equipmentLabel: 'Polea Doble (Cruce) + Banco Vertical',
        whyItWorks:
          'Mantiene tensión constante durante todo el empuje igual que una máquina convergente.',
        executionSteps: [
          'Coloca un banco con respaldo recto (80-90°) en medio de la polea doble y pon ambas poleas a la altura del pecho.',
          'Toma los agarres sentado, apoya bien la espalda y coloca los codos a 45° respecto al cuerpo.',
          'Empuja hacia adelante juntando ligeramente las manos al frente y aprieta el pecho 1 segundo.',
          'Controla el retorno sin dejar que los hombros se vayan hacia atrás en exceso.',
        ],
        meniscusSafetyNote:
          'Totalmente sentado con espalda apoyada; cero carga sobre el tren inferior.',
      },
    ],
  },
  {
    id: 'G2',
    code: 'G2',
    name: 'Press Inclinado en Máquina',
    subtitle: 'Haz Clavicular · Ángulo 30°',
    equipmentLabel: 'Máquina de Press Inclinado',
    equipmentCategory: 'machine',
    suggestedRepRange: '8-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Clave para llenar la parte superior del pecho y dar apariencia de torso más ancho y atlético en forma de V.',
    executionSteps: [
      'Ajusta el asiento para que las asas inicien a la altura de la parte superior del pecho (línea de la clavícula).',
      'Pega cabeza, espalda alta y glúteos al respaldo manteniendo el pecho proyectado hacia arriba.',
      'Empuja hacia arriba y adelante manteniendo los codos a ~45 grados (no totalmente abiertos a 90°).',
      'Baja controlado en 2-3 segundos hasta sentir estiramiento en el pecho superior sin perder tensión.',
    ],
    meniscusSafetyNote:
      'Máquina guiada sentado: cero necesidad de caminar con mancuernas pesadas ni estabilizar de pie.',
    progressionTip:
      'Apunta a subir 2.5 a 5 kg (1 placa) cada 2-3 semanas manteniendo el rango limpio de 8-12 reps.',
    primaryMuscles: ['chest_inner_upper', 'chest_major'],
    secondaryMuscles: ['delt_anterior', 'triceps'],
    primaryMusclesLabel: 'Pectoral Superior (Clavicular)',
    secondaryMusclesLabel: 'Deltoides Anterior, Tríceps',
    alternatives: [
      {
        id: 'G2-alt1',
        name: 'Press Inclinado con Mancuernas (Banco 30°)',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas',
        whyItWorks:
          'Permite ajustar el ángulo exacto de tus muñecas y codos para atacar al máximo la parte alta del pecho.',
        executionSteps: [
          'Ajusta el banco a 30 grados (2 puntos por encima de plano; si está muy vertical a 45-60° trabajará más el hombro que el pecho).',
          'Apoya las mancuernas sobre los muslos, recuéstate y llévalas a los lados del pecho superior con agarre semi-neutro o ligeramente rotado.',
          'Empuja hacia arriba en línea recta sobre tus hombros sin bloquear los codos.',
          'Desciende en 2-3 segundos abriendo el pecho y manteniendo los antebrazos perpendiculares al suelo.',
        ],
        meniscusSafetyNote:
          'Apoya los pies cómodos en el suelo sin hacer fuerza lateral con las rodillas. Al terminar, apoya las pesas en los muslos antes de bajarlas.',
      },
      {
        id: 'G2-alt2',
        name: 'Press Inclinado en Máquina Smith',
        equipmentLabel: 'Máquina Smith + Banco 30°',
        whyItWorks:
          'Te da la estabilidad guiada de una máquina usando barra y discos si el press inclinado está ocupado.',
        executionSteps: [
          'Ubica el banco a 30° centrado bajo la barra Smith de modo que al bajar toque la parte alta del pecho (a 3-4 cm de la clavícula).',
          'Toma la barra un poco más abierta que el ancho de hombros, destraba girando las muñecas y controla el descenso en 2-3 segundos.',
          'Empuja con fuerza hacia arriba deteniéndote justo antes de bloquear los codos.',
          'Al terminar la serie, engancha firmemente los seguros antes de soltar.',
        ],
        meniscusSafetyNote:
          'Recorrido vertical guiado y seguro; mantiene toda la carga en el tren superior.',
      },
    ],
  },
  {
    id: 'G3',
    code: 'G3',
    name: 'Aperturas en Máquina (Pec Deck)',
    subtitle: 'Aislamiento de Pectoral con Tensión Constante',
    equipmentLabel: 'Máquina Pec Deck / Contractor',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 60,
    description:
      'Aísla el pectoral sin fatigar el tríceps, ofreciendo tensión continua en todo el recorrido para máxima congestión e hipertrofia.',
    executionSteps: [
      'Ajusta el asiento para que los brazos queden paralelos al suelo (manos a la altura del pecho medio).',
      'Retrae los hombros contra el respaldo y mantén una ligera flexión fija en los codos durante todo el ejercicio.',
      'Cierra los brazos pensando en juntar los bíceps al frente; aprieta el pecho 1 segundo en el centro.',
      'Abre despacio en 2-3 segundos hasta la línea de tu torso sin dejar que los hombros se vayan hacia atrás en exceso.',
    ],
    meniscusSafetyNote:
      'Postura sentada con apoyo dorsal completo. Cero impacto o presión sobre la articulación de la rodilla.',
    progressionTip:
      'Prioriza el control y la pausa de 1 segundo al cerrar antes de subir de placa.',
    primaryMuscles: ['chest_major', 'chest_inner_upper'],
    secondaryMuscles: ['delt_anterior', 'serratus'],
    primaryMusclesLabel: 'Pectoral Mayor e Interno',
    secondaryMusclesLabel: 'Deltoides Anterior, Serrato',
    alternatives: [
      {
        id: 'G3-alt1',
        name: 'Aperturas con Mancuernas en Banco Plano o 15°',
        equipmentLabel: 'Banco + Mancuernas',
        whyItWorks:
          'Trabaja el mismo gesto de abrazo/aducción del pectoral con excelente estiramiento abajo.',
        executionSteps: [
          'Recuéstate en el banco con dos mancuernas moderadas arriba del pecho, palmas enfrentadas y codos ligeramente doblados (como abrazando un árbol).',
          'Abre los brazos hacia los lados en un arco amplio manteniendo siempre el mismo ángulo en los codos.',
          'Detente cuando las manos lleguen a la altura del pecho (siente el estiramiento sin forzar la cápsula del hombro).',
          'Cierra los brazos apretando el pecho arriba sin chocar las mancuernas.',
        ],
        meniscusSafetyNote:
          'Usa un peso manejable que puedas subir y bajar sentado sin esfuerzo brusco en piernas o rodillas.',
      },
      {
        id: 'G3-alt2',
        name: 'Cruces de Polea Sentado',
        equipmentLabel: 'Polea Doble + Banco Vertical',
        whyItWorks:
          'Ofrece la misma tensión continua al centro que el Pec Deck.',
        executionSteps: [
          'Coloca un banco recto entre las dos poleas y ajusta las poleas a la altura de tus hombros.',
          'Siéntate con la espalda firme en el respaldo, brazos abiertos y codos ligeramente flexionados.',
          'Junta las manos al frente a la altura del esternón apretando el pecho 1 segundo.',
          'Regresa lento controlando el cable sin que los hombros se despeguen del respaldo.',
        ],
        meniscusSafetyNote:
          '100% sentado; evita hacerlo de pie para no generar fatiga o torsión en la rodilla.',
      },
    ],
  },
  {
    id: 'G4',
    code: 'G4',
    name: 'Press de Hombro en Máquina',
    subtitle: 'Shoulder Press Sentado Guiado',
    equipmentLabel: 'Máquina de Hombro',
    equipmentCategory: 'machine',
    suggestedRepRange: '8-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Construye volumen y fuerza en los hombros con trayectoria segura que evita compensaciones lumbares.',
    executionSteps: [
      'Ajusta el asiento para iniciar con las manos a la altura de las orejas y la espalda totalmente pegada al respaldo.',
      'Mantén el abdomen firme y los codos ligeramente adelantados respecto a tu torso (~30° hacia adelante).',
      'Empuja verticalmente de forma controlada sin despegar la zona lumbar ni hiperextender el cuello.',
      'Desciende lento en 2-3 segundos hasta la línea de las orejas/mentón sin golpear las placas.',
    ],
    meniscusSafetyNote:
      'Al estar sentado en máquina guiada, no necesitas cargar mancuernas caminando ni estabilizar de pie.',
    progressionTip:
      'Usa micro-incrementos si tu máquina tiene pesa adicional de 2.5 kg; el hombro responde mejor a subidas graduales.',
    primaryMuscles: ['delt_anterior', 'delt_lateral'],
    secondaryMuscles: ['triceps', 'traps_upper'],
    primaryMusclesLabel: 'Deltoides Anterior y Lateral',
    secondaryMusclesLabel: 'Tríceps, Trapecio Superior',
    alternatives: [
      {
        id: 'G4-alt1',
        name: 'Press Militar Sentado con Mancuernas',
        equipmentLabel: 'Banco con Respaldo 80° + Mancuernas',
        whyItWorks:
          'Permite un recorrido natural del hombro (en plano escapular) y corrige asimetrías entre brazo izquierdo y derecho.',
        executionSteps: [
          'Ajusta el respaldo un punto antes de los 90 grados (~80°) para mayor comodidad de cuello y hombro.',
          'Sube las mancuernas a la altura de las orejas con las palmas mirando al frente y los codos ligeramente adelantados.',
          'Empuja arriba juntando ligeramente las mancuernas sin chocarlas ni arquear la espalda baja.',
          'Baja en 2-3 segundos hasta que las mancuernas queden paralelas a tus orejas.',
        ],
        meniscusSafetyNote:
          'Hazlo siempre sentado con espalda apoyada. Para subir mancuernas pesadas, impúlsalas desde los muslos con un movimiento corto sin rotar la rodilla.',
      },
      {
        id: 'G4-alt2',
        name: 'Press Arnold Sentado con Mancuernas',
        equipmentLabel: 'Banco con Respaldo 80° + Mancuernas',
        whyItWorks:
          'Activa con intensidad tanto el deltoides anterior como el lateral usando menos peso absoluto.',
        executionSteps: [
          'Siéntate con la espalda firme y sostén las mancuernas frente a tus hombros con las palmas mirando hacia ti.',
          'Al empezar a empujar hacia arriba, abre los codos hacia afuera y rota las palmas para que miren al frente arriba.',
          'Extiende suavemente arriba sin bloquear los codos.',
          'Invierte la rotación al bajar lentamente hasta volver frente a tu rostro/hombros.',
        ],
        meniscusSafetyNote:
          'Al requerir menos carga que el press tradicional, reduce aún más la manipulación de peso pesado al sentarte.',
      },
    ],
  },
  {
    id: 'G5',
    code: 'G5',
    name: 'Elevaciones Laterales en Máquina',
    subtitle: 'Anchura Clavicular · Clave V-Taper',
    equipmentLabel: 'Máquina de Elevación Lateral',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 60,
    description:
      'El ejercicio más importante para ensanchar visualmente los hombros y acentuar la silueta en V gracias a la tensión constante.',
    executionSteps: [
      'Ajusta el asiento para que el eje de rotación de la máquina quede exactamente alineado con la articulación de tu hombro.',
      'Apoya los antebrazos firmemente en las almohadillas y mantén los hombros bajos (lejos de las orejas).',
      'Eleva los codos hacia los lados hasta llegar a la altura de los hombros (no más arriba para no cargar el trapecio).',
      'Sostén medio segundo arriba y desciende en 2 segundos manteniendo la tensión.',
    ],
    meniscusSafetyNote:
      'Ejecución 100% sentada y guiada; cero carga sobre el tren inferior.',
    progressionTip:
      'Cuando domines 15 repeticiones sin balanceo de torso, sube el peso mínimo disponible y apunta a 12 reps limpias.',
    primaryMuscles: ['delt_lateral'],
    secondaryMuscles: ['delt_anterior', 'traps_upper'],
    primaryMusclesLabel: 'Deltoides Lateral',
    secondaryMusclesLabel: 'Deltoides Anterior, Trapecio',
    alternatives: [
      {
        id: 'G5-alt1',
        name: 'Elevaciones Laterales Sentado con Mancuernas',
        equipmentLabel: 'Banco Plano + Mancuernas',
        whyItWorks:
          'Al estar sentado eliminas el impulso con las piernas y aíslas directamente el deltoides lateral.',
        executionSteps: [
          'Siéntate en el borde de un banco con el torso erguido (o inclinado 5° hacia adelante) y una mancuerna en cada mano a los costados.',
          'Mantén una ligera flexión en los codos y eleva los brazos hacia los lados pensando en alejar las manos de tu cuerpo (no solo subirlas).',
          'Sube en el plano escapular (unos 20° hacia adelante) hasta que tus brazos queden paralelos al suelo.',
          'Baja despacio en 2-3 segundos sin dejar caer el peso ni golpear los muslos.',
        ],
        meniscusSafetyNote:
          'Al hacerse sentado en lugar de pie, mantienes descarga total de la rodilla y mejor técnica.',
      },
      {
        id: 'G5-alt2',
        name: 'Elevación Lateral Unilateral en Polea Baja (Sentado)',
        equipmentLabel: 'Polea Baja + Banco',
        whyItWorks:
          'La polea da tensión máxima desde el primer centímetro del recorrido (donde la mancuerna casi no pesa).',
        executionSteps: [
          'Coloca un banco perpendicular a la polea baja y siéntate de lado usando un agarre individual (estribillo).',
          'Con la mano más alejada de la polea, pasa el cable por delante de tu cuerpo y sujétate al banco con la mano libre.',
          'Eleva el brazo hacia el costado hasta la altura del hombro manteniendo el hombro bajo y el codo semiflexionado.',
          'Controla la bajada en 2-3 segundos y al terminar cambia de lado.',
        ],
        meniscusSafetyNote:
          'Sentado en banco junto a la polea: cero torsión de rodilla y máxima estabilidad.',
      },
    ],
  },
  {
    id: 'G6',
    code: 'G6',
    name: 'Jalón al Pecho Agarre Amplio',
    subtitle: 'Lat Pulldown · Amplitud Dorsal en V',
    equipmentLabel: 'Polea Alta (Lat Pulldown)',
    equipmentCategory: 'cable',
    suggestedRepRange: '8-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Constructor principal de la amplitud de espalda (dorsales anchos) que define la forma en V de arriba hacia abajo.',
    executionSteps: [
      'Ajusta el rodillo sobre los muslos de forma cómoda y toma la barra un poco más abierta que el ancho de hombros (agarre pronado).',
      'Inclina el torso levemente hacia atrás (~15°), saca pecho y baja primero los hombros (depresión escapular).',
      'Tira llevando los codos hacia abajo y hacia tus costillas hasta que la barra toque la parte alta del pecho.',
      'Extiende arriba controlando la carga en 2-3 segundos hasta estirar por completo los dorsales sin encorvarte.',
    ],
    meniscusSafetyNote:
      'El soporte del muslo fija tus piernas sin carga axial en la rodilla; evita presionar bruscamente las puntas de los pies.',
    progressionTip:
      'Prioriza tirar con los codos y sentir el dorsal. Sube 1 placa cuando hagas 4×12 limpias sin balancearte.',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['rhomboids', 'traps_middle', 'biceps'],
    primaryMusclesLabel: 'Dorsal Ancho (Amplitud)',
    secondaryMusclesLabel: 'Romboides, Trapecio Medio, Bíceps',
    alternatives: [
      {
        id: 'G6-alt1',
        name: 'Jalón Unilateral en Polea Alta o Máquina de Jalón Convergente',
        equipmentLabel: 'Máquina Lat Pulldown de Discos / Polea Alta',
        whyItWorks:
          'Si la polea principal está ocupada, la máquina convergente de jalón o el jalón a una mano permiten estirar aún más cada dorsal.',
        executionSteps: [
          'Siéntate firme con los muslos sujetos bajo el rodillo y toma las asas independientes (o un agarre individual en polea alta).',
          'Inclina ligeramente el torso y lleva el codo hacia tu cadera describiendo un arco pegado al costado.',
          'Aprieta el dorsal 1 segundo abajo manteniendo el pecho alto.',
          'Controla la subida permitiendo que el hombro suba ligeramente para estirar el dorsal al máximo.',
        ],
        meniscusSafetyNote:
          'Totalmente sentado con rodillas quietas y sin impacto.',
      },
      {
        id: 'G6-alt2',
        name: 'Pullover con Mancuerna en Banco Plano',
        equipmentLabel: 'Banco Plano + 1 Mancuerna Pesada',
        whyItWorks:
          'Si todas las poleas altas están ocupadas, es el mejor ejercicio con mancuerna para aislar el estiramiento del dorsal ancho.',
        executionSteps: [
          'Recuéstate a lo largo del banco plano con pies apoyados de forma neutra y sujeta una mancuerna pesada con ambas manos por el disco interior.',
          'Sostén la mancuerna sobre el pecho con los codos ligeramente doblados (ángulo fijo).',
          'Baja lentamente la mancuerna en arco por detrás de tu cabeza hasta sentir un estiramiento profundo en los dorsales.',
          'Tira desde los dorsales y codos para regresar la mancuerna sobre el pecho (no te pases hacia el abdomen).',
        ],
        meniscusSafetyNote:
          'Recostado a lo largo del banco con pies planos sin empuje; protege 100% el menisco.',
      },
    ],
  },
  {
    id: 'G7',
    code: 'G7',
    name: 'Remo Sentado en Polea Baja',
    subtitle: 'Seated Cable Row · Agarre Neutro Estrecho',
    equipmentLabel: 'Polea Baja (Gironda)',
    equipmentCategory: 'cable',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 75,
    description:
      'Aporta grosor y densidad a la espalda media y dorsales bajos con tracción horizontal controlada.',
    executionSteps: [
      'Siéntate con las rodillas ligeramente flexionadas (~15-20°) y fijas en la plataforma; nunca las extiendas a tope ni empujes con ellas.',
      'Mantén el pecho alto y la columna neutra durante toda la serie (sin balancear el torso hacia atrás).',
      'Tira del agarre en V hacia el ombligo llevando los codos pegados al cuerpo y juntando las escápulas al final.',
      'Deja que los brazos se estiren hacia adelante en 2-3 segundos controlando el peso sin redondear la espalda baja.',
    ],
    meniscusSafetyNote:
      'Mantén una flexión cómoda y fija de rodilla durante toda la serie; no bloquees ni hagas fuerza de piernas al iniciar la serie.',
    progressionTip:
      'Haz una pausa de 1 segundo con las escápulas juntas en cada repetición antes de subir de placa.',
    primaryMuscles: ['lats', 'traps_middle', 'rhomboids'],
    secondaryMuscles: ['delt_posterior', 'biceps', 'forearms'],
    primaryMusclesLabel: 'Dorsal, Trapecio Medio, Romboides',
    secondaryMusclesLabel: 'Deltoides Posterior, Bíceps',
    alternatives: [
      {
        id: 'G7-alt1',
        name: 'Remo con Mancuernas Pecho Apoyado en Banco 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas',
        whyItWorks:
          'Reemplaza perfectamente la polea baja usando solo un banco y mancuernas, eliminando cualquier tensión lumbar o en rodillas.',
        executionSteps: [
          'Ajusta un banco a 30 grados y recuéstate boca abajo apoyando el pecho completo en el respaldo.',
          'Deja colgar los brazos con una mancuerna en cada mano (palmas enfrentadas) y los pies apoyados relajados atrás.',
          'Tira de las mancuernas hacia tus caderas (no hacia los hombros) juntando las escápulas arriba durante 1 segundo.',
          'Baja lentamente en 2-3 segundos hasta extender completamente los brazos.',
        ],
        meniscusSafetyNote:
          'El banco soporta todo tu peso corporal; las rodillas no cargan peso ni sufren torsión.',
      },
      {
        id: 'G7-alt2',
        name: 'Remo Unilateral con Mancuerna Sentado en Banco',
        equipmentLabel: 'Banco Plano + 1 Mancuerna',
        whyItWorks:
          'Alternativa rápida con una sola mancuerna y enfoque profundo en el dorsal bajo.',
        executionSteps: [
          'Siéntate en el borde de un banco con los pies estables, inclina el torso hacia adelante (~45°) y apoya el antebrazo libre sobre tu muslo.',
          'Con el brazo activo colgando, tira de la mancuerna hacia tu cadera manteniendo el codo cerca del costado.',
          'Aprieta el dorsal 1 segundo arriba sin rotar el torso.',
          'Baja controlado y repite todas las repeticiones antes de cambiar de brazo.',
        ],
        meniscusSafetyNote:
          'A diferencia del remo de pie apoyado en banco, hacerlo sentado evita apoyar la rodilla directamente sobre el banco.',
      },
    ],
  },
  {
    id: 'G8',
    code: 'G8',
    name: 'Remo en Máquina con Apoyo al Pecho',
    subtitle: 'Chest-Supported Row · Carga Máxima Segura',
    equipmentLabel: 'Máquina de Remo Sentado',
    equipmentCategory: 'machine',
    suggestedRepRange: '8-12 reps',
    recommendedRestSeconds: 90,
    description:
      'Al apoyar el pecho en la almohadilla, elimina el impulso lumbar y te permite cargar mucho más peso directamente en la espalda.',
    executionSteps: [
      'Ajusta el asiento y la distancia de la almohadilla para que alcances las asas con brazos extendidos y el pecho bien pegado.',
      'Usa agarre neutro (para más dorsal) o pronado abierto (para más espalda alta/romboides).',
      'Tira llevando los codos hacia atrás sin despegar el pecho del soporte y mantén 1 segundo de contracción.',
      'Controla el retorno en 2-3 segundos dejando que las escápulas se abran ligeramente al frente.',
    ],
    meniscusSafetyNote:
      'Excelente alternativa al remo con barra de pie: cero carga sobre columna lumbar y rodillas.',
    progressionTip:
      'Es uno de los mejores ejercicios para progresar peso rápido en gym; registra cada subida de placa o disco.',
    primaryMuscles: ['lats', 'rhomboids', 'traps_middle'],
    secondaryMuscles: ['delt_posterior', 'biceps', 'brachioradialis'],
    primaryMusclesLabel: 'Espalda Media y Dorsales',
    secondaryMusclesLabel: 'Deltoides Posterior, Bíceps',
    alternatives: [
      {
        id: 'G8-alt1',
        name: 'Remo en Banco Inclinado 30° con Mancuernas (Agarre Abierto)',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas',
        whyItWorks:
          'Replica el apoyo exacto del pecho sobre el banco para cargar pesado con total seguridad.',
        executionSteps: [
          'Recuéstate boca abajo en un banco a 30° con el pecho apoyado y toma dos mancuernas pesadas.',
          'Con los codos abiertos a ~45-60° del torso, tira llevando las mancuernas hacia las costillas altas.',
          'Junta con fuerza las escápulas arriba sosteniendo 1 segundo.',
          'Baja en 2-3 segundos controlando el estiramiento de la espalda media.',
        ],
        meniscusSafetyNote:
          'Todo el peso descansa en el banco inclinado; cero estrés en rodillas.',
      },
      {
        id: 'G8-alt2',
        name: 'Remo en Polea Alta/Media Sentado con Barra Ancha',
        equipmentLabel: 'Polea Media + Banco o Asiento',
        whyItWorks:
          'Permite trabajar densidad de espalda media y trapecio medio con tensión constante de polea.',
        executionSteps: [
          'Coloca una barra recta o cuerda en una polea a la altura del pecho y siéntate erguido frente a ella.',
          'Tira hacia la parte media del pecho abriendo los codos hacia atrás.',
          'Aprieta los omóplatos 1 segundo y controla el regreso hacia adelante.',
        ],
        meniscusSafetyNote:
          'Mantén las piernas relajadas y fijas en posición sentada.',
      },
    ],
  },
  {
    id: 'G9',
    code: 'G9',
    name: 'Pájaros en Máquina (Reverse Pec Deck)',
    subtitle: 'Deltoides Posterior y Postura 3D',
    equipmentLabel: 'Máquina Reverse Pec Deck',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 60,
    description:
      'Desarrolla la cabeza posterior del hombro para un efecto 3D completo y mejora la postura abriendo el pecho.',
    executionSteps: [
      'Siéntate mirando hacia el respaldo con el pecho apoyado y toma las empuñaduras con agarre neutro (palmas enfrentadas) o pronado.',
      'Mantén los hombros bajos y empuja los brazos hacia atrás en un arco amplio con los codos casi extendidos.',
      'Detente cuando tus brazos queden alineados con tu espalda (no hace falta llevarlos excesivamente atrás).',
      'Controla el regreso lento en 2-3 segundos sin dejar que las placas choquen.',
    ],
    meniscusSafetyNote:
      'Trabajo 100% sentado y guiado, sin torsión ni soporte de peso en tren inferior.',
    progressionTip:
      'No uses pesos excesivos que te hagan encoger los trapecios; sube solo cuando logres 15 reps fluidas.',
    primaryMuscles: ['delt_posterior', 'rhomboids'],
    secondaryMuscles: ['traps_middle'],
    primaryMusclesLabel: 'Deltoides Posterior',
    secondaryMusclesLabel: 'Romboides, Trapecio Medio',
    alternatives: [
      {
        id: 'G9-alt1',
        name: 'Pájaros con Mancuernas Pecho Apoyado en Banco 30°',
        equipmentLabel: 'Banco Inclinado 30° + Mancuernas Ligeras',
        whyItWorks:
          'Aísla el deltoides posterior sin balanceo lumbar y solo necesita dos mancuernas ligeras.',
        executionSteps: [
          'Recuéstate boca abajo en un banco a 30° con el pecho firme y dos mancuernas ligeras colgando.',
          'Con los codos ligeramente doblados, abre los brazos hacia afuera y ligeramente hacia atrás (como haciendo una "T").',
          'Aprieta la parte trasera del hombro 1 segundo arriba sin encoger el cuello.',
          'Baja lento en 2-3 segundos controlando el movimiento.',
        ],
        meniscusSafetyNote:
          'Posición apoyada sobre el banco: descarga completa de piernas y rodillas.',
      },
      {
        id: 'G9-alt2',
        name: 'Face Pull Sentado en Polea Alta con Cuerda',
        equipmentLabel: 'Polea Alta + Cuerda + Banco',
        whyItWorks:
          'Excelente para deltoides posterior, manguito rotador y postura atlética.',
        executionSteps: [
          'Siéntate en un banco frente a la polea alta ajustada a la altura de tu frente y toma la cuerda con pulgares hacia atrás.',
          'Tira de la cuerda hacia tu frente/orejas separando las manos y manteniendo los codos altos.',
          'Al final del recorrido rota ligeramente los antebrazos hacia atrás sosteniendo 1 segundo.',
          'Regresa controlado hasta extender los brazos al frente.',
        ],
        meniscusSafetyNote:
          'Sentado en banco frente a la polea en vez de de pie para mantener Menisco Cero.',
      },
    ],
  },
  {
    id: 'G10',
    code: 'G10',
    name: 'Curl de Bíceps en Máquina o Predicador',
    subtitle: 'Aislamiento Estricto de Bíceps',
    equipmentLabel: 'Máquina de Bíceps / Banco Scott',
    equipmentCategory: 'machine',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 60,
    description:
      'Bloquea el brazo sobre el soporte inclinado para eliminar el balanceo y cargar los bíceps con sobrecarga progresiva real.',
    executionSteps: [
      'Ajusta el asiento para que tus axilas descansen firmes en el borde superior de la almohadilla y la parte trasera del brazo quede apoyada.',
      'Flexiona los codos llevando las manos hacia los hombros sin despegar los codos del soporte.',
      'Aprieta el bíceps 1 segundo arriba manteniendo las muñecas rectas.',
      'Baja lento en 2-3 segundos hasta casi extender el brazo sin hiperextender el codo.',
    ],
    meniscusSafetyNote:
      'Totalmente sentado; evita pararte con barras pesadas que carguen innecesariamente las rodillas.',
    progressionTip:
      'Aumenta 2.5 kg o 1 placa cuando completes todas las series en el tope de 12 repeticiones.',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['brachioradialis', 'forearms'],
    primaryMusclesLabel: 'Bíceps Braquial',
    secondaryMusclesLabel: 'Braquiorradial, Antebrazos',
    alternatives: [
      {
        id: 'G10-alt1',
        name: 'Curl Inclinado Sentado con Mancuernas (Banco 45°)',
        equipmentLabel: 'Banco Inclinado 45° + Mancuernas',
        whyItWorks:
          'Estira la cabeza larga del bíceps al máximo para dar más pico y volumen al brazo.',
        executionSteps: [
          'Ajusta un banco a 45-60°, recuéstate con la espalda apoyada y deja caer los brazos hacia abajo detrás del torso.',
          'Mantén los codos fijos apuntando al suelo (no los adelantes al subir) y gira las palmas hacia arriba.',
          'Flexiona los brazos subiendo las mancuernas y aprieta fuerte arriba 1 segundo.',
          'Desciende controlado en 3 segundos hasta sentir el estiramiento completo del bíceps.',
        ],
        meniscusSafetyNote:
          '100% sentado y respaldado; cero estrés articular en rodillas.',
      },
      {
        id: 'G10-alt2',
        name: 'Curl Martillo Sentado con Mancuernas',
        equipmentLabel: 'Banco + Mancuernas',
        whyItWorks:
          'Aumenta el grosor del brazo trabajando el braquial y el antebrazo junto con el bíceps.',
        executionSteps: [
          'Siéntate erguido en un banco con las mancuernas a los costados y las palmas mirando hacia tu cuerpo (agarre neutro).',
          'Sube las mancuernas manteniendo los pulgares apuntando hacia arriba y los codos pegados al torso.',
          'Aprieta 1 segundo arriba y baja controlado en 2-3 segundos.',
        ],
        meniscusSafetyNote:
          'Ejecución sentada con piernas estables y sin carga.',
      },
    ],
  },
  {
    id: 'G11',
    code: 'G11',
    name: 'Extensión de Tríceps en Polea Alta',
    subtitle: 'Cuerda o Barra V · Sentado o Apoyado',
    equipmentLabel: 'Polea Alta',
    equipmentCategory: 'cable',
    suggestedRepRange: '10-15 reps',
    recommendedRestSeconds: 60,
    description:
      'Construye volumen en la parte trasera del brazo (que representa ~2/3 de su tamaño) con tensión constante de polea.',
    executionSteps: [
      'Coloca un banco vertical frente a la polea alta (o usa máquina de tríceps sentado) para mantener Menisco Cero.',
      'Pega los codos firmemente a los costados de tus costillas; los codos no deben moverse hacia adelante ni hacia atrás.',
      'Extiende los antebrazos hacia abajo abriendo ligeramente la cuerda al final y aprieta el tríceps 1 segundo.',
      'Sube controlado en 2 segundos hasta superar ligeramente los 90 grados sin despegar los codos.',
    ],
    meniscusSafetyNote:
      'Preferiblemente sentado en banco o en máquina de tríceps sentado para evitar fatiga estática en la rodilla.',
    progressionTip:
      'Mantén los codos completamente quietos; sube 1 placa cuando domines 15 repeticiones con contracción firme.',
    primaryMuscles: ['triceps'],
    secondaryMuscles: ['anconeus', 'forearms'],
    primaryMusclesLabel: 'Tríceps (Cabeza Lateral y Larga)',
    secondaryMusclesLabel: 'Ancóneo, Antebrazos',
    alternatives: [
      {
        id: 'G11-alt1',
        name: 'Press Francés con Mancuernas en Banco Plano',
        equipmentLabel: 'Banco Plano + Mancuernas',
        whyItWorks:
          'Ataca con mucha intensidad la cabeza larga del tríceps usando solo mancuernas si las poleas están llenas.',
        executionSteps: [
          'Recuéstate boca arriba en un banco plano con dos mancuernas arriba de los hombros y palmas enfrentadas.',
          'Inclina los brazos ligeramente hacia atrás (~15°) y mantén los codos fijos en esa posición.',
          'Dobla únicamente los codos bajando las mancuernas a los costados de tus sienes/orejas en 2-3 segundos.',
          'Extiende los codos empujando hacia arriba sin mover el brazo superior.',
        ],
        meniscusSafetyNote:
          'Recostado en banco con pies apoyados de forma neutra; cero carga en rodillas.',
      },
      {
        id: 'G11-alt2',
        name: 'Extensión de Tríceps Tras Nuca Sentado con 1 Mancuerna',
        equipmentLabel: 'Banco con Respaldo + 1 Mancuerna',
        whyItWorks:
          'Máximo estiramiento de la cabeza larga del tríceps en una posición muy cómoda y sentada.',
        executionSteps: [
          'Siéntate con la espalda apoyada y sostén una mancuerna sobre tu cabeza con ambas manos por el disco interior.',
          'Mantén los codos apuntando hacia arriba y relativamente cerrados cerca de la cabeza.',
          'Baja la mancuerna lentamente por detrás de la nuca hasta sentir un estiramiento completo del tríceps.',
          'Extiende hacia arriba apretando el tríceps sin arquear la espalda baja.',
        ],
        meniscusSafetyNote:
          'Sentado con respaldo firme; sin impacto ni carga en tren inferior.',
      },
    ],
  },
  {
    id: 'G12',
    code: 'G12',
    name: 'Crunch Abdominal en Máquina',
    subtitle: 'Abdomen con Carga Progresiva Sentado',
    equipmentLabel: 'Máquina de Abdomen',
    equipmentCategory: 'machine',
    suggestedRepRange: '12-15 reps',
    recommendedRestSeconds: 60,
    description:
      'A diferencia del suelo, la máquina te permite añadir carga progresiva al recto abdominal para un core más marcado y fuerte.',
    executionSteps: [
      'Siéntate con el eje de la máquina alineado con tu zona media y sujeta las asas o apoya el pecho en la almohadilla.',
      'Exhala todo el aire mientras flexionas la columna acercando las costillas hacia la pelvis (enróllate, no solo te inclines recto).',
      'Sostén la contracción abdominal 1 segundo abajo sin tirar con los brazos ni con las piernas.',
      'Regresa despacio en 2-3 segundos manteniendo tensión en el abdomen sin soltar las placas.',
    ],
    meniscusSafetyNote:
      'No enganches ni hagas palanca fuerte con los tobillos/rodillas; concentra toda la fuerza en curvar el abdomen.',
    progressionTip:
      'Prioriza la exhalación completa y la contracción abdominal de 1 segundo antes de añadir peso.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques'],
    primaryMusclesLabel: 'Recto Abdominal',
    secondaryMusclesLabel: 'Oblicuos',
    alternatives: [
      {
        id: 'G12-alt1',
        name: 'Crunch en Polea Alta Sentado en Banco',
        equipmentLabel: 'Polea Alta + Cuerda + Banco',
        whyItWorks:
          'Ofrece la misma sobrecarga progresiva que la máquina de abdomen sin tener que arrodillarte en el suelo.',
        executionSteps: [
          'Coloca un banco de espaldas a la polea alta y siéntate sosteniendo la cuerda a los lados de tu cabeza/hombros.',
          'Fija las manos junto a tus sienes (no tires con los brazos) y exhala mientras curvas el torso hacia tus muslos.',
          'Aprieta el abdomen 1 segundo abajo pensando en llevar el esternón hacia el ombligo.',
          'Sube controlado en 2-3 segundos resistiendo el peso del cable.',
        ],
        meniscusSafetyNote:
          'Al hacerlo sentado en banco (en lugar de arrodillado como el crunch tradicional en polea), eliminas por completo la presión sobre el menisco y la rótula.',
      },
      {
        id: 'G12-alt2',
        name: 'Dead Bug Controlado con Mancuerna (En Colchoneta)',
        equipmentLabel: 'Colchoneta + 1 Mancuerna Ligera',
        whyItWorks:
          'Trabaja el core profundo y recto abdominal sin flexionar bruscamente la rodilla ni cargar el cuello.',
        executionSteps: [
          'Acuéstate boca arriba en colchoneta pegando la zona lumbar al suelo y sostén una mancuerna ligera con brazos estirados arriba del pecho.',
          'Eleva las piernas con rodillas a 90° en el aire y mantén el abdomen tenso.',
          'Baja lentamente la mancuerna hacia atrás mientras estiras suavemente una pierna sin que la espalda baja se despegue del suelo.',
          'Regresa al centro exhalando y alterna de pierna con control lento.',
        ],
        meniscusSafetyNote:
          'Cero impacto y cero carga axial sobre las rodillas; si prefieres aún menos movimiento de pierna, mantén las rodillas fijas a 90° y mueve solo la mancuerna.',
      },
    ],
  },
  // ================= MORNING CARDIO + LIGHT CORE / POSTURE (M1..M6) =================
  {
    id: 'M1',
    code: 'M1',
    name: 'Movilidad de Hombros y Torso',
    subtitle: 'Previo a la Bici · 3 Minutos',
    equipmentLabel: 'Sin Equipo (Peso Corporal)',
    equipmentCategory: 'morning',
    suggestedRepRange: '30 seg c/mov.',
    recommendedRestSeconds: 15,
    description:
      'Lubrica hombros y espalda alta recién levantado antes de subirte a la bicicleta, sin generar fatiga.',
    executionSteps: [
      'Haz círculos amplios y lentos con ambos brazos hacia atrás durante 30 segundos.',
      'Sentado o de pie, gira suavemente el torso a izquierda y derecha abriendo el pecho (30 segundos).',
      'Antes de subir el ritmo en la bici, pedalea 2 minutos muy suave para entrar en calor.',
    ],
    meniscusSafetyNote:
      'Hazlo sentado o de pie sin giros bruscos de rodilla.',
    progressionTip:
      'Prioriza amplitud cómoda y respiración profunda, nunca velocidad.',
    primaryMuscles: ['delt_anterior', 'delt_posterior'],
    secondaryMuscles: ['traps_middle', 'chest_major'],
    primaryMusclesLabel: 'Hombros y Espalda Alta',
    secondaryMusclesLabel: 'Pecho, Trapecio Medio',
    alternatives: [
      {
        id: 'M1-alt1',
        name: 'Apertura Dinámica de Pecho',
        equipmentLabel: 'Sin Equipo',
        whyItWorks:
          'Despierta el torso y abre el pecho tras dormir.',
        executionSteps: [
          'Abre y cierra ambos brazos al frente a la altura del pecho de forma fluida durante 30-40 segundos.',
          'Junta suavemente los omóplatos al abrir sin encoger los hombros.',
        ],
        meniscusSafetyNote:
          'Puede hacerse sentado en un banco o en la misma bici antes de empezar.',
      },
      {
        id: 'M1-alt2',
        name: 'Estiramiento Suave de Espalda Alta',
        equipmentLabel: 'Sin Equipo',
        whyItWorks:
          'Relaja rigidez matutina entre los omóplatos.',
        executionSteps: [
          'Entrelaza las manos al frente y empuja las palmas hacia adelante redondeando suavemente la espalda alta 20-30 segundos.',
          'Luego lleva las manos atrás y abre el pecho otros 20 segundos.',
        ],
        meniscusSafetyNote:
          'Cero carga en piernas.',
      },
    ],
  },
  {
    id: 'M2',
    code: 'M2',
    name: 'Vacío Abdominal (Stomach Vacuum)',
    subtitle: 'Cintura Firme · Cero Fatiga para la Noche',
    equipmentLabel: 'Sin Equipo (Sentado o de Pie)',
    equipmentCategory: 'morning',
    suggestedRepRange: '15-20 seg',
    recommendedRestSeconds: 30,
    description:
      'Activa el transverso abdominal (la faja interna que afina la cintura) sin cansarte en absoluto para las pesas de la noche.',
    executionSteps: [
      'Sentado en un banco o de pie con manos en la cadera, inhala profundo por la nariz.',
      'Exhala todo el aire por la boca y mete el ombligo hacia adentro y ligeramente arriba (como pegándolo a la espalda).',
      'Sostén la contracción 15 a 20 segundos respirando cortito si hace falta y relaja despacio.',
    ],
    meniscusSafetyNote:
      'Se puede hacer 100% sentado justo al bajarte de la bicicleta.',
    progressionTip:
      'Sube gradualmente de 15 a 30 segundos por serie.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques'],
    primaryMusclesLabel: 'Abdomen Profundo (Transverso)',
    secondaryMusclesLabel: 'Oblicuos',
    alternatives: [
      {
        id: 'M2-alt1',
        name: 'Dead Bug Suave en Colchoneta',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Activa el abdomen profundo con baja fatiga si prefieres movimiento.',
        executionSteps: [
          'Acostado boca arriba con lumbar pegada al suelo y rodillas a 90°, extiende lentamente brazo y pierna contrarios.',
          'Haz 8-10 repeticiones suaves por lado exhalando al bajar.',
        ],
        meniscusSafetyNote:
          'Cero impacto y espalda apoyada.',
      },
      {
        id: 'M2-alt2',
        name: 'Plancha Corta Activadora (25-30s)',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Activa toda la faja abdominal en menos de 2 minutos.',
        executionSteps: [
          'Apoya antebrazos bajo los hombros, alinea el cuerpo y sostén 25-30 segundos sin llegar al agotamiento.',
        ],
        meniscusSafetyNote:
          'Aprieta glúteos y abdomen manteniendo piernas extendidas sin doblar rodillas.',
      },
    ],
  },
  {
    id: 'M3',
    code: 'M3',
    name: 'Plancha Frontal Controlada',
    subtitle: 'Core Estable · Sin Cansar Brazos',
    equipmentLabel: 'Colchoneta',
    equipmentCategory: 'morning',
    suggestedRepRange: '35-45 seg',
    recommendedRestSeconds: 45,
    description:
      'Fortalece el abdomen completo y estabiliza el tronco en los días sin pesas nocturnas.',
    executionSteps: [
      'Apoya los antebrazos en la colchoneta con los codos justo debajo de los hombros.',
      'Alinea cabeza, espalda y talones apretando abdomen y glúteos.',
      'Mantén respiración fluida durante 35-45 segundos y detente si la cadera empieza a bajar.',
    ],
    meniscusSafetyNote:
      'Mantén las piernas firmes sin sobrecargar las rodillas; también puedes hacerla inclinada en un banco.',
    progressionTip:
      'Cuando aguantes 45 segundos cómodos, sube a 60 segundos.',
    primaryMuscles: ['abs_rectus', 'obliques'],
    secondaryMuscles: ['serratus'],
    primaryMusclesLabel: 'Recto Abdominal, Oblicuos',
    secondaryMusclesLabel: 'Serrato',
    alternatives: [
      {
        id: 'M3-alt1',
        name: 'Dead Bug Controlado',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Mismo estímulo abdominal sin apoyar peso en hombros ni codos.',
        executionSteps: [
          'Acostado boca arriba con lumbar pegada, baja lento brazo y pierna contrarios exhalando.',
          'Alterna 10-12 veces por lado.',
        ],
        meniscusSafetyNote:
          'Espalda apoyada y cero impacto.',
      },
      {
        id: 'M3-alt2',
        name: 'Plancha Inclinada en Banco',
        equipmentLabel: 'Banco Plano',
        whyItWorks:
          'Versión aún más ligera para mantener frescura muscular.',
        executionSteps: [
          'Apoya los antebrazos en el borde de un banco firme y sostén 45 segundos en línea recta.',
        ],
        meniscusSafetyNote:
          'Menor carga sobre piernas y zona lumbar.',
      },
    ],
  },
  {
    id: 'M4',
    code: 'M4',
    name: 'Press Pallof Ligero en Polea',
    subtitle: 'Cintura Firme · Anti-Rotación',
    equipmentLabel: 'Polea Media + Agarre Individual',
    equipmentCategory: 'morning',
    suggestedRepRange: '12 reps c/lado',
    recommendedRestSeconds: 45,
    description:
      'Aprovecha la polea del gym para trabajar oblicuos y cintura sin fatigar pecho ni espalda.',
    executionSteps: [
      'Pon la polea a la altura del pecho con peso ligero y colócate de lado sujetando el agarre al centro del pecho.',
      'Estira los brazos hacia el frente resistiendo el tirón lateral durante 2 segundos.',
      'Regresa al pecho controlado, completa 12 reps y cambia de lado.',
    ],
    meniscusSafetyNote:
      'Puedes hacerlo sentado en un banco junto a la polea para cero carga en piernas.',
    progressionTip:
      'Mantén peso moderado; el enfoque es control y estabilidad, no fatiga.',
    primaryMuscles: ['obliques', 'abs_rectus'],
    secondaryMuscles: ['serratus'],
    primaryMusclesLabel: 'Oblicuos, Abdomen Profundo',
    secondaryMusclesLabel: 'Serrato',
    alternatives: [
      {
        id: 'M4-alt1',
        name: 'Vacío Abdominal Sentado',
        equipmentLabel: 'Banco o Sin Equipo',
        whyItWorks:
          'Alternativa rápida si las poleas están ocupadas.',
        executionSteps: [
          'Exhala todo el aire, mete el ombligo adentro y sostén 20 segundos.',
        ],
        meniscusSafetyNote:
          '100% sentado.',
      },
      {
        id: 'M4-alt2',
        name: 'Dead Bug Lento',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Core profundo completo en colchoneta.',
        executionSteps: [
          'Acostado boca arriba, alterna brazo y pierna contrarios manteniendo la zona lumbar fija.',
        ],
        meniscusSafetyNote:
          'Cero impacto articular.',
      },
    ],
  },
  {
    id: 'M5',
    code: 'M5',
    name: 'Colgado Pasivo en Barra (Dead Hang)',
    subtitle: 'Descompresión de Espalda y Agarre',
    equipmentLabel: 'Barra de Dominadas',
    equipmentCategory: 'morning',
    suggestedRepRange: '20-30 seg',
    recommendedRestSeconds: 45,
    description:
      'Descomprime la columna, estira dorsales y hombros y fortalece el agarre en menos de 2 minutos.',
    executionSteps: [
      'Toma la barra al ancho de los hombros (subiendo desde un escalón o banco, sin saltar).',
      'Deja colgar tu peso relajando la espalda baja mientras respiras profundo 20-30 segundos.',
      'Baja apoyando los pies en el escalón/banco suavemente (nunca te dejes caer de golpe).',
    ],
    meniscusSafetyNote:
      'Usa siempre el escalón para subir y bajar; evita saltar al soltarte.',
    progressionTip:
      'Aumenta poco a poco hasta llegar a 45 segundos cómodos.',
    primaryMuscles: ['lats', 'forearms'],
    secondaryMuscles: ['traps_middle', 'serratus'],
    primaryMusclesLabel: 'Dorsales (Estiramiento), Antebrazos',
    secondaryMusclesLabel: 'Espalda Media, Serrato',
    alternatives: [
      {
        id: 'M5-alt1',
        name: 'Estiramiento Dorsal en Polea Alta (Sentado)',
        equipmentLabel: 'Polea Alta',
        whyItWorks:
          'Descomprime y estira dorsales sin colgarte del todo si la barra está ocupada.',
        executionSteps: [
          'Siéntate en la máquina de jalón con un peso moderado, toma la barra y deja que estire tus brazos y espalda hacia arriba 20-30 segundos.',
        ],
        meniscusSafetyNote:
          '100% sentado.',
      },
      {
        id: 'M5-alt2',
        name: 'Estiramiento de Pecho y Hombro en Columna',
        equipmentLabel: 'Marco o Columna de Polea',
        whyItWorks:
          'Abre el pecho y relaja hombros al terminar la bici.',
        executionSteps: [
          'Apoya el antebrazo en una columna a la altura del hombro y gira suavemente el torso hacia el lado contrario 30 segundos por lado.',
        ],
        meniscusSafetyNote:
          'Postura estable sin flexión de rodilla.',
      },
    ],
  },
  {
    id: 'M6',
    code: 'M6',
    name: 'Face Pull Muy Ligero + Estiramiento de Pecho',
    subtitle: 'Postura y Salud de Hombros (Cero Fatiga)',
    equipmentLabel: 'Polea Alta + Cuerda',
    equipmentCategory: 'morning',
    suggestedRepRange: '15 reps + 30s est.',
    recommendedRestSeconds: 45,
    description:
      'Bombeo suave para hombros traseros y apertura de pecho; mejora tu postura y prepara los hombros para las sesiones de pesas.',
    executionSteps: [
      'Con un peso muy ligero en la polea alta, tira de la cuerda hacia tu frente separando las manos y apretando atrás 1 segundo (15 reps fluidas).',
      'Al terminar las 2 series, apoya un antebrazo en la columna de la polea y estira suavemente el pecho 30 segundos por cada lado.',
    ],
    meniscusSafetyNote:
      'Puedes hacer el Face Pull sentado en un banco frente a la polea.',
    progressionTip:
      'No busques subir peso aquí: la clave es que sea ligero, fluido y te deje los hombros sueltos.',
    primaryMuscles: ['delt_posterior', 'rhomboids'],
    secondaryMuscles: ['traps_middle', 'chest_major'],
    primaryMusclesLabel: 'Deltoides Posterior, Romboides',
    secondaryMusclesLabel: 'Trapecio Medio, Pecho (Estiramiento)',
    alternatives: [
      {
        id: 'M6-alt1',
        name: 'Band Pull-Apart (Banda Elástica)',
        equipmentLabel: 'Banda Elástica Ligera',
        whyItWorks:
          'Mismo trabajo suave de postura si las poleas están ocupadas.',
        executionSteps: [
          'Sostén una banda al frente y abre los brazos hacia los lados juntando los omóplatos 15 veces.',
        ],
        meniscusSafetyNote:
          'Se puede hacer sentado en un banco.',
      },
      {
        id: 'M6-alt2',
        name: 'Estiramiento de Pecho en Columna (Solo Estiramiento)',
        equipmentLabel: 'Columna o Pared',
        whyItWorks:
          'Ideal para los días en que entrenas pesas en la noche y solo quieres soltar el pecho en 2 minutos.',
        executionSteps: [
          'Apoya el antebrazo contra una columna a la altura del hombro y gira suavemente el torso 30 segundos por lado.',
        ],
        meniscusSafetyNote:
          'Cero esfuerzo en piernas.',
      },
    ],
  },
  {
    id: 'M7',
    code: 'M7',
    name: 'Elevación de Rodillas Colgado',
    subtitle: 'Abdomen Inferior y Fuerza de Agarre (Día Libre)',
    equipmentLabel: 'Barra de Dominadas',
    equipmentCategory: 'morning',
    suggestedRepRange: '10-12 reps',
    recommendedRestSeconds: 60,
    description:
      'Excelente trabajo para el abdomen inferior y la zona media en los días sin pesas nocturnas, aprovechando la barra para descomprimir la espalda.',
    executionSteps: [
      'Sube desde un escalón y tómate de la barra al ancho de los hombros con el torso quieto.',
      'Exhala mientras subes las rodillas hacia el pecho enroscando ligeramente la pelvis arriba (no solo subas las piernas).',
      'Sostén 1 segundo apretando el abdomen y baja despacio en 2-3 segundos sin balancearte.',
      'Al terminar, apoya los pies suavemente en el escalón sin saltar.',
    ],
    meniscusSafetyNote:
      'Usa siempre el escalón para subir y bajar; evita caer de golpe al soltarte de la barra.',
    progressionTip:
      'Domina 3×12 sin balanceo antes de intentar subir con las piernas más extendidas.',
    primaryMuscles: ['abs_rectus'],
    secondaryMuscles: ['obliques', 'forearms'],
    primaryMusclesLabel: 'Abdomen Inferior / Recto',
    secondaryMusclesLabel: 'Oblicuos, Antebrazos',
    alternatives: [
      {
        id: 'M7-alt1',
        name: 'Elevación de Rodillas en Silla Romana (Espalda Apoyada)',
        equipmentLabel: 'Estación de Fondos / Silla Romana',
        whyItWorks:
          'Mismo foco en abdomen bajo sin cansar las manos ni el agarre.',
        executionSteps: [
          'Apoya antebrazos y espalda firme contra el respaldo.',
          'Sube las rodillas al pecho exhalando y baja en 2-3 segundos controlados.',
        ],
        meniscusSafetyNote:
          'Baja apoyando los pies en los escalones laterales con calma.',
      },
      {
        id: 'M7-alt2',
        name: 'Dead Bug Controlado en Colchoneta',
        equipmentLabel: 'Colchoneta',
        whyItWorks:
          'Alternativa sin barra si las estaciones están ocupadas.',
        executionSteps: [
          'Acostado boca arriba con lumbar pegada al suelo, extiende lento brazo y pierna contrarios exhalando.',
        ],
        meniscusSafetyNote:
          'Cero impacto articular.',
      },
    ],
  },
];

export function getGymExerciseById(
  exerciseId: GymExerciseId
): GymExerciseDefinition {
  const found = GYM_EXERCISES_CATALOG.find((item) => item.id === exerciseId);
  return found ?? GYM_EXERCISES_CATALOG[0];
}
