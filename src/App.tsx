import { useState } from 'react';
import IntroForm from './components/IntroForm';
import JumpScare from './components/JumpScare';
import LoadingRitual from './components/LoadingRitual';
import ResultScreen from './components/ResultScreen';
import { generateFortune, type Fortune, type UserInfo } from './utils/generateFortune';

type Phase = 'intro' | 'loading' | 'jump' | 'result';

export default function App() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [fortune, setFortune] = useState<Fortune | null>(null);

  const start = (user: UserInfo) => {
    setFortune(generateFortune(user));
    setPhase('loading');
    const loadingMs = 4000 + Math.random() * 2000;
    window.setTimeout(() => setPhase('jump'), loadingMs);
    window.setTimeout(() => setPhase('result'), loadingMs + 1200);
  };

  if (phase === 'loading') return <LoadingRitual />;
  if (phase === 'jump') return <JumpScare />;
  if (phase === 'result' && fortune) return <ResultScreen fortune={fortune} onReset={() => setPhase('intro')} />;
  return <IntroForm onStart={start} />;
}
