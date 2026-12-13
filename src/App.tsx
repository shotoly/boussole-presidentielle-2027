import { useEffect, useMemo, useState } from 'react';
import themesData from './data/themes.json';
import questionsData from './data/questions.json';
import candidatesData from './data/candidates.json';
import positionsData from './data/positions.json';
import { calculateResults, isValidScore } from './engine/scoring';
import type {
  Candidate,
  CandidatePosition,
  NullableScore,
  PriorityThemes,
  Question,
  Theme,
  UserAnswers,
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

const STORAGE_KEY = 'boussole-2027-state-v1';

const themes = themesData as Theme[];
const questions = questionsData as Question[];
const candidates = candidatesData as Candidate[];
const positions = positionsData as CandidatePosition[];

interface PersistedState {
  answers: UserAnswers;
  priorityThemes: PriorityThemes;
}

function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: {}, priorityThemes: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const validAnswers: UserAnswers = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        if (v === null || isValidScore(v)) {
          validAnswers[k] = v;
        }
      }
    }
    const validPriorities: PriorityThemes = {};
    if (parsed.priorityThemes && typeof parsed.priorityThemes === 'object') {
      for (const [k, v] of Object.entries(parsed.priorityThemes)) {
        if (typeof v === 'boolean') {
          validPriorities[k] = v;
        }
      }
    }
    return { answers: validAnswers, priorityThemes: validPriorities };
  } catch {
    return { answers: {}, priorityThemes: {} };
  }
}

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Boussole 2027 — Comparateur citoyen des programmes présidentiels',
  quiz: 'Questionnaire | Boussole 2027',
  priorities: 'Thèmes prioritaires (×2) | Boussole 2027',
  results: 'Vos résultats et comparatif sourcé | Boussole 2027',
  methodology: 'Méthodologie et sources | Boussole 2027',
};

export function App() {
  const initial = useMemo(() => loadPersistedState(), []);
  const [view, setView] = useState<AppView>('home');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswers>(initial.answers);
  const [priorityThemes, setPriorityThemes] = useState<PriorityThemes>(initial.priorityThemes);

  useEffect(() => {
    document.title = VIEW_TITLES[view];
  }, [view]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers, priorityThemes }),
      );
    } catch {
      // Ignorer si stockage local indisponible (navigation privée stricte)
    }
  }, [answers, priorityThemes]);

  const answeredCount = useMemo(
    () =>
      questions.filter((q) => {
        const val = answers[q.id];
        return val !== undefined && val !== null;
      }).length,
    [answers],
  );

  const results = useMemo(
    () =>
      calculateResults(
        candidates,
        themes,
        questions,
        positions,
        answers,
        priorityThemes,
      ),
    [answers, priorityThemes],
  );

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectAnswer = (questionId: string, score: NullableScore) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleTogglePriority = (themeId: string) => {
    setPriorityThemes((prev) => ({ ...prev, [themeId]: !prev[themeId] }));
  };

  const handleReset = () => {
    setAnswers({});
    setPriorityThemes({});
    setCurrentIndex(0);
    navigate('quiz');
  };

  return (
    <div className="app-shell">
      <DisclaimerBanner />
      <Header
        currentView={view}
        answeredCount={answeredCount}
        totalQuestions={questions.length}
        onNavigate={navigate}
      />

      <main id="main-content" tabIndex={-1}>
        {view === 'home' && (
          <HomeView
            themes={themes}
            candidates={candidates}
            answeredCount={answeredCount}
            totalQuestions={questions.length}
            onStartQuiz={() => navigate('quiz')}
            onViewResults={() => navigate('results')}
            onOpenMethodology={() => navigate('methodology')}
          />
        )}

        {view === 'quiz' && (
          <QuestionnaireView
            themes={themes}
            questions={questions}
            currentIndex={currentIndex}
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
            onChangeIndex={setCurrentIndex}
            onFinishToPriorities={() => navigate('priorities')}
            onReset={handleReset}
          />
        )}

        {view === 'priorities' && (
          <PrioritiesView
            themes={themes}
            priorityThemes={priorityThemes}
            answeredCount={answeredCount}
            totalQuestions={questions.length}
            onTogglePriority={handleTogglePriority}
            onBackToQuiz={() => navigate('quiz')}
            onShowResults={() => navigate('results')}
          />
        )}

        {view === 'results' && (
          <ResultsView
            results={results}
            themes={themes}
            questions={questions}
            candidates={candidates}
            positions={positions}
            userAnswers={answers}
            priorityThemes={priorityThemes}
            onTogglePriority={handleTogglePriority}
            onEditAnswers={() => navigate('quiz')}
            onReset={handleReset}
          />
        )}

        {view === 'methodology' && (
          <MethodologyView
            candidates={candidates}
            onStartQuiz={() => navigate('quiz')}
          />
        )}
      </main>

      <Footer onOpenMethodology={() => navigate('methodology')} />
    </div>
  );
}
export default App;
