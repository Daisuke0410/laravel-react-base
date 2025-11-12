import { useForm } from '@inertiajs/react';
import { authService } from '@/src/services/api/auth';
import { LoginFormData, LoginFormErrors } from '@/src/types/auth';

export interface UseLoginReturn {
  data: LoginFormData;
  setData: (key: keyof LoginFormData, value: string | boolean) => void;
  processing: boolean;
  errors: LoginFormErrors;
  submit: (e: React.FormEvent) => void;
  reset: (key?: keyof LoginFormData) => void;
}

export function useLogin(): UseLoginReturn {
  const { data, setData, post, processing, errors, reset } = useForm<LoginFormData>({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return {
    data,
    setData,
    processing,
    errors,
    submit,
    reset,
  };
}