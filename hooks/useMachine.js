/**
 * useMachine.js — Hook React para conectar el motor FSM con el estado de React
 *
 * Uso:
 *   const { state, send, snapshot, subscribe } = useMachine(machineFactory)
 *
 * - Re-renderiza el componente sólo cuando cambia el estado
 * - Limpia la suscripción automáticamente al desmontar
 * - Expone `subscribe` para que componentes hijos puedan reaccionar a transiciones
 */

import { useState, useEffect, useRef, useCallback } from 'react';

export function useMachine(machineFactory) {
  // Creamos la machine UNA sola vez
  const machineRef = useRef(null);
  if (!machineRef.current) {
    machineRef.current = machineFactory();
  }

  const [state, setState] = useState(machineRef.current.state);

  useEffect(() => {
    const unsubscribe = machineRef.current.subscribe(({ state: newState }) => {
      setState(newState);
    });
    return unsubscribe;
  }, []);

  const send = useCallback((event) => {
    machineRef.current.send(event);
  }, []);

  // Expone subscribe directo para que App pueda escuchar transiciones completas
  const subscribe = useCallback((cb) => {
    return machineRef.current.subscribe(cb);
  }, []);

  const snapshot = machineRef.current.getSnapshot();

  return { state, send, snapshot, subscribe };
}
