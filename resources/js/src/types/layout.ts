/**
 * レイアウトコンポーネントの型定義
 */

import { ReactNode } from 'react';

/**
 * 認証済みレイアウトのプロパティ
 */
export interface AuthenticatedLayoutProps {
    header?: ReactNode;
    children: ReactNode;
}

/**
 * ゲストレイアウトのプロパティ
 */
export interface GuestLayoutProps {
    children: ReactNode;
}