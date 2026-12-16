class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: string;
    public readonly errors: unknown[] | null;
    public readonly isOperational: boolean;
    constructor(
        message: string,
        statusCode: number = 500,
        code: string = "INTERNAL_SERVER_ERROR",
        errors: unknown[] | null = null
    ) {
        super(message);

        this.name = "AppError";
        this.statusCode = statusCode;
        this.code = code;
        this.errors = errors;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;