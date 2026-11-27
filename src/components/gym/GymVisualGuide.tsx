import React, { useEffect, useState } from 'react';
import { Image, Layers, WifiOff } from 'lucide-react';
import { GymExerciseId, MuscleGroupId } from '../../types/workout';
import { getGymRealPhotos } from '../../data/gymRealPhotos';
import {
  GymExerciseAnimationSVG,
  GymStepStoryboard,
} from '../svg/GymExerciseAnimationSVG';
import { AnatomyMuscleMapSVG } from '../svg/AnatomyMuscleMapSVG';

export type VisualDisplayMode = 'animation' | 'photos';

export interface GymVisualGuideProps {
  exerciseId: GymExerciseId;
  variantId?: string;
  equipmentLabel: string;
  primaryMuscles: MuscleGroupId[];
  secondaryMuscles: MuscleGroupId[];
  visualMode: VisualDisplayMode;
  onChangeVisualMode: (mode: VisualDisplayMode) => void;
}

export function GymVisualGuide({
  exerciseId,
  variantId = 'primary',
  equipmentLabel,
  primaryMuscles,
  secondaryMuscles,
  visualMode,
  onChangeVisualMode,
}: GymVisualGuideProps): React.ReactElement {
  const photos = getGymRealPhotos(exerciseId, variantId);
  const [imageError, setImageError] = useState<boolean>(false);

  // Reset image error state when changing exercise or variant
  useEffect(() => {
    setImageError(false);
  }, [exerciseId, variantId, visualMode]);

  return (
    <div className="flex flex-col gap-4">
      {/* Mode Switcher Bar: Animación vs Fotos Reales */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Guía Visual ({equipmentLabel})
        </span>

        <div
          role="group"
          aria-label="Cambiar entre animación y fotos reales"
          className="inline-flex rounded-xl bg-slate-950 border border-slate-800 p-1"
        >
          <button
            type="button"
            onClick={() => onChangeVisualMode('animation')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              visualMode === 'animation'
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Animación</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeVisualMode('photos')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              visualMode === 'photos'
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Image className="w-3.5 h-3.5" />
            <span>Fotos Reales</span>
          </button>
        </div>
      </div>

      {/* Main Visual + Anatomy Map side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {visualMode === 'animation' ? (
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Animación en Movimiento
            </span>
            <GymExerciseAnimationSVG
              exerciseId={exerciseId}
              variantId={variantId}
              autoAnimate={true}
            />
          </div>
        ) : (
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Fotos Reales — {photos.sourceLabel}
            </span>

            {imageError ? (
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-5 text-center flex flex-col items-center gap-2">
                <WifiOff className="w-5 h-5 text-slate-400" />
                <p className="text-xs text-slate-300 font-semibold">
                  No se pudieron cargar las fotos (verifica tu conexión).
                </p>
                <button
                  type="button"
                  onClick={() => onChangeVisualMode('animation')}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold"
                >
                  Ver Animación Offline
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <figure className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden flex flex-col">
                  <div className="px-2 py-1.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-300 whitespace-nowrap shrink-0">
                      Paso 1
                    </span>
                    <span className="text-[10px] text-slate-400 truncate">
                      Inicio
                    </span>
                  </div>
                  <img
                    src={photos.startImageUrl}
                    alt={`${photos.sourceLabel} - Posición inicial`}
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="w-full h-40 sm:h-48 object-cover bg-slate-950"
                  />
                </figure>

                <figure className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden flex flex-col">
                  <div className="px-2 py-1.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-sky-300 whitespace-nowrap shrink-0">
                      Paso 2
                    </span>
                    <span className="text-[10px] text-slate-400 truncate">
                      Contracción
                    </span>
                  </div>
                  <img
                    src={photos.peakImageUrl}
                    alt={`${photos.sourceLabel} - Contracción máxima`}
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="w-full h-40 sm:h-48 object-cover bg-slate-950"
                  />
                </figure>
              </div>
            )}
          </div>
        )}

        {/* Always show Anatomy Muscle Map alongside */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Músculos Trabajados
          </span>
          <AnatomyMuscleMapSVG
            primaryMuscles={primaryMuscles}
            secondaryMuscles={secondaryMuscles}
            compact={true}
          />
        </div>
      </div>

      {/* In animation mode, also show the 3-step SVG storyboard below */}
      {visualMode === 'animation' && (
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Imágenes Paso a Paso
          </span>
          <GymStepStoryboard exerciseId={exerciseId} variantId={variantId} />
        </div>
      )}
    </div>
  );
}
