/**
 * ユーザー関連の型定義
 */

/**
 * ユーザー情報
 */
export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string | null;
    created_at?: string;
    updated_at?: string;
}

/**
 * プロフィール更新データ
 */
export interface UpdateProfileData {
    name: string;
    email: string;
}

/**
 * パスワード更新データ
 */
export interface UpdatePasswordData {
    current_password: string;
    password: string;
    password_confirmation: string;
}

/**
 * アカウント削除データ
 */
export interface DeleteAccountData {
    password: string;
}