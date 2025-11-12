import { GuestLayout } from '@/src/layouts';
import { Head } from '@inertiajs/react';
import { useLogin } from '@/src/hooks/useLogin';
import { LoginForm } from '@/src/components/forms/LoginForm';
import { LoginPageProps } from '@/src/types/auth';

export default function Login({ status, canResetPassword }: LoginPageProps) {
    const loginState = useLogin();

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <LoginForm
                loginState={loginState}
                canResetPassword={canResetPassword}
            />
        </GuestLayout>
    );
}
