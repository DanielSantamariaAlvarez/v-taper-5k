import React, { useState } from 'react';
import {
  BookOpen,
  Dumbbell,
  Heart,
  Home,
  LayoutDashboard,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import {
  AppTabId,
  ExerciseId,
  GymExerciseId,
  GymSessionId,
  HerExerciseId,
  HerSessionId,
  PersistedAppData,
  TrainingMode,
} from './types/workout';
import { getCurrentDayIndexMondayFirst } from './data/weeklyPlan';
import {
  exportNumericalDataToJsonFile,
  loadPersistedAppData,
  loadTrainingMode,
  parseAndValidateImportedJson,
  recordCompletedWorkoutSession,
  saveTrainingMode,
} from './services/storageService';
import { DashboardView } from './components/views/DashboardView';
import { ActiveWorkoutView } from './components/views/ActiveWorkoutView';
import { CatalogView } from './components/views/CatalogView';
import { GymDashboardView } from './components/views/GymDashboardView';
import { GymCatalogView } from './components/views/GymCatalogView';
import { HerGymDashboardView } from './components/views/HerGymDashboardView';
import { HerGymCatalogView } from './components/views/HerGymCatalogView';
import { VisualDisplayMode } from './components/gym/GymVisualGuide';

// Navigation items configuration for both desktop header and mobile bottom bar
function getNavigationItems(trainingMode: TrainingMode): Array<{
  id: AppTabId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}> {
  if (trainingMode === 'gym') {
    return [
      {
        id: 'dashboard',
        label: 'Sesiones Gym (3)',
        shortLabel: 'Sesiones',
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
      {
        id: 'catalog',
        label: 'Catálogo Gym (12)',
        shortLabel: 'Catálogo',
        icon: <BookOpen className="w-4 h-4" />,
      },
    ];
  }

  if (trainingMode === 'her_gym') {
    return [
      {
        id: 'dashboard',
        label: 'Sesiones Ella (3)',
        shortLabel: 'Sesiones',
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
      {
        id: 'catalog',
        label: 'Catálogo Ella (14)',
        shortLabel: 'Catálogo',
        icon: <BookOpen className="w-4 h-4" />,
      },
    ];
  }

  return [
    {
      id: 'dashboard',
      label: 'Dashboard Semanal',
      shortLabel: 'Rutina',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'workout',
      label: 'Entrenamiento Activo',
      shortLabel: 'Entrenar',
      icon: <Timer className="w-4 h-4" />,
    },
    {
      id: 'catalog',
      label: 'Catálogo Técnico (10)',
      shortLabel: 'Catálogo',
      icon: <BookOpen className="w-4 h-4" />,
    },
  ];
}

// Renders the responsive top header (compact brand bar + 3-mode switcher on mobile, full navbar on desktop)
export function renderTopDesktopNavbar(
  activeTab: AppTabId,
  onSelectTab: (tab: AppTabId) => void,
  trainingMode: TrainingMode,
  onChangeTrainingMode: (mode: TrainingMode) => void
): React.ReactNode {
  const navItems = getNavigationItems(trainingMode);
  const isGym = trainingMode === 'gym';
  const isHer = trainingMode === 'her_gym';

  return (
    <header className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Brand Identity */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-lg border ${
              isHer
                ? 'bg-pink-500/15 border-pink-500/50 text-pink-400 shadow-[0_0_20px_rgba(236,72,153,0.25)]'
                : isGym
                  ? 'bg-sky-500/15 border-sky-500/40 text-sky-400 shadow-sky-950/50'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-emerald-950/50'
            }`}
          >
            {isHer ? (
              <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-2xl font-black tracking-tight text-slate-100 whitespace-nowrap">
                {isHer ? (
                  <>
                    GLOW{' '}
                    <span className="text-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]">
                      GYM
                    </span>
                  </>
                ) : (
                  <>
                    V-TAPER{' '}
                    <span
                      className={isGym ? 'text-sky-400' : 'text-emerald-400'}
                    >
                      {isGym ? 'GYM' : '5K'}
                    </span>
                  </>
                )}
              </h1>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1 whitespace-nowrap border ${
                  isHer
                    ? 'bg-pink-500/15 border-pink-500/40 text-pink-300'
                    : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                }`}
              >
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                {isHer ? 'Postura · Escoliosis' : 'Menisco Cero'}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate">
              {isHer
                ? 'Glúteos, Abdomen y Espalda Erguida · 3 Sesiones + Elíptica'
                : isGym
                  ? 'Guía de Máquinas y Alternativas · 3 Sesiones + 20 min Bicicleta'
                  : 'Hipertrofia Metabólica en Casa · Ritmo 1s / 3s / 20s'}
            </p>
          </div>
        </div>

        {/* 3-Mode Switcher: Casa 5K | Gym | Ella */}
        <div
          role="group"
          aria-label="Selector de modo de entrenamiento"
          className="grid grid-cols-3 sm:inline-flex rounded-xl bg-slate-950 border border-slate-800 p-1 w-full sm:w-auto shrink-0 gap-1 sm:gap-0"
        >
          <button
            type="button"
            onClick={() => onChangeTrainingMode('home')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap ${
              trainingMode === 'home'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>Casa 5K</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTrainingMode('gym')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap ${
              isGym
                ? 'bg-sky-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5 shrink-0" />
            <span>Gym</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTrainingMode('her_gym')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap ${
              isHer
                ? 'bg-pink-500 text-slate-950 shadow-[0_0_14px_rgba(236,72,153,0.5)]'
                : 'text-slate-400 hover:text-pink-300'
            }`}
          >
            <Heart className="w-3.5 h-3.5 shrink-0" />
            <span>Ella</span>
          </button>
        </div>
      </div>

      {/* Desktop View Switcher Tabs */}
      <nav
        aria-label="Navegación principal de escritorio"
        className="hidden md:flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-800/80"
      >
        {navItems.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? isHer
                    ? 'bg-pink-500 text-slate-950 shadow-[0_0_16px_rgba(236,72,153,0.35)]'
                    : isGym
                      ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20'
                      : 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-950/70 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-slate-100'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}

// Renders the native-like sticky bottom tab bar on mobile screens
export function renderMobileBottomNavbar(
  activeTab: AppTabId,
  onSelectTab: (tab: AppTabId) => void,
  trainingMode: TrainingMode
): React.ReactNode {
  const navItems = getNavigationItems(trainingMode);
  const isGym = trainingMode === 'gym';
  const isHer = trainingMode === 'her_gym';

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 px-2 py-1.5 grid gap-1 ${
        isGym || isHer ? 'grid-cols-2' : 'grid-cols-3'
      }`}
    >
      {navItems.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={`mob-${tab.id}`}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-[11px] font-bold transition-all ${
              isActive
                ? isHer
                  ? 'bg-pink-500/15 text-pink-400 border border-pink-500/40'
                  : isGym
                    ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                    : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span className="truncate max-w-full">{tab.shortLabel}</span>
          </button>
        );
      })}
    </nav>
  );
}

// Root Application Component
export function App(): React.ReactElement {
  const [trainingMode, setTrainingMode] = useState<TrainingMode>(() =>
    loadTrainingMode()
  );
  const [activeTab, setActiveTab] = useState<AppTabId>('dashboard');
  const [appData, setAppData] = useState<PersistedAppData>(() =>
    loadPersistedAppData()
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() =>
    getCurrentDayIndexMondayFirst()
  );
  const [selectedCatalogExerciseId, setSelectedCatalogExerciseId] =
    useState<ExerciseId>('E1');
  const [overrideWorkoutExerciseId, setOverrideWorkoutExerciseId] =
    useState<ExerciseId | null>(null);
  const [autoStartRoutineOnOpen, setAutoStartRoutineOnOpen] =
    useState<boolean>(false);

  // Gym mode states (Him)
  const [selectedGymSessionId, setSelectedGymSessionId] =
    useState<GymSessionId>('gym_push');
  const [selectedGymExerciseId, setSelectedGymExerciseId] =
    useState<GymExerciseId>('G1');

  // Gym mode states (Her)
  const [selectedHerSessionId, setSelectedHerSessionId] =
    useState<HerSessionId>('her_glute_abs');
  const [selectedHerExerciseId, setSelectedHerExerciseId] =
    useState<HerExerciseId>('W1');

  // Shared visual mode for Gym & Her Gym ('animation' | 'photos')
  const [gymVisualMode, setGymVisualMode] =
    useState<VisualDisplayMode>('animation');

  const [notificationBanner, setNotificationBanner] = useState<string | null>(
    null
  );

  const showTransientBanner = (message: string) => {
    setNotificationBanner(message);
    window.setTimeout(() => {
      setNotificationBanner((current) => (current === message ? null : current));
    }, 4500);
  };

  // Switch between Casa 5K, Gym, and Ella
  const handleChangeTrainingMode = (nextMode: TrainingMode) => {
    if (nextMode === trainingMode) return;
    setTrainingMode(nextMode);
    saveTrainingMode(nextMode);
    setAutoStartRoutineOnOpen(false);
    setOverrideWorkoutExerciseId(null);
    if (activeTab === 'workout') {
      setActiveTab('dashboard');
    }
  };

  const handleStartRoutineForDay = (dayIndex: number) => {
    setSelectedDayIndex(dayIndex);
    setOverrideWorkoutExerciseId(null);
    setAutoStartRoutineOnOpen(true);
    setActiveTab('workout');
  };

  const handleInspectExerciseInCatalog = (exerciseId: ExerciseId) => {
    setSelectedCatalogExerciseId(exerciseId);
    setActiveTab('catalog');
  };

  const handlePracticeExerciseLive = (exerciseId: ExerciseId) => {
    setOverrideWorkoutExerciseId(exerciseId);
    setAutoStartRoutineOnOpen(true);
    setActiveTab('workout');
  };

  const handleSessionCompleted = (sessionPayload: {
    dayId: string;
    dayName: string;
    focusTitle: string;
    totalSetsCompleted: number;
    totalRepsCompleted: number;
    durationSeconds: number;
  }) => {
    setAppData((prev) =>
      recordCompletedWorkoutSession(prev, { ...sessionPayload, mode: 'home' })
    );
    showTransientBanner(
      `¡Sesión "${sessionPayload.focusTitle}" guardada en tu historial local!`
    );
  };

  const handleInspectGymExercise = (exerciseId: GymExerciseId) => {
    setSelectedGymExerciseId(exerciseId);
    setActiveTab('catalog');
  };

  const handleInspectHerExercise = (exerciseId: HerExerciseId) => {
    setSelectedHerExerciseId(exerciseId);
    setActiveTab('catalog');
  };

  const handleExportJson = () => {
    exportNumericalDataToJsonFile(appData);
    showTransientBanner('Archivo JSON de respaldo numérico exportado.');
  };

  const handleImportJsonFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || '');
        const imported = parseAndValidateImportedJson(text);
        setAppData(imported);
        showTransientBanner('Datos numéricos JSON importados con éxito.');
      } catch (err) {
        const errorMsg =
          err instanceof Error
            ? err.message
            : 'Error al importar el archivo JSON.';
        showTransientBanner(errorMsg);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-4 sm:py-8 flex flex-col gap-5 sm:gap-8">
        {/* Top Navigation Header */}
        {renderTopDesktopNavbar(
          activeTab,
          setActiveTab,
          trainingMode,
          handleChangeTrainingMode
        )}

        {/* Optional Feedback Banner */}
        {notificationBanner && (
          <div className="bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-xs sm:text-sm font-semibold flex items-center justify-between gap-3">
            <span>{notificationBanner}</span>
            <button
              type="button"
              onClick={() => setNotificationBanner(null)}
              className="text-xs text-emerald-400 hover:text-emerald-200 font-mono shrink-0"
            >
              CERRAR
            </button>
          </div>
        )}

        {/* Active View Content */}
        <main className="flex flex-col gap-5 sm:gap-8">
          {activeTab === 'dashboard' && trainingMode === 'home' && (
            <DashboardView
              appData={appData}
              selectedDayIndex={selectedDayIndex}
              onSelectDayIndex={setSelectedDayIndex}
              onStartRoutineForDay={handleStartRoutineForDay}
              onInspectExerciseInCatalog={handleInspectExerciseInCatalog}
              onExportJson={handleExportJson}
              onImportJsonFile={handleImportJsonFile}
            />
          )}

          {activeTab === 'dashboard' && trainingMode === 'gym' && (
            <GymDashboardView
              selectedSessionId={selectedGymSessionId}
              visualMode={gymVisualMode}
              onChangeVisualMode={setGymVisualMode}
              onSelectSessionId={setSelectedGymSessionId}
              onInspectGymExercise={handleInspectGymExercise}
            />
          )}

          {activeTab === 'dashboard' && trainingMode === 'her_gym' && (
            <HerGymDashboardView
              selectedSessionId={selectedHerSessionId}
              visualMode={gymVisualMode}
              onChangeVisualMode={setGymVisualMode}
              onSelectSessionId={setSelectedHerSessionId}
              onInspectHerExercise={handleInspectHerExercise}
            />
          )}

          {activeTab === 'workout' && trainingMode === 'home' && (
            <ActiveWorkoutView
              selectedDayIndex={selectedDayIndex}
              overrideExerciseId={overrideWorkoutExerciseId}
              autoStartRoutine={autoStartRoutineOnOpen}
              onConsumeAutoStart={() => setAutoStartRoutineOnOpen(false)}
              onCloseModal={() => {
                setAutoStartRoutineOnOpen(false);
                setOverrideWorkoutExerciseId(null);
                setActiveTab('dashboard');
              }}
              onSessionCompleted={handleSessionCompleted}
            />
          )}

          {activeTab === 'catalog' && trainingMode === 'home' && (
            <CatalogView
              selectedExerciseId={selectedCatalogExerciseId}
              onSelectExerciseId={setSelectedCatalogExerciseId}
              onPracticeExerciseLive={handlePracticeExerciseLive}
            />
          )}

          {activeTab === 'catalog' && trainingMode === 'gym' && (
            <GymCatalogView
              selectedExerciseId={selectedGymExerciseId}
              visualMode={gymVisualMode}
              onChangeVisualMode={setGymVisualMode}
              onSelectExerciseId={setSelectedGymExerciseId}
            />
          )}

          {activeTab === 'catalog' && trainingMode === 'her_gym' && (
            <HerGymCatalogView
              selectedExerciseId={selectedHerExerciseId}
              visualMode={gymVisualMode}
              onChangeVisualMode={setGymVisualMode}
              onSelectExerciseId={setSelectedHerExerciseId}
            />
          )}
        </main>
      </div>

      {/* Sticky Bottom Tab Bar on Mobile */}
      {renderMobileBottomNavbar(activeTab, setActiveTab, trainingMode)}
    </div>
  );
}

export default App;
