import { useEffect }                from 'react';
import { useMachine }               from './hooks/useMachine.js';
import { useTransitionLog }         from './hooks/useTransitionLog.js';
import { createTrafficLightMachine }from './machines/trafficLightMachine.js';
import { TrafficLight }             from './components/TrafficLight.jsx';
import { Controls }                 from './components/Controls.jsx';
import { Sidebar }                  from './components/Sidebar.jsx';
import styles                       from './App.module.css';

export default function App() {
  // ── FSM ──────────────────────────────────────────────────────────────────
  const { state, send, snapshot, subscribe } = useMachine(
    () => createTrafficLightMachine(null)
  );

  // ── Log de transiciones ──────────────────────────────────────────────────
  const { entries, addEntry } = useTransitionLog();

  useEffect(() => {
    const unsubscribe = subscribe(({ state: to, event, prevState: from }) => {
      addEntry(`${from} —[${event}]→ ${to}`);
    });
    return unsubscribe;
  }, [subscribe, addEntry]);

  return (
    <div className={styles.layout}>

      <header className={styles.header}>
        <span className={styles.logo}>FSM Demo</span>
        <span className={styles.sep}>|</span>
        <h1 className={styles.title}>
          Buenas prácticas — Máquinas de Estado Finitos — Semáforo React
        </h1>
      </header>

      <main className={styles.main}>
        <TrafficLight state={state} />
        <Controls send={send} snapshot={snapshot} />
      </main>

      <Sidebar state={state} snapshot={snapshot} logEntries={entries} />

    </div>
  );
}
