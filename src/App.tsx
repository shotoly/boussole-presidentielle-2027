import { useEffect, useMemo, useState } from 'react';
import themesData from './data/themes.json';
import questionsData from './data/questions.json';
import candidatesData from './data/candidates.json';
import positionsData from './data/positions.json';
import { calculateResults, isValidScore } from './engine/scoring';
import {
  buildQuestionQueue,
  clearOptInSession,
  createSessionSeed,
  loadOptInSession,
  saveOptInSession,
  seededShuffle,
} from './engine/session';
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
import { Header } from './components/Header';
import type { AppView } from './components/Header';
import { Footer } from './components/Footer';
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
  home: 'Boussole 2027 — Comparateur citoyen des programmes présidentiels',
  quiz: 'Questionnaire | Boussole 2027',
  priorities: 'Priorités (×2) & Lignes rouges | Boussole 2027',
  results: 'Vos résultats et comparatif sourcé | Boussole 2027',
  methodology: 'Méthodologie et sources | Boussole 2027',
};

export function App() {
  const restoredSession = useMemo(() => loadOptInSession(getSafeLocalStorage()), []);

  const [view, setView] = useState<AppView>('home');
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

  useEffect(() => {
    document.title = VIEW_TITLES[view];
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

  const results = useMemo(
    () =>
      calculateResults(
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
      ),
    [
      activeQuestions,
      answers,
      questionWeights,
      redlineStrictMode,
      weightingMode,
      excludeHistoricalPre2025,
    ],
  );

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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

  return (
    <div className="app-shell">
      <DisclaimerBanner />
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

      <Footer onOpenMethodology={() => navigate('methodology')} />
    </div>
  );
}
export default App;
