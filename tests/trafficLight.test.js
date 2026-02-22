/**
 * trafficLight.test.js
 * Tests unitarios: motor FSM + semáforo
 * Ejecutar: npm test
 */

import { describe, it, expect, vi } from 'vitest';
import { createMachine }            from '../machines/fsm.js';
import {
  createTrafficLightMachine,
  STATES,
  EVENTS,
} from '../machines/trafficLightMachine.js';

const m = () => createTrafficLightMachine(null);

// ── Motor FSM genérico ────────────────────────────────────────────────────────
describe('createMachine — motor genérico', () => {
  const simple = () => createMachine({
    initial: 'a',
    states: {
      a: { on: { NEXT: 'b' } },
      b: { on: { NEXT: 'c' } },
      c: {},
    },
  });

  it('inicia en el estado correcto', ()       => expect(simple().state).toBe('a'));
  it('transiciona con NEXT',         ()       => { const x = simple(); x.send('NEXT'); expect(x.state).toBe('b'); });
  it('ignora eventos desconocidos',  ()       => { const x = simple(); x.send('FOO');  expect(x.state).toBe('a'); });
  it('encadena send()',              ()       => expect(simple().send('NEXT').send('NEXT').state).toBe('c'));
  it('matches() exacto',            ()       => { const x = simple(); expect(x.matches('a')).toBe(true); expect(x.matches('b')).toBe(false); });
  it('can() refleja disponibilidad', ()       => { const x = simple(); expect(x.getSnapshot().can('NEXT')).toBe(true); expect(x.getSnapshot().can('BACK')).toBe(false); });
  it('availableEvents lista eventos',()       => expect(simple().getSnapshot().availableEvents).toContain('NEXT'));

  it('notifica subscriber con payload correcto', () => {
    const cb = vi.fn();
    const x  = simple();
    const off = x.subscribe(cb);
    x.send('NEXT');
    expect(cb).toHaveBeenCalledWith({ state: 'b', event: 'NEXT', prevState: 'a' });
    off();
    x.send('NEXT');
    expect(cb).toHaveBeenCalledTimes(1); // unsubscribed
  });

  it('ejecuta entry action del estado inicial', () => {
    const fn = vi.fn();
    createMachine({
      initial: 'init',
      states: { init: { entry: ['onInit'] } },
      actions: { onInit: fn },
    });
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('ejecuta transition action', () => {
    const fn = vi.fn();
    const x  = createMachine({
      initial: 'idle',
      states: {
        idle:    { on: { GO: { target: 'running', actions: ['start'] } } },
        running: {},
      },
      actions: { start: fn },
    });
    x.send('GO');
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

// ── Semáforo ──────────────────────────────────────────────────────────────────
describe('Semáforo FSM', () => {
  it('inicia en rojo',                  () => expect(m().state).toBe(STATES.RED));

  it('ciclo normal rojo→verde→amarillo→rojo', () => {
    const x = m();
    x.send(EVENTS.TICK); expect(x.state).toBe(STATES.GREEN);
    x.send(EVENTS.TICK); expect(x.state).toBe(STATES.YELLOW);
    x.send(EVENTS.TICK); expect(x.state).toBe(STATES.RED);
  });

  it('10 ciclos completos sin error', () => {
    const x = m();
    for (let i = 0; i < 30; i++) x.send(EVENTS.TICK);
    expect(x.state).toBe(STATES.RED);
  });

  it('NIGHT_MODE desde rojo',    () => { const x = m(); x.send(EVENTS.NIGHT_MODE); expect(x.state).toBe(STATES.NIGHT); });
  it('NIGHT_MODE desde verde',   () => { const x = m(); x.send(EVENTS.TICK); x.send(EVENTS.NIGHT_MODE); expect(x.state).toBe(STATES.NIGHT); });
  it('NIGHT_MODE desde amarillo',() => { const x = m(); x.send(EVENTS.TICK); x.send(EVENTS.TICK); x.send(EVENTS.NIGHT_MODE); expect(x.state).toBe(STATES.NIGHT); });

  it('TICK ignorado en night', () => {
    const x = m();
    x.send(EVENTS.NIGHT_MODE);
    x.send(EVENTS.TICK);
    x.send(EVENTS.TICK);
    expect(x.state).toBe(STATES.NIGHT);
  });

  it('NORMAL_MODE desde night → rojo', () => {
    const x = m();
    x.send(EVENTS.NIGHT_MODE);
    x.send(EVENTS.NORMAL_MODE);
    expect(x.state).toBe(STATES.RED);
  });

  it('NORMAL_MODE ignorado en ciclo normal', () => {
    const x = m();
    x.send(EVENTS.NORMAL_MODE);
    expect(x.state).toBe(STATES.RED);
  });

  it('sólo NORMAL_MODE disponible en night', () => {
    const x = m();
    x.send(EVENTS.NIGHT_MODE);
    expect(x.getSnapshot().availableEvents).toEqual([EVENTS.NORMAL_MODE]);
  });

  it('callback es llamado en cada transición', () => {
    const cb = vi.fn();
    const x  = createTrafficLightMachine(cb);
    x.send(EVENTS.TICK);
    x.send(EVENTS.TICK);
    expect(cb).toHaveBeenNthCalledWith(1, STATES.GREEN);
    expect(cb).toHaveBeenNthCalledWith(2, STATES.YELLOW);
  });
});
