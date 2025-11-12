/**
 * ページプロパティの型定義
 */

import { User } from './user';
import { EmailVerificationStatus } from './auth';

/**
 * 基本的なページプロパティ
 */
export interface PageProps {
    auth: {
        user: User;
    };
    ziggy: {
        url: string;
        port: number | null;
        defaults: Record<string, unknown>;
        location: string;
        query: Record<string, unknown>;
    };
}

/**
 * プロフィール編集ページのプロパティ
 */
export interface ProfileEditPageProps extends PageProps, EmailVerificationStatus {
    // mustVerifyEmail と status は EmailVerificationStatus から継承
}

/**
 * ダッシュボードページのプロパティ
 */
export interface DashboardPageProps extends PageProps {
    // 必要に応じて追加のプロパティを定義
}

/**
 * エラーページのプロパティ
 */
export interface ErrorPageProps {
    status: number;
    message?: string;
}