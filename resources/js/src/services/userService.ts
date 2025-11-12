/**
 * 💡 ベストプラクティス例: サービス層
 *
 * 学習ポイント:
 * - APIの詳細をコンポーネントから分離
 * - データ変換の責任を担当
 * - エラーハンドリングを統一
 * - 再利用しやすいAPI関数
 */

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'moderator';
  isOnline: boolean;
}

interface CreateUserData {
  name: string;
  email: string;
  role: 'user' | 'admin' | 'moderator';
}

interface UpdateUserData {
  name?: string;
  email?: string;
  role?: 'user' | 'admin' | 'moderator';
}

// APIレスポンスの型（実際のAPIに合わせて調整）
interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

class UserService {
  private baseUrl = '/api/users';

  // ユーザー一覧を取得
  async getUsers(): Promise<User[]> {
    try {
      const response = await fetch(this.baseUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<User[]> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'ユーザー一覧の取得に失敗しました');
      }

      return result.data;
    } catch (error) {
      console.error('ユーザー一覧取得エラー:', error);
      throw error;
    }
  }

  // 特定のユーザーを取得
  async getUser(userId: string): Promise<User> {
    try {
      const response = await fetch(`${this.baseUrl}/${userId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<User> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'ユーザー情報の取得に失敗しました');
      }

      return result.data;
    } catch (error) {
      console.error('ユーザー取得エラー:', error);
      throw error;
    }
  }

  // ユーザーを作成
  async createUser(userData: CreateUserData): Promise<User> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // CSRFトークンなど必要なヘッダーを追加
        },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<User> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'ユーザーの作成に失敗しました');
      }

      return result.data;
    } catch (error) {
      console.error('ユーザー作成エラー:', error);
      throw error;
    }
  }

  // ユーザー情報を更新
  async updateUser(userId: string, userData: UpdateUserData): Promise<User> {
    try {
      const response = await fetch(`${this.baseUrl}/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<User> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'ユーザー情報の更新に失敗しました');
      }

      return result.data;
    } catch (error) {
      console.error('ユーザー更新エラー:', error);
      throw error;
    }
  }

  // ユーザーを削除
  async deleteUser(userId: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/${userId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<null> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'ユーザーの削除に失敗しました');
      }
    } catch (error) {
      console.error('ユーザー削除エラー:', error);
      throw error;
    }
  }

  // メール形式をチェック（ユーティリティ的な機能）
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ユーザーデータのバリデーション
  validateUserData(userData: CreateUserData | UpdateUserData): string[] {
    const errors: string[] = [];

    if ('name' in userData && userData.name !== undefined) {
      if (userData.name.trim().length < 2) {
        errors.push('名前は2文字以上で入力してください');
      }
    }

    if ('email' in userData && userData.email !== undefined) {
      if (!this.isValidEmail(userData.email)) {
        errors.push('有効なメールアドレスを入力してください');
      }
    }

    return errors;
  }
}

// シングルトンとしてエクスポート（実際のアプリでは設計に応じて調整）
export const userService = new UserService();