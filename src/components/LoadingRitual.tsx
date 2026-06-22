import { useEffect, useState } from 'react';
import { loadingMessages } from '../data/fortunes';

export default function LoadingRitual() {
  const [message, setMessage] = useState(loadingMessages[0]);
  useEffect(() => {
    const id = window.setInterval(() => setMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]), 900);
    return () => window.clearInterval(id);
  }, []);
  return <main className="screen loading fade-in">
    <div className="talisman t1">禁</div><div className="talisman t2">厄</div><div className="talisman t3">符</div>
    <div className="smoke s1" /><div className="smoke s2" /><div className="smoke s3" />
    <div className="shaman"><div className="hat"/><div className="head"/><div className="body"/><div className="hands"/></div>
    <div className="candles"><span/><span/><span/></div>
    <h2>당신의 일주일을 들여다보는 중…</h2><p className="glitch-text">{message}</p>
  </main>;
}
