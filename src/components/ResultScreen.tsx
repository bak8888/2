import type { Fortune } from '../utils/generateFortune';

type Props = { fortune: Fortune; onReset: () => void };

export default function ResultScreen({ fortune, onReset }: Props) {
  return <main className="screen result fade-in">
    <section className="result-card ritual-border">
      <p className="eyebrow">일주일 금기록</p><h1>{fortune.title}</h1>
      <h2>일주일 총평</h2><p>{fortune.summary}</p>
      <div className="detail-grid">{fortune.details.map((detail) => <span key={detail}>{detail}</span>)}</div>
      <h2>요일별 금기</h2><ul className="taboo-list">{fortune.weekdayTaboos.map((item) => <li key={item.day}><strong>{item.day}</strong><span>{item.text}</span></li>)}</ul>
      <h2>이번 주 절대 금기</h2><p className="absolute">{fortune.absoluteTaboo}</p>
      <p className="last-line">{fortune.finalWarning}</p>
      <button onClick={onReset}>다시 금기록을 연다</button>
    </section>
  </main>;
}
