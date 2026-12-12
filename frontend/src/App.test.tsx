import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MantineProvider } from '@mantine/core'
import App from './App'

describe('smoke', () => {
  it('приложение рендерит заголовок', () => {
    render(
      <MantineProvider>
        <App />
      </MantineProvider>,
    )
    expect(screen.getByRole('heading', { name: 'Запись на звонок' })).toBeInTheDocument()
  })
})
