import { useState, useEffect, useCallback } from 'react';

/**
 * 💡 ベストプラクティス例: カスタムフック
 *
 * 学習ポイント:
 * - ロジックをコンポーネントから分離
 * - 再利用可能な状態管理
 * - 明確な責任分担
 * - エラーハンドリングの組み込み
 */

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'moderator';
  isOnline: boolean;
}

interface UseUserListReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  addUser: (user: Omit<User, 'id'>) => void;
  removeUser: (userId: string) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;
  refreshUsers: () => void;
}

export const useUserList = (initialUsers: User[] = []): UseUserListReturn => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ユーザー一覧を取得（実際のAPIと置き換え可能）
  const refreshUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // 実際のAPI呼び出しに置き換える
      await new Promise(resolve => setTimeout(resolve, 1000)); // シミュレート

      const mockUsers: User[] = [
        {
          id: '1',
          name: '田中太郎',
          email: 'tanaka@example.com',
          role: 'user',
          isOnline: true
        },
        {
          id: '2',
          name: '山田花子',
          email: 'yamada@example.com',
          role: 'admin',
          isOnline: false
        }
      ];

      setUsers(mockUsers);
    } catch (err) {
      setError('ユーザー一覧の取得に失敗しました');
    } finally {
      setLoading(false);
    }
  }, []);

  // ユーザーを追加
  const addUser = useCallback((newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: Date.now().toString() // 実際はAPIでIDを生成
    };

    setUsers(prevUsers => [...prevUsers, user]);
  }, []);

  // ユーザーを削除
  const removeUser = useCallback((userId: string) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
  }, []);

  // ユーザー情報を更新
  const updateUser = useCallback((userId: string, updates: Partial<User>) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId ? { ...user, ...updates } : user
      )
    );
  }, []);

  // 初期データの読み込み
  useEffect(() => {
    if (initialUsers.length === 0) {
      refreshUsers();
    }
  }, [refreshUsers, initialUsers.length]);

  return {
    users,
    loading,
    error,
    addUser,
    removeUser,
    updateUser,
    refreshUsers
  };
};