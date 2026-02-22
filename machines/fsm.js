/**
 * fsm.js — Motor genérico de Máquina de Estados Finitos
 * Framework-agnostic: funciona con React, Vue, Vanilla JS, Node.js
 *
 * API:
 *   const m = createMachine({ initial, states, actions })
 *   m.send('EVENTO')                     → dispara transición, retorna machine
 *   m.state                              → string del estado actual
 *   m.matches('x')                       → boolean
 *   m.getSnapshot()                      → { state, can(ev), availableEvents }
 *   m.subscribe(cb)                      → función de unsubscribe
 */

export function createMachine(config) {
  let currentState = config.initial;
  const listeners  = new Set();

  const machine = {
    get state() { return currentState; },

    send(event) {
      const stateConfig = config.states[currentState];
      if (!stateConfig) return machine;

      const transition = stateConfig.on?.[event];
      if (!transition) return machine; // ignorado de forma segura

      const nextState = typeof transition === 'string'
        ? transition
        : transition.target;

      // 1. Exit actions del estado actual
      stateConfig.exit?.forEach(name =>
        config.actions?.[name]?.({ event, from: currentState, to: nextState })
      );

      // 2. Transition actions
      if (typeof transition === 'object' && transition.actions) {
        transition.actions.forEach(name =>
          config.actions?.[name]?.({ event, from: currentState, to: nextState })
        );
      }

      const prevState = currentState;
      currentState    = nextState;

      // 3. Entry actions del nuevo estado
      config.states[currentState]?.entry?.forEach(name =>
        config.actions?.[name]?.({ event, from: prevState, to: currentState })
      );

      // 4. Notificar suscriptores
      listeners.forEach(cb => cb({ state: currentState, event, prevState }));

      return machine;
    },

    matches: (s) => currentState === s,

    subscribe(callback) {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },

    getSnapshot() {
      return {
        state:           currentState,
        can:             (ev) => !!config.states[currentState]?.on?.[ev],
        availableEvents: Object.keys(config.states[currentState]?.on ?? {}),
      };
    },
  };

  // Entry actions del estado inicial
  config.states[currentState]?.entry?.forEach(name =>
    config.actions?.[name]?.({ event: null, from: null, to: currentState })
  );

  return machine;
}
