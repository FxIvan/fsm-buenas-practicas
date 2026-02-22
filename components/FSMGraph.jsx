import { STATE_ORDER, STATE_META } from '../machines/trafficLightMachine.js';
import styles from './FSMGraph.module.css';

const STATE_EVENTS = {
  red:    'TICK · NIGHT_MODE',
  green:  'TICK · NIGHT_MODE',
  yellow: 'TICK · NIGHT_MODE',
  night:  'NORMAL_MODE',
};

export function FSMGraph({ currentState }) {
  return (
    <div className={styles.graph}>
      {STATE_ORDER.map((s, i) => {
        const meta     = STATE_META[s];
        const isActive = s === currentState;

        return (
          <div key={s}>
            <div
              className={`${styles.node} ${isActive ? styles.active : ''}`}
              style={isActive ? {
                '--node-color':  meta.color,
                '--node-bg':     `${meta.color}18`,
                '--node-border': `${meta.color}55`,
              } : {}}
            >
              <div
                className={styles.dot}
                style={isActive ? { background: meta.color, boxShadow: `0 0 8px ${meta.color}` } : {}}
              />
              <span className={styles.label}>{s}</span>
              <span className={styles.events}>{STATE_EVENTS[s]}</span>
            </div>

            {i < STATE_ORDER.length - 1 && (
              <div className={styles.connector} />
            )}
          </div>
        );
      })}
    </div>
  );
}
