import { useEffect, useRef } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { useQuizSession } from './hooks/useQuizSession';
import { FormScreen } from './components/quiz/FormScreen';
import { ResultScreen } from './components/result/ResultScreen';
import { QuizScreen } from './components/quiz/QuizScreen';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  const session = useQuizSession();
  const { screen } = session.state;

  // Aplikasi tidak punya rute selain "/" (ARCHITECTURE 5.4).
  useEffect(() => {
    if (window.location.pathname !== '/') window.history.replaceState(null, '', '/');
  }, []);

  // Setiap pergantian layar dimulai dari atas (FR-03).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
  }, [screen]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar mode={screen === 'landing' ? 'active' : 'locked'} onStart={session.startQuiz} />
      <main className="flex-1">
        {screen === 'landing' && <LandingPage onStart={session.startQuiz} />}
        {screen === 'quiz' && <QuizScreen session={session} />}
        {screen === 'form' && <FormScreen session={session} />}
        {screen === 'result' && <ResultScreen session={session} />}
      </main>
      {screen === 'landing' && <Footer />}
    </div>
  );
}
