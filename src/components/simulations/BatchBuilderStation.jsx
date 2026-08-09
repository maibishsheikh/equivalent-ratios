import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { simFeedback } from '../../utils/narration.js';

const CHALLENGES = [
  { targetK: 3, a: 2, b: 3, emojiA: '🥜', emojiB: '🍇', nameA: 'Peanuts', nameB: 'Raisins' },
  { targetK: 4, a: 1, b: 2, emojiA: '🍓', emojiB: '🫐', nameA: 'Strawberries', nameB: 'Blueberries' },
  { targetK: 3, a: 3, b: 4, emojiA: '🍫', emojiB: '🥨', nameA: 'Choco Chips', nameB: 'Pretzels' },
];

export default function BatchBuilderStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [batchCount, setBatchCount] = useState(0);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const challenge = CHALLENGES[currentIdx];
  const totalA = batchCount * challenge.a;
  const totalB = batchCount * challenge.b;
  const targetTotalA = challenge.targetK * challenge.a;
  const targetTotalB = challenge.targetK * challenge.b;

  const isMatched = batchCount === challenge.targetK;

  function addBatch() {
    if (batchCount >= 6) return;
    sounds.click();
    const newCount = batchCount + 1;
    setBatchCount(newCount);

    if (newCount === challenge.targetK) {
      sounds.correct();
      setIsSuccess(true);
      narrate(simFeedback(true));
    }
  }

  function removeBatch() {
    if (batchCount <= 0) return;
    sounds.click();
    setBatchCount(batchCount - 1);
    setIsSuccess(false);
  }

  function handleNextChallenge() {
    const nextRounds = completedRounds + 1;
    setCompletedRounds(nextRounds);

    if (nextRounds >= CHALLENGES.length) {
      sounds.levelUp();
      onComplete?.();
    } else {
      setCurrentIdx((currentIdx + 1) % CHALLENGES.length);
      setBatchCount(0);
      setIsSuccess(false);
    }
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <div>
          <h3 className="station-title subheadline">Station A: Batch Builder Bakery</h3>
          <span className="station-target-label">Challenge {currentIdx + 1} of {CHALLENGES.length}</span>
        </div>
        <div className="station-target-box">
          <span className="station-target-label">Target Ratio:</span>
          <span className="station-target-num">{targetTotalA} : {targetTotalB}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>({challenge.targetK} batches of {challenge.a}:{challenge.b})</span>
        </div>
      </div>

      <div className="station-instruction-banner">
        Pack batches with <strong>{challenge.a} {challenge.emojiA} : {challenge.b} {challenge.emojiB}</strong> into snack bags until you reach the target ratio!
      </div>

      <div className="batch-builder-body">
        {/* Dispenser Panel */}
        <div className="batch-dispenser-panel">
          <div style={{ fontSize: '2.4rem' }}>🥣</div>
          <button className="dispenser-btn" onClick={addBatch} disabled={isSuccess}>
            <span style={{ fontSize: '1.2rem' }}>➕ Pack 1 Batch</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--gold-light)' }}>
              {challenge.a} {challenge.emojiA} + {challenge.b} {challenge.emojiB}
            </span>
          </button>
          <button
            className="btn-outline"
            style={{ width: '100%', fontSize: '0.85rem', padding: '6px' }}
            onClick={removeBatch}
            disabled={batchCount === 0 || isSuccess}
          >
            ➖ Remove Batch
          </button>
        </div>

        {/* Packed Bags Zone */}
        <div>
          <div className="bags-grid">
            {batchCount === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center' }}>
                No bags packed yet. Click "Pack 1 Batch" to start!
              </div>
            ) : (
              Array.from({ length: batchCount }).map((_, i) => (
                <div key={i} className="snack-bag">
                  <span style={{ fontSize: '1.5rem' }}>🥡</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.85rem', color: 'var(--gold)' }}>
                    Bag #{i + 1}
                  </span>
                  <div style={{ display: 'flex', gap: '3px', fontSize: '0.9rem' }}>
                    <span>{challenge.emojiA.repeat(challenge.a)}</span>
                    <span style={{ color: 'var(--text-muted)' }}>:</span>
                    <span>{challenge.emojiB.repeat(challenge.b)}</span>
                  </div>
                  {!isSuccess && (
                    <button className="bag-remove-btn" onClick={removeBatch} title="Remove bag">✕</button>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Real-time stats bar */}
          <div className="batch-stats-bar">
            <div>
              <span className="station-target-label">Total Batches: </span>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{batchCount}</strong>
            </div>
            <div>
              <span className="station-target-label">Total {challenge.nameA}: </span>
              <strong style={{ color: '#ffb74d', fontSize: '1.1rem' }}>{totalA} {challenge.emojiA}</strong>
            </div>
            <div>
              <span className="station-target-label">Total {challenge.nameB}: </span>
              <strong style={{ color: '#64b5f6', fontSize: '1.1rem' }}>{totalB} {challenge.emojiB}</strong>
            </div>
            <div>
              <span className="station-target-label">Current Ratio: </span>
              <strong style={{ color: isMatched ? 'var(--green)' : 'var(--gold)', fontSize: '1.2rem' }}>
                {totalA} : {totalB}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {isSuccess && (
        <div className="station-success">
          <span className="success-icon">🎉</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--green-light)', margin: 0 }}>
            Batch Ratio Matched Perfectly!
          </h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {challenge.targetK} batches of {challenge.a}:{challenge.b} equals <strong>{targetTotalA}:{targetTotalB}</strong>!
          </p>
          <button className="btn-green" onClick={handleNextChallenge} style={{ marginTop: '6px' }}>
            {completedRounds + 1 >= CHALLENGES.length ? 'Complete Station A ✓' : 'Next Batch Challenge →'}
          </button>
        </div>
      )}
    </div>
  );
}
