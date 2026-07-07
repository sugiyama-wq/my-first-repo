# URL QRコード (Chrome拡張機能)

現在開いているタブのURLを、ポップアップでQRコードとして表示するChrome拡張機能です。

## 機能

- ツールバーのアイコンをクリックすると、現在のタブのURLをQRコード化して表示
- 「URLをコピー」ボタン
- 「PNG保存」ボタン（QRコードを画像として保存）

## インストール手順（開発者モード）

1. Chromeで `chrome://extensions` を開く
2. 右上の「デベロッパー モード」をオンにする
3. 「パッケージ化されていない拡張機能を読み込む」をクリック
4. この `qr-extension` フォルダを選択する
5. ツールバーのアイコンから利用開始

## 構成

| ファイル | 役割 |
|---|---|
| `manifest.json` | 拡張機能の定義 (Manifest V3) |
| `popup.html` | ポップアップUI |
| `popup.js` | URL取得・QR生成・コピー/保存処理 |
| `lib/qrcode.js` | QR生成ライブラリ ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT) |

## セキュリティ

- 外部通信なし。すべてローカルで完結します
- 権限は `activeTab` のみ（クリック時のみ現在のタブにアクセス）
- QR生成ライブラリは同梱（リモートコード実行なし）

## ライセンス

同梱の `lib/qrcode.js` は MIT License (Copyright (c) 2009 Kazuhiko Arase)。
