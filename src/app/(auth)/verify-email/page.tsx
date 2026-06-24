export default function VerifyEmailPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-6">
            <div className="max-w-md text-center">
                <h1 className="mb-4 text-3xl font-bold">
                    Verify Your Email
                </h1>

                <p className="text-muted-foreground">
                    We have sent a verification link to your email.
                    Please check your inbox and verify your account
                    before signing in.
                </p>
            </div>
        </main>
    );
}