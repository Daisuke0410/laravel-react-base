/**
 * メールアドレスの形式をチェック
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * パスワードの強度をチェック
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('パスワードは8文字以上で入力してください');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('大文字を1文字以上含んでください');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('小文字を1文字以上含んでください');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('数字を1文字以上含んでください');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * パスワード確認をチェック
 */
export function validatePasswordConfirmation(
  password: string,
  confirmation: string
): boolean {
  return password === confirmation;
}

/**
 * 必須フィールドのチェック
 */
export function isRequired(value: string | null | undefined): boolean {
  return value !== null && value !== undefined && value.trim() !== '';
}

/**
 * 文字列の最小長チェック
 */
export function hasMinLength(value: string, minLength: number): boolean {
  return value.length >= minLength;
}

/**
 * 文字列の最大長チェック
 */
export function hasMaxLength(value: string, maxLength: number): boolean {
  return value.length <= maxLength;
}