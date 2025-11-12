import { router } from '@inertiajs/react';
import { LoginFormData, RegisterFormData, ForgotPasswordFormData } from '@/src/types/auth';

export const authService = {
  /**
   * ログイン処理
   */
  login: (data: LoginFormData) => {
    return router.post(route('login'), data);
  },

  /**
   * ログアウト処理
   */
  logout: () => {
    return router.post(route('logout'));
  },

  /**
   * 登録処理
   */
  register: (data: RegisterFormData) => {
    return router.post(route('register'), data);
  },

  /**
   * パスワードリセット要求
   */
  forgotPassword: (data: ForgotPasswordFormData) => {
    return router.post(route('password.email'), data);
  },

  /**
   * パスワードリセット処理
   */
  resetPassword: (data: any) => {
    return router.post(route('password.store'), data);
  },

  /**
   * メール認証の再送信
   */
  resendEmailVerification: () => {
    return router.post(route('verification.send'));
  },

  /**
   * パスワード確認
   */
  confirmPassword: (data: { password: string }) => {
    return router.post(route('password.confirm'), data);
  },
};