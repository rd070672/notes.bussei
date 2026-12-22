# 独自ドメインの取得とDNS設定 {#ウェブサイトのドメイン取得と設定方法}

ムームードメインで取得した独自ドメインをGitHub Pagesに接続し、HTTPSで記事を公開する。DNSの設定からGoogle Search Consoleの所有権確認まで、入力例を示す。

以下では実際の設定例をもとに、ドメイン名を `example.com` に置き換えた。操作時には自分が管理しているドメイン名を使う。

## 参考ドキュメント

1. ムームードメイン [ドメインのお申し込み手順](https://support.muumuu-domain.com/hc/ja/articles/360046369653)
2. ムームードメイン [ムームーDNSカスタム設定](https://support.muumuu-domain.com/hc/ja/articles/360046453854)
3. GitHub Docs [GitHub Pagesサイトのカスタムドメインの管理](https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## 1. 名前とファイルを管理する場所

ウェブサイトを開くときに入力する `https://example.com/sys/website` には、通信方式、ドメイン名、記事へのパスが含まれる。ムームードメインで取得するのはこのうち `example.com` の部分である。記事を一つ追加するたびにドメインを取得したり、DNSの設定を増やしたりする必要はない。

ドメイン名と接続先を対応付ける仕組みをDNS（Domain Name System）という。ブラウザが `example.com` の接続先を調べると、DNSからGitHub PagesのIPアドレスが返る。問い合わせに使うのはホスト名であり、記事のパス `/sys/website` は含めない。GitHub Pagesは、アクセスされたドメイン名に対応するサイトから、指定したパスのページを返す。

| 管理するもの | 設定する場所 | 設定する内容 |
| --- | --- | --- |
| ドメインの契約 | ムームードメイン | 名前、登録者、契約期間、更新 |
| 名前の問い合わせへの応答 | ムームーDNS | 接続先や所有権を確認するためのレコード |
| 公開先の割り当て | GitHubのリポジトリ設定 | どのサイトを `example.com` として公開するか |
| 記事と公開ファイル | VitePressとGitHub Actions | 原稿からHTMLを生成してGitHub Pagesに送る |
| 検索での確認 | Google Search Console | 所有権、検索結果への登録状況、サイトマップ |

この構成ではウェブページの配信をGitHub Pagesが担当する。ドメインの申込み中にレンタルサーバーの選択肢が出ても、このサイトを公開するためだけに別のウェブサーバーを契約する必要はない。独自ドメインでメールも使いたい場合は、メールを受け取るサービスを別途用意する。

## 2. ムームードメインで取得する

[ムームードメイン](https://muumuu-domain.com/)の検索欄で希望する名前を調べる。例えば `example` という文字列が同じでも、`example.jp` と `example.com` は別々に登録し、別々に更新するドメインである。片方を取得しても、もう片方の管理権限は得られない。

1. 希望するドメインを検索し、取得可能な候補をカートに追加する。末尾の綴り、取得料金、更新料金を確認する。
2. カートから申込みに進み、ムームーIDでログインする。初回はIDを作成して画面の案内に従い認証する。
3. ドメイン設定で登録者情報、連絡先、契約期間、支払方法を確認する。登録情報の公開方法は、選んだドメインで利用できる選択肢から決める。
4. 連携サービスの画面で、サーバーやメールなど追加契約の有無と合計金額を確認する。規約を確認し、申込みと支払いを終える。
5. コントロールパネルの契約一覧で、目的のドメインを取得できたことと有効期限を確認する。[ドメイン情報認証](https://support.muumuu-domain.com/hc/ja/articles/360047313754)の案内が届いたら、記載された期限内に手続きする。

初年度の値段だけでは維持費を比較できない。例えば3年使う予定なら、初年の取得費と翌年以降2回の更新費を合計し、追加サービスの継続費も含めて比較する。研究室で管理する場合は、担当者の異動後も更新通知を受け取れる連絡先を決めておく。

## 3. GitHub Pagesで先にサイトを開く

独自ドメインに切り替える前に、GitHubが用意したURLからトップページと記事を一つ開いておく。既定のURLでも開けない場合は、先に公開元を調べる。

[公開元の設定](/sys/website#_2-立ち上げ手順)がブランチの場合は、選択したブランチとフォルダーに目的のファイルがあるかを調べる。GitHub Actionsの場合は、公開用に渡した成果物の直下に `index.html` があるかを確かめる。

DNSの設定に使うのはホスト名である。例えば `https://USERNAME.github.io/lab-wiki/` なら、`www` の接続先に指定する値は `USERNAME.github.io` である。末尾の `/lab-wiki/` は記事を置くパスなので含めない。`USERNAME` は公開元のGitHubユーザー名または組織名に置き換える。

## 4. GitHubでドメインを確認する

GitHubにはアカウントの設定とリポジトリの設定の両方に `Pages` がある。アカウント側ではドメインを管理できることを証明し、リポジトリ側では公開するサイトを選ぶ。新たに設定する場合は、GitHubが推奨する[カスタムドメインの確認](https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)を先に行う。

1. 個人アカウントで所有するサイトなら、GitHubのプロフィール画像から `Settings → Pages` を開く。組織のサイトでは所有する組織の設定を開く。
2. `Add a domain` で自分のドメイン名を入力する。GitHubが指定したTXTレコードの名前と値を控える。
3. 次節の手順で、指定された名前と値をDNSに登録する。TXTは文字列を公開するレコードである。
4. DNSへの反映後にGitHubの画面で `Verify` を選ぶ。確認済みの状態を維持するため、登録したTXTレコードは残す。

例えばGitHubから `_github-pages-challenge-USERNAME.example.com` と指定された場合、`example.com` を管理するムームーDNSのサブドメイン欄には `_github-pages-challenge-USERNAME` だけを入れる。`USERNAME` や確認用文字列は自分の管理画面に表示された値を使う。

確認後、公開対象のリポジトリで `Settings → Pages → Custom domain` にドメイン名を入力して `Save` を押す。今回の入力値は `example.com` であり、`https://` や末尾のスラッシュは付けない。ウェブ用のAレコードやCNAMEレコードをGitHub側に向けるのは、この保存を済ませた後である。

## 5. ムームーDNSの入力欄を読む

ムームードメインのコントロールパネルから「ドメイン管理 → ムームーDNS」を開く。対象ドメインの「変更」を選び、初回は「カスタム設定」に進む。「利用する」と表示されていれば、先にムームーDNSの利用設定を済ませる。

ムームーDNSの「設定1」は対応サービスを選ぶ欄である。GitHub PagesやGoogleのように接続先や確認用文字列を自分で入力するときは「設定2へ進む」を選ぶ。「設定を追加する」からレコードを一件ずつ入力し、「設定を追加」で確定する。

| 画面上の欄 | 入力の考え方 | `example.com` を管理する場合の例 |
| --- | --- | --- |
| サブドメイン | 管理中のドメインより左にある部分 | `example.com` なら空欄、`www.example.com` なら `www` |
| 種別 | 値をどの目的で使うか | A、CNAME、TXTなど |
| 内容 | 接続先または指定された値 | IPv4アドレス、ホスト名、確認用文字列 |
| 優先度 | MXやSRVで使用 | 今回のA、CNAME、TXTでは空欄 |

他社の設定例でドメインそのものを表す `@` と書かれていても、ムームーDNSではサブドメイン欄を空にする。`www.example.com` と丸ごと入力すると、管理対象のドメインが重なって `www.example.com.example.com` という別の名前になる。登録後に一覧で完成した名前を確認すると、この間違いに気付きやすい。

### ネームサーバーを切り替える場合

DNSの問い合わせに答えるサーバーをネームサーバーという。ムームードメインで契約していても、別の事業者のネームサーバーを指定していると、ムームーDNSでの編集は公開されない。

新規にムームーDNSを使う場合は「ドメイン管理 → ネームサーバー設定変更」で対象ドメインを選び、ムームーDNSを使用する設定か確認する。他社から移行するときは、現在の設定を記録し、メールの配送先を示すMXや送信元の認証に使うTXTなど、引き続き必要なレコードを移行先に用意してから切り替える。他社のDNSを継続利用するなら、その事業者の管理画面で編集する。

## 6. ルートとwwwを設定する

`example.com` のように先頭に `www` が付かないドメインを、ここではルートドメインと呼ぶ。この例ではこの名前を正式な公開先とし、`www.example.com` からも同じサイトに到達できるようにしている。

次の表は2026年12月17日に公開DNSから取得した応答を、ムームーDNSの入力形式に直したものである。Aレコードの値はGitHub公式の一覧と照合した。CNAMEの参照先は第3節と同じく、アカウント名を `USERNAME` に置き換えて示す。

| サブドメイン | 種別 | 内容 | 用途 |
| --- | --- | --- | --- |
| 空欄 | A | `185.199.108.153` | ルートの接続先 |
| 空欄 | A | `185.199.109.153` | 同上 |
| 空欄 | A | `185.199.110.153` | 同上 |
| 空欄 | A | `185.199.111.153` | 同上 |
| `www` | CNAME | `USERNAME.github.io` | www付きの接続先 |

Aレコードは名前をIPv4アドレスに対応付ける。表の4件は、同じ名前に対する異なる接続先である。一つの欄に4個をまとめず、1個ずつ別の行に登録する。新規設定時にはGitHubの最新の案内と突き合わせる。

CNAMEは別のホスト名を参照するレコードである。`www` にCNAMEを設定する場合、同じ `www` には別のAレコードなどを共存させない。ルートに登録した4件のAレコードは名前が違うため、そのまま使える。

DNSのCNAMEと、GitHubのリポジトリに置くことがある `CNAME` ファイルは役割が異なる。ブランチから公開するとGitHubがそのファイルを作る場合がある。独自のGitHub Actionsワークフローから公開する構成では、リポジトリの `CNAME` ファイルは不要である。

## 7. HTTPSと記事の表示を確かめる

リポジトリの `Settings → Pages` に戻り、DNSの確認と証明書の準備が済んだら `Enforce HTTPS` を有効にする。GitHubによると、この項目が選べるまでに最大24時間かかる場合がある。ネームサーバー自体を切り替えた場合は、ムームードメインが案内する反映時間も考慮する。

2026年12月17日に、次の三通りのURLへアクセスして応答を照合した。表は転送をたどった後の最終結果である。

| 入力したURL | 最終URL | 最終HTTPステータス |
| --- | --- | --- |
| `http://example.com/` | `https://example.com/` | 200 |
| `https://www.example.com/` | `https://example.com/` | 200 |
| `https://example.com/` | `https://example.com/` | 200 |

DNSが決めるのは接続先であり、ブラウザのアドレス欄を `www` なしのURLに変えるのはウェブサーバーからの転送である。したがって、DNSの値とブラウザの最終URLは別々に調べる。

### VitePressのパスを直す

HTTPSでトップページを開けても、画像やCSSだけが読み込めないことがある。ブラウザの開発者ツールで、取得に失敗したファイルのURLに移行前のリポジトリ名が残っていないかを調べる。

この例では独自ドメインの直下に公開するため、`.vitepress/config.mts` で `base: '/'`、サイトマップには `sitemap: { hostname: 'https://example.com' }` を指定した。

<RelatedReading href="/sys/website-wiki#_5-2-vitepressの-base-設定-重要" />

変更後は、トップページから記事に移動し、その記事を再読み込みする。画像も表示されれば、記事のURLを直接開いた読者にも同じ内容が届く。

## 8. Search ConsoleのTXTレコードを加える

Search Consoleでドメインを登録すると、GitHubでの確認とは別のTXTレコードが発行される。先に設定した行を残し、Google用の行を追加する。

1. [Google Search Console](https://search.google.com/search-console/)でプロパティを追加し、種類に「ドメイン」を選ぶ。
2. `example.com` のようにドメイン名を入力し、TXTによる確認を選択する。
3. `google-site-verification=` から始まる文字列を先頭から末尾までコピーする。
4. ムームーDNSの設定2で、サブドメインを空欄、種別をTXTとし、内容にコピーした文字列を入れて新しい行として保存する。
5. Googleの画面に戻り「確認」を押す。所有権の確認後もこのTXTレコードを維持する。

| 確認を求めるサービス | サブドメイン欄 | TXTレコードの内容 |
| --- | --- | --- |
| GitHub Pages | `_github-pages-challenge-USERNAME` など、GitHubが指定した名前の左側 | GitHubが発行した値 |
| Google Search Consoleのドメインプロパティ | ルートを確認する場合は空欄 | `google-site-verification=` を含む全文 |

`example.com` ではルートに4件のAレコードとGoogleの確認用TXTレコードを置いている。

最後にSearch Consoleの「サイトマップ」から公開先ごとのサイトマップを送信し、読み取り結果を確認する。現在の公開先は [Notes のサイトマップ](https://notes.bussei.jp/sitemap.xml) と [Tools のサイトマップ](https://tools.bussei.jp/sitemap.xml) である。ドメインの所有権を確認できても、個々の記事が検索対象に登録されたとは限らない。記事ごとの状態はURL検査で調べる。

<RelatedReading href="/sys/access-analysis#_1-1-ga4-解析・集計の本体" />

<RelatedReading href="/sys/github-pages-ads#_2-adsenseにサイトを追加する" />

## 9. 設定後にどこを調べるか

WindowsのPowerShellでは `Resolve-DnsName` でレコードの種類を指定できる。以下のコマンドではドメイン名を例示用の名前に置き換えた。自分の設定を確認する際は、ルートと `www` の両方を管理中の名前に置き換える。

```powershell
Resolve-DnsName -Name example.com -Type NS
Resolve-DnsName -Name example.com -Type A
Resolve-DnsName -Name www.example.com -Type CNAME
Resolve-DnsName -Name example.com -Type TXT
```

今回の設定時に調べたドメインでは、NSの応答は `dns01.muumuu-domain.com` と `dns02.muumuu-domain.com` であった。この二つは当時の設定で使われていたネームサーバーであり、上の例示用ドメインに問い合わせた結果ではない。

次に、ルートのAレコードは第6節の4件がそろっているかを調べる。応答の順序は問わない。`www` のCNAMEでは参照先のホスト名を読む。`USERNAME.github.io.` の末尾のピリオドは完全なドメイン名を表す。

名前解決が正しくても、HTTPSの証明書が準備中であったり、公開先に目的のファイルがなかったりすることがある。名前解決、証明書、配信されたページの順に調べると、どこまで設定が反映されたかを判断できる。

| 現象 | 最初に調べる場所 | 判断の目安 |
| --- | --- | --- |
| 設定を保存したのに応答が変わらない | NSの応答 | 編集した事業者のネームサーバーが使われているか |
| `www` 付きだけ開かない | `www` のCNAME | 参照先がユーザー名または組織名を含むホスト名か |
| GitHubの404画面になる | リポジトリのPages設定とActionsの実行結果 | ドメイン名と公開元が合い、出力先に `index.html` があるか |
| トップは開くが画像が消える | 画像のURLと `base` | 以前のリポジトリ名がパスに残っていないか |
| サイトは開くがGoogleの確認が通らない | ルートのTXT | 発行された値が途中で切れていないか、別の名前に登録していないか |

<RelatedReading href="/sys/website-wiki#_8-留意点" />

## まとめと展望

引き継ぎの際は、ドメインの更新期限、使用中のネームサーバー、GitHub Pagesの公開元を一緒に記録する。確認用のTXTレコードには用途を控えておくと、後から別のサービスを追加するときにも残すべき行を判別できる。

## その他参考文献

- ムームードメイン [自動更新の設定・解除について](https://support.muumuu-domain.com/hc/ja/articles/360047097793)
- GitHub Docs [HTTPSを使用してGitHub Pagesサイトをセキュリティで保護する](https://docs.github.com/ja/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- Google Search Console ヘルプ [サイトの所有権を確認する](https://support.google.com/webmasters/answer/9008080?hl=ja)
- Google 検索セントラル [サイトマップの作成と送信](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=ja)
