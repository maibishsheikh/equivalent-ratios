import React from 'react';
import './QuestionRenderer.css';
import EquivalentRatioDiagram from '../shared/EquivalentRatioDiagram.jsx';
import RatioGroupsGrid from '../shared/RatioGroupsGrid.jsx';
import RatioTableVisual from '../shared/RatioTableVisual.jsx';
import DoubleNumberLineVisual from '../shared/DoubleNumberLineVisual.jsx';

export default function QuestionRenderer({ question, onAnswer, hintsShown, showHint, onHint, isLocked }) {
  if (!question) return null;

  const { type, questionText, options, visual, hint1, hint2 } = question;
  const categoryTag = question.category || (type === 'simplify' ? 'SIMPLIFYING RATIOS' : type === 'word_problem' ? 'WORD PROBLEM' : type === 'double_line' ? 'DOUBLE NUMBER LINE' : type === 'ratio_table' ? 'RATIO TABLE' : 'EQUIVALENT RATIOS');

  return (
    <div className="qr-wrap glass-card">
      {/* Top category badge tag */}
      <div className="qr-category-badge">
        <span className="cat-icon">➗</span> {categoryTag.toUpperCase()}
      </div>

      {/* Question text */}
      <p className="qr-question">{questionText}</p>

      {/* Visual aid */}
      {visual === 'diagram' && (
        <div className="qr-visual">
          <EquivalentRatioDiagram
            a={question.a}
            b={question.b}
            c={question.c}
            d={question.d}
            k={question.k}
            missingSlot={question.missingSlot}
          />
        </div>
      )}

      {visual === 'groups' && (
        <div className="qr-visual">
          <RatioGroupsGrid
            k={question.k}
            a={question.a}
            b={question.b}
            emojiA={question.emojiA}
            emojiB={question.emojiB}
          />
        </div>
      )}

      {visual === 'table' && (
        <div className="qr-visual">
          <RatioTableVisual
            labelA={question.labelA}
            labelB={question.labelB}
            rows={question.rows}
          />
        </div>
      )}

      {visual === 'double_line' && (
        <div className="qr-visual">
          <DoubleNumberLineVisual
            labelA={question.labelA}
            labelB={question.labelB}
            ticks={question.ticks}
          />
        </div>
      )}

      {/* Options — 2×2 grid */}
      <div className={`qr-options ${options?.length === 2 ? 'two-cols' : 'four-cols'}`}>
        {options?.map((opt, i) => (
          <button
            key={i}
            className="qr-option"
            onClick={() => !isLocked && onAnswer(opt)}
            disabled={isLocked}
            aria-label={`Option: ${opt}`}
          >
            <span className="qr-opt-text">{opt}</span>
          </button>
        ))}
      </div>

      {/* Hint area */}
      <div className="qr-hint-area">
        {showHint === 1 && (
          <div className="qr-hint anim-slide-up">
            <span className="hint-icon">💡</span>
            <span>{hint1}</span>
          </div>
        )}
        {showHint === 2 && (
          <div className="qr-hint anim-slide-up">
            <span className="hint-icon">🔑</span>
            <span>{hint2}</span>
          </div>
        )}
        {hintsShown < 2 && (
          <button className="hint-btn" onClick={onHint} aria-label="Show hint">
            💡 Hint {hintsShown + 1}
          </button>
        )}
      </div>
    </div>
  );
}
