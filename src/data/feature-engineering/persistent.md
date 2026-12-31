# パーシステントホモロジーと位相的データ解析

## この記事からわかること

- 点を結ぶ距離を変え、連結成分や穴の変化を追う。
- 特徴が生じる尺度と消える尺度を図に記録する。
- 図の距離やベクトル表現を用いて試料を比較する。

## 参考ドキュメント
1. 平岡 裕章, 位相的データ解析（パーシステントホモロジーに焦点を当てた解説）, J-STAGE  
   https://www.jstage.jst.go.jp/article/jnns/23/2/23_55/_article/-char/ja/
2. H. Edelsbrunner, D. Letscher, A. Zomorodian, Topological Persistence and Simplification (2002)  
   https://pub.ista.ac.at/~edels/Papers/2002-04-TopologicalPersistence.pdf
3. H. Adams et al., Persistence Images: A Stable Vector Representation of Persistent Homology (JMLR, 2017)  
   https://jmlr.csail.mit.edu/papers/volume18/16-337/16-337.pdf

## 1. 尺度を変えて構造を調べる {#_1-なぜ「多尺度のトポロジー」なのか}

パーシステントホモロジーは、点を結ぶ距離などの尺度を変えながら、連結成分、ループ、空洞が現れてから消えるまでを追跡する手法である。例えば[アモルファス材料の局所構造解析](/calc/amorphous-analysis)では、原子座標を点群として扱い、環状の構造がどの距離範囲で現れるかを試料間で比較できる。

点間のユークリッド距離に基づく解析結果は、点群全体を回転したり平行移動したりしても変わらない。一方、点を結ぶ距離の閾値によって、見える構造は変わる。

- 小さなスケール：点が孤立しがち（細部とノイズが目立つ）
- 大きなスケール：点がつながり過ぎる（粗すぎて差が消える）
- 広い範囲の尺度で残る特徴は比較の候補になるが、寿命だけで物理的な意味や統計的な有意性は決まらない。

## 2. 単体複体とホモロジー {#_2-数学の骨格-単体複体・境界作用素・ホモロジー}

### 2.1 点群から単体複体を作る {#_2-1-点群から「単体複体」を作る}
点群 $X=\{x_{i}\}_{i=1}^{n}\subset \mathbb{R}^{d}$ から、点間距離を用いてVietoris–Rips複体を作る。

距離 $d(\cdot,\cdot)$ と閾値 $\varepsilon\ge 0$ に対し、$k$-単体（$k+1$ 個の頂点からなる単体）
$
\sigma=\{x_{i_{0}},\ldots,x_{i_{k}}\}
$
が Rips 複体 $R_{\varepsilon}(X)$ に入る条件を
$
\max_{p,q} d(x_{i_{p}},x_{i_{q}}) \le \varepsilon
$
で定める（頂点集合がすべて互いに近いなら高次単体も入る）。

例えば、3点のどの組も閾値以内にあれば、3本の辺と同時に三角形の内部も加わる。この三角形の周は穴としては残らない。

### 2.2 鎖群と境界作用素 {#_2-2-鎖群と境界作用素}
単体複体 $K$ の $k$-単体全体を基底とするベクトル空間（体 $\mathbb{F}$ 上）
$
C_{k}(K)=\left\{\sum_{\sigma\in K_{k}} a_{\sigma}\,\sigma \mid a_{\sigma}\in \mathbb{F}\right\}
$
を $k$ 次鎖群と呼ぶ。$k\ge 1$ のとき、向き付き単体 $[v_{0}\cdots v_{k}]$ の境界を
$
\partial_{k} [v_{0}\cdots v_{k}]=\sum_{i=0}^{k} (-1)^i [v_{0}\cdots \hat{v_{i}}\cdots v_{k}]
$
と定義する（$\hat{v_{i}}$ は除外を意味する）。重要な性質は
$
\partial_{k-1}\circ \partial_{k} = 0
$
である。境界の境界がゼロという事実が、穴の抽出と直結する。

### 2.3 ホモロジー群とベッチ数 {#_2-3-ホモロジー群とベッチ数}
$k$-次ホモロジー群は
$
H_{k}(K)=\ker(\partial_{k}) / \operatorname{im}(\partial_{k+1})
$
で定義される。分子と分母に当たる部分空間は次の通りである。

- $\ker(\partial_{k})$ は境界がゼロとなる $k$ 次鎖（サイクル）の空間である。
- $\operatorname{im}(\partial_{k+1})$ は一つ上の次元の鎖の境界が作る空間である。

二つのサイクルの差が一つ上の次元の鎖の境界であるとき、両者は同じホモロジー類を表す。

次元（ランク）で要約するとベッチ数
$
\beta_{k} = \dim H_{k}(K)
$
を得る。$\beta_{0}$ は連結成分数、$\beta_{1}$ は独立なループ数を表す。三次元空間内の立体では $\beta_{2}$ が内部の空洞数に対応する。

## 3. 特徴の出現と消滅 {#_3-パーシステンス-フィルトレーションと出生・死亡}

### 3.1 フィルトレーション {#_3-1-フィルトレーション}
スケール $\varepsilon$ を増やしながら複体が単調に増える族
$
K_{\varepsilon_{1}}\subseteq K_{\varepsilon_{2}}\subseteq \cdots
$
をフィルトレーションと呼ぶ。各包含写像はホモロジー準同型を誘導するため、
$
H_{k}(K_{\varepsilon_{1}}) \to H_{k}(K_{\varepsilon_{2}}) \to \cdots
$
という写像の列で、特徴がどの尺度まで残るかを追跡できる。

### 3.2 パーシステンス図とバーコード {#_3-2-出生・死亡と図式表現}
ある $k$ 次特徴がスケール $\varepsilon=b$ で現れ（birth）、$\varepsilon=d$ で消える（death）とき、点 $(b,d)$ を平面上に置いたものがパーシステンス図（persistence diagram）である。

- 対角線 $d=b$ の近く：寿命 $d-b$ が短い特徴（微小スケールの揺らぎで出やすい）
- 対角線から遠い：寿命が長い特徴（多尺度で安定に残る）

バーコードは同じ情報を区間 $[b,d)$ の集合として可視化したものである。

## 4. 図の距離と安定性 {#_4-距離・安定性-図を比較できることの意味}

### 4.1 ボトルネック距離とワッサースタイン距離 {#_4-1-ボトルネック距離とワッサースタイン距離}
同じ次数のパーシステンス図 $D_{1},D_{2}$ は、重複を許す点の集まりである。ここでは有限の死亡時刻をもつ点を比較する。両方の図に対角線上の各点を必要なだけ加え、拡張した図の間の全単射を $\gamma$ とする。

ボトルネック距離の代表的定義は
$
d_{B}(D_{1},D_{2})=\inf_{\gamma}\, \sup_{x\in D_{1}} \|x-\gamma(x)\|_{\infty}
$
である。式中の図は対角線を加えたものとする。$\ell_{\infty}$ ノルムでは、対角線に対応させる費用の最小値は寿命の半分である。$p$ 次ワッサースタイン距離は
$
W_{p}(D_{1},D_{2})=\left(\inf_{\gamma} \sum_{x\in D_{1}} \|x-\gamma(x)\|_{\infty}^p\right)^{1/p}
$
で定義される（$p\ge 1$）。

### 4.2 安定性の考え方 {#_4-2-安定性の考え方}
同じ有限単体複体上の区分線形関数 $f,g$ を考える。関数値が閾値以下の領域を追跡して得た同じ次数の図を $D(f),D(g)$ とすると、安定性定理より $d_{B}(D(f),D(g))\leq\|f-g\|_{\infty}$ である。例えば、画像の各頂点の値が最大で2だけ変わり、同じ三角形分割で線形補間すれば、図のボトルネック距離は2以下になる。

## 5. 入力に応じたフィルトレーション {#_5-フィルトレーションの設計-データの型で使い分ける}

### 5.1 代表的な複体 {#_5-1-代表的な複体}
点群に対しては Rips が最も広く使われる一方、計算量が急増しやすい。点群がユークリッド空間にある場合、Alpha complex（ドロネー三角形分割に基づく）を使うと、幾何に沿って複体が抑制されることがある。

画像や三次元格子には立方体複体が適している。各頂点にスカラー値 $f$ を与え、各セルをその頂点の最大値で加える方法をlower-starフィルトレーションという。

### 5.2 複体・入力・計算の比較 {#_5-2-複体・入力・計算の比較}

| 入力 | 構成 | 直観 | 計算と実装の傾向 |
|---|---|---|---|
| 点群 | Vietoris–Rips 複体 | 距離閾値でクリークを作る | 高次単体が増えやすい。maxdim 制限が重要 |
| 点群（ユークリッド） | Čech 複体 | ボール被覆の交差 | 理論は明快だが計算は重くなりやすい |
| 点群（ユークリッド） | Alpha complex | ドロネーに制約された複体 | 幾何に沿い、単体爆発を抑えやすい |
| 画像・格子 | Cubical complex | 画素・ボクセルを立方体胞体として扱う | 画像解析に素直。lower-star と相性が良い |
| 関数値付きデータ | Sublevel sets | $f(x)\le t$ の集合を追跡 | 関数の設計が本質。位相の意味が明確になりやすい |

## 6. 境界行列の簡約 {#_6-計算アルゴリズム-概要-行列還元としてのパーシステンス}

有限フィルトレーションでは、単体を出現順に並べ、同時なら面を先に置く。境界行列の各列に左側の列の定数倍を加え、ゼロでない列の最下段の非ゼロ成分が互いに異なる行に来るようにする。その行と列が特徴の出生と死亡の組を与える。計算量を抑える方法を以下に示す。

- 次元上限 maxdim を適切に切る
- スパース距離行列の利用や近似
- cohomology を用いた高速化
- cubical で格子構造を活用

点群の Rips に対して高速なアルゴリズムとして Ripser 系が広く使われ、Python では ripser.py が利用される。より多機能なデータ構造とアルゴリズム群として GUDHI が参照される。日本発の実装として HomCloud があり、可視化や前処理も含めた解析環境が整備されている。

## 7. 機械学習に使う表現 {#_7-学習に使うための表現-図からベクトル・関数へ}

パーシステンス図は点集合であり、そのままでは多くの学習器に入力しづらい。そこで、固定長表現やカーネルへ変換する。

### 7.1 固定長表現（ベクトル化） {#_7-1-固定長表現-ベクトル化}
代表例を挙げる。

- Persistence image（PI）
  - 図の点 $(b,d)$ を $(b, p)$（$p=d-b$）へ写し、重み付きガウス等を重ね、格子積分で画像化する
  - 出力は $\mathbb{R}^{m\times m}$ など固定次元
- Persistence landscape
  - 各区間に対応するテント関数の値を各時刻で大きい順に並べる。$k$ 番目の値を $\lambda_{k}(t)$ とし、足りない分はゼロで補う。関数列を離散化してベクトルにする。
- Betti curve
  - スケール $\varepsilon$ に対し $\beta_{k}(\varepsilon)$ をプロットし、関数として扱う
- Persistence entropy
  - 有限で正の寿命 $l_{i}=d_{i}-b_{i}$ を合計で割って確率とし、そのシャノンエントロピーを求める。

### 7.2 カーネル・距離学習 {#_7-2-カーネル・距離学習}
- Sliced Wasserstein などで図の距離を定義し、距離ベースの学習（k-NN、クラスタリング）へ接続できる
- 図変換カーネル（スケール空間カーネル等）により SVM やガウス過程へ入れられる

### 7.3 表現選択の比較 {#_7-3-表現選択の比較}

| 表現 | 出力 | 長所 | 感度が出やすい点 |
|---|---|---|---|
| 図そのもの + 距離 | 点集合 | 幾何を保持しやすい | 距離計算が重くなりやすい |
| Persistence image | 行列/ベクトル | 多くの学習器に直結 | 格子解像度と重み関数の設計 |
| Landscape | 関数列/ベクトル | 関数解析と相性が良い | 離散化の取り方 |
| Betti curve | 関数 | 直観的で軽い | 情報が粗くなることがある |
| Entropy 系 | スカラー | 解釈が簡潔 | 詳細構造が落ちやすい |

<BookTip asin="4781915809" title="池祐一ほか『位相的データ解析から構造発見へ』" />

## 8. 解析の手順 {#_8-処理の流れ-基本形}

1. データ表現の選択
   - 点群、距離行列、画像（格子）、関数値付き点群、グラフなど
2. フィルトレーションの選択
   - Rips / Alpha / Cubical / lower-star など
3. パーシステンス図の計算
   - 次元（$H_{0},H_{1},H_{2}$）とスケール範囲を決める
4. 比較・要約
   - 図の距離、PI/landscape、Betti curve など
5. 学習・推定
   - 回帰、分類、クラスタリング、変化点検出、異常検知など
6. 解釈
   - どのスケールで何次元の特徴が効いたか、再現性はどうかを読む

## 9. 試料間の比較条件 {#_9-注意点-解析の品質に直結しやすいもの}

- 距離の定義
  - 点群のユークリッド距離や時系列の動的時間伸縮法など、対象に適した非類似度を選ぶ。距離の公理を満たさない場合は、適用する安定性定理の仮定を確認する。
- スケール範囲と正規化
  - 座標スケールが変わると出生・死亡が比例して変わるため、スケールの基準を揃える（標準化、単位系の統一など）
- 次元上限 maxdim
  - 高次特徴は計算が急に重くなる。目的に応じて $H_{0},H_{1}$ に絞る判断も有効である
- サンプル密度と外れ値
  - 点群の疎密が極端だと、微小スケール特徴が大量に出る場合がある。外れ値処理やサブサンプリングの方針を明示する
- 図の対角線近傍
  - 短寿命の特徴を一律に除く前に、重みや閾値を変えたときに結論が変わるかを調べる。

## 10. Pythonで二つの円を解析する {#_10-python-による最小例-点群から図を計算する}

半径1.0と0.6、中心間距離2.0の二つの円周上に各150点を置き、各座標に標準偏差0.03の独立な正規雑音を加える。ripser.pyで $H_{0}$ と $H_{1}$ のパーシステンス図を求め、persimで表示する。

```python
import numpy as np
from ripser import ripser
from persim import plot_diagrams

def make_two_circles(n=200, r1=1.0, r2=0.6, noise=0.02, seed=0):
    rng = np.random.default_rng(seed)
    t1 = rng.uniform(0, 2*np.pi, n//2)
    t2 = rng.uniform(0, 2*np.pi, n//2)
    c1 = np.c_[r1*np.cos(t1), r1*np.sin(t1)]
    c2 = np.c_[r2*np.cos(t2) + 2.0, r2*np.sin(t2)]
    X = np.vstack([c1, c2])
    X += rng.normal(scale=noise, size=X.shape)
    return X

X = make_two_circles(n=300, noise=0.03, seed=42)

res = ripser(X, maxdim=1)
diagrams = res["dgms"]

plot_diagrams(diagrams, show=True)
```

読み方の一例は次の通りである。

- $H_{0}$（連結成分）：小さなスケールで多数の成分が生まれ、スケール増加で統合していく。最終的に1成分が残る（死亡が無限大として扱われることが多い）
- $H_{1}$（ループ）：円構造があると、寿命が比較的長い点が現れやすい。ノイズだけなら短寿命点が対角線近傍に集まりやすい

## 11. ソフトウェアと教材 {#_11-ソフトウェアと学習資源-国内外}

- HomCloud
  - 日本語ドキュメントとチュートリアルが整備されているパーシステントホモロジー解析環境である
- GUDHI
  - Rips、Alpha、Cubical、persistent cohomology など、データ構造と計算機能が広い
- ripser / ripser.py
  - Rips 系の高速計算に強く、Python から扱いやすい
- 入門資料（日本語）
  - 平岡による解説記事や講義資料は、数学的定式化とデータ解析のつながりを学ぶ導線になる

## 12. 発展的な解析 {#_12-発展話題-展望として}

- 図の統計
  - 図上の点過程としての扱い、要約統計量の設計、関数表現（landscape）による中心化・分散評価など
- 大規模データ
  - 近似（ランドマーク、スパース Rips）、並列化、cohomology ベースの高速化
- データ型の拡張
  - グラフ上のフィルトレーション（頂点重み・辺重み）
  - 時系列の埋め込みや recurrence plot による位相特徴抽出
- 説明可能性
  - どの点集合やどの領域が長寿命特徴を支えているか（代表サイクル、cochain）を追跡し、入力空間へ戻す

## まとめと展望 {#まとめ}

パーシステントホモロジーは、データの位相的構造をスケールの変化として追跡し、バーコードやパーシステンス図として要約する方法である。距離・安定性・ベクトル化を通じて、比較・学習・不確かさの議論へ接続でき、点群・画像・グラフ・時系列まで広く適用できる枠組みである。

## その他参考文献 {#関連研究}
- I. Obayashi, Persistent Homology Analysis for Materials Research and Development: A Review, JPSJ (2022)  
  https://journals.jps.jp/doi/abs/10.7566/JPSJ.91.091013
- HomCloud 公式（日本語ドキュメントあり）  
  https://homcloud.dev/
- 平岡 裕章, パーシステントホモロジーの基礎と材料工学への適用例（解説 PDF）  
  https://www.jim.or.jp/journal/m/pdf3/58/01/17.pdf
- GUDHI: persistent cohomology user manual  
  https://gudhi.inria.fr/python/latest/persistent_cohomology_user.html
- ripser.py documentation  
  https://ripser.scikit-tda.org/
- A. Zomorodian, G. Carlsson, Computing Persistent Homology (2005)  
  https://geometry.stanford.edu/lgl_2024/papers/zc-cph-05/zc-cph-05.pdf
- D. Cohen-Steiner, H. Edelsbrunner, J. Harer, Stability of Persistence Diagrams (2007)  
  https://math.uchicago.edu/~shmuel/AAT-readings/Data%20Analysis%20/Stability.pdf
- 位相的データ解析入門（企業技術記事の例）  
  https://www.chino-js.com/ja/tech/tda/
- （講義資料例）Introduction to Persistent Homology for Graph Analysis（PDF）  
  https://www2.math.kyushu-u.ac.jp/~skaji/slides/PH_graph2022.pdf
- P. Bubenik, Statistical Topological Data Analysis using Persistence Landscapes, JMLR 16 (2015)
  https://www.jmlr.org/papers/v16/bubenik15a.html
