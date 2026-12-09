import React, { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Repeat,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { HerExerciseId, HerSessionId } from '../../types/workout';
import {
  calculateHerSessionTotalSets,
  getHerGymSessionById,
  HER_GYM_SESSIONS,
} from '../../data/herGymPlan';
import { getHerGymExerciseById } from '../../data/herGymCatalog';
import { HerVisualGuide } from '../gym/HerVisualGuide';
import { VisualDisplayMode } from '../gym/GymVisualGuide';

export interface HerGymDashboardViewProps {
  selectedSessionId: HerSessionId;
  visualMode: VisualDisplayMode;
  onChangeVisualMode: (mode: VisualDisplayMode) => void;
  onSelectSessionId: (sessionId: HerSessionId) => void;
  onInspectHerExercise: (exerciseId: HerExerciseId) => void;
}

const HER_CHECKLIST_KEY = 'vtaper_her_session_checks_v1';

function loadHerChecked(): Record<string, string[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(HER_CHECKLIST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as {
      dateIso?: string;
      bySession?: Record<string, string[]>;
    };
    const todayIso = new Date().toISOString().split('T')[0];
    if (parsed.dateIso !== todayIso || !parsed.bySession) {
      return {};
    }
    return parsed.bySession;
  } catch {
    return {};
  }
}

function saveHerChecked(bySession: Record<string, string[]>): void {
  if (typeof window === 'undefined') return;
  try {
    const todayIso = new Date().toISOString().split('T')[0];
    window.localStorage.setItem(
      HER_CHECKLIST_KEY,
      JSON.stringify({ dateIso: todayIso, bySession })
    );
  } catch {
    // Ignore storage errors
  }
}

export function HerGymDashboardView({
  selectedSessionId,
  visualMode,
  onChangeVisualMode,
  onSelectSessionId,
  onInspectHerExercise,
}: HerGymDashboardViewProps): React.ReactElement {
  const activeSession = getHerGymSessionById(selectedSessionId);
  const activeSessionSets = calculateHerSessionTotalSets(activeSession);

  const [checkedBySession, setCheckedBySession] = useState<
    Record<string, string[]>
  >(() => loadHerChecked());

  const [selectedVariantByExercise, setSelectedVariantByExercise] = useState<
    Partial<Record<HerExerciseId, string>>
  >({});

  const [expandedGuideByExercise, setExpandedGuideByExercise] = useState<
    Partial<Record<HerExerciseId, boolean>>
  >({});

  useEffect(() => {
    saveHerChecked(checkedBySession);
  }, [checkedBySession]);

  const checkedList = checkedBySession[selectedSessionId] ?? [];
  const totalItems = activeSession.exercises.length + 1;
  const completedCount = checkedList.length;
  const progressPct = Math.round((completedCount / totalItems) * 100);
  const nextExerciseIndex = activeSession.exercises.findIndex(
    (item) => !checkedList.includes(item.exerciseId)
  );
  const isCardioDone = checkedList.includes('cardio_finisher');

  const toggleItemDone = (itemKey: string) => {
    setCheckedBySession((prev) => {
      const current = prev[selectedSessionId] ?? [];
      const exists = current.includes(itemKey);
      const next = exists
        ? current.filter((k) => k !== itemKey)
        : [...current, itemKey];
      return { ...prev, [selectedSessionId]: next };
    });
    if (!checkedList.includes(itemKey) && itemKey !== 'cardio_finisher') {
      setExpandedGuideByExercise((prev) => ({
        ...prev,
        [itemKey as HerExerciseId]: false,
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
    exerciseId: HerExerciseId,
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

  const toggleGuide = (exerciseId: HerExerciseId) => {
    setExpandedGuideByExercise((prev) => ({
      ...prev,
      [exerciseId]: !prev[exerciseId],
    }));
  };

  return (
    <div className="flex flex-col gap-5 sm:gap-7">
      {/* Compact 3-Session Selector */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-100">
            Elige tu sesión de hoy
          </h2>
          <span className="text-xs text-slate-400">
            Marca cada ejercicio al terminar para saber siempre en cuál vas.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
          {HER_GYM_SESSIONS.map((session) => {
            const isSelected = session.id === selectedSessionId;
            const totalSets = calculateHerSessionTotalSets(session);
            const doneHere = (checkedBySession[session.id] ?? []).length;

            return (
              <button
                key={session.id}
                type="button"
                onClick={() => onSelectSessionId(session.id)}
                className={`text-left rounded-2xl p-3.5 sm:p-4 border transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-pink-500/12 border-pink-400/80 shadow-[0_0_24px_rgba(236,72,153,0.18)]'
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-mono ${
                      isSelected
                        ? 'bg-pink-500 text-slate-950 shadow-[0_0_10px_rgba(236,72,153,0.5)]'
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
      </section>

      {/* Active Session Exercises List with Progress Bar */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-3.5 pb-4 border-b border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-1 rounded-lg bg-pink-500/15 border border-pink-500/40 text-pink-300 text-xs font-bold font-mono">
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
              <span className="font-mono font-bold text-pink-400">
                {progressPct}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.6)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Exercise Cards */}
        <div className="flex flex-col gap-3.5">
          {activeSession.exercises.map((item, index) => {
            const exercise = getHerGymExerciseById(item.exerciseId);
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
            const displaySpineNote = activeAlt
              ? activeAlt.spineSafetyNote
              : exercise.spineSafetyNote;

            return (
              <div
                key={item.exerciseId}
                className={`rounded-xl p-4 sm:p-5 border transition-all flex flex-col gap-3.5 ${
                  isDone
                    ? 'bg-pink-950/15 border-pink-500/30 opacity-75'
                    : isCurrentNext
                      ? 'bg-slate-950/90 border-pink-400/80 ring-1 ring-pink-400/30 shadow-[0_0_20px_rgba(236,72,153,0.16)]'
                      : 'bg-slate-950/65 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-black flex items-center justify-center shrink-0 mt-0.5 border ${
                        isDone
                          ? 'bg-pink-500 border-pink-400 text-slate-950'
                          : isCurrentNext
                            ? 'bg-pink-500 border-pink-400 text-slate-950 shadow-[0_0_10px_rgba(236,72,153,0.5)]'
                            : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : index + 1}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {isCurrentNext && (
                          <span className="px-2 py-0.5 rounded-md bg-pink-500 text-slate-950 text-[10px] font-mono font-black uppercase tracking-wider">
                            Siguiente
                          </span>
                        )}
                        {activeAlt && !isDone && (
                          <span className="px-2 py-0.5 rounded-md bg-fuchsia-500/15 border border-fuchsia-500/35 text-fuchsia-300 text-[10px] font-bold">
                            Alternativa
                          </span>
                        )}
                      </div>

                      <h4
                        className={`text-base sm:text-lg font-extrabold mt-1 ${
                          isDone
                            ? 'text-slate-400 line-through decoration-pink-500/70'
                            : 'text-slate-100'
                        }`}
                      >
                        {displayName}
                      </h4>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1 text-slate-300 font-semibold">
                          <Dumbbell className="w-3.5 h-3.5 text-pink-400 shrink-0" />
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

                  {/* Done / Pending Toggle */}
                  <button
                    type="button"
                    onClick={() => toggleItemDone(item.exerciseId)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 border ${
                      isDone
                        ? 'bg-pink-500/15 border-pink-500/50 text-pink-300 hover:bg-pink-500/25'
                        : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-pink-400 hover:text-pink-300'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{isDone ? 'Hecho' : 'Listo'}</span>
                  </button>
                </div>

                {!isDone && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-800/80">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-400 inline-flex items-center gap-1 mr-1">
                          <Repeat className="w-3 h-3 text-pink-400" />
                          Opción:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectVariant(item.exerciseId, 'primary')
                          }
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                            activeVariantId === 'primary'
                              ? 'bg-pink-500 text-slate-950 shadow-[0_0_10px_rgba(236,72,153,0.4)]'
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
                                ? 'bg-fuchsia-400 text-slate-950'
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-pink-300 transition-colors"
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
                          onClick={() => onInspectHerExercise(exercise.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
                          title="Ver en catálogo"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Catálogo</span>
                        </button>
                      </div>
                    </div>

                    {isGuideOpen && (
                      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-4">
                        <HerVisualGuide
                          exerciseId={item.exerciseId}
                          variantId={activeVariantId}
                          equipmentLabel={displayEquipment}
                          primaryMuscles={exercise.primaryMuscles}
                          secondaryMuscles={exercise.secondaryMuscles}
                          visualMode={visualMode}
                          onChangeVisualMode={onChangeVisualMode}
                        />

                        {activeAlt && (
                          <p className="text-xs text-fuchsia-200/90">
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
                                    ? 'bg-fuchsia-500/15 border-fuchsia-500/35 text-fuchsia-300'
                                    : 'bg-pink-500/15 border-pink-500/35 text-pink-300'
                                }`}
                              >
                                {stepIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                          <p className="text-xs text-pink-200/90 bg-pink-950/30 border border-pink-500/25 rounded-lg px-3 py-2 flex items-start gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-pink-400 shrink-0 mt-0.5" />
                            <span>
                              <strong>Progresión:</strong>{' '}
                              {exercise.progressionTip}
                            </span>
                          </p>
                          <p className="text-xs text-emerald-200/90 bg-emerald-950/30 border border-emerald-500/20 rounded-lg px-3 py-2 flex items-start gap-2">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>
                              <strong>Tip de espalda:</strong> {displaySpineNote}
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

        {/* 20-30 Min Elliptical / Bike Finisher Card (Checkable) */}
        <div
          className={`rounded-xl p-4 sm:p-5 border transition-all flex flex-col gap-3 ${
            isCardioDone
              ? 'bg-pink-950/15 border-pink-500/35 opacity-75'
              : nextExerciseIndex === -1
                ? 'bg-pink-950/30 border-pink-400 ring-1 ring-pink-400/30'
                : 'bg-pink-950/20 border-pink-500/35'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-500/40 flex items-center justify-center text-pink-400 shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {nextExerciseIndex === -1 && !isCardioDone && (
                    <span className="px-2 py-0.5 rounded-md bg-pink-500 text-slate-950 text-[10px] font-mono font-black uppercase">
                      Siguiente
                    </span>
                  )}
                  <h4
                    className={`text-sm sm:text-base font-extrabold ${
                      isCardioDone
                        ? 'text-slate-400 line-through'
                        : 'text-pink-200'
                    }`}
                  >
                    Bloque Final: {activeSession.cardioTitle}
                  </h4>
                </div>
                <span className="text-xs font-mono text-pink-300/90">
                  20-30 min continuos · Zona 2 (125-145 bpm)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleItemDone('cardio_finisher')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 border ${
                isCardioDone
                  ? 'bg-pink-500/20 border-pink-500/50 text-pink-300'
                  : 'bg-slate-950 border-pink-500/40 text-pink-200 hover:bg-pink-500 hover:text-slate-950'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isCardioDone ? 'Hecho' : 'Listo'}</span>
            </button>
          </div>

          {!isCardioDone && (
            <ul className="flex flex-col gap-1.5 pl-1">
              {activeSession.cardioGuidance.map((tip, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-pink-400 font-mono font-bold">·</span>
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
