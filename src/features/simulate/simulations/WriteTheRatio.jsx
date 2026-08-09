// src/features/simulate/simulations/WriteTheRatio.jsx
// Mission 3 — Fix the Recipe Card. Ratio analogue of the reference
// NumberSentence station: type the missing term of an equivalent-ratio
// equation using the number pad, reframed as restoring a smudged recipe
// card. Same math as the original station.
import React, { useState, useEffect, useRef } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';
import { pickIngredient, CORRECT_FEEDBACK, WRONG_FEEDBACK, pickPhrase } from '../simulateTheme.js';

const ROUNDS = 3;

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genRound(round) {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const k = randInt(2, 5);
  const c = a * k;
  const d = b * k;
  const findD = Math.random() > 0.5;
  const ctx = pickIngredient(round);
  return { a, b, k, c, d, findD, answer: findD ? d : c, ctx };
}

export default function WriteTheRatio({ onComplete, onRoundResult }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);
  const [feedback, setFeedback]   = useState('');
  const feedbackIdxRef = useRef(-1);

  const newRound = (r) => { setSetup(genRound(r)); setValue(''); setConfirmed(false); setFeedback(''); };
  useEffect(() => { newRound(0); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;

  const handleSubmit = () => {
    if (!value || confirmed) return;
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

      <p className="sim-instruction">🩹 Zara's recipe card got smudged — fill in the missing amount!</p>

      <div className="recipe-card-smudged">
        <div className="recipe-card-smudge-stain" aria-hidden="true" />
        <div className="ingredient-legend" style={{ marginBottom: 6 }}>
          <span>{setup.ctx.emojiA} {setup.ctx.labelA}</span>
          <span className="ingredient-legend-sep">:</span>
          <span>{setup.ctx.emojiB} {setup.ctx.labelB}</span>
        </div>
        <div className="number-sentence">
          <span className="ns-num">{setup.a}</span>
          <span className="ns-op">:</span>
          <span className="ns-num">{setup.b}</span>
          <span className="ns-op">=</span>
          <span className={setup.findD ? 'ns-num' : 'ns-blank'}>{setup.findD ? setup.c : (value || '?')}</span>
          <span className="ns-op">:</span>
          <span className={setup.findD ? 'ns-blank' : 'ns-num'}>{setup.findD ? (value || '?') : setup.d}</span>
        </div>
      </div>

      {!confirmed && <NumberPad value={value} onChange={setValue} onSubmit={handleSubmit} />}

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!value} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div className={`coach-banner ${isCorrect ? 'correct' : 'wrong'}`}>
              {feedback}
              {!isCorrect && <span className="coach-banner-answer"> Answer: {setup.answer}</span>}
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
