# FSM Demo — Semáforo React + Vite

> Proyecto de ejemplo para el artículo  
> **"Buenas prácticas - Máquinas de Estado: El patrón para eliminar los 'If' anidados"**

## Stack

- **React 18** + **Vite 5**
- **CSS Modules** (sin librerías de estilos externas)
- **Vitest** para tests unitarios
- Motor FSM propio 100% vanilla JS (sin XState ni librerías)

## Estructura

```
src/
├── machines/
│   ├── fsm.js                    ← Motor FSM genérico, framework-agnostic
│   └── trafficLightMachine.js    ← Definición declarativa del semáforo
│
├── hooks/
│   ├── useMachine.js             ← Hook React que conecta FSM con estado React
│   ├── useTransitionLog.js       ← Historial de transiciones
│   └── useBenchmark.js           ← Benchmark FSM vs Imperativo en browser
│
├── components/
│   ├── TrafficLight.jsx/.css     ← Semáforo visual con bulbos animados
│   ├── Controls.jsx/.css         ← Botones + auto-tick slider
│   ├── FSMGraph.jsx/.css         ← Grafo de estados en tiempo real
│   ├── TransitionLog.jsx/.css    ← Log de transiciones
│   ├── BenchmarkPanel.jsx/.css   ← Resultados del benchmark
│   └── Sidebar.jsx/.css          ← Panel lateral
│
└── styles/
    └── globals.css               ← Variables CSS + reset
```

## Instalación

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # tests con Vitest
npm run build     # build de producción
```

## Separación de responsabilidades

| Capa | Archivo | Responsabilidad |
|---|---|---|
| Dominio | `fsm.js` | Motor FSM puro — sin React |
| Dominio | `trafficLightMachine.js` | Estados y transiciones del semáforo |
| React | `useMachine.js` | Puente FSM ↔ React state |
| React | `App.jsx` | Composición + suscripción al log |
| UI | `TrafficLight.jsx` | Render visual |
| UI | `Controls.jsx` | Interacción usuario |
| UI | `Sidebar.jsx` | Panel informativo |

---

MIT License
