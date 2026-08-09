// src/utils/shuffle.js

export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  // Sort into 10 districts, 10 questions per district
  const districts = Array.from({ length: 10 }, () => []);
  
  bank.forEach(q => {
    const d = q.district ?? 0;
    if (districts[d]) districts[d].push(q);
  });

  const session = [];
  districts.forEach(dQs => {
    session.push(...shuffle(dQs));
  });

  return session;
}
