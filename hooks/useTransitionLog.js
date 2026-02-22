/**
 * useTransitionLog.js — Hook que mantiene el historial de transiciones FSM
 */

import { useState, useCallback } from 'react';

export function useTransitionLog(maxEntries = 30) {
  const [entries, setEntries] = useState([
    { id: 0, text: 'Máquina iniciada en: red', type: 'init', time: new Date().toLocaleTimeString() },
  ]);

  const addEntry = useCallback((text, type = 'transition') => {
    setEntries(prev => [
      { id: Date.now(), text, type, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, maxEntries - 1),
    ]);
  }, [maxEntries]);

  return { entries, addEntry };
}
