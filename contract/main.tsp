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

interface EventTypes {
  /**
   * Список всех типов встреч.
   *
   * Доступен и Владельцу, и Гостю: гость по нему выбирает формат звонка.
   */
  @get
  @route("/event-types")
  list(): EventType[];
}
