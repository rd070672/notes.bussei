# GitHub Pagesで研究室サイトを開設 {#研究室サイトをgithub-pagesで立ち上げる}

研究室のウェブサイトは、研究内容と連絡先を書いた `index.html` を一つ用意すれば、GitHubの画面から公開できる。本稿では、架空の材料物性研究室を例に、最初のページを公開し、研究業績を一件追加して、変更が読者に届いたことを確認するまでを扱う。

## 参考ドキュメント

1. GitHub Docs [GitHub Pagesのクイックスタート](https://docs.github.com/ja/pages/quickstart)
2. GitHub Docs [GitHub Pagesサイトの作成](https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site)
3. GitHub Docs [GitHub Pagesサイトの公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 1. 最初のページに載せる情報 {#_1-全体像}

配属を考える学生が最初に知りたいのは、研究室で何を調べているか、自分はどんな実験や計算をするか、見学を希望する場合は誰に連絡するかである。第2節では、この三つに一枚のページで答える。

GitHub Pagesは、GitHubに置いたファイルからウェブサイトを公開するサービスである。ファイルとその変更履歴をまとめて管理する場所をリポジトリと呼ぶ。GitHub上で原稿を編集するためのURLと、読者がウェブページを見るためのURLは異なる。

### 1.1 サイト種別とURL {#_1-1-サイト種別-urlの形}

以下の `USERNAME` は、公開元のGitHubユーザー名または組織名を表す。リポジトリを作るときは自分のサイトの所有者名に置き換える。

| 用途 | リポジトリ名 | 公開されるURLの例 |
| --- | --- | --- |
| ユーザーや組織のサイト | `USERNAME.github.io` | `https://USERNAME.github.io/` |
| 個別のプロジェクトサイト | `materials` | `https://USERNAME.github.io/materials/` |

研究室全体のサイトを新しく作る場合は上段が簡単である。すでに研究室のサイトがあり、実習教材や共同研究のページを分けたい場合は下段が使いやすい。以下では上段を例に進める。既存の `USERNAME.github.io` に試作ページを上書きしないよう、練習用には別名のリポジトリを使う。

### 1.2 公開元の選び方 {#_1-2-公開方式-github-pagesのsource}

GitHubの `Settings → Pages` には、公開元を選ぶ `Source` という欄がある。ここで決めるのは、読者に渡すファイルをどのように用意するかである。

- `Deploy from a branch` を選ぶと、指定したブランチのルートまたは `/docs` を公開元にできる。次節では完成したHTMLを `main` ブランチのルートに置く。
- `GitHub Actions` を選ぶと、指定した処理でHTMLを生成して公開できる。Notes ではMarkdownの原稿をVitePressで変換し、出力をGitHub Pagesに渡している。

ブランチとは、変更履歴を管理する系列のことである。以下では、初期状態のブランチ名が `main` であるとする。

## 2. 立ち上げ手順

### 2.1 公開用のリポジトリを作る

1. GitHubにログインし、画面上部の `+` から `New repository` を選ぶ。
2. `Owner` でサイトの所有者を選ぶ。研究室の組織で管理するなら、その組織を指定する。
3. `Repository name` に `USERNAME.github.io` のように、所有者名に `.github.io` を付けた名前を入力する。ユーザー名や組織名に大文字があれば小文字にする。
4. ここではGitHub Freeの公開リポジトリを使うため `Public` を選び、READMEを追加して `Create repository` を押す。

公開リポジトリの中身は、サイトのメニューからリンクしていなくても閲覧できる。学生の個人連絡先、公開前の論文、共同研究の内部資料は置かない。掲載する氏名や写真、連絡先はあらかじめ公開範囲を確認する。

### 2.2 最初のページを置く

リポジトリの `Code` タブで `Add file → Create new file` を選び、ファイル名に小文字で `index.html` と入力する。以下を本文欄に貼り付け、研究室名、研究内容、連絡先を差し替える。例の `example.org` は説明用のドメインである。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>材料物性研究室</title>
  <style>
    body {
      max-width: 44rem;
      margin: 0 auto;
      padding: 1.5rem;
      font-family: sans-serif;
      line-height: 1.8;
      overflow-wrap: anywhere;
    }
    h2 { margin-top: 2rem; border-bottom: 1px solid #aaa; }
    nav { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; }
    a { color: #1756a1; }
  </style>
</head>
<body>
  <header>
    <h1>材料物性研究室</h1>
    <nav aria-label="ページ内の目次">
      <a href="#research">研究内容</a>
      <a href="#papers">研究業績</a>
      <a href="#contact">見学・連絡先</a>
    </nav>
  </header>
  <main>
    <h2 id="research">研究内容</h2>
    <p>金属板の冷え方が、周囲の空気の流れによってどう変わるかを調べている。
      学生は同じ形状の金属板を使い、自然冷却と送風冷却で表面温度の変化を比較する。</p>
    <h2 id="papers">研究業績</h2>
    <p>代表論文を準備中である。</p>
    <h2 id="contact">見学・連絡先</h2>
    <p>見学を希望する方は、学年と希望日を添えて
      <a href="mailto:lab@example.org">lab@example.org</a> へご連絡ください。</p>
  </main>
</body>
</html>
```

`Commit changes` を押し、変更内容に「研究室のトップページを追加」と入力して確定する。コミットとは、変更内容を説明文と一緒に履歴へ記録する操作である。新しいブランチに保存した場合は、その変更を公開元の `main` に取り込んでから進む。

### 2.3 公開元を指定する

1. リポジトリの `Settings` を開き、左側で `Pages` を選ぶ。個人アカウントの設定にも同名の項目があるため、画面上部に対象のリポジトリ名があることを確かめる。
2. `Build and deployment` の `Source` で `Deploy from a branch` を選ぶ。
3. `Branch` に `main`、フォルダーに `/ (root)` を指定して `Save` を押す。
4. `Actions` タブで今回の変更に対応する公開処理を開き、完了したことを確認する。
5. `Settings → Pages` に戻り、`Visit site` から公開ページを開く。

ブランチからの公開では、既定でJekyllがサイトを処理する。このHTMLの例では設定を追加する必要はない。生成済みの静的ファイルをJekyllに処理させず配信したい場合は、公開元の最上位に空の `.nojekyll` ファイルを置く。

### 2.4 読者と同じ条件で確認する

GitHubにログインしていないブラウザでも公開URLを開く。タブに「材料物性研究室」と表示され、ページ内の「見学・連絡先」を押すとURLの末尾が `#contact` になれば、トップページと目次のリンクが機能している。短いページでは画面がほとんど動かないので、アドレス欄を見ると分かりやすい。

更新の反映には時間がかかることがある。すぐに表示されないときは設定を何度も変更せず、公開元のブランチと対象コミットの処理結果を先に確認する。

## 3. 研究室のテンプレートを選ぶ {#_3-研究室サイト向けテンプレの拾い方}

### 3.1 更新する人に合わせる {#_3-1-方向性で選ぶ}

最初のページを公開できたら、次に担当者が行う作業を考える。例えば、卒業した学生を卒業生欄へ移し、新しい学生を加え、論文を一件追加する。この三つを次の担当者がどこまで自力で行えるかが、テンプレートを選ぶ判断材料になる。

学術向けのJekyllテーマには [al-folio](https://github.com/alshedivat/al-folio) などがある。導入前に、配布元の説明に沿って論文や研究プロジェクトのサンプルを一件だけ差し替えてみる。見た目が好みに合っていても、更新のたびに複数のファイルを探す必要があると引き継ぎに時間がかかる。

### 3.2 テンプレートを使い始める {#_3-2-テンプレ採用時の作法}

配布元に `Use this template` があれば、[テンプレートからリポジトリを作る手順](https://docs.github.com/ja/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)に従う。試作は本番と別のリポジトリで行い、次の点を確認する。

- 配布条件と著作権表示を確認し、必要な表示を残す。
- サンプルの氏名、写真、所属、連絡先を調べる。ページの本文だけでなく、ブラウザのタブや検索結果に使われるタイトルも確認する。
- 公開方法を配布元の説明と照合する。テーマに専用の公開処理が含まれていれば、第2節のブランチ設定をそのまま適用できるとは限らない。

個人サイトをひな型にする場合は、元の所有者の計測・広告コードも確認する。関連記事「[AdSenseとAmazonアソシエイトの導入](/sys/github-pages-ads#_3-全ページに一度だけ入れる)」の第3節にあるように、共通設定に追加したコードが全ページに反映される。研究室で使わない設定は公開前に外しておく。

## 4. HTMLとCSSを調整する {#_4-html-cssのカスタマイズ要点}

### 4.1 リンクの行き先を決める {#_4-1-情報設計-ページ集合と導線}

最初のHTMLでは `href="#papers"` と `id="papers"` が対になっている。業績が増えたら一覧を `publications.html` に移し、トップページのリンクを `href="./publications.html"` に変える。このとき先頭の記号が重要になる。

| 書き方 | `https://USERNAME.github.io/materials/` からの移動先 |
| --- | --- |
| `#papers` | 同じページ内の `id="papers"` |
| `./publications.html` | `https://USERNAME.github.io/materials/publications.html` |
| `/publications.html` | `https://USERNAME.github.io/publications.html` |

下の二つは、ユーザーサイトのトップでは同じ場所を指す。プロジェクトサイトで先頭に `/` を付けると、`materials/` の部分が抜けてしまう。リンク先が見つからないときは、ブラウザでリンクのアドレスをコピーし、実際に生成されたURLと比較する。

### 4.2 本文の幅と余白を整える {#_4-2-cssでまず触ると効く項目}

第2節の例で本文の最大幅を決めているのが `max-width: 44rem` である。`rem` はルート要素の文字サイズを基準とする長さの単位で、基準が16ピクセルなら44倍の704ピクセルに相当する。大きな画面でも一行が長くなり過ぎず、狭い画面では目次が折り返される。

### 4.3 研究紹介に図を添える {#_4-3-htmlで崩れにくい骨格}

研究紹介では、何を変え、何を測り、何と比較したのかを先に書く。第2節の金属板の例なら、横軸に冷却開始からの経過時間、縦軸に表面温度を取る。図の説明には冷却条件を、代替テキストには曲線から読み取れる差を記す。

図を `images/cooling.png` に保存した場合は、次のように本文へ挿入できる。ここでの条件と結果は説明用の例であり、掲載時には自分の測定内容に合わせて変更する。

```html
<figure>
  <img src="./images/cooling.png" style="max-width: 100%; height: auto"
       alt="冷却開始から60秒後の表面温度は、自然冷却で55 ℃、送風冷却で40 ℃となった。">
  <figcaption>図1　初期温度80 ℃の金属板の冷却曲線。室温は20 ℃で、試料Aは自然冷却、試料Bは送風冷却とした。</figcaption>
</figure>
```

## 5. 研究業績を一件追加する {#_5-業績-publication-更新}

### 5.1 更新前後を確かめる {#_5-1-更新対象の分離}

リポジトリの `Code` から `index.html` を開き、鉛筆アイコンで[ファイルを編集する](https://docs.github.com/ja/repositories/working-with-files/managing-files/editing-files)。第2節の「代表論文を準備中である。」を囲む `<p>` 行全体を次の例に置き換える。

```html
<ul>
  <li>著者名「論文の題名」誌名、巻、ページまたは論文番号（発表年）。
    <a href="https://doi.org/DOIをここに入れる">出版社の論文ページ</a>
  </li>
</ul>
```

誌名や著者名を実際の書誌情報に変え、`https://doi.org/` の後ろに論文のDOIを入れる。DOIは論文などの電子資料を識別する文字列である。出版社のページからDOIのURLを丸ごとコピーした場合は、`href` の値全体を差し替える。

公開後に業績欄を開き、準備中の一文が論文に置き換わったかを見る。DOIのリンクをたどり、出版社のページと題名・著者順を照合する。変更が見えない場合は[第6節](#_6-github-pages設定)で公開元を確認する。

### 5.2 一覧と代表論文を管理する {#_5-2-業績の代表的な管理方法}

論文が少なければ、トップページに代表論文を数件載せるだけでもよい。年別一覧と教員別一覧を併設する段階で、同じ書誌情報を何度も転記する負担が生じる。例えば論文番号を修正したとき、片方の一覧だけが古いまま残ることがある。

この場合は、論文ごとに識別子を一つ決め、題名、著者、年、DOI、研究テーマを一か所に記録する。研究室ですでにBibTeXを共有しているなら、利用するテーマがその形式を読めるか確認する。Jekyllでは[データファイル](https://jekyllrb.com/docs/datafiles/)に保存した情報を複数のページから参照する方法もある。

## 6. 公開した内容が変わらないとき {#_6-github-pages設定}

### 6.1 公開元と出力先を照合する {#_6-1-ブランチ公開-vs-actions公開の見分け}

論文を追加したのに業績欄が「準備中」のままなら、まず `Settings → Pages` の公開元と、編集したファイルの場所を照合する。

| 公開設定 | 最初に調べる場所 | 設定が食い違う例 |
| --- | --- | --- |
| `main` と `/ (root)` | リポジトリ直下の `index.html` | `docs/index.html` だけ変更した |
| `main` と `/docs` | `docs/index.html` | リポジトリ直下のファイルだけ変更した |
| GitHub Actions | 配信するフォルダー直下の `index.html` | 生成したHTMLの親フォルダーを渡した |

MarkdownをHTMLに変換する場合は、[VitePressの公開設定](/sys/website-wiki#_5-github-pagesへのデプロイ-github-actions方式)でビルドの出力先とGitHub Pagesに渡すフォルダーを照合する。

### 6.2 独自ドメインとHTTPS

既定のURLで使い続ける場合は追加設定は要らない。新しいドメインに移す前に、トップページと業績一覧を開き、現在のURLを控えておく。

<RelatedReading href="/sys/website-domain#_4-githubでドメインを確認する" />

## 7. 更新作業に合う方式を選ぶ {#_7-方式比較}

更新を引き継ぐ人に、論文を一件追加してもらう。編集したファイル、GitHubに保存した変更の履歴、読者が開くURLの三つを対応づけられれば、次の更新で問題が起きたときに調べる場所が分かる。

| 次に行う更新 | 構成の候補 | 担当者が編集するもの |
| --- | --- | --- |
| 見学案内や連絡先を直す | 1ページのHTML | `index.html` の該当箇所 |
| 毎年メンバーと論文を追加する | Jekyllと学術向けテーマ | メンバー情報、書誌データ |
| 複数人で実験・計算手順を執筆する | VitePressとGitHub Actions | 分野ごとのMarkdownと目次 |

公開方法を選ぶ際は、原稿を誰が読めるかと、完成したサイトを誰が読めるかを別々に確認する。個人アカウントでは、GitHub FreeでPagesを使う場合は公開リポジトリが必要である。GitHub Proでは非公開リポジトリからも一般公開できる。利用できる範囲は[GitHub Pagesの提供条件](https://docs.github.com/ja/pages/getting-started-with-github-pages/what-is-github-pages)で確認できる。

サイトを更新するときの処理時間と、読者が記事を読む時間も別に扱う。例えば、GitHub ActionsでHTMLを生成して公開する場合、ワークフローが動くのは更新時である。公開リポジトリで標準のGitHubホステッドランナーを使った実行は、[Actionsの無料利用枠](https://docs.github.com/ja/billing/concepts/product-billing/github-actions)を消費しない。

## 8. 読者に合わせてページを分ける {#_8-構成案}

1ページから始めた研究室サイトを分割する場合は、読者がどこから来て、何を知って帰るかを考える。

| 読者 | 最初に知りたいこと | 次に開けるようにするページ |
| --- | --- | --- |
| 配属を検討する学生 | 何を作り、何を測るのか | 研究紹介から見学・連絡先へ |
| 論文を読んだ研究者 | 関連する研究は続いているか | 業績一覧から研究テーマと担当者へ |
| 見学に来る人 | キャンパスと建物はどこか | 連絡先から交通案内や地図へ |
| 新たに加わった学生 | 最初に何を準備するのか | 公開可能な手順書や教材へ |

<RelatedReading href="/sys/access-analysis#_7-2-レポートの見方" />

引き継ぎ用のREADMEには、編集するファイル、公開結果を確かめるURL、ドメイン更新の担当者を記録する。パスワードや認証情報は書き込まない。

GitHub Actionsで公開する場合は、引き継ぎの際に担当者と一緒に更新を試す。変更が反映されないときは、[Wikiの更新が反映されないときの確認表](/sys/website-wiki#_8-留意点)に沿って、ビルドと公開のどの段階で更新が止まったかを調べる。

## まとめと展望

研究室サイトの最初の到達点は、公開URLを学生に伝えられ、担当者が論文を一件追加できることである。個別ページを増やすのは、見学案内を探しにくくなったり、同じ書誌情報を複数箇所で直すようになったりした時点でよい。既定のURLで公開と更新を確かめておけば、独自ドメインへの移行やサイト生成方法の変更も一つずつ検証できる。

## その他参考文献 {#参考文献}

- GitHub Docs [GitHub Pagesとは](https://docs.github.com/ja/pages/getting-started-with-github-pages/what-is-github-pages)
- GitHub Docs [新しいファイルの作成](https://docs.github.com/ja/repositories/working-with-files/managing-files/creating-new-files)
- GitHub Docs [GitHub Pagesサイトの404エラーのトラブルシューティング](https://docs.github.com/ja/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)
- MDN Web Docs [リンクの作成](https://developer.mozilla.org/ja/docs/Learn_web_development/Core/Structuring_content/Creating_links)
- VitePress [Deploy Your VitePress Site](https://vitepress.dev/guide/deploy)
