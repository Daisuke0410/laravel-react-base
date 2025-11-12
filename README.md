# Laravel + React (Inertia.js) + TypeScript 業務開発プロジェクト

## 📋 プロジェクト概要

このプロジェクトは、**実際の業務開発で使用する**モダンなフルスタックWebアプリケーションです。Laravel Sailを使用したDocker環境で、React、Inertia.js、TypeScriptを組み合わせ、**保守性**、**拡張性**、**開発効率**を重視した実用的な構成になっています。

**業務要件**:
- スケーラブルで保守しやすいコード構造
- チーム開発に適した設計パターン
- 型安全性を活用した品質向上
- 効率的な開発・デバッグワークフロー
- 本番環境でのパフォーマンス最適化

**開発指針**:
- Clean Architecture の実践
- Domain-Driven Design (DDD) の部分的採用
- SOLID原則に基づく設計
- テスト駆動開発 (TDD) の推奨

### 🔧 技術スタック

- **バックエンド**
  - Laravel 12.x
  - PHP 8.2+
  - MySQL 8.0 (Docker)
  - Laravel Sail
  - Pest 3.0 (テストフレームワーク)

- **フロントエンド**
  - React 19.2.0
  - TypeScript 5.9.3
  - Inertia.js 2.2.15
  - Tailwind CSS 3.2.1
  - Vite 7.0.7
  - Headless UI 2.0

- **開発ツール**
  - Laravel Breeze 2.3 (認証スカフォールド)
  - Laravel Pint (コードフォーマッター)
  - Concurrently 9.0 (並行プロセス実行)

## 🚀 セットアップ

### 前提条件

- Docker Desktop がインストールされていること
- Node.js 20.19+ (推奨)
- Composer 2.x

### 初回セットアップ

1. **リポジトリのクローン**
```bash
git clone [repository-url]
cd laravel-react
```

2. **環境変数の設定**
```bash
cp .env.example .env
```

3. **Laravel Sailの起動**
```bash
./vendor/bin/sail up -d
```

4. **依存関係のインストール**
```bash
# PHP依存関係
./vendor/bin/sail composer install

# Node.js依存関係
npm install
```

5. **アプリケーションキーの生成**
```bash
./vendor/bin/sail artisan key:generate
```

6. **データベースのマイグレーション**
```bash
./vendor/bin/sail artisan migrate
```

7. **フロントエンドのビルド**
```bash
./vendor/bin/sail npm run build
```

8. **フロントエンドの開発サーバーの起動**
```bash
./vendor/bin/sail npm run dev
```

## 🔧 開発環境での起動

### 統合開発サーバー（推奨）

```bash
# すべてのサービスを一括起動（Laravel + Vite + Queue + Logs）
composer dev
```

### 個別起動

```bash
# Sailサービスの起動
./vendor/bin/sail up -d

# Vite開発サーバー
npm run dev

# Laravel開発サーバー（Sailを使わない場合）
php artisan serve
```

## 📁 業務開発ディレクトリ構成

このプロジェクトは、実際の業務開発における**保守性**、**拡張性**、**チーム開発効率**を最大化するコード構成に基づいて構造化されています。

### 全体構成

```
laravel-react/
├── app/                          # Laravel バックエンド
│   ├── Http/Controllers/         # APIエンドポイント
│   ├── Models/                   # データモデル
│   └── Services/                 # ビジネスロジック
│
├── resources/
│   ├── js/
│   │   ├── src/                  # 🎯 メインソースディレクトリ
│   │   ├── app.tsx               # アプリケーションエントリーポイント
│   │   └── bootstrap.ts          # Axios等の初期設定
│   │
│   ├── css/                      # スタイルシート
│   └── views/                    # Bladeテンプレート
│
├── routes/                       # Laravel ルーティング
├── database/                     # マイグレーション・シーダー
├── tests/                        # テスト (Pest)
└── docker/                       # Docker設定
```

### 📂 `resources/js/src/` ディレクトリ詳細

実際の業務開発における**関心の分離**、**可読性**、**保守性**を重視した実用的で効果的な構造です。チーム開発での協業を前提とした設計になっています。

```
src/
├── components/                   # 🧩 再利用可能コンポーネント
│   ├── ui/                       # ベースUIコンポーネント
│   │   ├── Button/               # ボタンコンポーネント群
│   │   │   ├── PrimaryButton.tsx
│   │   │   ├── SecondaryButton.tsx
│   │   │   └── DangerButton.tsx
│   │   ├── Input/                # 入力コンポーネント群
│   │   │   ├── TextInput.tsx
│   │   │   ├── SelectInput.tsx
│   │   │   └── FileInput.tsx
│   │   ├── Layout/               # レイアウトコンポーネント
│   │   │   ├── Modal.tsx
│   │   │   ├── Dropdown.tsx
│   │   │   └── Card.tsx
│   │   └── index.ts              # UIコンポーネント集約エクスポート
│   │
│   ├── forms/                    # フォーム特化コンポーネント
│   │   ├── InputLabel.tsx        # フォームラベル
│   │   ├── InputError.tsx        # エラー表示
│   │   ├── Checkbox.tsx          # チェックボックス
│   │   └── index.ts              # フォームコンポーネント集約
│   │
│   └── shared/                   # アプリケーション固有共有コンポーネント
│       ├── Navigation/           # ナビゲーション関連
│       ├── Header/               # ヘッダー関連
│       └── Footer/               # フッター関連
│
├── modules/                      # 🏗️ 機能別モジュール (Feature-based)
│   ├── Auth/                     # 認証機能モジュール
│   │   ├── Login.tsx             # ログインページ
│   │   ├── Register.tsx          # 登録ページ
│   │   ├── ForgotPassword.tsx    # パスワードリセット
│   │   ├── VerifyEmail.tsx       # メール認証
│   │   └── ResetPassword.tsx     # パスワード再設定
│   │
│   ├── Dashboard/                # ダッシュボードモジュール
│   │   ├── Index.tsx             # ダッシュボードトップ
│   │   ├── components/           # ダッシュボード固有コンポーネント
│   │   │   ├── StatsCard.tsx
│   │   │   └── ActivityFeed.tsx
│   │   └── hooks/                # ダッシュボード固有フック
│   │       └── useDashboardData.ts
│   │
│   ├── Profile/                  # プロフィール管理モジュール
│   │   ├── Edit.tsx              # プロフィール編集
│   │   ├── partials/             # プロフィール部分コンポーネント
│   │   │   ├── UpdateProfile.tsx
│   │   │   ├── UpdatePassword.tsx
│   │   │   └── DeleteAccount.tsx
│   │   └── types.ts              # プロフィール固有型定義
│   │
│   └── Welcome/                  # ウェルカムページモジュール
│       ├── Index.tsx             # ランディングページ
│       └── components/           # ウェルカム固有コンポーネント
│           ├── FeatureSection.tsx
│           └── HeroSection.tsx
│
├── layouts/                      # 📐 レイアウトテンプレート
│   ├── AuthenticatedLayout.tsx   # 認証済みユーザー用レイアウト
│   ├── GuestLayout.tsx          # ゲストユーザー用レイアウト
│   ├── AppLayout.tsx            # アプリケーション基本レイアウト
│   └── index.ts                 # レイアウト集約エクスポート
│
├── types/                       # 🔷 TypeScript型定義
│   ├── index.ts                 # 型定義メインエクスポート
│   ├── global.d.ts              # グローバル型定義
│   ├── user.ts                  # ユーザー関連型
│   ├── auth.ts                  # 認証関連型
│   ├── page.ts                  # Inertiaページプロパティ型
│   ├── form.ts                  # フォーム関連型
│   ├── api.ts                   # API通信関連型
│   └── layout.ts                # レイアウト関連型
│
├── hooks/                       # 🎣 カスタムフック
│   ├── useAuth.ts               # 認証状態管理フック
│   ├── useApi.ts                # API通信フック
│   ├── useForm.ts               # フォーム管理フック
│   ├── useLocalStorage.ts       # ローカルストレージフック
│   └── index.ts                 # フック集約エクスポート
│
├── services/                    # 🔧 外部サービス・API
│   ├── api/                     # API通信サービス
│   │   ├── client.ts            # APIクライアント設定
│   │   ├── auth.ts              # 認証API
│   │   ├── user.ts              # ユーザーAPI
│   │   └── index.ts             # API集約エクスポート
│   │
│   ├── storage/                 # ストレージサービス
│   │   ├── localStorage.ts      # ローカルストレージ
│   │   └── sessionStorage.ts    # セッションストレージ
│   │
│   └── validation/              # バリデーションサービス
│       ├── schemas/             # バリデーションスキーマ
│       └── rules.ts             # バリデーションルール
│
├── utils/                       # 🛠️ ユーティリティ関数
│   ├── helpers/                 # ヘルパー関数
│   │   ├── formatters.ts        # データフォーマット
│   │   ├── validators.ts        # バリデーター
│   │   └── constants.ts         # 定数定義
│   │
│   ├── date.ts                  # 日付操作ユーティリティ
│   ├── string.ts                # 文字列操作ユーティリティ
│   ├── array.ts                 # 配列操作ユーティリティ
│   └── index.ts                 # ユーティリティ集約エクスポート
│
├── config/                      # ⚙️ アプリケーション設定
│   ├── app.ts                   # アプリケーション設定
│   ├── api.ts                   # API設定
│   └── theme.ts                 # テーマ設定
│
├── styles/                      # 🎨 スタイル定義
│   ├── globals.css              # グローバルスタイル
│   ├── components.css           # コンポーネント固有スタイル
│   └── utilities.css            # Tailwindユーティリティ拡張
│
└── exercises/                   # 📚 学習用演習ファイル
    ├── chapter01/               # Chapter1演習
    ├── chapter02/               # Chapter2演習
    └── ...                      # その他チャプター演習
```

## 🏗️ 業務開発設計思想

### 1. スケーラブルな構造設計 (Scalable Architecture)
- `modules/`配下で機能ごとにコードを整理し、チーム開発での協業を効率化
- 各機能は独立性が高く、並行開発・保守・テストが容易
- 機能追加時にも既存コードへの影響を最小限に抑制

### 2. 業務開発に最適化された関心の分離 (Business-Oriented Separation of Concerns)

実際の業務開発における変更要求・機能追加・保守作業を効率化する責任分担設計です。

#### 🧩 Components（コンポーネント）- 「UIロジック」を担当
**業務での役割**: ユーザーインターフェースの表示と操作受付
**開発効率化**: 再利用可能で保守しやすいUIコンポーネントの設計
```tsx
// ❌ 悪い例：コンポーネントでAPI呼び出し
function UserProfile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('/api/user').then(res => res.json()).then(setUser)  // NG: APIを直接呼び出し
  }, [])

  return <div>{user?.name}</div>
}

// ✅ 良い例：コンポーネントは表示のみ
function UserProfile({ user, onEdit }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <button onClick={() => onEdit(user.id)}>編集</button>  {/* OK: イベントを親に通知 */}
    </div>
  )
}
```

#### 🎣 Hooks（フック）- 「ビジネスロジック」を担当
**業務での役割**: アプリケーションの状態管理とビジネスルール実装
**開発効率化**: 複雑なロジックの再利用とテストの容易性を実現
```tsx
// カスタムフックでロジックを分離
function useUserProfile(userId) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchUser = useCallback(async () => {
    setLoading(true)
    try {
      const userData = await userService.getUser(userId)  // サービスを使用
      setUser(userData)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  return { user, loading, refetch: fetchUser }
}
```

#### 🔧 Services（サービス）- 「外部システム連携」を担当
**業務での役割**: API通信、外部サービス連携、データ変換処理
**開発効率化**: 外部依存性の抽象化により、仕様変更・環境変更に対応
```tsx
// API通信専用のサービス
export const userService = {
  async getUser(id: string) {
    const response = await apiClient.get(`/users/${id}`)
    return transformUserData(response.data)  // データ変換も担当
  },

  async updateUser(id: string, data: UpdateUserData) {
    const response = await apiClient.put(`/users/${id}`, data)
    return response.data
  }
}

// ローカルストレージ操作専用のサービス
export const storageService = {
  saveUserPreferences(prefs: UserPreferences) {
    localStorage.setItem('userPrefs', JSON.stringify(prefs))
  },

  getUserPreferences(): UserPreferences | null {
    const data = localStorage.getItem('userPrefs')
    return data ? JSON.parse(data) : null
  }
}
```

#### 🛠️ Utils（ユーティリティ）- 「共通処理」を担当
**業務での役割**: アプリケーション横断で利用される汎用的な処理
**開発効率化**: コードの重複を避け、品質とメンテナンス性を向上
```tsx
// 純粋関数のみ
export const dateUtils = {
  formatDate(date: Date): string {
    return date.toLocaleDateString('ja-JP')
  },

  isExpired(expiryDate: Date): boolean {
    return expiryDate < new Date()
  }
}

export const validationUtils = {
  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  },

  sanitizeInput(input: string): string {
    return input.trim().replace(/[<>]/g, '')
  }
}
```

#### 📦 実践例：シンプルなユーザー管理機能
```tsx
// 1. Service（外部通信）
const userService = {
  getUsers: () => api.get('/users'),
  createUser: (data) => api.post('/users', data)
}

// 2. Hook（状態管理）
function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  const loadUsers = async () => {
    setLoading(true)
    const data = await userService.getUsers()
    setUsers(data)
    setLoading(false)
  }

  return { users, loading, loadUsers }
}

// 3. Component（表示）
function UserList() {
  const { users, loading, loadUsers } = useUsers()

  useEffect(() => {
    loadUsers()
  }, [])

  if (loading) return <div>読み込み中...</div>

  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}
```

#### 🎯 業務開発での責任分担判断基準

| 実装内容 | 配置場所 | 業務開発での理由 |
|-------------|----------|------|
| UI表示・操作ロジック | Component | 画面仕様変更時の影響範囲を限定 |
| ビジネスルール・状態管理 | Hook | 仕様変更時の再利用性とテスト容易性 |
| API通信・データ取得 | Service | 外部システム変更への対応力 |
| データフォーマット処理 | Utils | 共通処理の一元管理と品質保証 |
| アプリ全体の状態 | Hook | グローバル状態の効率的な管理 |
| 外部ライブラリ操作 | Service | 依存関係の変更への対応力 |

### 3. 業務効率を最大化するコンポーネント設計
- `components/ui/`: プロジェクト横断で利用可能なUIライブラリ
- `components/forms/`: フォーム処理の統一化による品質向上
- `components/shared/`: ビジネス固有の共通機能コンポーネント

### 4. 保守性を向上させる型安全性
- `types/`ディレクトリで業務ドメインの型定義を体系化
- TypeScriptによるコンパイル時エラー検出で品質向上
- APIとフロントエンドの型整合性保証による開発効率化

## 🧪 テスト

### テストの実行

```bash
# Pestテストの実行
./vendor/bin/sail test

# カバレッジ付き
./vendor/bin/sail test --coverage

# 並列実行
./vendor/bin/sail test --parallel
```

### テスト環境
- SQLite in-memory データベース使用
- 本番DBに影響しない独立した環境
- `RefreshDatabase` トレイトで自動リセット

## 🛠 利用可能なコマンド

### Composerスクリプト

```bash
# 🚀 統合開発環境起動 (推奨)
composer dev

# 📦 初回セットアップ一括実行
composer setup

# 🧪 テスト実行
composer test
```

### Artisanコマンド

```bash
# マイグレーション
./vendor/bin/sail artisan migrate

# キャッシュクリア
./vendor/bin/sail artisan optimize:clear

# キュー処理
./vendor/bin/sail artisan queue:work
```

### npmスクリプト

```bash
# 開発ビルド (ホットリロード)
npm run dev

# 本番ビルド
npm run build
```

## 🔐 認証機能

Laravel Breeze + Inertia.jsによる包括的な認証システム：

- ✅ ユーザー登録
- ✅ ログイン/ログアウト
- ✅ パスワードリセット
- ✅ メール認証
- ✅ プロフィール管理
- ✅ パスワード変更
- ✅ アカウント削除

## 📝 型安全な開発

### TypeScript設定

```typescript
// 使用例: 型安全なコンポーネント開発
import { User, ProfileEditPageProps } from '@/src/types';

interface Props extends ProfileEditPageProps {
  user: User;
}

const ProfileEdit: React.FC<Props> = ({ user, auth }) => {
  // 型安全な開発が可能
};
```

### 主な型定義ファイル

- `user.ts` - ユーザー・認証関連型
- `page.ts` - Inertia.jsページプロパティ型
- `form.ts` - フォーム・バリデーション型
- `api.ts` - API通信・レスポンス型

## 🌐 環境変数

重要な環境変数の設定：

```env
# アプリケーション基本設定
APP_NAME=Laravel
APP_ENV=local
APP_URL=http://localhost

# データベース設定 (Docker)
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=sail
DB_PASSWORD=password

# フロントエンド設定
VITE_APP_NAME="${APP_NAME}"
```

## 📦 主要な依存関係

### PHP (Composer)
- **Laravel Framework**: ^12.0 (最新LTSバージョン)
- **Inertia.js Laravel**: ^2.0 (SPA橋渡し)
- **Laravel Breeze**: ^2.3 (認証スカフォールド)
- **Pest**: ^3.0 (モダンテストフレームワーク)

### JavaScript (npm)
- **React**: ^19.2.0 (最新安定版)
- **TypeScript**: ^5.9.3 (型安全性)
- **Inertia.js React**: ^2.2.15 (React統合)
- **Tailwind CSS**: ^3.2.1 (ユーティリティファーストCSS)
- **Vite**: ^7.0.7 (高速ビルドツール)
- **Headless UI**: ^2.0 (アクセシブルUIコンポーネント)

## 🚢 Docker構成

Laravel Sailによる完全なDocker開発環境：

| サービス | 役割 | ポート |
|----------|------|--------|
| **laravel.test** | PHP 8.2アプリケーション | 80 |
| **mysql** | MySQL 8.0データベース | 3306 |
| **redis** | Redis キャッシュ/セッション | 6379 |
| **mailpit** | 開発用メールサーバー | 8025 |

## 📚 参考ドキュメント

### 公式ドキュメント
- [Laravel 12.x](https://laravel.com/docs/12.x)
- [React 19](https://react.dev/)
- [TypeScript 5.9](https://www.typescriptlang.org/)
- [Inertia.js](https://inertiajs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)

### ベストプラクティス学習リソース
- [React公式ドキュメント - Thinking in React](https://react.dev/learn/thinking-in-react)
- [React TypeScript ベストプラクティス](https://react-typescript-cheatsheet.netlify.app/)
- [Clean Code 原則](https://github.com/ryanmcdermott/clean-code-javascript)

## 💡 トラブルシューティング

### 🐳 Docker関連

```bash
# Sailが起動しない場合
docker ps
./vendor/bin/sail down
./vendor/bin/sail up -d

# コンテナの完全リビルド
./vendor/bin/sail build --no-cache
```

### 📦 依存関係の問題

```bash
# Node.jsの再インストール
rm -rf node_modules package-lock.json
npm install

# Composerの再インストール
./vendor/bin/sail composer clear-cache
./vendor/bin/sail composer install
```

### 🗄️ データベース関連

```bash
# マイグレーションのリセット
./vendor/bin/sail artisan migrate:fresh --seed

# データベース接続テスト
./vendor/bin/sail artisan db:show
```

### ⚡ パフォーマンス問題

```bash
# 全キャッシュクリア
./vendor/bin/sail artisan optimize:clear

# ビューキャッシュクリア
./vendor/bin/sail artisan view:clear

# 設定キャッシュクリア
./vendor/bin/sail artisan config:clear
```

## 🤝 開発ガイドライン

### コミット規約
```bash
# 例: 機能追加
git commit -m "feat(auth): add password reset functionality"

# 例: バグ修正
git commit -m "fix(profile): resolve avatar upload issue"

# 例: リファクタリング
git commit -m "refactor(api): improve error handling structure"
```

### ブランチ戦略
```bash
# 機能開発ブランチ
git checkout -b feature/user-profile-enhancement

# バグ修正ブランチ
git checkout -b fix/login-validation-error

# ホットフィックスブランチ
git checkout -b hotfix/security-update
```

## 📞 サポート

プロジェクトに関する質問や問題は以下で受け付けています：

- 📧 **Issue報告**: GitHubのIssueセクション
- 💬 **ディスカッション**: GitHubのDiscussionセクション
- 📖 **ドキュメント**: 本READMEおよび各種公式ドキュメント

---

**🎯 このプロジェクトは、業務開発で求められる品質・保守性・拡張性を兼ね備えたモダンなWebアプリケーション開発環境を提供しています。**

## 🚀 開発ワークフロー

### 新機能開発の進め方
1. **要件分析**: ビジネス要件を技術要件に落とし込み
2. **設計**: 既存アーキテクチャとの整合性を考慮した設計
3. **実装**: 本プロジェクトの設計思想に基づいた開発
4. **テスト**: 単体テスト・結合テスト・E2Eテストの実施
5. **レビュー**: コードレビューによる品質保証

### 品質保証のための開発規約
1. **型安全性**: TypeScriptの型チェックを必ず通す
2. **テスタビリティ**: すべての関数・コンポーネントがテスト可能
3. **可読性**: 自己文書化されたコード（コメントに頼らない）
4. **再利用性**: DRY原則に基づく共通化
5. **パフォーマンス**: 必要な箇所でのメモ化・最適化

### 保守・運用時のガイドライン
- バグ修正時は必ず対応するテストも追加・修正
- 機能追加時は既存機能への影響を最小限に
- リファクタリング時は段階的な改善を心がける