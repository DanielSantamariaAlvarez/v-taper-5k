import React, { useEffect, useState } from 'react';
import {
  Bike,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Repeat,
  RotateCcw,
  ShieldCheck,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { GymExerciseId, GymSessionId } from '../../types/workout';
import {
  calculateGymSessionTotalSets,
  getGymSessionById,
  GYM_MORNING_SESSIONS,
  GYM_WEIGHT_SESSIONS,
} from '../../data/gymPlan';
import { getGymExerciseById } from '../../data/gymCatalog';
import {
  GymVisualGuide,
  VisualDisplayMode,
} from '../gym/GymVisualGuide';

export interface GymDashboardViewProps {
  selectedSessionId: GymSessionId;
  visualMode: VisualDisplayMode;
  onChangeVisualMode: (mode: VisualDisplayMode) => void;
  onSelectSessionId: (sessionId: GymSessionId) => void;
  onInspectGymExercise: (exerciseId: GymExerciseId) => void;
}

const CHECKLIST_STORAGE_KEY = 'vtaper_gym_session_checks_v1';

function loadCheckedExercises(): Record<string, string[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as {
      dateIso?: string;
      bySession?: Record<string, string[]>;
    };
    const todayIso = new Date().toISOString().split('T')[0];
    // Auto-reset checklist on a new day
    if (parsed.dateIso !== todayIso || !parsed.bySession) {
      return {};
    }
    return parsed.bySession;
  } catch {
    return {};
  }
}

function saveCheckedExercises(bySession: Record<string, string[]>): void {
  if (typeof window === 'undefined') return;
  try {
    const todayIso = new Date().toISOString().split('T')[0];
    window.localStorage.setItem(
      CHECKLIST_STORAGE_KEY,
      JSON.stringify({ dateIso: todayIso, bySession })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function GymDashboardView({
  selectedSessionId,
  visualMode,
  onChangeVisualMode,
  onSelectSessionId,
  onInspectGymExercise,
}: GymDashboardViewProps): React.ReactElement {
  const activeSession = getGymSessionById(selectedSessionId);
  const isMorningSession = activeSession.sessionKind === 'morning';
  const activeSessionSets = calculateGymSessionTotalSets(activeSession);

  // Per-session checked exercise keys (persisted for today only, resets daily or via button)
  const [checkedBySession, setCheckedBySession] = useState<
    Record<string, string[]>
  >(() => loadCheckedExercises());

  // Per-exercise active option ('primary' or alternative id)
  const [selectedVariantByExercise, setSelectedVariantByExercise] = useState<
    Partial<Record<GymExerciseId, string>>
  >({});

  // Per-exercise expanded step-by-step guide
  const [expandedGuideByExercise, setExpandedGuideByExercise] = useState<
    Partial<Record<GymExerciseId, boolean>>
  >({});

  useEffect(() => {
    saveCheckedExercises(checkedBySession);
  }, [checkedBySession]);

  const checkedList = checkedBySession[selectedSessionId] ?? [];
  const totalItems = activeSession.exercises.length + 1; // exercises + bike block
  const completedCount = checkedList.length;
  const progressPct = Math.round((completedCount / totalItems) * 100);

  // Find the first uncompleted exercise index to highlight it clearly as "SIGUIENTE"
  const nextExerciseIndex = activeSession.exercises.findIndex(
    (item) => !checkedList.includes(item.exerciseId)
  );
  const isBikeDone = checkedList.includes('cardio_bike');

  const toggleItemDone = (itemKey: string) => {
    setCheckedBySession((prev) => {
      const current = prev[selectedSessionId] ?? [];
      const exists = current.includes(itemKey);
      const next = exists
        ? current.filter((k) => k !== itemKey)
        : [...current, itemKey];
      return { ...prev, [selectedSessionId]: next };
    });
    // Auto-collapse guide when marking an exercise as done
    if (!checkedList.includes(itemKey) && itemKey !== 'cardio_bike') {
      setExpandedGuideByExercise((prev) => ({
        ...prev,
        [itemKey as GymExerciseId]: false,
      }));
    }
  };

  const resetSessionChecklist = () => {
    setCheckedBySession((prev) => ({
      ...prev,
      [selectedSessionId]: [],
    }));
  };

  const handleSelectVariant = (
    exerciseId: GymExerciseId,
    variantId: string
  ) => {
    setSelectedVariantByExercise((prev) => ({
      ...prev,
      [exerciseId]: variantId,
    }));
    if (variantId !== 'primary') {
      setExpandedGuideByExercise((prev) => ({
        ...prev,
        [exerciseId]: true,
      }));
    }
  };

  const toggleGuide = (exerciseId: GymExerciseId) => {
    setExpandedGuideByExercise((prev) => ({
      ...prev,
      [exerciseId]: !prev[exerciseId],
    }));
  };

  const handleSwitchBlock = (kind: 'weights' | 'morning') => {
    if (kind === 'weights' && isMorningSession) {
      onSelectSessionId('gym_push');
    } else if (kind === 'morning' && !isMorningSession) {
      onSelectSessionId('gym_morning_full');
    }
  };

  return (
    <div className="flex flex-col gap-5 sm:gap-7">
      {/* Top Block Switcher: Pesas (Noche) vs Mañana (Bici) */}
      <section className="flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Tipo de rutina de gimnasio"
            className="grid grid-cols-2 sm:inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1 w-full sm:w-auto gap-1 sm:gap-0"
          >
            <button
              type="button"
              onClick={() => handleSwitchBlock('weights')}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                !isMorningSession
                  ? 'bg-sky-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Pesas (3)</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchBlock('morning')}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                isMorningSession
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-amber-300'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Mañana · Bici (2)</span>
            </button>
          </div>

          <span className="text-xs text-slate-400">
            Marca cada ejercicio al terminar para saber siempre en cuál vas.
          </span>
        </div>

        {/* Compact Session Picker for the Active Block */}
        {!isMorningSession ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
            {GYM_WEIGHT_SESSIONS.map((session) => {
              const isSelected = session.id === selectedSessionId;
              const totalSets = calculateGymSessionTotalSets(session);
              const doneHere = (checkedBySession[session.id] ?? []).length;

              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onSelectSessionId(session.id)}
                  className={`text-left rounded-2xl p-3.5 sm:p-4 border transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-sky-500/12 border-sky-400/80 shadow-lg shadow-sky-950/40'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono ${
                        isSelected
                          ? 'bg-sky-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {session.shortLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {doneHere > 0
                        ? `${doneHere}/${session.exercises.length + 1} hechos`
                        : `${totalSets} series · ${session.estimatedWeightsMinutes}`}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-100">
                    {session.title}
                  </h3>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3.5">
            {GYM_MORNING_SESSIONS.map((session) => {
              const isSelected = session.id === selectedSessionId;
              const doneHere = (checkedBySession[session.id] ?? []).length;

              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onSelectSessionId(session.id)}
                  className={`text-left rounded-2xl p-3.5 sm:p-4 border transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-amber-500/12 border-amber-400/80 shadow-lg shadow-amber-950/30'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-amber-300'
                      }`}
                    >
                      {session.shortLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {doneHere > 0
                        ? `${doneHere}/${session.exercises.length + 1} hechos`
                        : `20-30 min bici + ${session.estimatedWeightsMinutes}`}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-100">
                      {session.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                      {session.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Active Session Container with Visual Progress Bar */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-5">
        {/* Session Header + Live Progress Tracker */}
        <div className="flex flex-col gap-3.5 pb-4 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono border ${
                    isMorningSession
                      ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                      : 'bg-sky-500/15 border-sky-500/30 text-sky-300'
                  }`}
                >
                  {activeSession.shortLabel}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono">
                  {activeSession.exercises.length} ejercicios ·{' '}
                  {activeSessionSets} series
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-100">
                {activeSession.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {activeSession.subtitle}
              </p>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetSessionChecklist}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-400 hover:text-slate-200 self-start shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300">
                {completedCount === totalItems
                  ? 'Sesión completada'
                  : `Progreso de hoy: ${completedCount} de ${totalItems} bloques`}
              </span>
              <span className="font-mono font-bold text-emerald-400">
                {progressPct}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Exercise Cards */}
        <div className="flex flex-col gap-3.5">
          {activeSession.exercises.map((item, index) => {
            const exercise = getGymExerciseById(item.exerciseId);
            const isDone = checkedList.includes(item.exerciseId);
            const isCurrentNext = !isDone && index === nextExerciseIndex;

            const activeVariantId =
              selectedVariantByExercise[item.exerciseId] ?? 'primary';
            const activeAlt =
              activeVariantId === 'primary'
                ? null
                : exercise.alternatives.find((a) => a.id === activeVariantId) ??
                  null;
            const isGuideOpen = Boolean(
              expandedGuideByExercise[item.exerciseId]
            );

            const displayName = activeAlt ? activeAlt.name : exercise.name;
            const displayEquipment = activeAlt
              ? activeAlt.equipmentLabel
              : exercise.equipmentLabel;
            const displaySteps = activeAlt
              ? activeAlt.executionSteps
              : exercise.executionSteps;
            const displayMeniscus = activeAlt
              ? activeAlt.meniscusSafetyNote
              : exercise.meniscusSafetyNote;

            return (
              <div
                key={item.exerciseId}
                className={`rounded-xl p-4 sm:p-5 border transition-all flex flex-col gap-3.5 ${
                  isDone
                    ? 'bg-emerald-950/15 border-emerald-500/35 opacity-75'
                    : isCurrentNext
                      ? isMorningSession
                        ? 'bg-slate-950/90 border-amber-400/80 ring-1 ring-amber-400/30 shadow-lg shadow-amber-950/25'
                        : 'bg-slate-950/90 border-sky-400/80 ring-1 ring-sky-400/30 shadow-lg shadow-sky-950/30'
                      : 'bg-slate-950/65 border-slate-800'
                }`}
              >
                {/* Top Summary Row with Clear "Hecho" Button */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-black flex items-center justify-center shrink-0 mt-0.5 border ${
                        isDone
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : isCurrentNext
                            ? isMorningSession
                              ? 'bg-amber-400 border-amber-300 text-slate-950'
                              : 'bg-sky-500 border-sky-400 text-slate-950'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : index + 1}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {isCurrentNext && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-black uppercase tracking-wider ${
                              isMorningSession
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-sky-500 text-slate-950'
                            }`}
                          >
                            Siguiente
                          </span>
                        )}
                        {item.timingLabel && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                              item.timingLabel === 'Antes de la bici'
                                ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                            }`}
                          >
                            {item.timingLabel}
                          </span>
                        )}
                        {activeAlt && !isDone && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                            Alternativa
                          </span>
                        )}
                      </div>

                      <h4
                        className={`text-base sm:text-lg font-extrabold mt-1 ${
                          isDone
                            ? 'text-slate-400 line-through decoration-emerald-500/70'
                            : 'text-slate-100'
                        }`}
                      >
                        {displayName}
                      </h4>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1 text-slate-300 font-semibold">
                          <Dumbbell className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          {displayEquipment}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="font-mono font-bold text-slate-200">
                          {item.sets} × {item.targetRepsLabel}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="font-mono text-slate-400">
                          {item.restSeconds}s desc.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Done / Pending Toggle Button */}
                  <button
                    type="button"
                    onClick={() => toggleItemDone(item.exerciseId)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 border ${
                      isDone
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/25'
                        : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-400 hover:text-emerald-300'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{isDone ? 'Hecho' : 'Listo'}</span>
                  </button>
                </div>

                {/* Hide options/steps noise once marked Done (still expandable if user unchecks) */}
                {!isDone && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-800/80">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-400 inline-flex items-center gap-1 mr-1">
                          <Repeat className="w-3 h-3 text-sky-400" />
                          Opción:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectVariant(item.exerciseId, 'primary')
                          }
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                            activeVariantId === 'primary'
                              ? 'bg-sky-500 text-slate-950'
                              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          Principal ({exercise.equipmentLabel})
                        </button>
                        {exercise.alternatives.map((alt, altIdx) => (
                          <button
                            key={alt.id}
                            type="button"
                            onClick={() =>
                              handleSelectVariant(item.exerciseId, alt.id)
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                              activeVariantId === alt.id
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            Alt {altIdx + 1}: {alt.equipmentLabel}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleGuide(item.exerciseId)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-sky-300 transition-colors"
                        >
                          <span>
                            {isGuideOpen ? 'Ocultar pasos' : 'Cómo se hace'}
                          </span>
                          {isGuideOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onInspectGymExercise(exercise.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
                          title="Ver en catálogo"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Mapa</span>
                        </button>
                      </div>
                    </div>

                    {isGuideOpen && (
                      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-4">
                        <GymVisualGuide
                          exerciseId={item.exerciseId}
                          variantId={activeVariantId}
                          equipmentLabel={displayEquipment}
                          primaryMuscles={exercise.primaryMuscles}
                          secondaryMuscles={exercise.secondaryMuscles}
                          visualMode={visualMode}
                          onChangeVisualMode={onChangeVisualMode}
                        />

                        {activeAlt && (
                          <p className="text-xs text-amber-200/90">
                            <strong>Por qué funciona:</strong>{' '}
                            {activeAlt.whyItWorks}
                          </p>
                        )}

                        <ol className="flex flex-col gap-2 pt-1 border-t border-slate-800/80">
                          {displaySteps.map((step, stepIdx) => (
                            <li
                              key={stepIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                            >
                              <span
                                className={`w-5 h-5 rounded-full border text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                                  activeAlt
                                    ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                                    : 'bg-sky-500/15 border-sky-500/30 text-sky-300'
                                }`}
                              >
                                {stepIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                          <p className="text-xs text-sky-200/90 bg-sky-950/30 border border-sky-500/20 rounded-lg px-3 py-2 flex items-start gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                            <span>
                              <strong>Progresión:</strong>{' '}
                              {exercise.progressionTip}
                            </span>
                          </p>
                          <p className="text-xs text-emerald-200/90 bg-emerald-950/30 border border-emerald-500/20 rounded-lg px-3 py-2 flex items-start gap-2">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>
                              <strong>Tip técnico:</strong> {displayMeniscus}
                            </span>
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Stationary Bike Card (also checkable!) */}
        <div
          className={`rounded-xl p-4 sm:p-5 border transition-all flex flex-col gap-3 ${
            isBikeDone
              ? 'bg-emerald-950/20 border-emerald-500/40 opacity-75'
              : nextExerciseIndex === -1
                ? 'bg-emerald-950/35 border-emerald-400 ring-1 ring-emerald-400/30'
                : 'bg-emerald-950/20 border-emerald-500/30'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {nextExerciseIndex === -1 && !isBikeDone && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-400 text-slate-950 text-[10px] font-mono font-black uppercase">
                      Siguiente
                    </span>
                  )}
                  <h4
                    className={`text-sm sm:text-base font-extrabold ${
                      isBikeDone
                        ? 'text-slate-400 line-through'
                        : 'text-emerald-200'
                    }`}
                  >
                    {activeSession.cardioTitle}
                  </h4>
                </div>
                <span className="text-xs font-mono text-emerald-300/90">
                  {isMorningSession
                    ? '20-30 min continuos · Zona 2 (125-140 bpm)'
                    : '20 minutos continuos · Zona 2 (125-145 bpm) · 8-10 kcal/min'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleItemDone('cardio_bike')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 border ${
                isBikeDone
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-950 border-emerald-500/40 text-emerald-200 hover:bg-emerald-500 hover:text-slate-950'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isBikeDone ? 'Hecho' : 'Listo'}</span>
            </button>
          </div>

          {!isBikeDone && (
            <ul className="flex flex-col gap-1.5 pl-1">
              {activeSession.cardioGuidance.map((tip, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-emerald-400 font-mono font-bold">·</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
