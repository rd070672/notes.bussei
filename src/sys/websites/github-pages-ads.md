# AdSenseとAmazonアソシエイトの導入 {#github-pagesでの有料広告の設定の仕方}

Notes | Bussei.jp では、Google AdSenseのコードを全ページの共通設定に置き、Amazonアソシエイトの書籍リンクを教科書の紹介記事に限って掲載した。設定時に判断に迷ったのは、管理画面で登録が済んだあと、何をすれば読者の画面に広告が現れるのかという点である。

## 参考ドキュメント

1. GitHub Docs [GitHub Pagesの制限](https://docs.github.com/ja/pages/getting-started-with-github-pages/github-pages-limits)
2. Google AdSense ヘルプ [AdSense サイトリストに新しいサイトを追加する](https://support.google.com/adsense/answer/12169212?hl=ja)
3. Amazon.co.jp [アソシエイト・プログラム運営規約](https://affiliate.amazon.co.jp/help/operating/agreement)

## 1. 記事のどこに広告を置くか

固体物理学の教科書を探している読者にとって、上巻と下巻のどちらを選ぶかは重要である。一方、逆格子の式を追っている最中に書籍が挿入されると、式とその説明が別々の画面に分かれてしまう。そこで最初の掲載先には[キッテル『固体物理学入門』の紹介記事](/other/kittel-solid-state)を選び、本文と参考文献を読み終えた位置に上下巻を並べた。

ここで扱うのは、自分のサイトに広告を掲載し、条件を満たしたときに収入を得る側の設定である。検索結果に自分のサイトの広告を出すための出稿費は取り扱わない。

| 比較する点 | Google AdSense | Amazonアソシエイト |
| --- | --- | --- |
| 今回設定した単位 | サイト全体 | 教科書を紹介する記事ごと |
| 掲載内容の決め方 | 自動広告ではGoogleが配置候補や配信内容を決める | 運営者が書籍、版、巻、掲載位置を選ぶ |
| GitHubに保存したもの | 共通の読み込みコードと `ads.txt` | 書籍の情報とリンクを組み立てる部品 |
| 読者の画面で確認できるもの | コードがあっても広告が表示されない場合がある | 公開した記事の末尾に書籍欄が現れる |
| 管理画面で別途確認するもの | サイトの審査状況と広告の設定 | 申請の審査状況と適格販売の実績 |

GitHubは[利用規定の第10項](https://docs.github.com/ja/site-policy/acceptable-use-policies/github-acceptable-use-policies#10-advertising-on-github)で、Pagesを含むコンテンツの主目的を広告や宣伝にすることを認めていない。GitHub Pagesにはオンラインビジネスや電子商取引サイトなどのホスティングにも制限がある。サイトの目的と運営主体を確認した上で、大学や研究室の公式サイトでは所属先の方針や広告収入の扱いも事前に確認する。

登録に使うURLがまだない場合は、関連記事「[GitHub Pagesで研究室サイトを開設](/sys/website#_2-立ち上げ手順)」の手順で最初のページを公開する。

## 2. AdSenseにサイトを追加する

[Google AdSense](https://adsense.google.com/) のサイト一覧から新しいサイトを追加する。ここで指定するのは `bussei.jp` のようなドメイン名である。リポジトリ名や記事のパスとの違いは、関連記事「[独自ドメインの取得とDNS設定](/sys/website-domain#_3-github-pagesで先にサイトを開く)」の第3節に示した。

登録時に表示された所有権の確認方法は次の三つであった。三つとも同じ場所に貼り付けると考えると、`ads.txt` の扱いで迷う。

| 確認方法 | 公開する場所 | 役割 |
| --- | --- | --- |
| AdSenseコード スニペット | HTMLの `<head>` 内 | 所有権の確認と広告用スクリプトの読み込み |
| `ads.txt` スニペット | ドメイン直下の `/ads.txt` | 広告枠の販売を認めた事業者とアカウントを示す |
| メタタグ | HTMLの `<head>` 内 | サイトの所有権を確認する |

確認方法として一つを選ぶ。今回は広告配信にも使うコードを選び、販売者情報の公開のために `ads.txt` も用意した。メタタグだけで確認した場合、自動広告を利用する段階で別途AdSenseコードが必要になる。

## 3. 全ページに一度だけ入れる

Notes | Bussei.jp では全記事に共通する `.vitepress/config.mts` の [head 設定](https://vitepress.dev/reference/site-config#head)に、次の要素を加えた。

```ts
head: [
  ['script', {
    async: '',
    src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX',
    crossorigin: 'anonymous'
  }],
  // 既存のアクセス解析やアイコンの設定も残す
],
```

`ca-pub-XXXXXXXXXXXXXXXX` はAdSenseで発行された値に置き換える。既存の `head` 配列には `script` の要素だけを追加し、アクセス解析やアイコンの設定を残す。

## 4. ads.txtとrobots.txtを公開する

Notes | Bussei.jp では `srcDir: 'src'` を指定しているので、[公開用ディレクトリ](https://vitepress.dev/guide/asset-handling#the-public-directory)の `src/public/ads.txt` にAdSenseが示す一行を保存した。

```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

コード内の `ca-pub-` と、このファイルの `pub-` では接頭辞が異なる。数字の部分が自分のアカウントと一致するかを確認する。別の広告事業者の行が既にある場合は、必要な行を残して追記する。

| リポジトリ内の場所 | 公開先 | 開いたときに読む箇所 |
| --- | --- | --- |
| `src/public/ads.txt` | [ads.txt](https://notes.bussei.jp/ads.txt) | Googleの販売者情報の行 |
| `src/public/robots.txt` | [robots.txt](https://notes.bussei.jp/robots.txt) | クロールの指定とサイトマップのURL |
| ビルド時に自動生成 | [sitemap.xml](https://notes.bussei.jp/sitemap.xml) | 公開記事のURL |

`robots.txt` には次の内容を入れた。検索ロボットに閲覧を許可する範囲を示し、サイトマップの場所を知らせる。これを置いてもAdSenseの審査や検索結果への掲載が自動的に完了するわけではない。

```text
User-agent: *
Allow: /

Sitemap: https://notes.bussei.jp/sitemap.xml
```

### GitHubで更新を反映する

手元で `npm run docs:build` を実行し、`.vitepress/dist/` の直下に `index.html`、`ads.txt`、`robots.txt` が並ぶことを確認する。例えば `dist/public/ads.txt` に出力されていると、ドメイン直下の `/ads.txt` では取得できない。

GitHub Actionsで公開先を指定する手順は、関連記事「[VitePressで研究室Wikiを構築](/sys/website-wiki#_5-3-公開処理を書く)」の第5.3節に示した。

公開後は上の表にある三つのURLを直接開き、それぞれの内容を照合する。手元で直した行が反映されていない場合は、[公開元と出力先の対応表](/sys/website#_6-1-ブランチ公開-vs-actions公開の見分け)を参照し、公開対象のフォルダーに更新後のファイルがあるかを確かめる。

## 5. 審査と自動広告を区別する

GitHub Actionsが更新を公開したら、AdSenseでコードの配置を確認し、アカウントに必要な手続きを済ませて審査をリクエストする。広告の一覧で自動最適化がオンと表示されていても、自動広告がオフの場合がある。対象サイトの行で二つの設定を別々に確かめる。

自動広告を使う場合の操作は次のとおりである。

1. AdSenseで「広告」から「サイトごと」を開き、対象ドメインの行の鉛筆アイコンを選ぶ。
2. 広告設定で「自動広告」をオンにする。
3. プレビューでトップページと長い記事を開き、数式と図の説明、目次と本文の間にどれだけ空きができるかを確認する。必要に応じて広告形式や除外する場所を調整する。
4. 「サイトに適用」から反映方法を選び、保存する。一覧に戻り、対象ドメインの「自動広告」列を読む。

[サイトの審査状況](https://support.google.com/adsense/answer/12170222?hl=ja)と[自動広告の設定](https://support.google.com/adsense/answer/9261307?hl=ja)は別々に確認する。手動の広告ユニットを使う場合には、広告ユニットごとに発行されたコードを希望する位置に置く。自動広告をオフにしたという情報だけでは、手動広告まで含めた表示の有無は決まらない。

## 6. Amazonにサイトと紹介内容を登録する

[Amazonアソシエイト・セントラル](https://affiliate.amazon.co.jp/)で、紹介リンクを置くサイトのURLと内容を登録する。Notes | Bussei.jp のように自分で解説記事を執筆して教科書を紹介するサイトなら、サイトの種類はコンテンツメディア、パブリッシャー、ブロガーに該当する選択肢が近い。紹介内容は、例えば次のように具体化できる。

> 材料科学と物性物理を学ぶ学生向けに、基礎理論、実験、計算手法を解説する。各記事で取り上げた教科書や関連する専門書を紹介する。

アカウントの管理画面では、登録サイトの一覧、支払先、税務情報、トラッキングIDを確認する。複数のドメインに掲載するときは、掲載先ごとにサイト一覧を確認する。税務情報は本人の登録状況に基づき、支払先や申告内容は公開リポジトリに保存しない。

Amazonの[申請審査の案内](https://affiliate.amazon.co.jp/help/node/topic/G8TW5AE9XL2VX9VM)では、申請から180日以内に3回以上の適格販売が必要であり、自分で注文した分は審査対象から除かれる。リンクを掲載できた時点と審査が完了した時点は異なる。

## 7. 一冊のリンクを作る

アソシエイト・ツールバーをオンにしても、Notes | Bussei.jp には何も追加されない。ツールバーが現れる場所は、運営者がログインしているAmazonの商品ページである。そこで選んだ本へのリンクを作成し、自分の原稿かテンプレートに組み込んで初めて読者に届く。

1. Amazon.co.jpで紹介する書籍を開き、著者、版、上巻・下巻、紙版・電子版を確認する。
2. [アソシエイト・ツールバー](https://affiliate.amazon.co.jp/help/node/topic/GJMMT7G4C8K4Y3AY)のリンク生成を開き、使用するトラッキングIDを選ぶ。
3. 生成したリンクをコピーする。短縮前のURLを使うと、リンク先の商品と紹介元を原稿上で照合しやすい。
4. 記事に広告であることを表示し、リンクを配置する。

このサイトでは複数の書籍を同じ書式で表示するため、Amazonが示す[テキストリンクの形式](https://affiliate.amazon.co.jp/help/node/topic/GP38PJ6EUR6PFBEC)を共通部品で使った。この方法ならツールバーをオフにしても、掲載済みのリンクはそのまま使える。ASINはAmazonの商品識別子であり、`tag` が紹介元を示す。リンクの構造をキッテル上巻で示す。

```text
https://www.amazon.co.jp/dp/4621076531/ref=nosim?tag=YOUR-TRACKING-ID
```

`YOUR-TRACKING-ID` は、Amazonアソシエイトで掲載先のサイト用に選んだトラッキングIDに置き換える。上巻から下巻への変更では商品識別子を変え、同じサイトからの紹介であればトラッキングIDを共通にできる。

## 8. 一記事で試してから広げる

最初に試したキッテルの教科書では、上巻と下巻を一行ずつ並べた。各巻の内容は本文で紹介し、書籍欄には小さな書影、書名と版、著者・出版社、Amazonへのリンクを置いた。

記事の先頭には次のように書誌情報を置く。既にページ設定がある場合は、先頭の `---` で囲まれた部分に `relatedBooks` を追加する。

```yaml
---
relatedBooks:
  - asin: '4621076531'
    title: キッテル 固体物理学入門
    edition: 第8版（上）
    credit: Charles Kittel 著　丸善出版
  - asin: '462107654X'
    title: キッテル 固体物理学入門
    edition: 第8版（下）
    credit: Charles Kittel 著　丸善出版
---
```

`relatedBooks` はこのサイトで決めた項目名である。標準のVitePressに上の設定だけを加えても表示されない。`.vitepress/theme/index.ts` で `doc-footer-before` に登録した `RelatedBooks.vue` が各記事の設定を読み、一冊ずつリンクを作る。書誌情報がない記事には空の枠も作らない。共通部品を使わず一冊だけ紹介するなら、ツールバーで取得したリンクをMarkdownの通常のリンクとして掲載する方法もある。

書影を使うときは、画像の提供元、転載条件、加工や再配信の可否を確認する。掲載できる画像を用意した場合に限り、例えば `cover: /images/books/9784621076538.jpg` を上巻の項目に追加する。書影を省いても書名から移動できるようにした。リンクには [Googleが広告リンク向けに案内する属性](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=ja)を含む `rel="sponsored noopener"` を付け、読者には欄の見出しに「広告」と表示した。

## 9. 公開後に照合した結果

2026年12月17日に、以下の公開ページのHTMLを取得した。AdSenseについては `<head>` 内で `adsbygoogle.js` を読み込む `script` 要素の数を、Amazonについては対象のトラッキングIDを含む商品リンクの数を記録した。本文のコード例に同じ文字列が現れるため、HTML全体の文字列の出現回数とは区別した。

| 確認したページ | AdSenseコード | Amazonの書籍リンク |
| --- | ---: | ---: |
| [トップページ](/) | 1件 | 0件 |
| [キッテル『固体物理学入門』](/other/kittel-solid-state) | 1件 | 2件 |
| [Bishop『パターン認識と機械学習』](/other/bishop-prml) | 1件 | 2件 |
| [Bishop『深層学習 基礎と概念』](/other/bishop-deep-learning) | 1件 | 2件 |

確認した4ページにはいずれもAdSenseコードが1件あり、Amazonの書籍リンクはトップページに0件、書籍を紹介する3ページに各2件あった。共通の設定と記事ごとの設定が、調べた時点のHTMLにどう反映されていたかをこの表から読み取れる。

この方法で数えたのは配信のためのコードとリンクである。審査の合否、広告が実際に表示された回数、商品の購入や売上は、各サービスの管理画面で別に確認する。動作確認のために自分の広告をクリックすることは避け、[無効なトラフィックに関する注意](https://support.google.com/adsense/answer/1112983?hl=ja)に従う。

書籍の上巻と下巻を区別するには、[外部リンクのクリックを調べる手順](/sys/access-analysis#_9-ga4とgtmの比較)で、リンク先のURLごとに集計する。

## 10. 読者に伝えること

Notes | Bussei.jp では[プライバシーポリシー](/privacy)に広告配信、Cookie、紹介料の扱いを記載した。読者がリンクを選ぶ時点で広告と分かる表示と、サイトの運営者がプログラムに参加していることの明示は、それぞれ目的が異なる。Amazonは参加の事実を目立つように示すことを求めている。ポリシーへのリンクを置いただけでこの条件を満たすとは限らない。掲載位置を含めて運営規約と照合する必要がある。

## まとめと展望

AdSenseの共通設定を変えたときは、トップページと個別記事を一つずつ開く。Amazonの書籍欄を変えたときは、上下巻のある記事で書影とリンク先の巻が一致するかを確かめる。今後はスマートフォンで、長い数式の途中や図とキャプションの間に広告が入らないかも確認したい。

## その他参考文献

- Google AdSense ヘルプ [ads.txt に関するガイド](https://support.google.com/adsense/answer/12171612?hl=ja)
- Google AdSense ヘルプ [プライバシーポリシーの必須コンテンツ](https://support.google.com/adsense/answer/1348695?hl=ja)
- VitePress [Layout Slots](https://vitepress.dev/guide/extending-default-theme#layout-slots)
