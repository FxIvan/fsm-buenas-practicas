import { STATES, STATE_META } from '../machines/trafficLightMachine.js';
import styles from './TrafficLight.module.css';

const BULB_ORDER = [STATES.RED, STATES.YELLOW, STATES.GREEN];

export function TrafficLight({ state }) {
  const isNight = state === STATES.NIGHT;
  const meta    = STATE_META[state];

  return (
    <div className={styles.wrap}>
      {/* Housing */}
      <div className={styles.housing}>
        {BULB_ORDER.map(bulbState => {
          const isOn     = state === bulbState;
          const bulbMeta = STATE_META[bulbState];

          return (
            <div
              key={bulbState}
              className={[
                styles.bulb,
                isOn  ? styles.on   : '',
                isNight && bulbState === STATES.YELLOW ? styles.blink : '',
              ].join(' ')}
              style={{
                '--bulb-color': bulbMeta.color,
                '--bulb-off':   `var(--${bulbState}-off)`,
                '--bulb-glow':  bulbMeta.glow,
              }}
            />
          );
        })}
      </div>

      {/* Pole */}
      <div className={styles.pole} />

      {/* State badge */}
      <div
        className={styles.badge}
        style={{ '--badge-color': meta.color, '--badge-glow': meta.glow }}
      >
        {meta.label}
      </div>
    </div>
  );
}
