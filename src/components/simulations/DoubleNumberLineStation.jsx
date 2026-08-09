import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { simFeedback } from '../../utils/narration.js';

const ROUNDS = [
  { unitA: 2, unitB: 3, targetStep: 4, nameA: 'Cups of Flour 🌾', nameB: 'Cups of Sugar 🍬', maxSteps: 6 },
  { unitA: 3, unitB: 5, targetStep: 3, nameA: 'Peanuts 🥜', nameB: 'Raisins 🍇', maxSteps: 6 },
  { unitA: 1, unitB: 4, targetStep: 5, nameA: 'Liters of Paint 🎨', nameB: 'Square Meters 📐', maxSteps: 6 },
];

export default function DoubleNumberLineStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [step, setStep] = useState(1);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const round = ROUNDS[currentIdx];
  const valA = round.unitA * step;
  const valB = round.unitB * step;
  const targetA = round.unitA * round.targetStep;
  const targetB = round.unitB * round.targetStep;

  function handleSliderChange(e) {
    const newStep = Number(e.target.value);
    setStep(newStep);
    sounds.click();

    if (newStep === round.targetStep) {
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
      setStep(1);
      setIsSuccess(false);
    }
  }

  const stepsArray = Array.from({ length: round.maxSteps }, (_, i) => i + 1);

  return (
    <div className="station-wrap dnl-station-body">
      <div className="station-header">
        <div>
          <h3 className="station-title subheadline">Station C: Double Number Line Lab</h3>
          <span className="station-target-label">Investigation {currentIdx + 1} of {ROUNDS.length}</span>
        </div>
        <div className="station-target-box">
          <span className="station-target-label">Target Proportional Pair:</span>
          <span className="station-target-num">{targetA} : {targetB}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>(Step #{round.targetStep})</span>
        </div>
      </div>

      <div className="station-instruction-banner">
        Slide along the double number line to align the matching ticks and discover the equivalent ratio for <strong>{targetA} {round.nameA}</strong>!
      </div>

      {/* Interactive Track Area */}
      <div className="interactive-slider-track">
        {/* Top Number Line */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ffb74d', fontWeight: 800, fontSize: '0.9rem', marginBottom: '6px' }}>
            <span>{round.nameA}</span>
            <span style={{ color: step === round.targetStep ? 'var(--green-light)' : '#ffb74d' }}>
              Current: {valA}
            </span>
          </div>
          <div style={{ position: 'relative', height: '36px', display: 'flex', alignItems: 'center' }}>
            <div style={{ position: 'absolute', width: '100%', height: '4px', background: '#ffb74d', borderRadius: '2px' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              {stepsArray.map((s) => {
                const tickA = s * round.unitA;
                const isSelected = s === step;
                return (
                  <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.2s' }}>
                    <div style={{ width: isSelected ? '4px' : '2px', height: isSelected ? '16px' : '10px', background: isSelected ? 'var(--gold)' : '#fff' }} />
                    <span style={{ fontSize: isSelected ? '1rem' : '0.8rem', color: isSelected ? 'var(--gold)' : 'rgba(255,255,255,0.7)', fontWeight: isSelected ? 900 : 700 }}>
                      {tickA}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Range Slider Controller */}
        <div style={{ margin: '8px 0' }}>
          <input
            type="range"
            min={1}
            max={round.maxSteps}
            value={step}
            onChange={handleSliderChange}
            className="dnl-range-input"
            aria-label="Double Number Line Slider"
          />
        </div>

        {/* Bottom Number Line */}
        <div>
          <div style={{ position: 'relative', height: '36px', display: 'flex', alignItems: 'center' }}>
            <div style={{ position: 'absolute', width: '100%', height: '4px', background: '#64b5f6', borderRadius: '2px' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              {stepsArray.map((s) => {
                const tickB = s * round.unitB;
                const isSelected = s === step;
                return (
                  <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.2s' }}>
                    <span style={{ fontSize: isSelected ? '1rem' : '0.8rem', color: isSelected ? 'var(--gold)' : 'rgba(255,255,255,0.7)', fontWeight: isSelected ? 900 : 700, marginBottom: '2px' }}>
                      {tickB}
                    </span>
                    <div style={{ width: isSelected ? '4px' : '2px', height: isSelected ? '16px' : '10px', background: isSelected ? 'var(--gold)' : '#fff' }} />
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64b5f6', fontWeight: 800, fontSize: '0.9rem', marginTop: '6px' }}>
            <span>{round.nameB}</span>
            <span style={{ color: step === round.targetStep ? 'var(--green-light)' : '#64b5f6' }}>
              Current: {valB}
            </span>
          </div>
        </div>
      </div>

      {/* Alignment summary */}
      <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
        Selected Point: <strong style={{ color: step === round.targetStep ? 'var(--green-light)' : 'var(--gold)' }}>{valA} : {valB}</strong> (Scale × {step})
      </div>

      {isSuccess && (
        <div className="station-success">
          <span className="success-icon">🎯</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--green-light)', margin: 0 }}>
            Double Line Aligned!
          </h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            At position #{round.targetStep}, <strong>{targetA} {round.nameA}</strong> matches <strong>{targetB} {round.nameB}</strong> perfectly!
          </p>
          <button className="btn-green" onClick={handleNext} style={{ marginTop: '6px' }}>
            {completedRounds + 1 >= ROUNDS.length ? 'Complete Station C ✓' : 'Next Double Line Quest →'}
          </button>
        </div>
      )}
    </div>
  );
}
