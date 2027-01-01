# FEFF10の導入とXAFS計算

## この記事からわかること

- 吸収原子の周囲の構造から吸収スペクトルを計算する。
- 光電子の多重散乱がスペクトルの形に影響する。
- 既知の構造で配位数や原子間距離を検証する。

FEFF10は、吸収原子の周囲にある原子の種類と位置から、光電子の多重散乱を考慮してX線吸収微細構造（XAFS）を計算するプログラムである。ここでは、Bussei Toolsの計算例を読むところから始め、手元のPCにFEFF10を導入し、自分の構造で計算を実行して結果を検証するまでを扱う。

## 参考ドキュメント

1. [FEFF10 User’s Guide（計算条件と出力ファイル）](https://times-software.github.io/feff10/assets/doc/feff10_users_guide.pdf)
2. [FEFF10 公式インストール手順書（PDF）](https://github.com/times-software/feff10/releases/download/v10.0.0/jfeff_feff10_installation_instructions.pdf)
3. [KEK 放射光科学研究施設、XAFS実験の基礎（PDF）](https://pfxafs.kek.jp/wp-content/uploads/document/exp.pdf)

## どこで計算するか

測定の原理と吸収係数の定義は[X線吸収微細構造の原理](/exp/sr-xafs)で扱っている。ここでの出発点は原子座標である。結晶構造から計算したスペクトルと測定結果を比較し、どの吸収サイトや散乱経路が観測された特徴を説明するかを調べる。

<div ref="page" class="feff-manual">

<div class="routes">
<a href="https://tools.bussei.jp/tools/feff" target="_blank" rel="noopener">XAFS 計算画面を開く ↗</a>
<a href="https://tools.bussei.jp/tools/feff/feff-local.py" download="feff-local.py">起動用ファイル feff-local.py ↓</a>
</div>

| やりたいこと | 操作する場所 | 必要なもの |
| --- | --- | --- |
| 計算例で吸収端や経路を比較する | ブラウザ | 収録済みの結果 |
| 自分の構造で計算を始める | PCの端末で起動後、ブラウザで構造と条件を指定 | 同じPCのFEFF10とPython |
| 別の計算機で実行する | ブラウザで入力ZIPを保存し、計算機の端末で実行 | 計算機側のFEFF10とPython |
| 結果ZIPを開いて再解析する | ブラウザ | 結果ZIPのみ |

収録例を試すには、計算画面で bcc Fe を選ぶ。局所構造の最近接殻が8原子、約2.4795 Åと表示される。経路や波数範囲を変えたときの再合成とフーリエ変換はブラウザ上で行われる。新しい原子配置で電子状態を求めるときは、ブラウザから同じPCで動く起動用プログラムに計算を依頼する。FEFF10本体の計算にはそのPCのCPUとメモリが使われる。

<div class="shortcuts">
<a href="#windows">Windows</a><a href="#macos">macOS</a><a href="#linux">Linux</a><a href="#connect">接続テスト</a><a href="#offline">ZIP方式</a><a href="#structure">構造と原子数</a><a href="#theory">計算原理</a>
</div>

<div class="toggles"><button @click="expand(true)">すべて開く</button><button @click="expand(false)">すべて閉じる</button></div>

## FEFF10の準備

1. [FEFF10公式サイト](https://times-software.github.io/feff10/)の利用条件を確認し、FEFF10 Registration Page から登録する。配布用パスワードを取得したら、[公式リリース](https://github.com/times-software/feff10/releases/latest)の Assets から利用するOSのファイルを選ぶ。以下は v10.0.0 の例である。
2. [Python](https://www.python.org/downloads/) は3.9以降でサポート中の版を使う。起動用プログラムは標準ライブラリだけで動く。既存のAnacondaやMinicondaの環境でもよい。
3. 上のボタンから `feff-local.py` をダウンロードする。コードがブラウザに表示された場合はリンクを右クリックし、リンク先を保存する。末尾が `.py.txt` や `.py.py` になっていないことを確かめる。以後は、このファイルを保存したフォルダーでコマンドを実行する。

配布物のインストーラーで必要になるJavaの条件はOSによって異なる。ToolsではFEFF10の各実行ファイルを順に呼び出す。JFEFFの操作画面を開いておく必要はない。

<details id="windows">
<summary>Windows　保存フォルダーでPowerShellを開く</summary>

1. [Java](https://www.java.com/ja/download/) の導入状況を確認し、配布ファイル `jfeffv9.7.1_feffv10.0.0_win_install.exe` を実行する。既定のインストール先は `C:\Program Files (x86)\JFEFF_FEFF10\feff10\bin` である。ここに `rdinp.exe`、`pot.exe`、`fms.exe`、`ff2x.exe` などがあることを確認する。
2. エクスプローラーで `feff-local.py` を保存したフォルダーを開く。上部のアドレスバーをクリックし、`powershell` と入力して Enter を押す。
3. 開いた PowerShell に次の1行を貼り付け、Enter を押す。先頭に表示されている `PS C:\…>` は入力しない。

```powershell
py -3 .\feff-local.py --check
```

4. `OK: 18 modules` と表示されたら、同じ PowerShell に次の1行を貼り付けて Enter を押す。

```powershell
py -3 .\feff-local.py
```

5. `Local key:` が表示されたら、PowerShell を開いたまま[ブラウザで接続する手順](#connect)に進む。

### py が見つからない場合

`python --version` でPythonのバージョンが表示される環境では、上の `py -3` を `python` に置き換える。例えば、Minicondaのインストール先がユーザーフォルダー直下で、`analysis` という環境を作成済みなら、次のように実行ファイルを直接指定できる。環境名とインストール先は自分のPCに合わせる。

```powershell
& "$HOME\miniconda3\envs\analysis\python.exe" .\feff-local.py --check
```

確認が通ったら、同じ行の末尾の `--check` を外して実行する。Pythonの対話画面で `>>>` が表示されている場合は `exit()` で終了してからPowerShellで実行する。

### FEFF10を別の場所に導入した場合

実行ファイルがあるフォルダーを指定する。例えば D ドライブに導入した場合は次の行を実行し、同じ PowerShell で手順3から再開する。

```powershell
$env:FEFF10_BIN = "D:\JFEFF_FEFF10\feff10\bin"
```

</details>

<details id="macos">
<summary>macOS　ターミナルで導入と起動を行う</summary>

1. 公式説明書が指定する [JDK 8 の macOS x64 版](https://www.oracle.com/java/technologies/javase/javase-jdk8-downloads.html) を確認する。Apple シリコンでは Intel 用プログラムの実行に [Rosetta](https://support.apple.com/ja-jp/102527) が必要になる場合がある。利用中の macOS での対応状況を確認する。
2. 配布ファイルをダウンロードする。⌘＋スペースを押し、ターミナルを検索して開く。以下はダウンロードフォルダーに保存した例である。1行ずつ入力し、その都度 Return を押す。すでに展開済みの場合は展開を省く。

```bash
cd "$HOME/Downloads"
tar -xzf jfeffv9.7.1_feffv10.0.0_osx_install.tgz
find . -name jfeff_installer.sh -print
```

3. 検索結果の `jfeff_installer.sh` があるフォルダーでターミナルを開き、`./jfeff_installer.sh` を実行する。実行が制限される場合は配布元とOSの対応状況を確認する。
4. ターミナルで `feff-local.py` の保存先に移動し、確認コマンドを実行する。

```bash
cd "$HOME/Downloads"
python3 --version
python3 feff-local.py --check
```

モジュールが見つからなければ、Finderでアプリの「パッケージの内容を表示」を選び、`rdinp` を含むフォルダーを探す。次の例のパスを置き換え、同じターミナルでもう一度確認する。

```bash
export FEFF10_BIN="/Applications/jfeff10.app/Contents/Resources/JFEFF/feff10/mac"
python3 feff-local.py --check
```

`OK: 18 modules` が表示されたら `python3 feff-local.py` を実行し、ターミナルを開いたまま[接続手順](#connect)に進む。

</details>

<details id="linux">
<summary>Linux　端末で展開し、実行ファイルの場所を指定する</summary>

1. アプリケーション一覧から端末を開く。配布ファイルを保存したフォルダーで、以下を1行ずつ入力して Enter を押す。

```bash
cd "$HOME/Downloads"
java -version
python3 --version
tar -xzf jfeff_feff10.0.0_linux_install.tgz
find . -name jfeff_installer.run -print
```

2. 検索結果の `jfeff_installer.run` があるフォルダーで `./jfeff_installer.run` を実行し、インストーラーの指示に従う。
3. 次の1行目は `feff-local.py` の保存先、2行目は `rdinp` などが入ったフォルダーに合わせる。MPI用のサブフォルダーは選ばない。

```bash
cd "$HOME/Downloads"
export FEFF10_BIN="$HOME/JFEFF_FEFF10/feff10/linux"
python3 feff-local.py --check
```

`OK: 18 modules` が表示されたら `python3 feff-local.py` を実行し、端末を開いたまま[接続手順](#connect)に進む。ファイルがあっても実行できない場合は、実行権限、CPUアーキテクチャ、共有ライブラリのエラーを確認する。

</details>

## 接続と動作確認

<details id="connect" open>
<summary>端末の表示を確認し、ブラウザに接続キーを貼り付ける</summary>

すでに `Local key:` が表示されている場合は手順3から始める。

1. 端末を開き、`feff-local.py` を保存したフォルダーで、表の確認欄のコマンドを1行すべて入力する。端末の開き方は [Windows](#windows)・[macOS](#macos)・[Linux](#linux) の各節に示した。

| 入力する場所 | 確認 | 起動 |
| --- | --- | --- |
| Windows の PowerShell | `py -3 .\feff-local.py --check` | `py -3 .\feff-local.py` |
| macOS のターミナル・Linux の端末 | `python3 feff-local.py --check` | `python3 feff-local.py` |

2. `OK: 18 modules` は、18個の実行ファイルを検出したことを示す。同じ端末で起動欄のコマンドを実行すると、接続キーが発行される。
3. 端末に表示された `Local key:` の右側の文字列だけをコピーする。端末は開いたままにして、[XAFS計算画面](https://tools.bussei.jp/tools/feff)の「この PC の FEFF10 で新規計算」を開く。「接続キー」欄に貼り付け、「接続テスト」を押す。FEFF10の登録パスワードはここには入力しない。
4. 接続先は同じPCの `127.0.0.1:18745` である。ブラウザからローカルネットワークへのアクセス許可を求められた場合は、アクセス元のサイトと接続先を確認する。接続テストでは計算は始まらない。
5. 接続成功を確認し、bcc Fe の Fe K 端で以下の動作確認用の値を「FEFF10 の計算条件」に入力する。クラスター半径以外の半径も変更してから「FEFF10 計算開始」を押す。

| 項目 | 動作確認用 | 収録した bcc Fe |
| --- | ---: | ---: |
| クラスター半径 | 5 Å | 8 Å |
| SCF 半径 | 2.6 Å | 4.5 Å |
| FMS 半径 | 3.5 Å | 7 Å |
| 最大半経路長 | 3.5 Å | 6 Å |
| 最大波数 | 8 Å⁻¹ | 16 Å⁻¹ |

動作確認用ではクラスターが59原子、最近接殻が8原子、散乱経路が2本になる。4枚のグラフと計算ログが表示されたら、計算済み全サイトのZIPを保存する。動作確認用の半径では遠方からの寄与を切り捨てている。物性を議論する際には各半径を増やしてスペクトルの変化を検証する必要がある。

作業が終わったら端末で Ctrl+C を押す。次に起動するとキーは変わる。計算中のページを再読み込みすると、実行中の計算を追跡できなくなるため、結果を保存するまでタブを開いたままにする。

</details>

<details id="offline">
<summary>接続せずに入力ZIPを渡し、結果ZIPを開く</summary>

計算画面の「入力 ZIP」を保存し、計算するPCの `feff-local.py` と同じフォルダーに置く。端末でそのフォルダーに移動し、次のいずれかを実行する。画面への接続キーの入力は不要である。

Windows の PowerShell

```powershell
py -3 .\feff-local.py .\feff-input.zip
```

macOS のターミナル・Linux の端末

```bash
python3 feff-local.py feff-input.zip
```

生成された `feff-input.result.zip` を計算画面の「CIF・POSCAR・XYZ・結果 ZIP を開く」で指定する。計算結果を受け取る側にはFEFF10がなくてもよい。結果ZIPには構造や入力ファイル名も含まれるため、共有前に内容を確認する。

</details>

<details id="trouble">
<summary>計算の進み方とエラーの見分け方</summary>

- 計算中は右側、幅の狭い画面では操作欄の下に、吸収サイト・工程名・経過時間が表示される。1サイトについてEXAFS、XANESの順に進む。バーは完了したモジュールの数を表す。各モジュールに要する時間には大きな差があるため、9個が終わっても所要時間の半分とは限らない。
- `pot` では自己無撞着場（SCF）の反復を行う。新版の起動用ファイルでは、FEFF10のログに出力された反復回数と電荷差（Charge distance）の推移を確認できる。電荷差の減少と収束判定を区別し、計算後のログで `Convergence reached` を確認する。
- `fms` では全多重散乱（FMS）の計算を行う。エネルギー点の表示は、ログが更新された時点の値である。表示される頻度は実行環境にも依存する。原子数が増えると行列も大きくなるため、数分以上同じ工程が続く場合がある。
- `missing or not executable` が出たら、FEFF10の実行ファイルが入ったフォルダーを指定し直す。`--bin` の後ろに実際のフォルダーを引用符で囲んで指定する方法もある。
- 接続に失敗した場合は端末の起動状態と最新のキーを確認する。管理上ローカル接続を許可できない環境では[ZIP方式](#offline)を使う。
- SCFが収束しない場合は、構造中の原子の重なり、吸収サイト、元素、各半径を順に確認する。未収束の結果は採用しない。

</details>

## 構造と吸収サイト

<details id="structure" open>
<summary>他のツールから構造を渡し、スーパーセルを作る</summary>

計算の入力には元素記号と原子座標が必要である。周期系では単位胞を定める3本の格子ベクトルも使う。結晶ならCIFや元素行付きのPOSCAR、孤立粒子なら格子を持たないXYZを使える。XYZの座標の単位はÅである。周期的な構造を渡す場合は格子情報を含む拡張XYZにする。

| 転送元 | XAFSで使う構造 |
| --- | --- |
| [結晶構造Viewer](https://tools.bussei.jp/tools/crystal)・[粉末XRD](https://tools.bussei.jp/tools/xrd) | 表示中のセル。スーパーセルや明示的な空孔を反映できる |
| [リートベルト解析](https://tools.bussei.jp/tools/rietveld) | 回折データを用いて精密化した構造モデル |
| [分子動力学](https://tools.bussei.jp/tools/md)・[軌跡解析](https://tools.bussei.jp/tools/trajectory) | 表示中の時刻の座標。局所抽出を使う場合は選択した有限個の原子 |
| [第一原理計算](https://tools.bussei.jp/tools/dft) | 計算に用いた入力構造または緩和後の構造 |

各画面のXAFSボタンを押し、新しいタブで転送元・原子数・吸収元素を確認する。粉末XRDから渡すのは回折強度を計算した構造モデルである。強度と回折角の2列だけから原子配列が一意に決まるわけではない。部分占有を含む構造では、元素と空孔を実際の格子点に割り当てる。

例として、体心立方構造のFeを考える。慣用単位胞の原子数は2である。各格子ベクトルの繰り返し数を $n_{a}, n_{b}, n_{c}$ とすれば、スーパーセルの原子数は $2n_{a}n_{b}n_{c}$ となる。「スーパーセル・原子数の指定」で 3 × 3 × 3 または希望原子数 54 を入力し、「入力構造に適用」を押す。結晶構造Viewerへ送ってさらに 2 × 2 × 2 にすると432原子になる。

ここで、入力セルの原子数と、散乱計算に使う球状クラスターの原子数を区別する。完全結晶では、セルの境界を越えた原子を周期条件から生成する。吸収原子を中心とする半径 5 Å の球内にある原子は、元の2原子セルでも432原子セルでも59個である。この違いは計算画面の構造欄と局所構造欄で照合できる。

スーパーセルの利点は空孔、置換元素、局所緩和などの空間分布を表現できることである。欠陥の周期像が近すぎる場合には、倍率を増やして結果の変化を調べる。MDの局所抽出では切り出した領域の外に原子は補われないため、計算半径に対して抽出範囲が十分かも確認する。

</details>

## 散乱と吸収スペクトル

<details id="theory" open>
<summary>XANESとEXAFSで計算法を切り替える理由</summary>

X線の吸収によって内殻から電子が励起されると、吸収原子の周囲へ光電子波が広がる。この波は周囲の原子で散乱され、一部は吸収原子に戻る。戻ってきた波と出ていく波の位相関係がエネルギーによって変わることが、吸収係数 $\mu(E)$ の微細構造の起源である。K端では主に1s内殻からの励起を扱う。

1970年代以降、吸収端から離れた領域の振動を周囲の原子による散乱で説明する理論の発展により、局所構造を定量的に調べる方法が整備された。吸収端近傍では、散乱を何度も繰り返す効果を含めることが特に重要になる。理論の発展と適用範囲は [Rehr と Albers の総説](https://doi.org/10.1103/RevModPhys.72.621) に整理されている。

FEFF10では吸収原子の周囲にクラスターを作り、電荷密度とポテンシャルが整合するようにSCF計算を行う。吸収端近傍のXANESでは、クラスター内の散乱を行列にまとめ、散乱を繰り返す効果を全多重散乱法で取り入れる。局所対称性、結合角、周囲の電子状態がスペクトルに反映される。

高エネルギー側のEXAFSでは、吸収原子から出て周囲で散乱され、再び吸収原子に戻る経路ごとに寄与を計算する。Toolsの全域図ではXANESとEXAFSを別々に計算し、経路展開の曲線を $k\geq 3$ Å⁻¹ から示す。両者が重なる領域の差を調べるには、FMS半径、経路の打ち切り、エネルギーの基準を確認する。

相対エネルギーの原点には、`xmu.dat` で波数 $k$ がゼロになる光子エネルギーを使う。第2列の電子エネルギーはこの位置で一般にゼロにならない。試料間の化学シフトを比較する場合は、共通の標準試料で測定軸を校正し、計算軸の調整量を記録する。スペクトルごとに別々の位置をゼロとすると、比較したいシフト自体が消える場合がある。

</details>

<BookTip asin="406540486X" title="日本XAFS研究会 編『XAFSの基礎と応用』第2版" />

<details id="exafs">
<summary>経路の長さ、散乱振幅、熱振動</summary>

光電子の波数 $k$ と原子間距離の関係は、[XAFSの単一散乱式](/exp/sr-xafs#shells)から理解できる。ここでは、計算画面で経路を選び直したときに何を足し合わせているかを調べる。

[bcc FeのFe K端](https://tools.bussei.jp/tools/feff?example=fe)で「単一散乱」から経路0001を選び、「選択した1本」に切り替える。経路の半長 $R_{j}$ は約2.4795 Å、等価な経路の本数 $N_{j}$ は8である。この例は体心から立方体の頂点へ進んで戻る経路なので、半長が最近接距離に等しい。多重散乱では複数の原子を経由するため、半長は特定の原子までの距離とは限らない。

補正前後を比較するには、まず補正前の曲線を保持し、一度に一つの量を変える。$\Delta R$ を変えると主に振動の位相が変わる。平均二乗相対変位 $\sigma^{2}$ を増すと高波数側の振幅が小さくなる。MDの多数の瞬間構造を平均する場合には、座標のばらつきで既に表した熱変位を $\sigma^{2}$ にも含めていないかを確かめる。

<details>
<summary>経路ファイルから振動成分を再計算する式</summary>

[経路計算の規約](https://xraypy.github.io/xraylarch/xafs_feffpaths.html)に従い、エネルギーの補正量 $\Delta E_{0}$ をeV、距離をÅで与える。$C=\hbar^{2}/(2m_{e})=3.809982116$ eV Å² とし、補正後の波数 $q$、複素波数 $p_{j}$、距離補正 $d_{j}$ を

$$
q=\sqrt{k^{2}-\Delta E_{0}/C},\qquad
p_{j}=v_{j}+\frac{\mathrm{i}}{\lambda_{j}},\qquad
d_{j}=\Delta R-\frac{2\sigma^{2}}{R_{j}}
$$

とする。$m_{e}$ は電子質量、$\hbar$ は換算プランク定数、$\mathrm{i}$ は虚数単位である。経路ファイルから実波数 $v_{j}$、平均自由行程 $\lambda_{j}$、散乱振幅と減衰係数の積 $A_{j}$、位相の和 $\phi_{j}$ を $q$ で線形補間する。多電子効果による振幅減衰因子を $S_{0}^{2}$ とすると、計算画面で合成する振動は

$$
\begin{aligned}
\chi(k)&=\sum_{j}\operatorname{Im}\left[
\frac{N_{j} S_{0}^{2} A_{j}}{q(R_{j}+\Delta R)^{2}}
\exp(Z_{j})\right],\\
Z_{j}&=-2R_{j}/\lambda_{j}-2p_{j}^{2}\sigma^{2}
+\mathrm{i}(2qR_{j}+\phi_{j}+2p_{j}d_{j})
\end{aligned}
$$

である。補正量は選んだ経路に共通である。波数の範囲外へは外挿しない。出力の桁数と補間によってFEFF本体の結果とわずかに差が出る。大きな変位で散乱角や経路自体が変わる場合には、変更後の構造でFEFFを再実行する。

</details>

実際の経路合成には `feffNNNN.dat` の振幅と位相を使う。bcc Feで単一散乱を選び、比較用に保持してからFEFF準拠に戻すと、多重散乱を含めた効果を調べられる。経路の選択と補正は振動成分とそのフーリエ変換に反映される。上段の吸収スペクトルはFEFFの出力であり、ポテンシャルや原子配置を変更するには再計算が必要である。

</details>

<details id="ft">
<summary>フーリエ変換と複数サイトの平均</summary>

計算画面では波数範囲を $k_{\min}$ から $k_{\max}$、波数の重みを $n$、窓関数を $w(k)$ として、次式を等間隔の波数点で数値計算する。$R$ は距離の次元を持ち、$i$ は虚数単位である。

$$
\tilde{\chi}(R)=\frac{1}{\sqrt{\pi}}\int_{k_{\min}}^{k_{\max}}
 w(k)k^{n}\chi(k)\exp(-2ikR)\,dk .
$$

bcc Feの格子定数を $a=2.863036$ Å とすると、最近接距離は $\sqrt{3}a/2\simeq 2.4795$ Åである。収録例でFEFF準拠の経路、重み2、3～15 Å⁻¹、Hann窓を選ぶと、変換の絶対値の最大ピークは約2.24 Åに現れる。上式で散乱位相を補正していないため、ピーク位置をそのまま結合距離と読むことはできない。

[磁鉄鉱 Fe₃O₄の計算例](https://tools.bussei.jp/tools/feff?example=magnetite)では、四面体配位のAサイトと八面体配位のBサイトのFeを区別する。立方晶の慣用単位胞にはそれぞれ8個と16個のFeがある。等しい吸収原子あたりの規格化を仮定すれば、全体の振動成分は $\{\chi_{A}(k)+2\chi_{B}(k)\}/3$ である。フーリエ変換の絶対値を先に取ると位相差が消えるため、波数空間で平均を取った後で変換する。XANESでは各サイトの吸収を共通の光子エネルギー上で平均する。

</details>

<div class="routes"><a href="https://tools.bussei.jp/tools/feff">XAFS 計算画面へ →</a></div>

</div>

## まとめと展望

FEFF10を使うと、同じ元素の吸収端でも、配位環境の違いがスペクトルにどう現れるかを原子配置から調べられる。最初に既知構造で配位数、距離、計算の収束を確認し、次に未知試料の候補構造について同じ条件で比較する。実験との対応を議論するには、原子配置の選び方と、計算半径や散乱経路の打ち切りによる変化を分けて検証する必要がある。

## その他参考文献

- [Kas ら、Advanced calculations of x-ray spectroscopies with FEFF10 and Corvus](https://arxiv.org/abs/2106.13334)
- [Larch の FEFF 経路計算と補正パラメータ](https://xraypy.github.io/xraylarch/xafs_feffpaths.html)

<script setup>
import {onMounted,onBeforeUnmount,ref} from 'vue'
const page=ref(null)
function reveal(){
 const el=document.getElementById(location.hash.slice(1))
 if(!el||!page.value?.contains(el))return
 if(el.tagName==='DETAILS')el.open=true
 requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
}
function expand(open){page.value.querySelectorAll('details').forEach(el=>{el.open=open})}
onMounted(()=>{reveal();window.addEventListener('hashchange',reveal)})
onBeforeUnmount(()=>window.removeEventListener('hashchange',reveal))
</script>

<style scoped>
.feff-manual{overflow-wrap:anywhere}
.feff-manual table{display:block;overflow-x:auto}
.feff-manual td{min-width:95px}
.feff-manual td code{white-space:nowrap}
.feff-manual .routes,.feff-manual .shortcuts,.feff-manual .toggles{display:flex;gap:8px 16px;flex-wrap:wrap;margin:18px 0}
.feff-manual .routes a{font-weight:600;text-decoration:none;padding:9px 16px;background:var(--vp-c-brand-3);color:white;border-radius:22px;font-size:14px}
.feff-manual .routes a+a{background:var(--vp-c-brand-soft);color:var(--vp-c-brand-1)}
.feff-manual .shortcuts a{font-size:14px}
.feff-manual .toggles{justify-content:flex-end;font-size:13px;margin-block:8px}
.feff-manual .toggles button{color:var(--vp-c-brand-1);font-weight:600}
.feff-manual details{margin:10px 0;padding:0 18px;border:1px solid var(--vp-c-divider);border-radius:12px;scroll-margin-top:126px}
.feff-manual details[open]{padding-bottom:12px}
.feff-manual summary{padding:16px 0;cursor:pointer;font-weight:650;line-height:1.6}
.feff-manual details[open] summary{color:var(--vp-c-brand-1)}
.feff-manual details p,.feff-manual details li{font-size:15px}
.feff-manual h2{margin-top:24px}
@media(max-width:600px){.feff-manual details{padding-inline:12px}.feff-manual .routes a{font-size:13px}}
</style>
