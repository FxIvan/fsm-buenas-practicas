import styles from './TransitionLog.module.css';

export function TransitionLog({ entries }) {
  return (
    <div className={styles.list}>
      {entries.map(entry => (
        <div
          key={entry.id}
          className={`${styles.entry} ${styles[entry.type] ?? ''}`}
        >
          <span className={styles.time}>{entry.time}</span>
          <span className={styles.text}>{entry.text}</span>
        </div>
      ))}
    </div>
  );
}
