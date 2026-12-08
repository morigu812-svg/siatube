# KazuTube — CYBER EDITION

しあTubeをベースとしたカスタムUIです。原著作権・MITライセンスは [LICENSE](LICENSE) を参照してください。元プロジェクトの連絡先は下記を参照してください。

```sh
npm ci
npm run dev
```

```sh
npm test          # 回帰テスト
npm run build    # Web 配信用ファイルと単一 HTML を生成
npm run preview  # ビルド結果をローカルで確認
npm start        # ビルド結果を 0.0.0.0:8010 で確認
```

## ファイル構成

```text
src/
  assets/         # 検索アイコン・favicon の元データ
  components/     # layout / player / video / channel / playlist / settings
  composables/    # Vue の状態管理とイベントのライフサイクル
  config/         # API 接続先などの共通設定
  router/         # ページのルーティング
  services/
    api/          # API 呼び出し・レスポンス変換・互換インターフェース
    guard/        # 通信の認証・セッション・Worker
    media/        # 画像圧縮
    network/      # プロキシ・通信方式
    storage/      # 設定・履歴・プレイリスト・チャンネル登録の保存
  styles/         # 共通 CSS と大きな画面のスタイル
  utils/          # 共通処理。player/ は再生・字幕・自動再生の処理
  vendor/         # ライセンス表記を含む同梱ライブラリ
  views/          # ルートに対応する画面
scripts/          # Vite 用プラグイン・単一 HTML 生成
test/             # Node.js 標準テストランナーの回帰テスト
server/           # 既存サーバーのソースをそのまま保存
```

<h2>GitHub</h2>

[morigu812-svg/siatube](https://github.com/morigu812-svg/siatube)

<h2>元プロジェクトの連絡先</h2>
<ul style="list-style: none; padding: 0;">
  <li>
    <img src="https://www.google.com/a/cpanel/images/favicon.ico" alt="メール" width="16" height="16" style="vertical-align: middle; margin-right: 4px;">
    siawaseok@siatube.com(返信は別アドレスから)
  </li>
</ul>
