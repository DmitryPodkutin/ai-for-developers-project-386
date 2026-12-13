import { client } from './client.gen'

/**
 * Единая настройка API-клиента: baseUrl зависит от того, откуда
 * открыт фронтенд (dev-прокси на :5173 или прод-раздача),
 * а SDK-функции из './sdk.gen' используют этот же клиент.
 */
client.setConfig({ baseUrl: globalThis.location?.origin ?? 'http://localhost:3000' })
