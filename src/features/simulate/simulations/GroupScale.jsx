// src/features/simulate/simulations/GroupScale.jsx
// Mission 1 — Pack Snack Bags. Ratio analogue of the reference GroupCount
// station: drag (or tap) batches into snack bags to fill them, then find
// the scaled-up total of one ingredient. Same math as the original
// station — only the presentation is now story-driven and drag-based.
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import { pickIngredient, CORRECT_FEEDBACK, WRONG_FEEDBACK, pickPhrase } from '../simulateTheme.js';

const ROUNDS = 3;

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genRound(round) {
  const a = randInt(2, 4);
  const b = randInt(2, 4);
  const k = randInt(3, 5);
  const findA = Math.random() > 0.5;
  const ctx = pickIngredient(round);
  return { a, b, k, totalA: a * k, totalB: b * k, findA, ctx };
}

function genOptions(total) {
  const opts = new Set([total]);
  for (const off of [1, 2, 3, -1, -2, -3]) {
    if (opts.size >= 4) break;
    const c = total + off;
    if (c > 0) opts.add(c);
  }
  while (opts.size < 4) opts.add(total + randInt(4, 8));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function GroupScale({ onComplete, onRoundResult }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [filled, setFilled]       = useState(0);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);
  const [justFilled, setJustFilled] = useState(-1);
  const [feedback, setFeedback]   = useState('');
  const feedbackIdxRef = useRef(-1);
  const bagRowRef = useRef(null);

  const newRound = (r) => {
    const s = genRound(r);
    const target = s.findA ? s.totalA : s.totalB;
    setSetup(s); setFilled(0); setSelected(null); setConfirmed(false); setFeedback('');
    setOptions(genOptions(target));
  };
  useEffect(() => { newRound(0); }, []);
  if (!setup) return null;

  const target = setup.findA ? setup.totalA : setup.totalB;
  const targetLabel = setup.findA ? setup.ctx.labelA : setup.ctx.labelB;
  const targetEmoji = setup.findA ? setup.ctx.emojiA : setup.ctx.emojiB;
  const allFilled = filled >= setup.k;
  const isCorrect = selected === target;
  const batchGlyphs = setup.ctx.emojiA.repeat(setup.a) + setup.ctx.emojiB.repeat(setup.b);
  const bagGlyph = setup.ctx.emojiA + setup.ctx.emojiB; // compact pair — fits the small fixed-size bag icon

  const fillNextBag = () => {
    if (filled >= setup.k || confirmed) return;
    sounds.click();
    setJustFilled(filled);
    setFilled(f => f + 1);
    setTimeout(() => setJustFilled(-1), 420);
  };

  // Drop-zone check: works for both mouse and touch drag-end events.
  const handleScoopDragEnd = (event) => {
    const point = event.changedTouches ? event.changedTouches[0] : event;
    const rect = bagRowRef.current?.getBoundingClientRect();
    if (rect && point.clientX >= rect.left && point.clientX <= rect.right &&
        point.clientY >= rect.top && point.clientY <= rect.bottom) {
      fillNextBag();
    }
  };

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

      <p className="sim-instruction">
        {allFilled
          ? `How many ${targetEmoji} ${targetLabel} in total?`
          : `Drag a batch into each bag — every batch has ${setup.ctx.emojiA} ${setup.a} : ${setup.ctx.emojiB} ${setup.b}!`}
      </p>

      {!allFilled && (
        <div className="ingredient-shelf">
          <motion.div
            className="drag-scoop"
            drag
            dragSnapToOrigin
            dragElastic={0.5}
            whileDrag={{ scale: 1.15, zIndex: 20 }}
            onDragEnd={(event) => handleScoopDragEnd(event)}
          >
            {batchGlyphs}
          </motion.div>
          <span className="ingredient-shelf-label">Ingredient Shelf — drag or tap a bag →</span>
        </div>
      )}

      <div className="basket-row" ref={bagRowRef}>
        {Array.from({ length: setup.k }).map((_, i) => (
          <motion.div
            key={i}
            className={`basket-item${i < filled ? ' filled' : ''}`}
            onClick={() => i === filled && fillNextBag()}
            animate={i === justFilled ? { scale: [1, 1.22, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            <div className="basket-icon">{i < filled ? bagGlyph : '🥡'}</div>
            <div className="basket-count">{i < filled ? `${setup.a}:${setup.b}` : '?'}</div>
          </motion.div>
        ))}
      </div>

      {allFilled && (
        <>
          <div className="running-sentence">{setup.k} bags × ({setup.ctx.emojiA}{setup.a} : {setup.ctx.emojiB}{setup.b}) = ?</div>
          <div className="options-grid">
            {options.map(opt => {
              let cls = 'option-btn';
              if (confirmed) {
                if (opt === target) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' disabled';
              } else if (selected === opt) cls += ' selected';
              return (
                <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
                  {targetEmoji} {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {allFilled && !confirmed && (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        )}
        {confirmed && (
          <>
            <div className={`coach-banner ${isCorrect ? 'correct' : 'wrong'}`}>
              {feedback}
              {!isCorrect && <span className="coach-banner-answer"> Answer: {targetEmoji} {target}</span>}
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
