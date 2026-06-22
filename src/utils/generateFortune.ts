import { absoluteTaboos, avoidActions, avoidColors, avoidObjects, avoidPeople, avoidPlaces, avoidTimes, finalWarnings, weekdayTaboos } from '../data/fortunes';

export type UserInfo = { name: string; birthDate: string; birthTime: string; gender: string };
export type Fortune = { title: string; summary: string; weekdayTaboos: { day: string; text: string }[]; absoluteTaboo: string; finalWarning: string; details: string[] };

const days = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];

function hashText(text: string) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed: number) {
  let value = seed || 1;
  return () => {
    value = Math.imul(1664525, value) + 1013904223;
    return (value >>> 0) / 4294967296;
  };
}

function pick<T>(items: T[], random: () => number) {
  return items[Math.floor(random() * items.length) % items.length];
}

function pickMany<T>(items: T[], count: number, random: () => number) {
  const pool = [...items];
  return Array.from({ length: count }, () => pool.splice(Math.floor(random() * pool.length), 1)[0]);
}

export function generateFortune(user: UserInfo): Fortune {
  // 오늘 날짜와 입력값을 섞어 매일 조금씩 달라지는 개인화된 금기록을 만든다.
  const todayKey = new Date().toISOString().slice(0, 10);
  const randomSeed = Math.floor(Math.random() * 999_999);
  const random = seededRandom(hashText(`${user.name}|${user.birthDate}|${user.birthTime}|${user.gender}|${todayKey}|${randomSeed}`));
  const selectedTaboos = pickMany(weekdayTaboos, 7, random);
  const color = pick(avoidColors, random);
  const place = pick(avoidPlaces, random);
  const action = pick(avoidActions, random);
  const person = pick(avoidPeople, random);
  const time = pick(avoidTimes, random);
  const object = pick(avoidObjects, random);

  return {
    title: `${user.name}님, 이번 주에는 이것들을 피해야 합니다.`,
    summary: `당신의 주변에는 설명하기 어려운 기운이 맴돌고 있습니다. 특히 ${time}에는 새로운 시작보다 멈춤이 더 안전합니다. ${color}과 ${object}이 가까워질수록 말수를 줄이세요.`,
    weekdayTaboos: days.map((day, index) => ({ day, text: selectedTaboos[index] })),
    absoluteTaboo: pick(absoluteTaboos, random),
    finalWarning: pick(finalWarnings, random),
    details: [`피해야 할 색: ${color}`, `피해야 할 장소: ${place}`, `피해야 할 행동: ${action}`, `피해야 할 사람: ${person}`, `피해야 할 시간대: ${time}`, `피해야 할 물건: ${object}`],
  };
}
