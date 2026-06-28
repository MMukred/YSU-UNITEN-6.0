/**
 * Generic Result type for application services.
 *
 * Services should return Result<T, E> instead of throwing
 * expected business errors. This keeps presentation logic
 * simple and provider-agnostic.
 */

export type SuccessResult<T> = {
    success: true;

    data: T;
};

export type FailureResult<E> = {
    success: false;

    error: E;
};

export type Result<T, E> =
    | SuccessResult<T>
    | FailureResult<E>;

/**
 * Creates a successful result.
 */
export function ok<T>(
    data: T
): SuccessResult<T> {
    return {
        success: true,
        data,
    };
}

/**
 * Creates a failed result.
 */
export function fail<E>(
    error: E
): FailureResult<E> {
    return {
        success: false,
        error,
    };
}

/**
 * Type guard for successful results.
 */
export function isSuccess<T, E>(
    result: Result<T, E>
): result is SuccessResult<T> {
    return result.success;
}

/**
 * Type guard for failed results.
 */
export function isFailure<T, E>(
    result: Result<T, E>
): result is FailureResult<E> {
    return !result.success;
}