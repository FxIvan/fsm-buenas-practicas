/**
 * useBenchmark.js — Hook que ejecuta el benchmark FSM vs Imperativo en el browser
 */

import { useState, useEffect } from 'react';
import { createTrafficLightMachine, EVENTS } from '../machines/trafficLightMachine.js';

export function useBenchmark(iterations = 500_000) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Diferimos para no bloquear el primer paint
    const id = setTimeout(() => {
      const cycle = [EVENTS.TICK, EVENTS.TICK, EVENTS.TICK];

      // FSM
      const m  = createTrafficLightMachine(null);
      const t0 = performance.now();
      for (let i = 0; i < iterations; i++) m.send(cycle[i % 3]);
      const fsmMs = performance.now() - t0;

      // Imperativo
      let s = 'red';
      const t1 = performance.now();
      for (let i = 0; i < iterations; i++) {
        if      (s === 'red')    s = 'green';
        else if (s === 'green')  s = 'yellow';
        else if (s === 'yellow') s = 'red';
      }
      const impMs = performance.now() - t1;

      setResult({
        fsmMs:    fsmMs.toFixed(1),
        impMs:    impMs.toFixed(1),
        overhead: ((fsmMs / impMs - 1) * 100).toFixed(0),
        nsPerOp:  ((fsmMs / iterations) * 1e6).toFixed(1),
        iterations,
      });
    }, 300);

    return () => clearTimeout(id);
  }, [iterations]);

  return result;
}
