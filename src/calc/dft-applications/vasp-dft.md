# VASPとVASPKITによる電子状態解析

VASPは結晶の電子状態と原子に働く力を計算し、VASPKITは入力の作成や出力の解析を補助する。構造緩和後の同じ結晶について、バンド分散と状態密度に必要な波数点の違いを整理する。

## 参考ドキュメント

- [VASP Wiki（タグ仕様・注意点の一次情報）](https://www.vasp.at/wiki/)
- [VASP Tutorials（磁性を含む例題）](https://www.vasp.at/tutorials/latest/)
- [（日本語）名工大 量子ビーム・材料計算メモ：VASP](https://ryokbys.web.nitech.ac.jp/pages/vasp)

## 計算対象と近似

- 金属では部分占有が本質であり、占有数の扱い（ISMEAR/SIGMA）とk点密度がエネルギー・力・磁気モーメントに直結する。
- 磁性体では、初期磁気モーメント（MAGMOM）と対称性（ISYM）が、収束先（FM/AFM/消磁）を分岐させる。
- SOC（スピン軌道相互作用）を入れるとエネルギー差が非常に小さくなることがあり（例：磁気異方性）、k点・電子収束の要求が一段厳しくなる。

## 入力ファイルと実行形式

入力は次の4つが基本である。
- POSCAR：格子と原子配置
- POTCAR：PAWデータ（元素と価電子の定義）
- KPOINTS：k点メッシュまたは自動生成
- INCAR：計算条件（電子・イオン・磁性・出力）

実行は目的で使い分ける。
- vasp_std：通常の（コリニア）計算
- vasp_ncl：非コリニア磁性・SOCを含む計算

## VASPKITの導入と実行 {#vaspkit}

- 配布形態は主に実行バイナリである
- 代表的な運用は以下である
  - VASPKITをPATHの通る場所に置く
  - 作業ディレクトリ（VASP入出力がある場所）で vaspkit を実行
  - タスク番号を選び、必要なパラメータ（分解能、対象元素・原子、エネルギー範囲など）を入力

メモ：
- 解析は「ファイルが揃っていること」が前提である。たとえば射影DOSや射影バンドは、VASP側の出力設定により必要ファイルが生成されていないと成立しない。
- 出力はgnuplot向けテキストや、Xcrysden/FermiSurfer向け形式（例：フェルミ面）など、周辺ツールへ繋ぎやすい形を取ることが多い。

### 入出力データの対応

VASPKITの基本動作は「(A) 入力ファイル群を解釈し、(B) 幾何・対称性・電子状態の派生量を計算／抽出し、(C) 可視化・外部ツール向けの形式へ再配置する」という3段で整理できる。

2.1 入力の解釈
- 構造：POSCAR/CONTCARから格子・原子種・座標を読み、標準化や変換を行う
- 電子状態：EIGENVAL/PROCAR/DOSCAR/OUTCAR/vasprun.xml などから、固有値・射影成分・DOS・フェルミ準位等を取り出す
- 実空間量：CHGCAR/LOCPOT/ELFCAR/WAVECAR などから、実空間グリッド上の密度・ポテンシャル・波動関数情報を取り出し、断面化・平均化・エクスポートを行う

2.2 代表的な演算の型
- 生成：KPOINTSや各種入力テンプレートを、対称性とユーザ指定の分解能（resolution）に基づいて生成する
- 抽出：DOSやバンドなどの既出力データを再整形し、プロットや外部可視化へ渡す
- 変換：スーパーセル化、座標系の再配向、2Dスラブのz方向整列など、同じ物理を別表現へ写す
- 平均化：面平均（planar average）や線平均（linear average）、マクロ平均（macroscopic average）により、情報を目的の次元へ縮約する

## 基底と精度の設定

### ENCUTと精度タグ
- ENCUTは必ず手動で指定し、比較計算間で揃える（元素が変わるとデフォルトが変動しうるためである）。
- PRECは通常 Accurate を基準にし、差分（磁気異方性や相対安定性）を見る場合ほど設定を固定する。

### LREAL（実空間射影の近似）
- LREAL=Autoは高速化に効く一方、系・設定により（小さくない）誤差やエネルギーシフトを含むことがある。
- 表面/欠陥/組成差などのエネルギー差は、同一のENCUT/PREC/LREAL等で揃えて評価するのが基本である。

## 金属の占有数とエネルギー

### 代表設定
金属の構造最適化（力を安定にしたい）：
- ISMEAR=1 または 2 を用い、SIGMAを適切に取る。
- 目安として、OUTCARのエントロピー寄与が原子あたり十分小さい条件に調整する。

金属の静的計算（エネルギー比較・DOSなど）：
- スミアリング条件を固定し、可能ならk点を増やしてE0（0 K外挿）側で比較する。
- 目的がDOSなら、スミアリング幅を過大にしない（ピークが潰れるためである）。

補足：
- エネルギー出力には自由エネルギー（F）と0 K外挿（E0）が並ぶ。金属ではFとE0のどちらを比較するかを最初に決め、論文・ノート内で統一するのが事故防止になる。

### KPOINTSの考え方
- 金属はフェルミ面近傍が効くため、k点収束が遅い。最小でも「エネルギー差（meV/atom）」「磁気モーメント（μB）」「応力」の収束を確認する。
- 単位格子が小さいほど高密度k点が必要になりやすい。
- 自動生成（Gamma中心など）を使う場合でも、最終的には収束テストで数値を決める。

KPOINTS例（Gamma中心の自動メッシュ）：
```
0
Gamma
12 12 12
0  0  0
```

## 強磁性と反強磁性の初期状態

### スピン分極の設定
- ベースは ISPIN=2 である。
- 初期磁気モーメント MAGMOM でFM/AFM/フェリの初期化を与える。

重要：
- 収束後にWAVECAR/CHGCARから再開する場合、MAGMOMを消すと対称化により磁化が落ちることがある。再開時もMAGMOMの設計を意識する。

### AFM初期化の作法（例）
- AFMは原子ごとに符号を変えてMAGMOMを割り当てる。
- 同一元素でも結晶学的に非等価なサイトがある場合、サイト順（POSCARの並び）に沿って割り当てる。
- 対称性が強いとAFMが潰れる場合があるため、必要に応じて対称性設定（ISYM）を疑う。

## スピン軌道相互作用と磁気異方性

### SOCを入れる最小条件
- LSORBIT = .TRUE. はSOCを有効化し、非コリニア計算として扱われる。
- 実行は vasp_ncl を用いる。
- 微小なエネルギー差を比較する場合は、対称性による $k$ 点の削減が結果に影響しないか、ISYM を無効にした計算と比較する。

[SAXIS](https://vasp.at/wiki/SAXIS) はスピンを表す座標系を定める。非コリニア計算を新しい磁気配置から始めるときは、この座標系で各原子の初期磁気モーメントを MAGMOM の3成分で指定する。初期値の指定だけでは、自己無撞着計算の途中で磁化方向が変わることを防げない。

### 磁気異方性エネルギー（MAE）の基本手順
1) SOC を含めないコリニア計算で、比較の基準となる電荷密度と磁化密度を求め、CHGCAR に保存する（vasp_std）。
2) 同じ CHGCAR を読み込み、[ICHARG=11](https://vasp.at/wiki/ICHARG) で密度を固定する。SAXIS を変えて磁化方向ごとに SOC を含む計算を行う（vasp_ncl）。
3) たとえば $\Delta E=E_{[100]}-E_{[001]}$ と定義すれば、正の値は比較した2方向のうち [001] の方が低エネルギーであることを示す。密度を固定した結果は、各方向で密度を求め直す自己無撞着計算とは異なる近似である。

エネルギー差を原子あたりで示すときは、セルあたりの差をセル内の原子数で割る。たとえば4原子のセルで $0.04\ \mathrm{meV}$ の差は、原子あたり $10\ \mu\mathrm{eV}$ である。$k$ 点、ENCUT、電子収束条件をそろえ、差の符号と大きさが安定するかを確認する。

## 計算段階別のINCAR

### 金属：構造最適化（非磁性または磁性弱い金属）
```
SYSTEM = metal_relax
ENCUT  = (手動で固定)
PREC   = Accurate
ISMEAR = 1
SIGMA  = 0.2
EDIFF  = 1E-6
EDIFFG = -0.02
IBRION = 2
ISIF   = 3
NSW    = 100
LREAL  = Auto
```

### 金属：静的計算（エネルギー・DOS前処理）
```
SYSTEM = metal_static
ENCUT  = (手動で固定)
PREC   = Accurate
ISMEAR = 1
SIGMA  = 0.1
EDIFF  = 1E-8
IBRION = -1
NSW    = 0
LREAL  = .FALSE.
LORBIT = 11
```

### 強磁性（FM）
```
SYSTEM = FM_relax
ISPIN  = 2
MAGMOM = (原子数ぶん，初期値を与える)
ENCUT  = (手動で固定)
PREC   = Accurate
ISMEAR = 1
SIGMA  = 0.2
EDIFF  = 1E-6
EDIFFG = -0.02
IBRION = 2
ISIF   = 3
NSW    = 100
LORBIT = 11
```

### SOC（例：方向を変えて回す）
```
SYSTEM  = SOC_nscf
LSORBIT = .TRUE.
ICHARG  = 11
ENCUT   = (手動で固定)
PREC    = Accurate
ISMEAR  = 1
SIGMA   = 0.1
EDIFF   = 1E-8
SAXIS   = 0 0 1
LORBIT  = 11
```

## 構造緩和後の電子状態解析 {#bands}

Siの原始胞を例に、緩和後の格子と座標をCONTCARから次のPOSCARに移す。通常の局所・半局所汎関数を用いる場合、まず一様な波数点網で自己無撞着計算を行い、収束した電荷密度をCHGCARに保存する。次の二つの計算は別々のディレクトリに分け、同じ構造とポテンシャルを用いる。

| 目的 | 波数点の選択 | VASPKITで抽出する量 |
|---|---|---|
| バンド分散 | 高対称点を結ぶ経路。固定電荷密度での計算例は ICHARG=11 | EIGENVALの固有値、PROCARの軌道成分 |
| 状態密度 | ブリルアンゾーンを覆う密な一様格子 | DOSCARの全状態密度・部分状態密度 |

経路上の点だけでは状態密度の積分に必要な重みが得られない。図の縦軸を比較するときはエネルギーの基準を共通にする。ハイブリッド汎関数では波動関数にも依存するため、[通常のバンド計算](https://vasp.at/wiki/Band-structure_calculation_using_DFT)と[ハイブリッド汎関数の手順](https://vasp.at/wiki/Band-structure_calculation_using_hybrid_functionals)を区別する。

## 出力の収束判定

- OSZICAR：電子反復の収束、magの推移（磁性の有無の一次判定）
- OUTCAR：E0やエントロピー項、サイト・軌道分解磁気モーメント（LORBIT設定時）
- CONTCAR：緩和後構造（次計算へ引き継ぐ）
- vasprun.xml / PROCAR / DOSCAR：後処理（バンド、DOS、投影解析）

## VASPKITの解析機能

以下は、日常解析で出番の多いタスク群の要約である。番号は「覚える」というより「探す索引」として使うのがよい。

| 目的 | 代表タスク例 | 得られるもの（例） | 典型入力 |
|---|---:|---|---|
| DOS（全体/射影） | 111–116, 118–120 | total DOS, element/orbital PDOS, LDOS | DOSCAR, PROCAR, EIGENVAL |
| バンド（射影含む） | 211–216 | band, element/atom/orbital投影band | EIGENVAL, PROCAR |
| ハイブリッド用k点/バンド | 251–253 | SCF用kメッシュ＋0-weightのk経路KPOINTS等 | POSCAR, KPATH.in等 |
| バンドアンフォールディング | 281–285 | EBS、射影EBS | WAVECAR, PROCAR等 |
| フェルミ面 | 261–267 | 可視化用フェルミ面データ | EIGENVAL等（用途依存） |
| 電荷密度・差分 | 310–318 | 断面、面平均、差分、経路上1D | CHGCAR/PARCHG |
| 局所ポテンシャル | 420, 426–427 等 | 断面、面平均、マクロ平均 | LOCPOT |
| 波動関数の実空間化 | 511–516 | 波動関数（または二乗）の実空間データ | WAVECAR |
| 磁気の派生量 | 621 など | MAEなどの補助解析 | OUTCAR等 |
| スピンテクスチャ | 651–653 | SOC計算由来のスピンテクスチャ | SOC関連出力 |
| 光学応答・JDOS | 710–717 | 誘電関数、JDOS、遷移双極子など | vasprun.xml, WAVECAR等 |
| 有効質量・フェルミ速度 | 912–917 等 | m*、フェルミ速度 | バンド近傍情報 |

### 解析条件と再現性

- 出力ファイル依存を意識する
  - 解析したい量に対応するVASP出力が生成されているかを最初に確認する（特にPROCAR/WAVECAR/LOCPOT/vasprun.xml）
- 金属のDOSはスミアリング設定に敏感である
  - DOSがギザつく場合、VASP側パラメータやk点密度を疑う（VASPKITは“整形”はしても“物理的不足”を埋めない）
- 投影の解釈は万能ではない
  - 原子球・射影基底・混成の強さにより、PDOSや投影バンドの見え方は変わる。比較では条件を揃える
- タスク番号は版で増減し得る
  - 同じ目的でも、最新版ではより直接的なタスクが追加されている場合があるため、機能一覧（Features）と変更履歴（Changelog）を参照する

### 関連ソフトウェア

- VASPKIT：入力生成と“定番解析”の省力化、外部可視化用ファイルの準備
- 可視化：VESTA, Xcrysden, FermiSurfer, gnuplot, matplotlib等
- 大規模自動化：py系列（pymatgen/ase/pyprocar等）と役割が被る部分もあるが、VASPKITは対話型・定型化の速さが強い

## まとめと展望

格子定数、全エネルギー、磁気モーメントの収束を確かめてからバンド分散や状態密度を比較する。入力、実行版、波数点の座標系、出力の抽出条件を保存すると、計算と可視化の各段階を検証できる。

## その他参考文献

- [VASPKIT公式ドキュメント（Features, Tutorials, Installation, Changelog）](https://vaspkit.com/)
- [Wang et al., VASPKIT: A user-friendly interface facilitating high-throughput computing and analysis using VASP code, Computer Physics Communications 267, 108033 (2021)](https://doi.org/10.1016/j.cpc.2021.108033)
- [（日本語）HPCシステムズ Tech Blog, VASP:事前/事後処理に使うソフトウェアの紹介（VASPkitを含む）](https://www.hpc.co.jp/tech-blog/2020/12/29/vasp_softwares/)
