/**
 * フォーム関連の型定義
 */

/**
 * フォームのエラー情報
 */
export interface FormErrors {
    [field: string]: string | string[];
}

/**
 * フォームデータとエラーの組み合わせ
 */
export interface FormDataWithErrors<T = any> {
    data: T;
    errors: FormErrors;
    processing: boolean;
    recentlySuccessful?: boolean;
}

/**
 * バリデーションエラー
 */
export interface ValidationErrors {
    message: string;
    errors: FormErrors;
}

/**
 * フォームの状態メッセージ
 */
export interface FormStatus {
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
}