/**
 * 認証関連の型定義
 */

import { User } from './user';

/**
 * 認証情報のプロパティ
 */
export interface AuthProps {
    user: User;
}

/**
 * メール認証の状態
 */
export interface EmailVerificationStatus {
    mustVerifyEmail: boolean;
    status?: string;
}

/**
 * パスワードリセットの状態
 */
export interface PasswordResetStatus {
    status?: string;
    email?: string;
}

/**
 * ログインフォームのデータ
 */
export interface LoginData {
    email: string;
    password: string;
    remember: boolean;
}

/**
 * 登録フォームのデータ
 */
export interface RegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}