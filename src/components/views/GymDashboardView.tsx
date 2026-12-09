import React, { useState } from 'react';
import {
  Bike,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Repeat,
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

export function GymDashboardView({
  selectedSessionId,
  visualMode,
  onChangeVisualMode,
  onSelectSessionId,
  onInspectGymExercise,
}: GymDashboardViewProps): React.ReactElement {
  const activeSession = getGymSessionById(selectedSessionId);
  const activeSessionSets = calculateGymSessionTotalSets(activeSession);

  // Per-exercise active option ('primary' or alternative id)
  const [selectedVariantByExercise, setSelectedVariantByExercise] = useState<
    Partial<Record<GymExerciseId, string>>
  >({});

  // Per-exercise expanded step-by-step guide
  const [expandedGuideByExercise, setExpandedGuideByExercise] = useState<
    Partial<Record<GymExerciseId, boolean>>
  >({});

  const handleSelectVariant = (
    exerciseId: GymExerciseId,
    variantId: string
  ) => {
    setSelectedVariantByExercise((prev) => ({
      ...prev,
      [exerciseId]: variantId,
    }));
    // Open steps automatically when switching to an alternative so execution is immediately clear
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

  return (
    <div className="flex flex-col gap-5 sm:gap-7">
      {/* Flexible 3-Session Selector */}
      <section className="flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-100">
              Elige tu sesión de hoy
            </h2>
            <p className="text-xs text-slate-400">
              3 sesiones flexibles para tu semana. Toca cualquier ejercicio para
              ver cómo hacerlo o cambiar a mancuernas/polea si la máquina está
              ocupada.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Menisco Cero · +20 min Bicicleta
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {GYM_WEIGHT_SESSIONS.map((session) => {
            const isSelected = session.id === selectedSessionId;
            const totalSets = calculateGymSessionTotalSets(session);

            return (
              <button
                key={session.id}
                type="button"
                onClick={() => onSelectSessionId(session.id)}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-sky-500/10 border-sky-400/70 shadow-lg shadow-sky-950/40'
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
                    {session.exercises.length} ejercicios · {totalSets} series
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-100">
                    {session.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {session.subtitle}
                  </p>
                </div>

                <div className="text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  {session.estimatedWeightsMinutes} pesas +{' '}
                  {session.cardioFinisherMinutes} min bicicleta
                </div>
              </button>
            );
          })}
        </div>

        {/* Morning Bike + Light Routine Selector */}
        <div className="flex flex-col gap-2.5 pt-1">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-300">
              Rutina de Mañana (Solo Bici + Suave)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {GYM_MORNING_SESSIONS.map((session) => {
              const isSelected = session.id === selectedSessionId;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onSelectSessionId(session.id)}
                  className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-400/70 shadow-lg shadow-amber-950/30'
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
                      20-30 min bici + {session.estimatedWeightsMinutes}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-100">
                      {session.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                      {session.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Session Exercises List (Quick-Glance Gym Guide) */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-bold font-mono">
                {activeSession.shortLabel}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono">
                {activeSession.exercises.length} ejercicios ·{' '}
                {activeSessionSets} series
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono">
                {activeSession.estimatedWeightsMinutes} +{' '}
                {activeSession.cardioFinisherMinutes} min bici
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-100">
              {activeSession.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {activeSession.subtitle}
            </p>
          </div>
        </div>

        {/* Exercise Cards */}
        <div className="flex flex-col gap-3.5">
          {activeSession.exercises.map((item, index) => {
            const exercise = getGymExerciseById(item.exerciseId);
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
                className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col gap-3.5"
              >
                {/* Top Summary Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-mono font-black flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-base sm:text-lg font-extrabold text-slate-100">
                          {displayName}
                        </h4>
                        {item.timingLabel && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                              item.timingLabel === 'Antes de la bici'
                                ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                            }`}
                          >
                            {item.timingLabel}
                          </span>
                        )}
                        {activeAlt && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                            Alternativa
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 inline-flex items-center gap-1.5 flex-wrap">
                        <Dumbbell className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="text-slate-300 font-semibold">
                          {displayEquipment}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span>{exercise.primaryMusclesLabel}</span>
                      </p>
                    </div>
                  </div>

                  {/* Prescription Pill */}
                  <div className="flex items-center gap-2 shrink-0 pl-10 sm:pl-0">
                    <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs sm:text-sm font-mono font-bold text-slate-100">
                      {item.sets} × {item.targetRepsLabel} reps
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
                      {item.restSeconds}s desc.
                    </span>
                  </div>
                </div>

                {/* Variant Switcher (Machine vs Dumbbells/Cables) + How-To Toggle */}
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
                      title="Ver mapa anatómico en catálogo"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Mapa</span>
                    </button>
                  </div>
                </div>

                {/* Expandable Full Visual + Anatomy + Step-by-Step Guide */}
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
                        <strong>Por qué funciona:</strong> {activeAlt.whyItWorks}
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
                          <strong>Progresión:</strong> {exercise.progressionTip}
                        </span>
                      </p>
                      <p className="text-xs text-emerald-200/90 bg-emerald-950/30 border border-emerald-500/20 rounded-lg px-3 py-2 flex items-start gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Menisco Cero:</strong> {displayMeniscus}
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 20-Minute Stationary Bike Finisher Card */}
        <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-xl p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-extrabold text-emerald-200">
                  Bloque Final: {activeSession.cardioTitle}
                </h4>
                <span className="text-xs font-mono text-emerald-300/90">
                  20 minutos continuos · Zona 2 (125-145 bpm) · 8-10 kcal/min
                </span>
              </div>
            </div>
          </div>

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
        </div>
      </section>
    </div>
  );
}
