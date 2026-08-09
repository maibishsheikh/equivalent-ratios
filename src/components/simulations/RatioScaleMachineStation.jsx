import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { simFeedback } from '../../utils/narration.js';

const ROUNDS = [
  { baseA: 2, baseB: 5, targetK: 4, labelA: 'Orange Juice 🍊', labelB: 'Sparkling Water 💧', colorA: '#e67e22', colorB: '#3498db' },
  { baseA: 3, baseB: 4, targetK: 3, labelA: 'Cocoa Powder 🍫', labelB: 'Warm Milk 🥛', colorA: '#795548', colorB: '#90caf9' },
  { baseA: 1, baseB: 6, targetK: 5, labelA: 'Berry Syrup 🍓', labelB: 'Lemonade 🍋', colorA: '#e91e63', colorB: '#ffeb3b' },
];

export default function RatioScaleMachineStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const round = ROUNDS[currentIdx];
  const scaledA = round.baseA * multiplier;
  const scaledB = round.baseB * multiplier;
  const targetA = round.baseA * round.targetK;
  const targetB = round.baseB * round.targetK;

  function handleSelectMultiplier(k) {
    sounds.click();
    setMultiplier(k);

    if (k === round.targetK) {
      sounds.correct();
      setIsSuccess(true);
      narrate(simFeedback(true));
    } else {
      setIsSuccess(false);
    }
  }

  function handleNext() {
    const next = completedRounds + 1;
    setCompletedRounds(next);

    if (next >= ROUNDS.length) {
      sounds.levelUp();
      onComplete?.();
    } else {
      setCurrentIdx((currentIdx + 1) % ROUNDS.length);
      setMultiplier(1);
      setIsSuccess(false);
    }
  }

  // Calculate percentage height for cylinders
  const heightA = Math.min(100, (scaledA / (round.baseA * 5)) * 100);
  const heightB = Math.min(100, (scaledB / (round.baseB * 5)) * 100);

  return (
    <div className="station-wrap scale-machine-wrap">
      <div className="station-header">
        <div>
          <h3 className="station-title subheadline">Station B: The Ratio Scale Machine</h3>
          <span className="station-target-label">Machine Order {currentIdx + 1} of {ROUNDS.length}</span>
        </div>
        <div className="station-target-box">
          <span className="station-target-label">Target Equivalent Ratio:</span>
          <span className="station-target-num">{targetA} : {targetB}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>(Scale ×{round.targetK})</span>
        </div>
      </div>

      <div className="station-instruction-banner">
        Base Ratio is <strong>{round.baseA} : {round.baseB}</strong>. Select the scale multiplier to power up the machine and match the target order!
      </div>

      {/* Multiplier Levers */}
      <div className="multiplier-control">
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--gold)' }}>
          ⚙️ Scale Factor (k):
        </span>
        <div className="multiplier-btn-group">
          {[1, 2, 3, 4, 5].map((k) => (
            <button
              key={k}
              className={`multiplier-btn ${multiplier === k ? 'active' : ''}`}
              onClick={() => handleSelectMultiplier(k)}
            >
              ×{k}
            </button>
          ))}
        </div>
      </div>

      {/* Machine Stage with fluid cylinders */}
      <div className="scale-machine-stage">
        {/* Column A */}
        <div className="scale-column">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: round.colorA }}>
            {scaledA} Cups
          </span>
          <div className="cylinder-tube">
            <div
              className="cylinder-fluid fluid-a"
              style={{ height: `${heightA}%`, backgroundColor: round.colorA }}
            />
          </div>
          <span className="station-target-label">{round.labelA}</span>
        </div>

        {/* Central scaling equation */}
        <div style={{ textAlign: 'center', alignSelf: 'center' }}>
          <div style={{ fontSize: '1.6rem', color: 'var(--gold)', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
            {round.baseA} : {round.baseB}
          </div>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)', margin: '4px 0' }}>
            × {multiplier} on both parts
          </div>
          <div style={{ fontSize: '2rem', color: multiplier === round.targetK ? 'var(--green-light)' : '#fff', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
            = {scaledA} : {scaledB}
          </div>
        </div>

        {/* Column B */}
        <div className="scale-column">
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: round.colorB }}>
            {scaledB} Cups
          </span>
          <div className="cylinder-tube">
            <div
              className="cylinder-fluid fluid-b"
              style={{ height: `${heightB}%`, backgroundColor: round.colorB }}
            />
          </div>
          <span className="station-target-label">{round.labelB}</span>
        </div>
      </div>

      {isSuccess && (
        <div className="station-success">
          <span className="success-icon">✨</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--green-light)', margin: 0 }}>
            Proportion Scaled Perfectly!
          </h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {round.baseA} : {round.baseB} × {round.targetK} = <strong>{targetA} : {targetB}</strong>!
          </p>
          <button className="btn-green" onClick={handleNext} style={{ marginTop: '6px' }}>
            {completedRounds + 1 >= ROUNDS.length ? 'Complete Station B ✓' : 'Next Scaling Mission →'}
          </button>
        </div>
      )}
    </div>
  );
}
