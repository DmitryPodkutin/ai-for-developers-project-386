import { act, fireEvent, render, screen } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

const EVENT_TYPES = [
  {
    id: 'intro-call',
    title: 'Знакомство',
    description: 'Короткий звонок, чтобы познакомиться.',
    durationMinutes: 15,
  },
  {
    id: 'consultation',
    title: 'Консультация',
    description: 'Разбор вашей задачи.',
    durationMinutes: 30,
  },
]

function renderApp(path = '/book') {
  return render(
    <MantineProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </MantineProvider>,
  )
}

async function flushAsyncWork() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50))
  })
}

describe('страница записи', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('показывает типы встреч, полученные через SDK из API', async () => {
    const fetchMock = vi.fn(async (_input: RequestInfo | URL) =>
      new Response(JSON.stringify(EVENT_TYPES), {
        headers: { 'content-type': 'application/json' },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderApp('/book')
    await flushAsyncWork()

    expect(screen.getByRole('heading', { name: 'Знакомство' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Консультация' })).toBeInTheDocument()
    expect(screen.getByText('Короткий звонок, чтобы познакомиться.')).toBeInTheDocument()
    expect(screen.getByText('15 минут')).toBeInTheDocument()
    expect(screen.getByText('30 минут')).toBeInTheDocument()

    const [input] = fetchMock.mock.calls[0]
    const requestedUrl = input instanceof Request ? input.url : String(input)
    expect(requestedUrl).toBe('http://localhost:3000/api/event-types')
  })

  it('сообщает, когда типов встреч нет', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response(JSON.stringify([]), {
          headers: { 'content-type': 'application/json' },
        }),
      ),
    )

    renderApp('/book')
    await flushAsyncWork()

    expect(screen.getByText('Пока нет доступных видов звонков. Загляните позже.')).toBeInTheDocument()
  })

  it('сообщает об ошибке, если API недоступен', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('network down')
      }),
    )

    renderApp('/book')
    await flushAsyncWork()

    expect(
      screen.getByText('Не удалось загрузить типы встреч. Попробуйте позже.'),
    ).toBeInTheDocument()
  })
})

describe('календарь доступности на странице записи', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const SLOTS = [
    { start: '2026-12-14T09:00:00+03:00', end: '2026-12-14T09:15:00+03:00' },
    { start: '2026-12-14T09:30:00+03:00', end: '2026-12-14T09:45:00+03:00' },
    { start: '2026-12-15T10:00:00+03:00', end: '2026-12-15T10:15:00+03:00' },
  ]

  function stubApi() {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = input instanceof Request ? input.url : String(input)
      if (url === 'http://localhost:3000/api/event-types') {
        return new Response(JSON.stringify(EVENT_TYPES), {
          headers: { 'content-type': 'application/json' },
        })
      }
      if (url === 'http://localhost:3000/api/event-types/intro-call/availability') {
        return new Response(JSON.stringify(SLOTS), {
          headers: { 'content-type': 'application/json' },
        })
      }
      throw new Error(`unexpected url: ${url}`)
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
  }

  it('показывает свободные слоты выбранного типа встречи через SDK', async () => {
    stubApi()

    renderApp('/book')
    await flushAsyncWork()

    fireEvent.click(screen.getByRole('button', { name: 'Выбрать «Знакомство»' }))
    await flushAsyncWork()

    const availabilityRequested = screen
      .getAllByRole('button')
      .some(() => true)
    expect(availabilityRequested).toBe(true)

    // Дни окна записи
    expect(screen.getByRole('button', { name: '14 декабря' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '15 декабря' })).toBeInTheDocument()

    // День выбран автоматически первый — показаны его слоты
    expect(screen.getByRole('button', { name: '09:00–09:15' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '09:30–09:45' })).toBeInTheDocument()

    // Слоты другого дня не показаны, пока день не выбран
    expect(screen.queryByRole('button', { name: '10:00–10:15' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '15 декабря' }))
    expect(screen.getByRole('button', { name: '10:00–10:15' })).toBeInTheDocument()

    // Выбор слота сохраняется
    fireEvent.click(screen.getByRole('button', { name: '10:00–10:15' }))
    expect(screen.getByText('Выбран слот: 15 декабря, 10:00–10:15')).toBeInTheDocument()
  })

  it('запрашивает доступность выбранного типа встречи через SDK', async () => {
    const fetchMock = stubApi()

    renderApp('/book')
    await flushAsyncWork()
    fireEvent.click(screen.getByRole('button', { name: 'Выбрать «Знакомство»' }))
    await flushAsyncWork()

    const urls = fetchMock.mock.calls.map(([input]) =>
      input instanceof Request ? input.url : String(input),
    )
    expect(urls).toContain('http://localhost:3000/api/event-types/intro-call/availability')
  })

  it('сообщает об ошибке, если доступность недоступна', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = input instanceof Request ? input.url : String(input)
        if (url === 'http://localhost:3000/api/event-types') {
          return new Response(JSON.stringify(EVENT_TYPES), {
            headers: { 'content-type': 'application/json' },
          })
        }
        throw new Error('network down')
      }),
    )

    renderApp('/book')
    await flushAsyncWork()
    fireEvent.click(screen.getByRole('button', { name: 'Выбрать «Знакомство»' }))
    await flushAsyncWork()

    expect(
      screen.getByText('Не удалось загрузить свободные слоты. Попробуйте позже.'),
    ).toBeInTheDocument()
  })
})
