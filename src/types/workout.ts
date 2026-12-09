// Core TypeScript definitions for the V-Taper 5K application
// All identifiers and comments are in English; UI strings stored in data models are in Spanish.

export type ExerciseId =
  | 'E1'
  | 'E2'
  | 'E3'
  | 'E4'
  | 'E5'
  | 'E6'
  | 'E7'
  | 'E8'
  | 'E9'
  | 'E10';

export type MuscleGroupId =
  | 'chest_major'
  | 'chest_inner_upper'
  | 'delt_anterior'
  | 'delt_lateral'
  | 'delt_posterior'
  | 'traps_upper'
  | 'traps_middle'
  | 'rhomboids'
  | 'lats'
  | 'serratus'
  | 'biceps'
  | 'brachioradialis'
  | 'forearms'
  | 'triceps'
  | 'anconeus'
  | 'abs_rectus'
  | 'obliques';

export type PostureType =
  | 'floor_supine'
  | 'seated_upright'
  | 'seated_hinged'
  | 'floor_legs_chair';

export interface ExerciseDefinition {
  id: ExerciseId;
  code: string;
  name: string;
  subtitle: string;
  postureLabel: string;
  postureType: PostureType;
  dumbbellLoadLabel: string;
  description: string;
  executionSteps: string[];
  meniscusSafetyNote: string;
  tempoNote: string;
  primaryMuscles: MuscleGroupId[];
  secondaryMuscles: MuscleGroupId[];
  primaryMusclesLabel: string;
  secondaryMusclesLabel: string;
}

export type WorkoutPhase =
  | 'idle'
  | 'prepare'
  | 'concentric'
  | 'eccentric'
  | 'rest'
  | 'completed';

export interface DayPrescriptionItem {
  exerciseId: ExerciseId;
  sets: number;
  reps: number;
  restSeconds: number;
}

export interface DayRoutine {
  dayIndex: number; // 0 = Monday (Lunes) ... 6 = Sunday (Domingo)
  dayId: string;
  dayName: string;
  focusTitle: string;
  subtitle: string;
  isRestDay: boolean;
  isCircuit?: boolean;
  circuitRounds?: number;
  estimatedMinutes: string;
  exercises: DayPrescriptionItem[];
  recoveryTips?: string[];
}

export type TrainingMode = 'home' | 'gym' | 'her_gym';

export type HerMuscleGroupId =
  | 'glutes_max'
  | 'glutes_med'
  | 'hamstrings'
  | 'quads'
  | 'abs_rectus'
  | 'obliques'
  | 'lats'
  | 'rhomboids'
  | 'traps_middle'
  | 'delt_posterior'
  | 'erector_spinae'
  | 'biceps';

export type HerExerciseId =
  | 'W1'
  | 'W2'
  | 'W3'
  | 'W4'
  | 'W5'
  | 'W6'
  | 'W7'
  | 'W8'
  | 'W9'
  | 'W10'
  | 'W11'
  | 'W12'
  | 'W13'
  | 'W14';

export type HerEquipmentCategory = 'machine' | 'cable' | 'dumbbell' | 'bodyweight';

export type HerSessionId =
  | 'her_glute_abs'
  | 'her_posture_core'
  | 'her_glute_full';

export interface HerExerciseAlternative {
  id: string;
  name: string;
  equipmentLabel: string;
  whyItWorks: string;
  executionSteps: string[];
  spineSafetyNote: string;
}

export interface HerExerciseDefinition {
  id: HerExerciseId;
  code: string;
  name: string;
  subtitle: string;
  equipmentLabel: string;
  equipmentCategory: HerEquipmentCategory;
  suggestedRepRange: string;
  recommendedRestSeconds: number;
  description: string;
  executionSteps: string[];
  spineSafetyNote: string;
  progressionTip: string;
  primaryMuscles: HerMuscleGroupId[];
  secondaryMuscles: HerMuscleGroupId[];
  primaryMusclesLabel: string;
  secondaryMusclesLabel: string;
  alternatives: HerExerciseAlternative[];
}

export interface HerPrescriptionItem {
  exerciseId: HerExerciseId;
  sets: number;
  targetRepsLabel: string;
  restSeconds: number;
}

export interface HerSessionTemplate {
  id: HerSessionId;
  sessionNumber: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  estimatedWeightsMinutes: string;
  cardioFinisherLabel: string;
  cardioTitle: string;
  cardioGuidance: string[];
  exercises: HerPrescriptionItem[];
}

export type WeightUnit = 'kg' | 'lb';

export type GymExerciseId =
  | 'G1'
  | 'G2'
  | 'G3'
  | 'G4'
  | 'G5'
  | 'G6'
  | 'G7'
  | 'G8'
  | 'G9'
  | 'G10'
  | 'G11'
  | 'G12'
  | 'M1'
  | 'M2'
  | 'M3'
  | 'M4'
  | 'M5'
  | 'M6'
  | 'M7';

export type GymEquipmentCategory = 'machine' | 'cable' | 'bench' | 'morning';

export type GymSessionId =
  | 'gym_push'
  | 'gym_pull'
  | 'gym_vtaper_full'
  | 'gym_morning_light'
  | 'gym_morning_full';

export interface GymExerciseAlternative {
  id: string;
  name: string;
  equipmentLabel: string;
  whyItWorks: string;
  executionSteps: string[];
  meniscusSafetyNote: string;
}

export interface GymExerciseDefinition {
  id: GymExerciseId;
  code: string;
  name: string;
  subtitle: string;
  equipmentLabel: string;
  equipmentCategory: GymEquipmentCategory;
  suggestedRepRange: string;
  recommendedRestSeconds: number;
  description: string;
  executionSteps: string[];
  meniscusSafetyNote: string;
  progressionTip: string;
  primaryMuscles: MuscleGroupId[];
  secondaryMuscles: MuscleGroupId[];
  primaryMusclesLabel: string;
  secondaryMusclesLabel: string;
  alternatives: GymExerciseAlternative[];
}

export interface GymPrescriptionItem {
  exerciseId: GymExerciseId;
  sets: number;
  targetRepsLabel: string;
  defaultReps: number;
  restSeconds: number;
  timingLabel?: 'Antes de la bici' | 'Después de la bici';
}

export interface GymSessionTemplate {
  id: GymSessionId;
  sessionNumber: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  sessionKind?: 'weights' | 'morning';
  estimatedWeightsMinutes: string;
  cardioFinisherMinutes: number;
  cardioTitle: string;
  cardioGuidance: string[];
  exercises: GymPrescriptionItem[];
}

export interface GymSetLog {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface GymExerciseLog {
  exerciseId: GymExerciseId;
  sets: GymSetLog[];
}

export interface GymWorkoutLogRecord {
  id: string;
  dateIso: string; // YYYY-MM-DD
  timestamp: string;
  sessionId: GymSessionId;
  sessionTitle: string;
  weightUnit: WeightUnit;
  exercises: GymExerciseLog[];
  cardioCompleted: boolean;
  cardioMinutes: number;
  cardioNotes?: string;
  durationSeconds: number;
}

export interface CompletedSessionRecord {
  id: string;
  dateIso: string; // YYYY-MM-DD
  timestamp: string;
  dayId: string;
  dayName: string;
  focusTitle: string;
  totalSetsCompleted: number;
  totalRepsCompleted: number;
  durationSeconds: number;
  mode?: TrainingMode;
  cardioMinutes?: number;
  totalVolume?: number;
  weightUnit?: WeightUnit;
}

export interface BodyMeasurementRecord {
  id: string;
  dateIso: string; // YYYY-MM-DD
  weightKg: number;
  waistCm: number;
  chestBackCm: number;
  armCm: number;
}

export interface PersistedAppData {
  completedSessions: CompletedSessionRecord[];
  measurements: BodyMeasurementRecord[];
  gymWorkoutLogs?: GymWorkoutLogRecord[];
  preferredWeightUnit?: WeightUnit;
}

export interface VolatilePhotoItem {
  fileName: string;
  dateLabel: string;
  sortKey: string;
  objectUrl: string;
  sizeBytes: number;
}

export type AppTabId = 'dashboard' | 'workout' | 'catalog';

// Ambient Web API type extensions for File System Access API on macOS Chromium browsers
export interface LocalFileSystemWritableFileStream extends WritableStream {
  write: (data: Blob | BufferSource | string) => Promise<void>;
  close: () => Promise<void>;
}

export interface LocalFileSystemFileHandle {
  kind: 'file';
  name: string;
  getFile: () => Promise<File>;
  createWritable: () => Promise<LocalFileSystemWritableFileStream>;
}

export interface LocalFileSystemDirectoryHandle {
  kind: 'directory';
  name: string;
  values: () => AsyncIterableIterator<LocalFileSystemFileHandle | LocalFileSystemDirectoryHandle>;
  getFileHandle: (
    name: string,
    options?: { create?: boolean }
  ) => Promise<LocalFileSystemFileHandle>;
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
    showDirectoryPicker?: (options?: {
      id?: string;
      mode?: 'read' | 'readwrite';
    }) => Promise<LocalFileSystemDirectoryHandle>;
  }
}
