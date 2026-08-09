// src/features/simulate/SimulatePhase.jsx
//
// "Zara's School Fair Kitchen" — the Simulate phase is one continuous
// story environment instead of three disconnected exercises. Each
// station is a mission that helps Zara prepare trail mix orders; Zara
// stays on screen throughout and reacts to what the student does; a
// journey path shows progress instead of a plain tab bar; and each
// mission ends with a confetti celebration before unlocking the next.
//
// The math / answer-validation logic inside each mission component is
// unchanged from the original build — only presentation, story framing,
// animation, and feedback have been redesigned here.
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import GroupScaleSim from './simulations/GroupScale.jsx';
import RatioScaleBuilderSim from './simulations/RatioScaleBuilder.jsx';
import WriteTheRatioSim from './simulations/WriteTheRatio.jsx';
import Button from '../../components/Button.jsx';
import ZaraCompanion from './ZaraCompanion.jsx';
import MissionCelebration from './MissionCelebration.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import {
  MISSIONS, JOURNEY_STEPS,
  ZARA_MISSION_INTRO, ZARA_CORRECT_LINES, ZARA_WRONG_LINES,
  ZARA_MISSION_COMPLETE_LINES, ZARA_FINAL_LINE,
  pickPhrase,
} from './simulateTheme.js';

const STATIONS = [
  { id: 0, icon: MISSIONS[0].icon, title: MISSIONS[0].title, subtitle: MISSIONS[0].subtitle, Component: GroupScaleSim },
  { id: 1, icon: MISSIONS[1].icon, title: MISSIONS[1].title, subtitle: MISSIONS[1].subtitle, Component: RatioScaleBuilderSim },
  { id: 2, icon: MISSIONS[2].icon, title: MISSIONS[2].title, subtitle: MISSIONS[2].subtitle, Component: WriteTheRatioSim },
];

function StarRow({ score }) {
  const stars = score >= 3 ? 3 : score >= 2 ? 2 : score >= 1 ? 1 : 0;
  return (
    <div className="star-rating" style={{ fontSize: '1.3rem', margin: '4px 0' }}>
      {[0, 1, 2].map(i => <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>)}
    </div>
  );
}

// Progress shown as a journey path: Kitchen → Pack Bags → Bigger Orders →
// Fix Recipe → Fair Success, instead of separate disconnected questions.
function JourneyTrack({ completedCount, activeIndex, allDone }) {
  return (
    <div className="journey-track">
      {JOURNEY_STEPS.map((step, i) => {
        const isDone = i === 0 || i <= completedCount || (i === 4 && allDone);
        const isActive = !isDone && i === activeIndex;
        return (
          <React.Fragment key={step.label}>
            {i > 0 && <div className={`journey-track-connector${isDone ? ' done' : ''}`} />}
            <div className={`journey-track-node${isDone ? ' done' : ''}${isActive ? ' active' : ''}`}>
              <span className="journey-track-icon">{isDone ? '✓' : step.icon}</span>
              <span className="journey-track-label">{step.label}</span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function SimulatePhase({ onComplete, playNarration }) {
  const [activeStation, setActiveStation] = useState(0);
  const [stationScores, setStationScores] = useState({});
  const [completed, setCompleted] = useState(new Set());
  const [showDone, setShowDone] = useState(false);
  const [pendingAdvance, setPendingAdvance] = useState(null); // { allDone, nextId } while celebration overlay is showing
  const [zaraLine, setZaraLine] = useState(ZARA_MISSION_INTRO[0]);
  const [zaraMood, setZaraMood] = useState('idle');
  const narrationFiredRef = useRef(new Set());
  const zaraReactionTimeoutRef = useRef(null);
  const lineIdxRefs = useRef({ correct: -1, wrong: -1, complete: -1 });

  useEffect(() => {
    if (!narrationFiredRef.current.has(activeStation)) {
      narrationFiredRef.current.add(activeStation);
      const segs = simulationStationNarration(activeStation);
      if (segs.length) playNarration?.(segs);
    }
  }, [activeStation, playNarration]);

  // Zara greets the student at the start of each mission.
  useEffect(() => {
    setZaraLine(ZARA_MISSION_INTRO[activeStation] || ZARA_MISSION_INTRO[0]);
    setZaraMood('idle');
  }, [activeStation]);

  useEffect(() => () => clearTimeout(zaraReactionTimeoutRef.current), []);

  const isUnlocked = (id) => id === 0 || completed.has(id) || completed.has(id - 1);

  // Zara reacts to each answer, then settles back to guiding the student.
  const handleRoundResult = (isCorrect) => {
    const pool = isCorrect ? ZARA_CORRECT_LINES : ZARA_WRONG_LINES;
    const key = isCorrect ? 'correct' : 'wrong';
    const picked = pickPhrase(pool, lineIdxRefs.current[key]);
    lineIdxRefs.current[key] = picked.index;
    setZaraLine(picked.text);
    setZaraMood(isCorrect ? 'correct' : 'wrong');
    clearTimeout(zaraReactionTimeoutRef.current);
    zaraReactionTimeoutRef.current = setTimeout(() => {
      setZaraLine(ZARA_MISSION_INTRO[activeStation] || ZARA_MISSION_INTRO[0]);
      setZaraMood('idle');
    }, 2200);
  };

  const handleStationComplete = (score) => {
    const next = new Set(completed).add(activeStation);
    setStationScores(prev => ({ ...prev, [activeStation]: score }));
    setCompleted(next);
    clearTimeout(zaraReactionTimeoutRef.current);
    const picked = pickPhrase(ZARA_MISSION_COMPLETE_LINES, lineIdxRefs.current.complete);
    lineIdxRefs.current.complete = picked.index;
    setZaraLine(picked.text);
    setZaraMood('celebrate');
    const allDone = next.size >= STATIONS.length;
    const nextStation = STATIONS.find(s => !next.has(s.id));
    setPendingAdvance({ allDone, nextId: nextStation?.id ?? null });
  };

  const handleCelebrationContinue = () => {
    if (!pendingAdvance) return;
    if (pendingAdvance.allDone) {
      setShowDone(true);
      setZaraLine(ZARA_FINAL_LINE);
      setZaraMood('celebrate');
    } else if (pendingAdvance.nextId != null) {
      setActiveStation(pendingAdvance.nextId);
    }
    setPendingAdvance(null);
  };

  if (showDone) {
    const totalScore = Object.values(stationScores).reduce((a, b) => a + b, 0);
    return (
      <div className="simulate-screen kitchen-scene">
        <JourneyTrack completedCount={completed.size} activeIndex={4} allDone />
        <div className="simulate-card glass-card sim-complete-card">
          <MissionCelebration
            emoji="🏆"
            title="School Fair Success!"
            message={ZARA_FINAL_LINE}
          >
            <div className="mission-badge">
              <span className="mission-badge-icon">🏆</span>
              <div>
                <div className="mission-badge-title">Recipe Hero</div>
                <div className="mission-badge-sub">Equivalent Ratio Master</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '14px 0 18px', width: '100%' }}>
              {STATIONS.map(s => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>{s.icon} {MISSIONS[s.id].label}</span>
                  <StarRow score={stationScores[s.id] ?? 0} />
                </div>
              ))}
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 16, textAlign: 'center' }}>Total: {totalScore} / 9</p>
            <Button variant="primary" size="lg" onClick={onComplete}>Practice! 🎯</Button>
          </MissionCelebration>
        </div>
      </div>
    );
  }

  const station = STATIONS[activeStation];
  const StationComponent = station.Component;

  return (
    <div className="simulate-screen kitchen-scene">
      <JourneyTrack completedCount={completed.size} activeIndex={activeStation + 1} allDone={false} />

      <ZaraCompanion line={zaraLine} mood={zaraMood} />

      {/* Mission tabs — locked until the previous mission is complete */}
      <div className="station-selector">
        {STATIONS.map(s => {
          const unlocked = isUnlocked(s.id);
          return (
            <button
              key={s.id}
              className={`station-tab ${activeStation === s.id ? 'active' : ''}${!unlocked ? ' locked' : ''}`}
              onClick={() => unlocked && !pendingAdvance && setActiveStation(s.id)}
              disabled={!unlocked}
            >
              <span className="station-tab-icon">{unlocked ? s.icon : '🔒'}</span>
              <span className="station-tab-label">{MISSIONS[s.id].label}</span>
              {completed.has(s.id) && <span style={{ fontSize: '0.6rem', color: 'var(--green)' }}>✓</span>}
            </button>
          );
        })}
      </div>

      {/* Mission card — scrollable internally if needed.
          NOTE: previously this block was wrapped in <AnimatePresence> with
          an `exit` animation on each card, meant to crossfade between the
          mission and the celebration overlay. In practice the exit
          animation's completion callback never fired reliably in this
          app (regardless of mode="wait" or mode="popLayout"), so the old
          card was left behind in the DOM permanently — invisible
          (opacity: 0) but still absolutely/relatively positioned on top
          of the next card, silently swallowing every tap on the options
          below it. That's what produced "no questions" / "stuck, can't
          advance" symptoms: the new mission *was* rendering, its clicks
          just never reached it. Swapping keys now unmounts the old card
          immediately (no exit animation to wait on) — only the fade-IN
          remains, which is reliable because it's driven by the new
          element's own mount, not by tracking an old element's removal. */}
      {pendingAdvance ? (
        <motion.div
          key="celebration"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="simulate-card glass-card mission-card"
        >
          <MissionCelebration
            emoji="🎉"
            title="Fantastic!"
            message={zaraLine}
          >
            <Button variant="primary" size="lg" onClick={handleCelebrationContinue} style={{ marginTop: 12 }}>
              {pendingAdvance.allDone ? "See the Fair! 🎪" : 'Next Mission →'}
            </Button>
          </MissionCelebration>
        </motion.div>
      ) : (
        <motion.div
          key={`mission-${activeStation}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="simulate-card glass-card mission-card"
        >
          <div style={{ marginBottom: 12, flexShrink: 0 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, marginBottom: 2 }}>
              {station.icon} {station.title}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>{station.subtitle}</p>
          </div>

          {completed.has(activeStation) ? (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <StarRow score={stationScores[activeStation] ?? 0} />
              <p style={{ color: 'var(--green)', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 10 }}>Mission Complete!</p>
              <Button variant="outline" size="sm" onClick={() => {
                setCompleted(prev => { const s = new Set(prev); s.delete(activeStation); return s; });
              }}>Retry</Button>
            </div>
          ) : (
            /* flex: 1 + minHeight: 0 lets the station component fill the remaining card space */
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <StationComponent onComplete={handleStationComplete} onRoundResult={handleRoundResult} />
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
