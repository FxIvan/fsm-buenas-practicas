import { useState, useEffect, useRef } from 'react';
import { EVENTS } from '../machines/trafficLightMachine.js';
import styles from './Controls.module.css';

export function Controls({ send, snapshot }) {
  const [autoOn, setAutoOn]     = useState(false);
  const [speedMs, setSpeedMs]   = useState(1200);
  const intervalRef             = useRef(null);

  // Inicia/detiene el auto-tick cuando cambia autoOn o speedMs
  useEffect(() => {
    if (autoOn) {
      intervalRef.current = setInterval(() => send(EVENTS.TICK), speedMs);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoOn, speedMs, send]);

  const toggleAuto = () => setAutoOn(v => !v);

  return (
    <div className={styles.wrap}>
      {/* Botones manuales */}
      <div className={styles.btnRow}>
        <button
          className={`${styles.btn} ${styles.primary}`}
          onClick={() => send(EVENTS.TICK)}
          disabled={!snapshot.can(EVENTS.TICK)}
        >
          TICK →
        </button>

        <button
          className={styles.btn}
          onClick={() => send(EVENTS.NIGHT_MODE)}
          disabled={!snapshot.can(EVENTS.NIGHT_MODE)}
        >
          🌙 Nocturno
        </button>

        <button
          className={styles.btn}
          onClick={() => send(EVENTS.NORMAL_MODE)}
          disabled={!snapshot.can(EVENTS.NORMAL_MODE)}
        >
          ☀️ Normal
        </button>
      </div>

      {/* Auto-tick */}
      <div className={styles.autoRow}>
        <button
          className={`${styles.btn} ${autoOn ? styles.autoActive : ''}`}
          onClick={toggleAuto}
        >
          {autoOn ? '⏸ Auto OFF' : '▶ Auto ON'}
        </button>

        <div className={styles.speedWrap}>
          <span className={styles.speedLabel}>Velocidad:</span>
          <input
            type="range"
            min={200}
            max={3000}
            step={100}
            value={speedMs}
            onChange={e => setSpeedMs(Number(e.target.value))}
            className={styles.slider}
          />
          <span className={styles.speedValue}>{speedMs}ms</span>
        </div>
      </div>
    </div>
  );
}
