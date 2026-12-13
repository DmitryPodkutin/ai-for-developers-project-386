import { useEffect, useState } from 'react'
import { Badge, Card, Container, Loader, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { eventTypesList } from '../api'
import type { EventType } from '../api'
import { client } from '../api/client.gen'

client.setConfig({ baseUrl: globalThis.location?.origin ?? 'http://localhost:3000' })

type EventTypesState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; eventTypes: EventType[] }

export function BookPage() {
  const [state, setState] = useState<EventTypesState>({ status: 'loading' })

  useEffect(() => {
    eventTypesList().then((response) => {
      if (response.error) {
        setState({ status: 'error' })
        return
      }
      setState({ status: 'success', eventTypes: response.data ?? [] })
    })
  }, [])

  return (
    <Container size={1024} py="xl">
      <Title order={1} mb="md">
        Запись на звонок
      </Title>
      <Text c="dimmed" mb="xl">
        Выберите формат звонка — дальше покажем свободное время.
      </Text>
      {state.status === 'loading' && (
        <Stack align="center" py="xl">
          <Loader size="lg" />
          <Text c="dimmed">Загружаем типы встреч…</Text>
        </Stack>
      )}
      {state.status === 'error' && (
        <Text c="red">Не удалось загрузить типы встреч. Попробуйте позже.</Text>
      )}
      {state.status === 'success' && state.eventTypes.length === 0 && (
        <Text c="dimmed">Пока нет доступных видов звонков. Загляните позже.</Text>
      )}
      {state.status === 'success' && state.eventTypes.length > 0 && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
          {state.eventTypes.map((eventType) => (
            <Card
              key={eventType.id}
              withBorder
              radius="md"
              padding="lg"
              shadow="sm"
              style={{ transition: 'transform 120ms ease' }}
              styles={{
                root: {
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: 'var(--mantine-shadow-md)' },
                },
              }}
            >
              <Stack gap="xs">
                <Title order={2} size="h4">
                  {eventType.title}
                </Title>
                <Badge variant="light" color="orange" w="fit-content">
                  {eventType.durationMinutes} минут
                </Badge>
                <Text size="sm" c="dimmed">
                  {eventType.description}
                </Text>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Container>
  )
}
