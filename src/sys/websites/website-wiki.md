# VitePressで研究室Wikiを構築 {#vitepressを用いた研究室wikiの整備}

前任者から冷却実験のCSVを受け取ったとき、列名が `T` だけでは、試料の表面温度と室温のどちらを記録したのか、単位は何かが分からない。ここでは測定条件と列の意味を記した手順書を一つ作り、VitePressで目次と検索を付け、GitHub Pagesで公開して次の担当者が更新できるところまでを扱う。

## 参考ドキュメント {#参考ドキュメント}

1. VitePress [はじめに](https://vitepress.dev/ja/guide/getting-started)
2. VitePress [VitePressサイトをデプロイする](https://vitepress.dev/ja/guide/deploy)
3. GitHub Docs [GitHub Pagesでのカスタムワークフローの使用](https://docs.github.com/ja/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 1. 研究室Wikiに何を残すか {#_1-ねらいと全体像}

冷却曲線を初めて描く学生が知りたいのは、どの列を横軸と縦軸に使うか、単位は何か、どの条件で測定したかである。この情報が装置の取扱説明書、先輩の解析ノート、引き継ぎのメールに分かれていると、同じ形式のファイルを受け取るたびに調べ直すことになる。

そこで、次に同じデータを受け取った人が、検索から一つのページにたどり着き、グラフの軸を決められるようにする。本稿で作るのは、次の三つを備えた小さなWikiである。

| 読者がしたいこと | 用意するもの | 動作の確かめ方 |
| --- | --- | --- |
| 初めて測定データを開く | トップページの目次 | 測定名から手順書を開く |
| 列名の意味だけ知りたい | サイト内検索 | 英字の列名で手順書を探す |
| 説明とファイルを見比べたい | 練習用CSV | 見出し行の列名と説明表を照合する |

VitePressはMarkdownで書いた原稿を、ブラウザで読めるHTMLに変換する。ここでいうWikiは、複数人で原稿を編集し、項目を相互にリンクして使う技術文書集である。読者は公開ページを開き、執筆者はGitHubか手元のエディターで原稿を直す。編集履歴はGitに残る。

## 2. 公開先を決める {#_2-github-pages側で先に決めること}

### 2.1 サイトの種類とURL {#_2-1-サイトの種類-urlの形}

研究室の紹介ページを残したまま教材を作るため、教材専用のリポジトリを `lab-wiki` とする。公開先は `https://USERNAME.github.io/lab-wiki/` である。`USERNAME` は公開元のGitHubユーザー名または組織名に置き換える。

[リポジトリの作成手順](/sys/website#_2-1-公開用のリポジトリを作る)に沿って、名前を `lab-wiki` とし、READMEを追加して `main` ブランチを用意する。

### 2.2 GitHub Pagesの公開元 {#_2-2-公開方式-github-pagesのsource}

`lab-wiki` の `Settings → Pages → Build and deployment` で、`Source` に `GitHub Actions` を選ぶ。

この例の `docs` にはMarkdownを置く。ブランチの `/docs` をそのまま配信すると、VitePressで目次や検索を組み込む工程が抜ける。第5節で、変換後の `docs/.vitepress/dist/` を配信するように指定する。

授業用の例題や公開を認められた手順だけを掲載する。リポジトリの可視性と公開サイトの閲覧範囲は別に確認する。非公開資料の扱いは第6節で取り上げる。

## 3. 手元でWikiを作る {#_3-vitepressの構成-wikiとして成立する単位}

### 3.1 ファイルの配置 {#_3-1-ディレクトリ構造-例}

以下は新しく作る `lab-wiki` の構成である。作成後に自動生成される `node_modules`、キャッシュ、公開用HTMLは省いた。

```text
lab-wiki/
├─ .github/
│  └─ workflows/
│     └─ pages.yml
├─ .gitignore
├─ package.json
├─ package-lock.json
└─ docs/
   ├─ .vitepress/
   │  └─ config.mts
   ├─ index.md
   ├─ measure/
   │  └─ cooling.md
   └─ public/
      └─ examples/
         └─ cooling.csv
```

日常的に編集するのは主に `docs` 以下のMarkdownである。`config.mts` にはサイト名や目次、`pages.yml` にはGitHubでサイトを作り直す手順を書く。

### 3.2 初期化

[Node.js](https://nodejs.org/ja) と [Git](https://git-scm.com/downloads) を用意する。ここではNode.js 24系と、Notes で使っているVitePress 1.6.4を用いる。Node.jsに付属するnpmで必要なパッケージを管理する。

ターミナルを開き、リポジトリの `Code` から自分のHTTPSのURLをコピーして、以下の `git clone` のURLと置き換える。すでに手元に作業用コピーがある場合は、そのフォルダーに移動すればよい。

```sh
git clone https://github.com/USERNAME/lab-wiki.git
cd lab-wiki
node --version
npm --version
```

次の初期化は新しいリポジトリで一度だけ行う。今回は設定ファイルを手で作るため、対話式の初期化コマンドを併用する必要はない。

```sh
npm init -y
npm install --save-dev --save-exact vitepress@1.6.4
npm pkg set "scripts.docs:dev=vitepress dev docs"
npm pkg set "scripts.docs:build=vitepress build docs"
npm pkg set "scripts.docs:preview=vitepress preview docs"
```

末尾の `docs` は、VitePressが原稿と設定を探す起点である。`package.json` に三つの実行コマンドが登録され、`package-lock.json` に依存パッケージのバージョンが記録される。どちらもGitで共有する。

リポジトリ直下に `.gitignore` を作り、次の3行を入れる。既にある場合は追記する。

```text
node_modules/
docs/.vitepress/cache/
docs/.vitepress/dist/
```

この三つは手元の環境で作り直せる。次の担当者が既存のWikiを取得したときは、`package.json` がある場所で `npm ci` を実行すれば、共有されたロックファイルに沿って依存パッケージが入る。

### 3.3 トップページと手順書 {#_3-3-ページ単位設定}

まず `docs/index.md` を作成する。トップページに、測定を終えた学生が次に行う操作を書く。

```md
# 材料物性研究室の実験ノート

測定したファイルを開き、列名と単位を確認する。

## 測定データの読み方

- [冷却実験のCSVを読む](./measure/cooling.md)
```

次に `docs/measure/cooling.md` を作成する。冒頭の2本の `---` で囲んだ部分はフロントマターと呼ばれ、ページごとの説明や表示設定を記述する。ここでは説明文を指定し、ページの題名には最初の大見出しを使う。

```md
---
description: 冷却実験の練習用CSVの列名、単位、測定条件を確認する。
---

# 冷却実験のCSVを読む

[練習用CSVを開く](/examples/cooling.csv)

## 測定条件

室温20 ℃の室内で、初期温度80 ℃の金属板（試料A）を自然冷却したときの架空のデータである。冷却を始めた時点を0秒とし、30秒ごとに金属板の表面温度を記録した。

## 列名と単位

| 列名 | 意味 | 単位 |
| --- | --- | --- |
| elapsed_s | 冷却開始からの経過時間 | s |
| surface_temp_C | 金属板の表面温度 | ℃ |

横軸に elapsed_s、縦軸に surface_temp_C を取る。
```

`docs/public/examples/cooling.csv` には、次の3点を保存する。表とCSVの両方で列の順序をそろえる。

```csv
elapsed_s,surface_temp_C
0,80
30,65
60,55
```

例えば `elapsed_s` が30の行では、金属板の表面温度は65 ℃である。最初の30秒間には15 ℃、次の30秒間には10 ℃下がった。室温の20 ℃は測定条件に記した値で、CSVの温度列には含まれない。列名と一緒に、どこで何を測ったかを手順書に残しておく。

### 3.4 サイトの共通設定

`docs/.vitepress/config.mts` に次の内容を保存する。上部のメニュー、左側のサイドバー、サイト内検索を既定のテーマに設定する。

```ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ja-JP',
  title: '材料物性研究室の実験ノート',
  base: '/lab-wiki/',
  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: '測定データ', link: '/measure/cooling' }
    ],
    sidebar: [
      {
        text: '測定データの読み方',
        items: [
          { text: '冷却実験のCSVを読む', link: '/measure/cooling' }
        ]
      }
    ],
    search: { provider: 'local' }
  }
})
```

`base` に `/lab-wiki/` を一度指定し、`nav` と `sidebar` の各リンクは `/measure/cooling` と書く。両方にリポジトリ名を書くと、URLに `lab-wiki` が二度現れる原因になる。

### 3.5 ブラウザで確認する

`package.json` のあるフォルダーで次を実行し、端末に表示されたローカルURLを開く。

```sh
npm run docs:dev
```

トップページの「冷却実験のCSVを読む」を開き、表と練習用CSVの先頭行を照合する。次に、手順書の「測定条件」に温度センサーの取り付け位置を一行追記し、保存後に画面が更新されることを確認する。開発サーバーを止める操作は `Ctrl+C` である。

## 4. 学生が記事を追加する {#_4-「投稿しやすさ」を最大化する設計}

### 4.1 一つの作業を一つのページにする {#_4-1-投稿の単位を「1-markdown-1-ページ」に固定する}

ここからは2本目の手順書を加える場合の例である。冷却実験だけで公開まで試す場合は、ファイルやリンクを増やさず第4.2節へ進める。

電気抵抗測定の手順書を加えるなら、まず `docs/measure/resistance.md` に題名と本文を書く。次に `docs/index.md` に次の行を加える。

```md
- [電気抵抗測定のCSVを読む](./measure/resistance.md)
```

サイドバーにも表示するには、`items` 配列に `{ text: '電気抵抗測定のCSVを読む', link: '/measure/resistance' }` を追加する。記事の作成と二つの目次の更新を一緒に行えば、リンク先のない項目を公開せずに済む。

### 4.2 ブラウザと手元での編集 {#_4-2-投稿経路を2本にする}

表の単位を一か所直すだけなら、GitHubでMarkdownを開き、鉛筆アイコンから編集できる。CSVの列名を変更する場合は、手元でCSVと説明表を並べ、検索に使う語も直してから一緒にコミットする。

共同執筆では、変更を `main` に取り込む前に、別の学生が手順書だけを見て冷却曲線を描けるか試す。ファイルに記録した温度と、実験条件として記した室温を区別できるかが確認点である。

記事を追加したら、トップページとサイドバーの両方から新しい手順書を開けるか確認する。記事名を一か所で管理し、分野別目次からサイドバーを生成する方法は[第7.1節](#_7-1-変更効果が大きい項目)で紹介する。

### 4.3 目次の見出しを決める {#_4-3-ナビゲーションの設計}

一覧では「データ整理」だけでなく、測定名と作業を組み合わせて「冷却実験のCSVを読む」のように書く。手順書の見出しも「測定条件」「列名と単位」の順にそろえると、別の測定を担当した学生でも同じ位置に必要な情報を探せる。

### 4.4 検索を試す {#_4-4-検索を最初から有効化する}

第3節の `search: { provider: 'local' }` はVitePressのローカル検索を有効にする。ここでのローカルとは、検索用データを読み込んだブラウザ内で検索するという意味である。公開サイトの閲覧範囲を制限する機能ではない。

実際に検索欄へ `surface_temp_C` と入力する。冷却実験のページが候補に現れ、選択すると列名の説明まで移れるかを確認する。CSVをダウンロードできるようにしただけでは、ファイル内部の列名は本文に現れない。元の列名を手順書の表にも書いた理由はここにある。

## 5. GitHub Pagesで公開する {#_5-github-pagesへのデプロイ-github-actions方式}

### 5.1 公開前に手元でビルドする {#_5-1-リポジトリ設定-pages}

次のコマンドを順に実行する。`build` は配信用のファイルを生成し、`preview` は生成されたファイルを手元のブラウザで確認するためのサーバーを起動する。

```sh
npm run docs:build
npm run docs:preview
```

`docs/.vitepress/dist/` を開き、`index.html`、`measure/cooling.html`、`examples/cooling.csv` の三つを探す。GitHub Pagesに渡すのはこのディレクトリの中身である。プレビューを確認したら `Ctrl+C` で終了する。

### 5.2 baseと公開URLの関係 {#_5-2-vitepressの-base-設定-重要}

`base` はホスト名の後ろでサイト全体に共通するパスである。この例では `base: '/lab-wiki/'` を指定したので、手順書にもCSVにも同じ接頭辞が付く。VitePressの標準設定では記事のURLに `.html` が付く。

| 原稿・配布資料 | 公開URLのパス |
| --- | --- |
| `docs/index.md` | `/lab-wiki/` |
| `docs/measure/cooling.md` | `/lab-wiki/measure/cooling.html` |
| `docs/public/examples/cooling.csv` | `/lab-wiki/examples/cooling.csv` |

原稿を管理する `docs` と `public` はURLに含めない。独自ドメインの直下へ移すときは `base` を `'/'` に変更して再ビルドする。例えば、CSVのパスは `/examples/cooling.csv` に変わる。

<RelatedReading href="/sys/website-domain#_7-httpsと記事の表示を確かめる" />

### 5.3 公開処理を書く

リポジトリ直下から見て `.github/workflows/pages.yml` となる位置に次のファイルを作る。GitHub Actionsに実行させる一連の処理をワークフローと呼ぶ。ここでは、原稿からHTMLを作る `build` と、完成したファイルを公開する `deploy` に分ける。

```yaml
name: Publish lab wiki

on:
  push:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: read
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: npm
      - uses: actions/configure-pages@v5
      - run: npm ci
      - run: npm run docs:build
      - uses: actions/upload-pages-artifact@v4
        with:
          path: docs/.vitepress/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

`needs: build` は、ビルドが成功してから公開処理に進む指定である。`path` は、手元で `index.html` が見つかったディレクトリに合わせる。すでに公開用のワークフローがあるサイトでは、同じブランチから二つの公開処理が動かないよう、既存の設定を確認してから編集する。

### 5.4 最初の版を送る

新規の練習用リポジトリで、公開してよい原稿だけが入っていることを確認してから、以下を実行する。ここでは `main` に直接変更を送れる場合を示す。

```sh
git status --short --branch
git add .gitignore package.json package-lock.json docs .github/workflows/pages.yml
git diff --cached --stat
```

変更一覧に `node_modules` や `docs/.vitepress/dist` が含まれていないことを確認する。次の `git push` でGitHub側の公開処理が始まる。

```sh
git commit -m "冷却実験の手順書と練習用CSVを追加"
git push origin main
```

リポジトリの `Actions` で `Publish lab wiki` を開き、`build` と `deploy` の成功を確認する。`Settings → Pages` に表示されたURLから手順書に進み、そのページを再読み込みしてCSVを取得する。CSVの30秒の行が65 ℃なら、第3節で用意したファイルが読めている。

## 6. 研究室サイトとWikiを使い分ける {#_6-研究室wikiとしてのページ設計}

### 6.1 トップページに何を書くか {#_6-1-トップページ-docs-index-md-の役割}

`docs/index.md` には、測定後の学生が手元のファイルから手順を探せるように、作業名とファイル形式を並べる。例えば「温度測定」だけでは、装置の予約とCSVの読み方のどちらに進めばよいか分からない。

項目が増えたら、`docs/index.md` の冒頭に、参加初日に読む資料、測定結果を整理する手順、計算を再現する手順を分けて置く。

### 6.2 公開できる情報を分ける {#_6-2-研究業績の扱い-wikiと研究室サイトの分離}

| 情報 | 掲載先の例 | 掲載前の確認 |
| --- | --- | --- |
| 研究の目的、代表論文、見学案内 | 研究室の公式サイト | 担当者と連絡先が現状に合っているか |
| 単位の説明、架空の練習用データ、公開教材 | 公開Wiki | 再配布できる資料だけで手順を再現できるか |
| 共同研究の生データ、未発表の測定結果 | 閲覧者を限定した学内の保管場所 | 共同研究の取り決めと閲覧権限を確認したか |

目次から外したMarkdownも、ビルド対象であればページが生成される。`public` の資料はファイルのまま出力先に置かれる。公開できない資料は公開用の原稿や配布資料のフォルダーに入れず、リポジトリ自体にも登録しない。

## 7. Notes での運用例 {#_7-テンプレとカスタマイズ}

### 7.1 目次とサイドバーを一緒に更新する {#_7-1-変更効果が大きい項目}

第3節では、冷却実験の手順書の題名をトップページとサイドバーの両方に書いた。片方だけ改題すると、同じURLに異なる名前で案内することになる。Notes では[トップページの分野別目次](/#情報基盤)からサイドバーを自動生成し、両方の表示に同じ記事名を使っている。

| 比較する場所 | 本稿の例 | Notes |
| --- | --- | --- |
| 原稿の起点 | `docs/` | `src/` |
| 設定ファイル | `docs/.vitepress/config.mts` | `.vitepress/config.mts` |
| トップページ | `docs/index.md` | `src/index.md` |
| サイドバー | 設定に項目を列挙 | 分野別目次を読み取って生成 |
| 公開用ファイル | `docs/.vitepress/dist/` | `.vitepress/dist/` |

例えば、この記事の原稿は `src/sys/websites/website-wiki.md` である。公開時には小分類の `websites` をURLから外し、`/sys/website-wiki` で読めるようにしている。これは当サイトの設定によるものである。第3節の構成に同じフォルダーを作っても、途中の階層が自動で省かれることはない。

記事ごとに末尾の表示を変える応用例は、関連記事「[AdSenseとAmazonアソシエイトの導入](/sys/github-pages-ads#_8-一記事で試してから広げる)」の第8節にある。Markdownの冒頭に書誌情報がある記事だけに書籍欄を表示する。

### 7.2 画像やPDFを配布する {#_7-2-画像・pdfの置き方}

本文の図と一緒に原稿を移動する場合は、記事の隣に `images` フォルダーを作り、`![測定結果](./images/curve.png)` のように原稿からの相対パスを書く。一方、複数の手順書から同じCSVやPDFを参照する場合は、`docs/public` にまとめて置くと、配布先を一定に保ちやすい。

例えば `docs/public/handouts/intro.pdf` を配るとき、Markdownには `[実験ガイダンス資料](/handouts/intro.pdf)` と書く。練習用CSVと同様に、リンクに `public` は含めない。配布後も古い版を参照する必要があれば、年度や改訂日をファイル名に付ける。

<RelatedReading href="/sys/access-analysis#_6-動作確認" />

手順書を引き継ぐ際は、練習用CSVがどの経路を通って読者に届くかをたどるとよい。第3節の構成では、原稿の `cooling.md` はHTMLに変換される。これに対して `public` 以下の `cooling.csv` はファイルのまま出力先にコピーされる。

例えば、手順書の本文だけが更新され、CSVの列名が古いままだったとする。まず生成先のCSVを開き、次に公開ページのリンクから同じファイルを取得する。生成先ですでに古ければ原稿側の配置を、生成先だけが新しければ配信した版とリンク先を調べる。

## 8. 更新が反映されないとき {#_8-留意点}

どの段階まで進んだかを判断するには、同じ原稿を開発画面、ビルド後のプレビュー、公開サイトの順で比較する。

| 現象 | 最初に調べるもの |
| --- | --- |
| `npm run docs:dev` が見つからない | 実行中のフォルダーと `package.json` の `scripts` |
| 手順書は開けるが目次に出ない | `docs/index.md` のリンクと `sidebar` の `items` |
| 手元では読めるがGitHubでビルドに失敗する | `Actions` の失敗した工程、ファイル名の大文字と小文字、`package-lock.json` の有無 |
| 公開ページの文字だけ見えて装飾がない | 公開URLのパスと `base` が一致するか |
| CSVのリンクから404が返る | `docs/.vitepress/dist/examples/` に同じ名前のファイルがあるか |
| 公開したはずの変更が古いままである | `main` に入ったコミットと、直近で公開に成功したコミットが同じか |

## まとめと展望

引き継ぎの際は、次の担当者に `surface_temp_C` という列名だけを渡してみる。手順書にたどり着き、冷却開始から60秒間の温度低下を25 ℃と読み取れれば、検索、説明表、配布データが一つの教材として機能している。

## その他参考文献 {#参考文献}

- VitePress [ルーティング](https://vitepress.dev/ja/guide/routing)、[サイト設定](https://vitepress.dev/ja/reference/site-config)
- VitePress [サイドバー](https://vitepress.dev/ja/reference/default-theme-sidebar)、[検索](https://vitepress.dev/ja/reference/default-theme-search)
- VitePress [アセットの取り扱い](https://vitepress.dev/ja/guide/asset-handling)
- npm Docs [npm ci](https://docs.npmjs.com/cli/v10/commands/npm-ci/)、[npm pkg](https://docs.npmjs.com/cli/v10/commands/npm-pkg/)
- GitHub Docs [GitHub Pagesサイトの公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
