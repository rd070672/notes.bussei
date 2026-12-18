# Notes

公開先 https://notes.bussei.jp/

リポジトリ rd070672/notes.bussei

ローカルフォルダ notes-bussei

## 記事の追加

- PowerShell で `.\article "キーワード"` を実行すると、既存の Codex 執筆手順で原稿をローカルに生成します。公開前に原稿・出典・図とリンクを確認してください。詳しくは [執筆手順](tools/articles.md) を参照してください。
- 手動の場合は src/分野/小分類/記事ID.md に作成し、src/index.md の該当分野と recent を更新します。公開パスは /分野/記事ID です。計算ツールへは https://tools.bussei.jp/tools/ 以下の絶対 URL でリンクします。
- `.\up` は変更記事に応じて最新記事欄を更新して送信します。ランキングは 09:23 と 21:23 JST に集計します。

## 既存の演習を更新する

1. 例えば [大規模計算の講義](src/other/lectures/lecture-large-scale-computing.md) を開き、見出し「演習」を検索します。既存の内容だけを直す場合は同じファイルを編集します。
2. 設問に条件、読み取る量と単位、説明すべき点を書きます。解答を折りたたむ例を示します。

```md
### 演習

同じ計算に1コアで120秒、8コアで20秒かかった。速度向上率と並列化効率を求め、効率が100%に届かない理由を一つ説明してください。

::: details 解答例
速度向上率は120/20で6倍、並列化効率は6/8で75%です。例えばプロセス間の通信に時間がかかります。
:::
```

3. `npm.cmd run docs:dev` で解答の開閉、図、数式を確認し、Ctrl+C で停止して `.\up` で公開します。4サイトを同時に更新するときは親フォルダで `.\bussei\up-all --check` の後に `.\bussei\up-all` を使えます。

## ビルドと公開

Node.js 24 と npm を使用します。PowerShell で以下を実行します。

    npm.cmd ci
    npm.cmd run docs:dev
    npm.cmd run docs:build
    npm.cmd run docs:preview

開発サーバーの停止は Ctrl+C です。公開前に git status で対象を確認し、リポジトリ直下で .\up を実行します。main への通常の push で GitHub Actions が起動します。Actions の Deploy と公開 URL を確認してください。失敗時にはログから原因を確認し、修正して再送します。GitHub Pages の Source は GitHub Actions、Custom domain は notes.bussei.jp です。

## 共通設定

.vitepress/theme の Bussei.vue と brand.css が共通部分、accent.css がサイト固有色、connections.json が関連リンクです。公開時に .vitepress/digest.mjs がポータル用の新着・主要項目を生成します。
計測・広告を追加する前に既存のタグと GTM の配信設定を確認してください。認証情報や個人用の記録はコミットしないでください。
