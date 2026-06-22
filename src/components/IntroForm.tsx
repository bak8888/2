import { FormEvent, useState } from 'react';
import type { UserInfo } from '../utils/generateFortune';

type Props = { onStart: (user: UserInfo) => void };

export default function IntroForm({ onStart }: Props) {
  const [user, setUser] = useState<UserInfo>({ name: '', birthDate: '', birthTime: '', gender: '' });
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!user.name.trim()) return setError('이름 없는 자의 운명은 읽을 수 없습니다.');
    if (!user.birthDate || !user.birthTime || !user.gender) return setError('비어 있는 흔적이 있으면 금기록이 열리지 않습니다.');
    setError('');
    onStart({ ...user, name: user.name.trim() });
  };

  return <main className="screen intro fade-in">
    <section className="paper-card ritual-border">
      <p className="eyebrow">무당의 경고</p>
      <h1>칠일금기</h1>
      <p className="lead">좋은 말은 하지 않습니다. 앞으로 일주일, 당신이 피해야 할 것만 붉은 글씨로 남깁니다.</p>
      <form onSubmit={submit} className="intro-form">
        <label>이름<input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} placeholder="당신의 이름" /></label>
        <label>생년월일<input type="date" value={user.birthDate} onChange={(e) => setUser({ ...user, birthDate: e.target.value })} /></label>
        <label>태어난 시간<input type="time" value={user.birthTime} onChange={(e) => setUser({ ...user, birthTime: e.target.value })} /></label>
        <label>성별 선택<select value={user.gender} onChange={(e) => setUser({ ...user, gender: e.target.value })}>
          <option value="">선택하십시오</option><option>남성</option><option>여성</option><option>기타 / 선택 안 함</option>
        </select></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">금기를 확인한다</button>
      </form>
    </section>
  </main>;
}
