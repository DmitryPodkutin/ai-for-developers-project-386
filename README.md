# Календарь звонков


[![hexlet-check](https://github.com/DmitryPodkutin/ai-for-developers-project-386/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/DmitryPodkutin/ai-for-developers-project-386/actions)

Разработайте совместно с ИИ сервис для бронирования календаря

Учебный проект Хекслета: https://ru.hexlet.io/programs/ai-for-developers
Как это должно работать: https://files.hexlet.app/a/2ipc5m

## Стек

- Backend: Fastify + TypeScript (Node.js 26)
- Frontend: Vite + React 19 + TypeScript + Mantine
- Тесты: Vitest; линтеры: Oxlint + tsc; окружение: mise + hk

## Установка

Требуется [mise](https://mise.jdx.dev). Версии инструментов зафиксированы в `mise.toml`.

```bash
git clone https://github.com/DmitryPodkutin/ai-for-developers-project-386.git
cd ai-for-developers-project-386
mise install        # инструменты (node, hk, typos и т.д.)
mise run install    # зависимости backend и frontend
```

## Сценарий использования

1. Владелец создаёт тип встречи: название, описание, длительность. Например, «Звонок знакомства», «Познакомимся и обсудим ваши задачи», 30 минут.
2. Гость заходит без регистрации и выбирает тип встречи.
3. Гость открывает календарь на ближайшие 14 дней и видит только свободные слоты.
4. Гость записывается на свободный слот — длительность слота равна длительности выбранного типа встречи, одно и то же время нельзя занять дважды даже разными типами встреч.
5. Запись появляется в списке предстоящих встреч владельца.

## Использование

```bash
mise daemons start       # поднять backend (:3000) и frontend (:5173)
mise daemons stop        # остановить
# или вручную:
mise run dev:backend     # backend на http://localhost:3000
mise run dev:frontend    # frontend на http://localhost:5173

mise run check           # все проверки: линтеры, типы, тесты
```

Проверка здоровья бекенда: `curl http://localhost:3000/api/health` → `{"status":"ok"}`.

## Хранение данных

Данные (типы встреч и брони) хранятся **в памяти процесса** и сбрасываются при каждом перезапуске сервера. Это учебный проект без базы данных: перезапустили backend — календарь чистый, остались только стартовые типы встреч из seed-данных.

<!-- Добавьте запись asciinema — именно это смотрит работодатель -->

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
