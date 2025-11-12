/**
 * 型定義のエクスポート集約
 *
 * 使用例:
 * import { User, ProfileEditPageProps } from '@/types';
 */

// ユーザー関連
export type {
    User,
    UpdateProfileData,
    UpdatePasswordData,
    DeleteAccountData
} from './user';

// 認証関連
export type {
    AuthProps,
    EmailVerificationStatus,
    PasswordResetStatus,
    LoginData,
    RegisterData
} from './auth';

// ページプロパティ関連
export type {
    PageProps,
    ProfileEditPageProps,
    DashboardPageProps,
    ErrorPageProps
} from './page';

// フォーム関連
export type {
    FormErrors,
    FormDataWithErrors,
    ValidationErrors,
    FormStatus
} from './form';

// API関連
export type {
    ApiResponse,
    ApiError,
    PaginatedResponse,
    ApiRequestConfig
} from './api';