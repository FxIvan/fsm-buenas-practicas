import { useBenchmark } from '../hooks/useBenchmark.js';
import styles from './BenchmarkPanel.module.css';

export function BenchmarkPanel() {
  const result = useBenchmark(500_000);

  if (!result) {
    return (
      <div className={styles.panel}>
        <span className={styles.loading}>Calculando benchmark…</span>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <span className={styles.key}>FSM</span>
        <span className={styles.val}>{result.fsmMs} ms</span>
        <span className={styles.note}>/ {(result.iterations / 1000).toFixed(0)}k ops</span>
      </div>
      <div className={styles.row}>
        <span className={styles.key}>Imperativo</span>
        <span className={styles.val}>{result.impMs} ms</span>
        <span className={styles.note}>/ {(result.iterations / 1000).toFixed(0)}k ops</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.row}>
        <span className={styles.key}>Overhead</span>
        <span className={styles.val}>{result.overhead}%</span>
        <span className={styles.note}>más lento en micro</span>
      </div>
      <div className={styles.row}>
        <span className={styles.key}>Por transición</span>
        <span className={`${styles.val} ${styles.green}`}>{result.nsPerOp} ns</span>
        <span className={styles.note}>irrelevante en prod</span>
      </div>
    </div>
  );
}
