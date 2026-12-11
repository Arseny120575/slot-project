// ошибки
export class BadRequestError extends Error {
    constructor(message) {
        super(message);
        this.name = 'BadRequestError';
    }
}

export class NotFoundError extends Error {}
export class ValidationError extends Error {}
