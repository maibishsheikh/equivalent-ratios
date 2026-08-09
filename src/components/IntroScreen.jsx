import React from 'react';
import './IntroScreen.css';
import { generateSessionQuestions } from '../utils/shuffle.js';
import questionBank from '../data/questionBank.js';

const JOURNEY = [
  { num: '01', icon: '🔍', label: 'Wonder',   desc: 'Spark your curiosity' },
  { num: '02', icon: '📖', label: 'Story',    desc: 'Zara\'s kitchen tale' },
  { num: '03', icon: '🧪', label: 'Simulate', desc: 'Interactive scale labs' },
  { num: '04', icon: '🎮', label: 'Practice', desc: '10 Kingdom districts' },
  { num: '05', icon: '📓', label: 'Reflect',  desc: 'What did you learn?' },
];

const BOTTOM_ACTIONS = [
  { icon: '🎯', label: '100 Questions', color: '#ff6b6b' },
  { icon: '⚖️', label: 'Equivalent Ratios', color: '#feca57' },
  { icon: '✨', label: 'Badges & XP', color: '#feca57' },
];

export default function IntroScreen({ state, dispatch }) {
  const hasSaved = state.phaseComplete && Object.values(state.phaseComplete).some(Boolean);

  function startFresh() {
    dispatch({ type: 'LOAD_QUESTIONS', payload: generateSessionQuestions(questionBank) });
    dispatch({ type: 'SET_PHASE', payload: 'wonder' });
  }

  function resumeSession() {
    dispatch({ type: 'SET_PHASE', payload: state.savedPhase || 'wonder' });
  }

  return (
    <div className="intro-wrap">
      {/* Top Badge */}
      <div className="intro-top-badge">
        ✨ Curriculum · Equivalent Ratios Grade 5
      </div>

      {/* Main Title */}
      <h1 className="intro-title">
        <span className="text-orange">Equivalent</span> <span className="text-white">Ratios</span>
      </h1>
      <h2 className="intro-subtitle">RatioQuest · Journey of Equal Proportions</h2>

      {/* Mascot Row */}
      <div className="intro-mascot-row">
        <div className="intro-mascot-circle">👩‍🍳</div>
        <div className="intro-speech-bubble">
          Hi! I'm Zara. Ready to<br />scale and discover equal ratios? 🥣
        </div>
      </div>

      {/* Description */}
      <p className="intro-desc">
        Learn to scale any ratio up or down with <span className="text-yellow">equal multipliers</span>, understand proportional balance, and master equivalent ratios in real-world recipe adventures!
      </p>

      {/* Journey Card */}
      <div className="journey-card">
        <div className="journey-card-title">YOUR LEARNING JOURNEY · CLICK ANY PHASE TO START</div>

        <div className="journey-steps-container">
          <div className="journey-row top-row">
            {JOURNEY.slice(0, 3).map((j, i) => (
              <React.Fragment key={j.num}>
                <div
                  className="journey-step-item clickable-step"
                  onClick={() => dispatch({ type: 'SET_PHASE', payload: j.label.toLowerCase() === 'practice' ? 'play' : j.label.toLowerCase() })}
                  role="button"
                  tabIndex={0}
                  title={`Click to open ${j.label} phase`}
                >
                  <span className="journey-icon-circle">{j.icon}</span>
                  <div className="journey-text-col">
                    <span className="journey-item-title">{j.label}</span>
                    <span className="journey-item-desc">{j.desc}</span>
                  </div>
                </div>
                <span className={`journey-arrow ${i === 2 ? 'fade-arrow' : ''}`}>→</span>
              </React.Fragment>
            ))}
          </div>

          <div className="journey-row bottom-row">
            {JOURNEY.slice(3, 5).map((j, i) => (
              <React.Fragment key={j.num}>
                <div
                  className="journey-step-item clickable-step"
                  onClick={() => dispatch({ type: 'SET_PHASE', payload: j.label.toLowerCase() === 'practice' ? 'play' : j.label.toLowerCase() })}
                  role="button"
                  tabIndex={0}
                  title={`Click to open ${j.label} phase`}
                >
                  <span className="journey-icon-circle">{j.icon}</span>
                  <div className="journey-text-col">
                    <span className="journey-item-title">{j.label}</span>
                    <span className="journey-item-desc">{j.desc}</span>
                  </div>
                </div>
                {i === 0 && <span className="journey-arrow">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="intro-ctas">
        <button className="btn-primary intro-cta-main" onClick={startFresh}>
          🚀 Begin Your Journey!
        </button>
        {hasSaved && (
          <button className="btn-outline" onClick={resumeSession} style={{ marginTop: '10px' }}>
            ↩ Resume Session
          </button>
        )}
      </div>

      {/* Bottom Cards */}
      <div className="intro-bottom-cards">
        {BOTTOM_ACTIONS.map(action => (
          <div key={action.label} className="bottom-card">
            <div className="bottom-card-icon" style={{ color: action.color }}>{action.icon}</div>
            <div>{action.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
