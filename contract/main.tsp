import "@typespec/http";
import "@typespec/rest";
import "@typespec/openapi3";

using TypeSpec.Http;
using TypeSpec.Rest;

/**
 * Контракт API «Календаря звонков».
 *
 * Термины — из GLOSSARY.md проекта:
 * Владелец, Гость, Тип встречи, Слот, Бронирование, Встреча.
 */
@service(#{
  title: "Календарь звонков",
})
@route("/api")
@server("http://localhost:3000", "Локальный dev-сервер")
namespace CallCalendar;

/**
 * Тип встречи — шаблон звонка, который задаёт Владелец:
 * название, описание и длительность в минутах.
 */
model EventType {
  /**
   * Идентификатор типа встречи.
   */
  @visibility(Lifecycle.Read)
  id: string;

  /**
   * Название типа встречи.
   */
  title: string;

  /**
   * Описание типа встречи.
   */
  description: string;

  /**
   * Длительность встречи этого типа в минутах.
   */
  durationMinutes: int32;
}

/**
 * Данные для создания Типа встречи.
 */
model EventTypeCreate {
  /**
   * Название типа встречи. Обязательное, непустое.
   */
  @minLength(1)
  title: string;

  /**
   * Описание типа встречи.
   */
  description: string;

  /**
   * Длительность встречи этого типа в минутах. Целое, не меньше минуты.
   */
  @minValue(1)
  durationMinutes: int32;
}

/**
 * Данные для изменения Типа встречи.
 */
model EventTypeUpdate extends EventTypeCreate {}

/**
 * Слот — свободный интервал времени, доступный для Бронирования.
 * Даты в ISO 8601 с таймзоной Europe/Moscow.
 */
model Slot {
  /**
   * Начало слота, ISO 8601 с таймзоной.
   */
  start: string;

  /**
   * Конец слота, ISO 8601 с таймзоной.
   */
  end: string;
}

/**
 * Понятная ошибка API: что не так и почему.
 */
model ApiError {
  /**
   * Сообщение об ошибке для человека.
   */
  message: string;
}

interface EventTypes {
  /**
   * Список всех типов встреч.
   *
   * Доступен и Владельцу, и Гостю: гость по нему выбирает формат звонка.
   */
  @get
  @route("/event-types")
  list(): EventType[];

  /**
   * Создать Тип встречи.
   *
   * Действие Владельца: задать новый формат звонка.
   */
  @post
  @route("/event-types")
  create(...EventTypeCreate): EventType;

  /**
   * Изменить Тип встречи.
   *
   * Действие Владельца: поправить название, описание или длительность
   * без пересоздания. 404, если тип не найден.
   */
  @put
  @route("/event-types/{id}")
  update(@path id: string, ...EventTypeUpdate): EventType | ApiError;

  /**
   * Удалить Тип встречи.
   *
   * Действие Владельца: гости больше не записываются на этот формат.
   * 404, если тип не найден.
   */
  @delete
  @route("/event-types/{id}")
  delete(@path id: string): void | ApiError;
}

interface Availability {
  /**
   * Свободные Слоты выбранного Типа встречи на окно записи:
   * 14 календарных дней с завтрашнего дня, рабочие часы 09:00–18:00 Europe/Moscow.
   * 404, если тип не найден.
   */
  @get
  @route("/event-types/{id}/availability")
  list(@path id: string): Slot[] | ApiError;
}
