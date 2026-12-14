# Rebobinado 2026

**En vivo:** https://rebobinado-2026.vercel.app

Mi año como dev en 9 pantallas tipo stories: commits, ritmo, clientes reales, apps propias y stack.

- **Stack:** HTML + CSS + JavaScript vanilla (módulos ES). Cero dependencias, cero build.
- **Datos:** `data.js` es la única fuente de verdad (sacados de `git log` de mis repos y la API de GitHub).
- **Navegación:** tocar a la derecha/izquierda, mantener para pausar, flechas del teclado, `#n` para ir a una pantalla, `?static` sin avance automático.
- **Accesibilidad:** respeta `prefers-reduced-motion`, botones reales, pantallas ocultas con `inert`.

```bash
npm test      # valida que los números cierren (node:test)
npm run dev   # http://localhost:5320
```
