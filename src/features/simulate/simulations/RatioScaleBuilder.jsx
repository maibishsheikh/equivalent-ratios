// src/features/simulate/simulations/RatioScaleBuilder.jsx
// Mission 2 — Bigger Orders. Ratio analogue of the reference ArrayBuilder
// station: find the missing number in the original-ratio / scale-factor /
// equivalent-ratio diagram, reframed as scaling Zara's recipe up to fill
// a bigger teacher order. Same math as the original station.
import React, { useState, useEffect, useRef } from 'react';
import Button from '../../../components/Button.jsx';
import EquivalentRatioDiagram from '../../../components/EquivalentRatioDiagram.jsx';
import { sounds } from '../../../utils/audio.js';
import { pickIngredient, CORRECT_FEEDBACK, WRONG_FEEDBACK, pickPhrase } from '../simulateTheme.js';

const ROUNDS = 3;
const SLOTS = ['a', 'b', 'c', 'd', 'k'];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genRound(round) {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const k = randInt(2, 5);
  const missing = SLOTS[Math.floor(Math.random() * SLOTS.length)];
  const ctx = pickIngredient(round);
  return { a, b, k, c: a * k, d: b * k, missing, ctx };
}

function correctFor(s) { return s[s.missing]; }

function genOptions(correct, max) {
  const opts = new Set([correct]);
  for (const off of [1, 2, -1, -2, 3, -3]) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0 && c <= max) opts.add(c);
  }
  while (opts.size < 4) opts.add(randInt(1, max));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function RatioScaleBuilder({ onComplete, onRoundResult }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);
  const [feedback, setFeedback]   = useState('');
  const feedbackIdxRef = useRef(-1);

  const newRound = (r) => {
    const s = genRound(r);
    const correct = correctFor(s);
    const max = s.missing === 'k' ? 10 : (s.missing === 'a' || s.missing === 'b') ? 14 : 100;
    setSetup(s);
    setOptions(genOptions(correct, max));
    setSelected(null);
    setConfirmed(false);
    setFeedback('');
  };
  useEffect(() => { newRound(0); }, []);
  if (!setup) return null;

  const correct   = correctFor(setup);
  const isCorrect = selected === correct;

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    if (isCorrect) {
      sounds.correct(); setScore(s => s + 1);
      const picked = pickPhrase(CORRECT_FEEDBACK, feedbackIdxRef.current);
      setFeedback(picked.text); feedbackIdxRef.current = picked.index;
      onRoundResult?.(true);
    } else {
      sounds.wrong();
      const picked = pickPhrase(WRONG_FEEDBACK, feedbackIdxRef.current);
      setFeedback(picked.text); feedbackIdxRef.current = picked.index;
      onRoundResult?.(false);
    }
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Order {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <div className="order-ticket-header">
        <span>📋 A teacher needs a bigger batch — find the missing number!</span>
      </div>

      <div className="ingredient-legend">
        <span>{setup.ctx.emojiA} {setup.ctx.labelA}</span>
        <span className="ingredient-legend-sep">:</span>
        <span>{setup.ctx.emojiB} {setup.ctx.labelB}</span>
      </div>

      <EquivalentRatioDiagram
        a={setup.a} b={setup.b} c={setup.c} d={setup.d} k={setup.k}
        missing={setup.missing}
        topLabel="Zara's Recipe"
        bottomLabel="Teacher's Order"
        animated
      />

      <div className="options-grid">
        {options.map(opt => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correct) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) cls += ' selected';
          return (
            <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div className={`coach-banner ${isCorrect ? 'correct' : 'wrong'}`}>
              {feedback}
              {!isCorrect && <span className="coach-banner-answer"> Answer: {correct}</span>}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish Mission ⭐' : 'Next Order →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
