# リバーシゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたリバーシゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-reversi/demo/

## 主要機能
### 操作方法
- **マウスクリック**: 有効な場所に石を配置
- **パスボタン**: 有効手がない場合にパス
- **リセットボタン**: ゲームを初期状態に戻す
- **新しいゲームボタン**: ゲーム終了後に新しいゲームを開始

### ゲーム機能
- **石の配置**: クリックで石を配置
- **自動パス**: 有効手がない場合は自動でターン交代
- **パス機能**: 手動でパスが可能
- **ゲームリセット**: いつでもゲームを初期状態に戻せる
- **勝敗判定**: ゲーム終了時の勝敗表示

## 技術スタック
- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── reversi/                # リバーシゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Board/          # ゲームボード
│       │   ├── Cell/           # セルコンポーネント
│       │   ├── GameInfo/       # ゲーム情報表示
│       │   ├── Controls/       # コントロールボタン群
│       │   └── GameOverModal/  # ゲーム終了モーダル
│       ├── ReversiGame.tsx     # 機能ルートコンポーネント
│       ├── useReversiGame.ts   # ゲーム状態管理フック
│       ├── reversiLogic.ts     # ゲームロジック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   ├── Button/                 # 操作ボタン
│   └── Text/                   # テキスト表示
├── stories/                    # Storybook用ストーリー
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License