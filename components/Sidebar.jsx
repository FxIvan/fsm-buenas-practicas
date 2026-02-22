import { FSMGraph }       from './FSMGraph.jsx';
import { TransitionLog }  from './TransitionLog.jsx';
import { BenchmarkPanel } from './BenchmarkPanel.jsx';
import styles             from './Sidebar.module.css';

export function Sidebar({ state, snapshot, logEntries }) {
  return (
    <aside className={styles.aside}>

      <section className={styles.section}>
        <h2 className={styles.heading}>Grafo de estados</h2>
        <FSMGraph currentState={state} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Eventos disponibles</h2>
        <div className={styles.chips}>
          {snapshot.availableEvents.length
            ? snapshot.availableEvents.map(ev => (
                <span key={ev} className={styles.chip}>{ev}</span>
              ))
            : <span className={`${styles.chip} ${styles.empty}`}>— ninguno —</span>
          }
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Benchmark (500k ops)</h2>
        <BenchmarkPanel />
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Log de transiciones</h2>
        <TransitionLog entries={logEntries} />
      </section>

    </aside>
  );
}
