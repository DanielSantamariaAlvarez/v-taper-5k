import React, { useEffect, useState } from 'react';
import {
  Dumbbell,
  Repeat,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { HerEquipmentCategory, HerExerciseId } from '../../types/workout';
import {
  getHerGymExerciseById,
  HER_GYM_EXERCISES_CATALOG,
} from '../../data/herGymCatalog';
import { HerVisualGuide } from '../gym/HerVisualGuide';
import { VisualDisplayMode } from '../gym/GymVisualGuide';

export interface HerGymCatalogViewProps {
  selectedExerciseId: HerExerciseId;
  visualMode: VisualDisplayMode;
  onChangeVisualMode: (mode: VisualDisplayMode) => void;
  onSelectExerciseId: (exerciseId: HerExerciseId) => void;
}

type CategoryFilter = 'all' | HerEquipmentCategory;

export function HerGymCatalogView({
  selectedExerciseId,
  visualMode,
  onChangeVisualMode,
  onSelectExerciseId,
}: HerGymCatalogViewProps): React.ReactElement {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('primary');

  useEffect(() => {
    setSelectedVariantId('primary');
  }, [selectedExerciseId]);

  const filteredExercises =
    filter === 'all'
      ? HER_GYM_EXERCISES_CATALOG
      : HER_GYM_EXERCISES_CATALOG.filter(
          (ex) => ex.equipmentCategory === filter
        );

  const currentExercise = getHerGymExerciseById(selectedExerciseId);
  const activeAlternative =
    selectedVariantId === 'primary'
      ? null
      : currentExercise.alternatives.find((a) => a.id === selectedVariantId) ??
        null;

  const displayName = activeAlternative
    ? activeAlternative.name
    : currentExercise.name;
  const displayEquipment = activeAlternative
    ? activeAlternative.equipmentLabel
    : currentExercise.equipmentLabel;
  const displayDescription = activeAlternative
    ? activeAlternative.whyItWorks
    : currentExercise.description;
  const displaySteps = activeAlternative
    ? activeAlternative.executionSteps
    : currentExercise.executionSteps;
  const displaySpineNote = activeAlternative
    ? activeAlternative.spineSafetyNote
    : currentExercise.spineSafetyNote;

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* Header + Filter Pills */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-slate-100">
            Catálogo Glúteo, Abdomen y Postura (14) + Alternativas
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Guía paso a paso en máquinas y 2 alternativas con mancuernas, polea
            o colchoneta por si el equipo está ocupado.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'Todos (14)' },
              { id: 'machine', label: 'Máquinas' },
              { id: 'cable', label: 'Poleas' },
              { id: 'dumbbell', label: 'Mancuernas' },
              { id: 'bodyweight', label: 'Core / Suelo' },
            ] as Array<{ id: CategoryFilter; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                filter === item.id
                  ? 'bg-pink-500 text-slate-950 shadow-[0_0_12px_rgba(236,72,153,0.4)]'
                  : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Master-Detail Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left List */}
        <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x">
          {filteredExercises.map((ex) => {
            const isActive = ex.id === currentExercise.id;

            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSelectExerciseId(ex.id)}
                className={`min-w-[235px] lg:min-w-0 snap-start text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1 ${
                  isActive
                    ? 'bg-pink-500/10 border-pink-400/80'
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold ${
                      isActive
                        ? 'bg-pink-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {ex.code}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    +{ex.alternatives.length} alt.
                  </span>
                </div>
                <span className="text-sm font-extrabold text-slate-100">
                  {ex.name}
                </span>
                <span className="text-xs text-slate-400 truncate">
                  {ex.primaryMusclesLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
          {/* Option Switcher */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Repeat className="w-3.5 h-3.5 text-pink-400" />
              <span>
                Elige cómo ejecutarlo (si la máquina está ocupada, cambia aquí):
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedVariantId('primary')}
                className={`text-left p-2.5 rounded-lg border transition-all flex flex-col gap-0.5 ${
                  selectedVariantId === 'primary'
                    ? 'bg-pink-500/15 border-pink-400 text-slate-100'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-pink-400">
                  Opción Principal
                </span>
                <span className="text-xs font-extrabold line-clamp-1">
                  {currentExercise.equipmentLabel}
                </span>
              </button>

              {currentExercise.alternatives.map((alt, idx) => {
                const isAltSelected = selectedVariantId === alt.id;
                return (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => setSelectedVariantId(alt.id)}
                    className={`text-left p-2.5 rounded-lg border transition-all flex flex-col gap-0.5 ${
                      isAltSelected
                        ? 'bg-fuchsia-500/15 border-fuchsia-400 text-slate-100'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-fuchsia-400">
                      Alternativa {idx + 1}
                    </span>
                    <span className="text-xs font-extrabold line-clamp-1">
                      {alt.equipmentLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Option Header */}
          <div className="flex flex-col gap-2 pb-4 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-pink-500/15 border border-pink-500/35 text-pink-300 text-xs font-mono font-bold">
                {currentExercise.code}
              </span>
              {activeAlternative && (
                <span className="px-2.5 py-1 rounded-lg bg-fuchsia-500/15 border border-fuchsia-500/35 text-fuchsia-300 text-xs font-bold">
                  Alternativa Activa
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-pink-400" />
                {displayEquipment}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono">
                {currentExercise.suggestedRepRange} · Descanso{' '}
                {currentExercise.recommendedRestSeconds}s
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-100 mt-1">
              {displayName}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {displayDescription}
            </p>
          </div>

          {/* Visual Guide: Animación vs Fotos Reales + Full-Body Anatomy Map */}
          <HerVisualGuide
            exerciseId={currentExercise.id}
            variantId={selectedVariantId}
            equipmentLabel={displayEquipment}
            primaryMuscles={currentExercise.primaryMuscles}
            secondaryMuscles={currentExercise.secondaryMuscles}
            visualMode={visualMode}
            onChangeVisualMode={onChangeVisualMode}
          />

          {/* Execution Steps + Progression & Spine Safety */}
          <div className="flex flex-col gap-4">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex flex-col gap-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ejecución Paso a Paso ({displayEquipment})
              </h4>
              <ol className="flex flex-col gap-2.5">
                {displaySteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        activeAlternative
                          ? 'bg-fuchsia-500/15 border-fuchsia-500/35 text-fuchsia-300'
                          : 'bg-pink-500/15 border-pink-500/35 text-pink-300'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-pink-950/25 border border-pink-500/30 rounded-xl p-4 flex flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-pink-300 inline-flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Cómo Subir Peso
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentExercise.progressionTip}
                </p>
              </div>

              <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-xl p-4 flex flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Escoliosis y Postura
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {displaySpineNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
