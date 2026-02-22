/**
 * trafficLightMachine.js — Semáforo declarativo con FSM
 *
 * Estados: red → green → yellow → red  (ciclo normal)
 *          any → night → red           (modo nocturno)
 */

import { createMachine } from './fsm.js';

export const STATES = {
  RED:    'red',
  GREEN:  'green',
  YELLOW: 'yellow',
  NIGHT:  'night',
};

export const EVENTS = {
  TICK:        'TICK',
  NIGHT_MODE:  'NIGHT_MODE',
  NORMAL_MODE: 'NORMAL_MODE',
};

export const STATE_META = {
  [STATES.RED]:    { label: 'ROJO',     color: '#ef4444', glow: 'rgba(239,68,68,0.5)',    duration: 3000 },
  [STATES.GREEN]:  { label: 'VERDE',    color: '#22c55e', glow: 'rgba(34,197,94,0.5)',    duration: 3000 },
  [STATES.YELLOW]: { label: 'AMARILLO', color: '#f59e0b', glow: 'rgba(245,158,11,0.5)',   duration: 1500 },
  [STATES.NIGHT]:  { label: 'NOCTURNO', color: '#8b5cf6', glow: 'rgba(139,92,246,0.5)',   duration: null },
};

export const STATE_ORDER = [STATES.RED, STATES.GREEN, STATES.YELLOW, STATES.NIGHT];

export function createTrafficLightMachine(onStateChange) {
  return createMachine({
    initial: STATES.RED,
    states: {
      [STATES.RED]: {
        entry: ['activateRed'],
        on: {
          [EVENTS.TICK]:       { target: STATES.GREEN },
          [EVENTS.NIGHT_MODE]: { target: STATES.NIGHT },
        },
      },
      [STATES.GREEN]: {
        entry: ['activateGreen'],
        on: {
          [EVENTS.TICK]:       { target: STATES.YELLOW },
          [EVENTS.NIGHT_MODE]: { target: STATES.NIGHT },
        },
      },
      [STATES.YELLOW]: {
        entry: ['activateYellow'],
        on: {
          [EVENTS.TICK]:       { target: STATES.RED },
          [EVENTS.NIGHT_MODE]: { target: STATES.NIGHT },
        },
      },
      [STATES.NIGHT]: {
        entry: ['activateNight'],
        on: {
          [EVENTS.NORMAL_MODE]: { target: STATES.RED },
          // TICK no definido → ignorado automáticamente
        },
      },
    },
    actions: {
      activateRed:    () => onStateChange?.(STATES.RED),
      activateGreen:  () => onStateChange?.(STATES.GREEN),
      activateYellow: () => onStateChange?.(STATES.YELLOW),
      activateNight:  () => onStateChange?.(STATES.NIGHT),
    },
  });
}
