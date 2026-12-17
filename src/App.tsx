import { useCallback, useEffect, useMemo, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import themesData from './data/themes.json';
import questionsData from './data/questions.json';
import candidatesData from './data/candidates.json';
import positionsData from './data/positions.json';
import { calculateResults, isValidScore } from './engine/scoring';
import { parseViewFromHash, viewToHash } from './engine/navigation';
import {
  buildQuestionQueue,
  clearOptInSession,
  createSessionSeed,
  loadOptInSession,
  saveOptInSession,
  seededShuffle,
} from './engine/session';
import { useNetworkStatus } from './hooks/useNetworkStatus';
import type {
  Candidate,
  CandidatePosition,
  NullableScore,
  Question,
  QuestionImportance,
  QuestionWeights,
  QuizMode,
  RedlineStrictMode,
  Theme,
  UserAnswers,
  WeightingMode,
} from './types/election';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { NetworkStatusBanner } from './components/NetworkStatusBanner';
import { Header } from './components/Header';
import type { AppView } from './components/Header';
import { Footer } from './components/Footer';
import { ExternalExitModal } from './components/ExternalExitModal';
import type { ExternalExitTarget } from './components/ExternalExitModal';
import { HomeView } from './components/HomeView';
import { QuestionnaireView } from './components/QuestionnaireView';
import { PrioritiesView } from './components/PrioritiesView';
import { ResultsView } from './components/ResultsView';
import { MethodologyView } from './components/MethodologyView';

const themes = themesData as Theme[];
const questions = questionsData as Question[];
const candidates = candidatesData as Candidate[];
const positions = positionsData as CandidatePosition[];

function getSafeLocalStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Boussole 2027 — Test politique & Comparateur des programmes présidentielle 2027',
  quiz: 'Questionnaire présidentielle 2027 | Boussole 2027',
  priorities: 'Priorités (×2) & Lignes rouges | Boussole 2027',
  results: 'Vos résultats et comparatif sourcé 2027 | Boussole 2027',
  methodology: 'Méthodologie, barème et sources | Boussole 2027',
};

const VIEW_DESCRIPTIONS: Record<AppView, string> = {
  home: "Pour qui voter en 2027 ? Faites le test politique Boussole 2027 : comparateur citoyen indépendant et sourcé des programmes des 12 candidats à l'élection présidentielle française 2027 (30 ou 100 propositions, 10 axes, priorités ×2, lignes rouges). Gratuit, sans pub et 100 % privé.",
  quiz: "Répondez aux propositions clés sur l'économie, les retraites, la santé, l'école, l'écologie, l'immigration et l'Europe pour situer vos convictions face aux programmes 2027.",
  priorities: 'Ajustez vos réponses, doublez le poids de vos sujets prioritaires (×2) et définissez vos lignes rouges éliminatoires pour affiner votre profil présidentielle 2027.',
  results: 'Consultez votre indice de concordance déclarative, les paliers ex-æquo, la fourchette d’incertitude et le comparatif sourcé candidat par candidat pour 2027.',
  methodology: 'Transparence mathématique, matrice 5×5, niveaux de preuve officiels, protocole de gel éditorial au 13 décembre 2026 et confidentialité sans cookie de Boussole 2027.',
};

export function App() {
  const restoredSession = useMemo(() => loadOptInSession(getSafeLocalStorage()), []);
  const networkStatus = useNetworkStatus();

  const [view, setView] = useState<AppView>(() => {
    if (typeof window === 'undefined') return 'home';
    const hasRestoredAnswers =
      restoredSession !== null &&
      Object.values(restoredSession.answers).some((val) => isValidScore(val));
    return parseViewFromHash(window.location.hash, hasRestoredAnswers);
  });
  const [quizMode, setQuizMode] = useState<QuizMode>(restoredSession?.quizMode ?? 'express');
  const [extendedFromExpress, setExtendedFromExpress] = useState<boolean>(
    restoredSession?.extendedFromExpress ?? false,
  );
  const [sessionSeed, setSessionSeed] = useState<number>(
    () => restoredSession?.sessionSeed ?? createSessionSeed(),
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswers>(restoredSession?.answers ?? {});
  const [questionWeights, setQuestionWeights] = useState<QuestionWeights>(
    restoredSession?.questionWeights ?? {},
  );
  const [excludeHistoricalPre2025, setExcludeHistoricalPre2025] = useState<boolean>(
    restoredSession?.excludeHistoricalPre2025 ?? false,
  );
  const [redlineStrictMode, setRedlineStrictMode] = useState<RedlineStrictMode>(
    restoredSession?.redlineStrictMode ?? 'strict',
  );
  const [weightingMode, setWeightingMode] = useState<WeightingMode>(
    restoredSession?.weightingMode ?? 'theme-equal',
  );
  const [persistOptIn, setPersistOptIn] = useState<boolean>(restoredSession !== null);
  const [externalExitTarget, setExternalExitTarget] = useState<ExternalExitTarget | null>(null);

  useEffect(() => {
    document.title = VIEW_TITLES[view];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', VIEW_DESCRIPTIONS[view]);
    }
  }, [view]);

  useEffect(() => {
    if (!persistOptIn) return;
    saveOptInSession(getSafeLocalStorage(), {
      quizMode,
      extendedFromExpress,
      sessionSeed,
      answers,
      questionWeights,
      excludeHistoricalPre2025,
      redlineStrictMode,
      weightingMode,
    });
  }, [
    persistOptIn,
    quizMode,
    extendedFromExpress,
    sessionSeed,
    answers,
    questionWeights,
    excludeHistoricalPre2025,
    redlineStrictMode,
    weightingMode,
  ]);

  const hasExpressMetadata = useMemo(
    () => questions.some((q) => q.inExpressMode === true),
    [],
  );

  const expressQuestions = useMemo(
    () => (hasExpressMetadata ? questions.filter((q) => q.inExpressMode === true) : questions),
    [hasExpressMetadata],
  );

  const expressCount = expressQuestions.length;
  const complementaryCount = hasExpressMetadata
    ? Math.max(0, questions.length - expressCount)
    : 0;

  const activeQuestions = useMemo(
    () => (quizMode === 'express' ? expressQuestions : questions),
    [quizMode, expressQuestions],
  );

  const questionQueue = useMemo(() => {
    if (quizMode === 'express' && !hasExpressMetadata) {
      return seededShuffle(questions, sessionSeed);
    }
    return buildQuestionQueue(questions, quizMode, sessionSeed, extendedFromExpress);
  }, [quizMode, hasExpressMetadata, sessionSeed, extendedFromExpress]);

  const safeCurrentIndex = Math.min(
    currentIndex,
    Math.max(0, questionQueue.length - 1),
  );

  const answeredInActiveMode = useMemo(
    () => activeQuestions.filter((q) => isValidScore(answers[q.id] ?? null)).length,
    [activeQuestions, answers],
  );

  const hasAnyUserData = useMemo(
    () =>
      persistOptIn ||
      Object.keys(answers).length > 0 ||
      Object.keys(questionWeights).length > 0,
    [persistOptIn, answers, questionWeights],
  );

  const results = useMemo(() => {
    if (view !== 'results') {
      return [];
    }
    return calculateResults(
      candidates,
      themes,
      activeQuestions,
      positions,
      answers,
      questionWeights,
      {
        redlineStrictMode,
        weightingMode,
        excludeHistoricalPre2025,
      },
    );
  }, [
    view,
    activeQuestions,
    answers,
    questionWeights,
    redlineStrictMode,
    weightingMode,
    excludeHistoricalPre2025,
  ]);

  const navigate = useCallback((nextView: AppView) => {
    setView(nextView);
    if (typeof window !== 'undefined') {
      const targetHash = viewToHash(nextView);
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ view: nextView }, '', targetHash);
        } catch {
          // Ignore restricted history API contexts
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Synchronise le bouton Retour/Avancer du navigateur sans rechargement réseau
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initialHash = viewToHash(view);
    if (!window.location.hash) {
      try {
        window.history.replaceState({ view }, '', initialHash);
      } catch {
        // Ignore restricted history API contexts
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const next = parseViewFromHash(window.location.hash, answeredInActiveMode > 0);
      setView(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [answeredInActiveMode]);

  // Prévient la perte accidentelle des réponses en RAM lors d'un rechargement involontaire
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (answeredInActiveMode === 0 || persistOptIn) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [answeredInActiveMode, persistOptIn]);

  const handleSelectAnswer = (questionId: string, score: NullableScore) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleSetQuestionImportance = (
    questionId: string,
    importance: QuestionImportance,
  ) => {
    setQuestionWeights((prev) => {
      const next = { ...prev };
      if (importance === 'normal') {
        delete next[questionId];
      } else {
        next[questionId] = importance;
      }
      return next;
    });
  };

  const handleTogglePersistOptIn = (checked: boolean) => {
    setPersistOptIn(checked);
    const storage = getSafeLocalStorage();
    if (!checked) {
      clearOptInSession(storage);
    } else {
      saveOptInSession(storage, {
        quizMode,
        extendedFromExpress,
        sessionSeed,
        answers,
        questionWeights,
        excludeHistoricalPre2025,
        redlineStrictMode,
        weightingMode,
      });
    }
  };

  const handleSelectQuizMode = (nextMode: QuizMode) => {
    if (nextMode === quizMode) return;
    setQuizMode(nextMode);
    setExtendedFromExpress(false);
    setCurrentIndex(0);
  };

  const handleExtendToFull = () => {
    if (quizMode === 'full' || !hasExpressMetadata || complementaryCount === 0) {
      navigate('quiz');
      return;
    }
    setExtendedFromExpress(true);
    setQuizMode('full');
    setCurrentIndex(expressCount);
    navigate('quiz');
  };

  const handleClearAllSession = () => {
    clearOptInSession(getSafeLocalStorage());
    setPersistOptIn(false);
    setAnswers({});
    setQuestionWeights({});
    setCurrentIndex(0);
    setExtendedFromExpress(false);
    setExcludeHistoricalPre2025(false);
    setRedlineStrictMode('strict');
    setWeightingMode('theme-equal');
    setSessionSeed(createSessionSeed());
    if (view === 'results' || view === 'priorities') {
      navigate('home');
    }
  };

  const handleShellClick = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const targetEl = event.target as HTMLElement | null;
    const anchor = targetEl?.closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor || anchor.dataset.externalConfirmed === 'true') return;

    const rawHref = anchor.getAttribute('href') ?? '';
    if (!/^https?:\/\//i.test(rawHref)) return;

    try {
      const parsed = new URL(rawHref, window.location.href);
      if (parsed.origin === window.location.origin) return;
      event.preventDefault();
      const label = anchor.textContent?.replace(/\s*↗\s*$/, '').trim() || undefined;
      setExternalExitTarget({ url: parsed.href, label });
    } catch {
      // Ignore malformed href
    }
  }, []);

  return (
    <div className="app-shell" onClick={handleShellClick}>
      <DisclaimerBanner />
      <NetworkStatusBanner
        status={networkStatus}
        hasUnsavedAnswers={answeredInActiveMode > 0}
        persistOptIn={persistOptIn}
        onEnablePersistOptIn={() => handleTogglePersistOptIn(true)}
      />
      <Header
        currentView={view}
        quizMode={quizMode}
        answeredCount={answeredInActiveMode}
        totalQuestions={activeQuestions.length}
        persistOptIn={persistOptIn}
        hasUserData={hasAnyUserData}
        onNavigate={navigate}
        onClearSession={handleClearAllSession}
      />

      <main id="main-content" tabIndex={-1}>
        {view === 'home' && (
          <HomeView
            themes={themes}
            questions={questions}
            candidates={candidates}
            positions={positions}
            quizMode={quizMode}
            expressCount={expressCount}
            answeredCount={answeredInActiveMode}
            totalActiveQuestions={activeQuestions.length}
            persistOptIn={persistOptIn}
            onSelectQuizMode={handleSelectQuizMode}
            onTogglePersistOptIn={handleTogglePersistOptIn}
            onStartQuiz={() => navigate('quiz')}
            onViewResults={() => navigate('results')}
            onOpenMethodology={() => navigate('methodology')}
          />
        )}

        {view === 'quiz' && (
          <QuestionnaireView
            themes={themes}
            questions={questionQueue}
            quizMode={quizMode}
            complementaryCount={complementaryCount}
            sessionSeed={sessionSeed}
            currentIndex={safeCurrentIndex}
            answers={answers}
            questionWeights={questionWeights}
            onSelectAnswer={handleSelectAnswer}
            onSetImportance={handleSetQuestionImportance}
            onChangeIndex={setCurrentIndex}
            onExtendToFull={handleExtendToFull}
            onFinishToPriorities={() => navigate('priorities')}
            onViewResults={() => navigate('results')}
            onReset={handleClearAllSession}
          />
        )}

        {view === 'priorities' && (
          <PrioritiesView
            themes={themes}
            questions={activeQuestions}
            answers={answers}
            questionWeights={questionWeights}
            answeredCount={answeredInActiveMode}
            totalQuestions={activeQuestions.length}
            onSelectAnswer={handleSelectAnswer}
            onSetImportance={handleSetQuestionImportance}
            onBackToQuiz={() => navigate('quiz')}
            onShowResults={() => navigate('results')}
          />
        )}

        {view === 'results' && (
          <ResultsView
            results={results}
            themes={themes}
            questions={activeQuestions}
            candidates={candidates}
            positions={positions}
            userAnswers={answers}
            questionWeights={questionWeights}
            quizMode={quizMode}
            complementaryCount={complementaryCount}
            redlineStrictMode={redlineStrictMode}
            weightingMode={weightingMode}
            excludeHistoricalPre2025={excludeHistoricalPre2025}
            persistOptIn={persistOptIn}
            onChangeRedlineStrictMode={setRedlineStrictMode}
            onChangeWeightingMode={setWeightingMode}
            onToggleExcludeHistoricalPre2025={setExcludeHistoricalPre2025}
            onTogglePersistOptIn={handleTogglePersistOptIn}
            onExtendToFull={handleExtendToFull}
            onEditPriorities={() => navigate('priorities')}
            onEditAnswers={() => navigate('quiz')}
            onReset={handleClearAllSession}
          />
        )}

        {view === 'methodology' && (
          <MethodologyView
            themes={themes}
            questions={questions}
            candidates={candidates}
            positions={positions}
            expressCount={expressCount}
            onStartQuiz={() => navigate('quiz')}
          />
        )}
      </main>

      <Footer
        onOpenMethodology={() => navigate('methodology')}
        compact={view === 'quiz'}
      />

      <ExternalExitModal
        target={externalExitTarget}
        onClose={() => setExternalExitTarget(null)}
      />
    </div>
  );
}
export default App;
