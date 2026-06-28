/**
 * Registration outcome.
 *
 * This model intentionally hides provider-specific
 * registration behavior from the rest of the application.
 */
export interface RegistrationResult {
    /**
     * User record returned by the provider.
     *
     * May be absent when email verification
     * is required.
     */
    userId: string | null;

    /**
     * Whether the user must verify their
     * email before signing in.
     */
    verificationRequired: boolean;
}