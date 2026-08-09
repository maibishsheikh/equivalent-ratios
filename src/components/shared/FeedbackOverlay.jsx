import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className="feedback-backdrop" role="dialog" aria-modal="true" onClick={onContinue}>
      <div className={`feedback-card anim-bounce-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
        <div className="feedback-icon" aria-hidden="true">
          {isCorrect ? '🎉' : '🤔'}
        </div>
        <h2 className="feedback-title">
          {isCorrect ? 'Correct! 🎉' : 'Not Quite!'}
        </h2>
        {explanation && (
          <p className="feedback-explain">{explanation}</p>
        )}
        <div className="feedback-tip">Tap anywhere to continue →</div>
      </div>
    </div>
  );
}
