import { act, render, screen } from '@testing-library/react'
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
