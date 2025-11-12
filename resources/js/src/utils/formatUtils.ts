/**
 * 💡 ベストプラクティス例: ユーティリティ関数
 *
 * 学習ポイント:
 * - 純粋関数（副作用なし）
 * - テストしやすい
 * - 再利用可能
 * - 単一責任の原則
 */

// 日付フォーマット関数
export const formatDate = (date: Date | string, format: 'short' | 'long' | 'time' = 'short'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return '無効な日付';
  }

  const options: Intl.DateTimeFormatOptions = {
    short: {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    },
    long: {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    },
    time: {
      hour: '2-digit',
      minute: '2-digit'
    }
  };

  return new Intl.DateTimeFormat('ja-JP', options[format]).format(dateObj);
};

// 相対時間の表示（「3分前」など）
export const formatRelativeTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - dateObj.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) return 'たった今';
  if (diffInMinutes < 60) return `${diffInMinutes}分前`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}時間前`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}日前`;

  return formatDate(dateObj, 'short');
};

// ファイルサイズのフォーマット
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// 数値のフォーマット（3桁区切り）
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('ja-JP').format(num);
};

// 価格のフォーマット
export const formatPrice = (amount: number, currency: string = 'JPY'): string => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// テキストの省略
export const truncateText = (text: string, maxLength: number = 100): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// URLからファイル名を抽出
export const getFileNameFromUrl = (url: string): string => {
  return url.split('/').pop()?.split('?')[0] || 'unknown';
};

// 文字列をケバブケース（kebab-case）に変換
export const toKebabCase = (str: string): string => {
  return str
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '');
};

// 文字列をパスカルケース（PascalCase）に変換
export const toPascalCase = (str: string): string => {
  return str
    .split(/[-_\s]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
};

// ランダムなIDを生成
export const generateId = (prefix: string = ''): string => {
  const random = Math.random().toString(36).substring(2);
  const timestamp = Date.now().toString(36);
  return `${prefix}${timestamp}${random}`;
};