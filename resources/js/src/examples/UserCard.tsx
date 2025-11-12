import React from 'react';

/**
 * 💡 ベストプラクティス例: ユーザーカードコンポーネント
 *
 * 学習ポイント:
 * - プロパティを明確に定義（TypeScript）
 * - 外部データに依存しない（純粋なコンポーネント）
 * - 見た目の責任のみを担当
 * - 再利用しやすい設計
 */

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin' | 'moderator';
  isOnline: boolean;
}

interface UserCardProps {
  user: User;
  onEdit?: (userId: string) => void;
  onDelete?: (userId: string) => void;
  showActions?: boolean;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  onEdit,
  onDelete,
  showActions = true
}) => {
  const getRoleColor = (role: User['role']) => {
    const colors = {
      admin: 'bg-red-100 text-red-800',
      moderator: 'bg-yellow-100 text-yellow-800',
      user: 'bg-green-100 text-green-800'
    };
    return colors[role];
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(user.id);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(user.id);
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <div className="flex items-center">
          {/* アバター */}
          <div className="flex-shrink-0">
            {user.avatar ? (
              <img
                className="h-12 w-12 rounded-full"
                src={user.avatar}
                alt={`${user.name}のアバター`}
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600 text-lg">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* ユーザー情報 */}
          <div className="ml-4 flex-1">
            <div className="flex items-center">
              <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
              {user.isOnline && (
                <span className="ml-2 inline-block h-2 w-2 rounded-full bg-green-400"></span>
              )}
            </div>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* ロールバッジ */}
        <div className="mt-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
            {user.role}
          </span>
        </div>

        {/* アクションボタン */}
        {showActions && (
          <div className="mt-4 flex space-x-2">
            <button
              onClick={handleEdit}
              className="flex-1 bg-blue-500 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded"
            >
              編集
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 hover:bg-red-700 text-white text-sm py-2 px-4 rounded"
            >
              削除
            </button>
          </div>
        )}
      </div>
    </div>
  );
};