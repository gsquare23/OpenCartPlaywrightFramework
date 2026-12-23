export class ErrorHandler {

    static handleError(
        operation: string,
        error: unknown
    ): never {

        const errorMessage =
            error instanceof Error
                ? error.message
                : String(error);

        const message =
            `[ERROR] Operation failed: ${operation}. Reason: ${errorMessage}`;

        console.error(message);

        throw new Error(message, { cause: error });
    }
}