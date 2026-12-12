# AGENTS.md

Учебный проект Хекслета «Календарь звонков» — сервис бронирования времени (упрощённый Cal.com). Стек: Fastify + TypeScript (backend), Vite + React 19 + TypeScript + Mantine (frontend). Спецификация приложения — `docs/app-plan.md`.

## Команды (mise)

- `mise run install` — установить зависимости backend и frontend.
- `mise daemons start|stop|status|logs` — dev-серверы: backend `:3000`, frontend `:5173`.
- `mise run dev:backend` / `mise run dev:frontend` — запуск вручную.
- `mise run build` — сборка обоих приложений.
- `mise run check` — **все проверки** (oxlint, tsc, vitest, jactionlint, typos). Обязательна перед завершением любой задачи; CI запускает ту же команду.

Отдельные проверки: `check:lint`, `check:types`, `check:test`, `check:repo`.

## Устройство

- `backend/` — Fastify-приложение; `src/app.ts` собирает инстанс (для тестов через `app.inject`), `src/server.ts` запускает сервер. Health: `GET /api/health`.
- `frontend/` — Vite + React + Mantine; `/api` проксируется на backend в dev-режиме.
- `mise.toml` — версии инструментов, задачи, daemons. `hk.pkl` — git-хуки (pre-commit = `mise run check` + typos).
- Спецификация API будет в TypeSpec: контракт → OpenAPI → SDK для фронтенда (обязательная часть проекта).

## Правила

- **Коммиты — Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:` и т. д.); проверяется хуком commit-msg.
- Никогда не добавлять атрибуции ИИ-ассистентов в коммиты и PR (`Co-Authored-By: ...`, `Generated with ...`).
- `.github/workflows/hexlet-check.yml` генерируется Хекслетом: не удалять, не переименовывать, не редактировать.
- Не коммитить: `node_modules/`, `dist/`, `backend/dist/`, `PLAN.md` (личный черновик).
- Сгенерированные файлы (OpenAPI, SDK) не править руками — только регенерировать.

## Agent skills

### Issue tracker

Issues отслеживаются в GitHub Issues через `gh` CLI. См. `docs/agents/issue-tracker.md`.

### Triage labels

Стандартные triage-метки: needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix. См. `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` в корне + `docs/adr/`. См. `docs/agents/domain.md`.
