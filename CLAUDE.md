# CLAUDE.md — Chess Pro Coach (Tampermonkey + GitHub Pages)

## Обзор проекта
Личный браузерный шахматный анализатор уровня ArslanovChess Pro + Chess.com Coach (тренер Дэвид на русском).
Две цели сборки из одной кодовой базы:
1. `dist/chess-pro-coach.user.js` — userscript для Tampermonkey на `https://www.chess.com/*`
2. `dist-pages/` — Standalone веб-приложение для GitHub Pages (Chess.com API / Lichess / PGN)

## Незыблемые архитектурные правила (Invariants)
1. **FAIR PLAY GUARD (КРИТИЧНО):** Движки Stockfish и Maia ЗАПРЕЩЕНО запускать во время активной (незавершённой) партии на Chess.com. Любой вызов анализа должен проходить через `assertAnalysisAllowed()`.
2. **CSP / COOP / COEP на Chess.com:**
   - На `chess.com` нет `SharedArrayBuffer`. В userscript использовать ТОЛЬКО однопоточный `stockfish-19-lite-single.wasm` и однопоточный WASM-бэкенд `onnxruntime-web`.
   - Все внешние бинарники (`.wasm`, `.onnx`) грузить через `GM_xmlhttpRequest` и кэшировать в `IndexedDB`.
   - Web Worker в userscript создавать через `URL.createObjectURL(new Blob([...]))`, не полагаясь на прямую загрузку Worker с внешнего URL.
3. **Изоляция UI:** Весь интерфейс внутри `chess.com` рендерить строго внутри `Shadow DOM` (`mode: 'open'`). Не мутировать чужие классы Chess.com. SVG-стрелки доски обязаны иметь `pointer-events: none` и учитывать класс переворота доски (`flipped`) и `ResizeObserver`.
4. **100% русский интерфейс и пояснения:** Все тексты UI, названия категорий ходов, дебюты и объяснения тренера Дэвида — только на грамотном шахматном русском языке.
5. **Запрет галлюцинаций в объяснениях:** Базовый движок `explainerRu.ts` работает детерминированно на фактах `chess.js` + `Stockfish PV` + `Maia`. Если подключён опциональный BYOK LLM, ему передаются только проверенные факты в JSON с запретом придумывать ходы вне PV.
6. **Тренер Дэвид и портреты:** Локальный `assets/coaches/david.png` — обязательный fallback. Остальные портреты тренеров Chess.com подтягиваются динамически через `coachHarvester.ts` и кэшируются в `IndexedDB` (не хардкодить хрупкие CDN-ссылки без fallback).

## Стек и команды
- TypeScript 5.x, Vite, `vite-plugin-monkey`, Preact, `chess.js`, `onnxruntime-web`, `idb`.
- Сборка userscript: `npm run build:userscript` -> `dist/chess-pro-coach.user.js`
- Сборка GitHub Pages: `npm run build:pages` -> `dist-pages/`
- Тесты ядра (Vitest): `npm test` (обязательны юнит-тесты на `metrics.ts`, `motifsDetector.ts`, `fairPlayGuard.ts`).

## Приоритет разработки
Двигаться строго по этапам из ТЗ (`TZ_Chess_Pro_Coach.docx`):
- Этап 1: Каркас + FairPlayGuard + PGN-захват + Stockfish 19 Lite WASM в Blob Worker + базовая Shadow DOM панель.
- Этап 2: Maia ONNX + Lichess Explorer + `metrics.ts` (Pro-метрики, `!!!`, `!!`, `🎭`, острота, рейтинг) + график.
- Этап 3: Тренер Дэвид + автоподтяжка портретов + `motifsDetector.ts` (100+ мотивов) + `explainerRu.ts` + кнопки «Лучший ход» (PV) и «Пояснить ход» + TTS.
- Этап 4: Коллекция триллиантов + экспорт/импорт JSON + Standalone GitHub Pages + GitHub Actions.