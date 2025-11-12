/**
 * API関連の型定義
 */

/**
 * APIレスポンスの基本構造
 */
export interface ApiResponse<T = any> {
    data: T;
    message?: string;
    status: 'success' | 'error';
}

/**
 * APIエラーレスポンス
 */
export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
    status?: number;
}

/**
 * ページネーション付きレスポンス
 */
export interface PaginatedResponse<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    next_page_url?: string;
    prev_page_url?: string;
}

/**
 * APIリクエスト設定
 */
export interface ApiRequestConfig {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    headers?: Record<string, string>;
    params?: Record<string, any>;
    data?: any;
}