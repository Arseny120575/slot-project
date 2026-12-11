// Ошибки предметной области: сервис сообщает, ЧТО случилось,
// а какой HTTP-код вернуть, решает обработчик ошибок
export class NotFoundError extends Error {}
export class ValidationError extends Error {}
