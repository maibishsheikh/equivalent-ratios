import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { simFeedback } from '../../utils/narration.js';

const ROUNDS = [
  {
    base: '2 : 3',
    cards: [
      { id: 0, text: '4 : 6', isImposter: false, scale: '×2' },
      { id: 1, text: '6 : 9', isImposter: false, scale: '×3' },
      { id: 2, text: '8 : 15', isImposter: true, scale: 'Wrong!', reason: '2 × 4 = 8, but 3 × 4 = 12 (not 15!)', corrected: '8 : 12' },
      { id: 3, text: '10 : 15', isImposter: false, scale: '×5' },
    ],
  },
  {
    base: '3 : 5',
    cards: [
      { id: 0, text: '6 : 10', isImposter: false, scale: '×2' },
      { id: 1, text: '9 : 14', isImposter: true, scale: 'Wrong!', reason: '3 × 3 = 9, but 5 × 3 = 15 (not 14!)', corrected: '9 : 15' },
      { id: 2, text: '12 : 20', isImposter: false, scale: '×4' },
      { id: 3, text: '15 : 25', isImposter: false, scale: '×5' },
    ],
  },
  {
    base: '4 : 7',
    cards: [
      { id: 0, text: '8 : 14', isImposter: false, scale: '×2' },
      { id: 1, text: '12 : 21', isImposter: false, scale: '×3' },
      { id: 2, text: '16 : 28', isImposter: false, scale: '×4' },
      { id: 3, text: '20 : 32', isImposter: true, scale: 'Wrong!', reason: '4 × 5 = 20, but 7 × 5 = 35 (not 32!)', corrected: '20 : 35' },
    ],
  },
];

export default function SpotErrorStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const round = ROUNDS[currentIdx];
  const imposterCard = round.cards.find(c => c.isImposter);

  function handleSelectCard(card) {
    setSelectedId(card.id);

    if (card.isImposter) {
      sounds.correct();
      setIsSuccess(true);
      narrate(simFeedback(true));
    } else {
      sounds.wrong();
      setIsSuccess(false);
      narrate(simFeedback(false));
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
      setSelectedId(null);
      setIsSuccess(false);
    }
  }

  return (
    <div className="station-wrap">
      <div className="station-header">
        <div>
          <h3 className="station-title subheadline">Station D: Ratio Detective: Spot the Imposter</h3>
          <span className="station-target-label">Case File {currentIdx + 1} of {ROUNDS.length}</span>
        </div>
        <div className="station-target-box">
          <span className="station-target-label">Original Base Recipe:</span>
          <span className="station-target-num">{round.base}</span>
        </div>
      </div>

      <div className="station-instruction-banner">
        🔎 Three of the recipe jars below are true equivalent ratios of <strong>{round.base}</strong>. One jar broke the rule! Click the imposter!
      </div>

      {/* Cards Grid */}
      <div className="spot-cards-grid">
        {round.cards.map((card) => {
          const isSelected = selectedId === card.id;
          let cardClass = 'spot-recipe-card';
          if (isSelected) {
            cardClass += card.isImposter ? ' selected-imposter' : ' selected-not-imposter';
          }

          return (
            <div
              key={card.id}
              className={cardClass}
              onClick={() => !isSuccess && handleSelectCard(card)}
              role="button"
              tabIndex={0}
            >
              <div style={{ fontSize: '2rem' }}>{card.isImposter && isSelected ? '🕵️‍♂️' : '🥣'}</div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.4rem', color: '#fff' }}>
                {card.text}
              </span>
              {isSelected && card.isImposter && (
                <span style={{ fontSize: '0.85rem', color: 'var(--green-light)', fontWeight: 700 }}>
                  🚨 Imposter Caught!
                </span>
              )}
              {isSelected && !card.isImposter && (
                <span style={{ fontSize: '0.85rem', color: 'var(--red-light)', fontWeight: 700 }}>
                  ✓ This one is valid ({card.scale})
                </span>
              )}
            </div>
          );
        })}
      </div>

      {isSuccess && (
        <div className="station-success">
          <span className="success-icon">🏆</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--green-light)', margin: 0 }}>
            Detective Case Solved!
          </h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            <strong>{imposterCard.text}</strong> was the imposter! {imposterCard.reason} The correct ratio is <strong>{imposterCard.corrected}</strong>.
          </p>
          <button className="btn-green" onClick={handleNext} style={{ marginTop: '6px' }}>
            {completedRounds + 1 >= ROUNDS.length ? 'Complete Station D ✓' : 'Next Detective Case →'}
          </button>
        </div>
      )}
    </div>
  );
}
