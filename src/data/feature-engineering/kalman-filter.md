# カルマンフィルター：線形最適推定から非線形拡張・機械学習融合まで

カルマンフィルターは、モデルによる予測と新たな観測を組み合わせて、観測できない状態を逐次推定する手法である。例えば、雑音を含む位置の測定値から、物体の位置と速度を同時に推定できる。線形ガウスモデルでは、観測を条件とする状態の平均と共分散が求まり、この平均は推定誤差の二乗の期待値を最小にする。

## 参考ドキュメント

1. 足立修一「線形カルマンフィルタの基礎」計測と制御, Vol. 56, No. 9, pp. 632–637 (2017)  
   https://www.jstage.jst.go.jp/article/sicejl/56/9/56_632/_pdf

2. 片山徹「非線形カルマンフィルタの基礎」計測と制御, Vol. 56, No. 9, pp. 638–643 (2017)  
   https://www.jstage.jst.go.jp/article/sicejl/56/9/56_638/_pdf

3. Kalman, R. E. "A New Approach to Linear Filtering and Prediction Problems," ASME Journal of Basic Engineering, Vol. 82, No. 1, pp. 35–45 (1960) [原著](https://doi.org/10.1115/1.3662552)

---

## 1. 歴史的背景

Rudolf E. Kalman は1960年、線形フィルタリングと予測の問題を状態空間で定式化した。状態と推定誤差共分散を逐次更新する構成により、過去の観測を毎回すべて読み直すことなく、時変系も扱える。

翌1961年には，KalmanとBucyが連続時間版であるKalman-Bucyフィルターを提案し（"New Results in Linear Filtering and Prediction Theory," ASME J. Basic Eng., 83, 95–108, 1961），確率微分方程式に基づく連続時間システムへの適用を可能にした。連続時間系では，誤差共分散 $P(t)$ の時間発展が行列リカッチ微分方程式

$$\dot{P}(t) = F P(t) + P(t) F^{\top} - P(t) H^{\top} R^{-1} H P(t) + Q$$

で記述される。ここで $Q$ と $R$ は連続時間の過程雑音と観測雑音の強度を表す。次節の離散時間モデルに移すときは、標本間隔や観測の取り方に合わせて共分散を求める。

アポロ計画では、宇宙船上での航法と地上での軌道推定にカルマンフィルターが使われた。[NASA の航法担当者への聞き取り記録](https://www.nasa.gov/wp-content/uploads/2025/08/schiesserer-11-2-06.pdf#page=20)によると、船上では共分散を行列の積に分解して扱う平方根形式が用いられた。

Kalman は推定理論への貢献などにより、[2008年の米国国家科学賞](https://www.nsf.gov/honorary-awards/national-medal-science/recipients/rudolf-e-k%C3%A1lm%C3%A1n)を受賞した。授賞式は2009年10月に行われた。

---

## 2. 状態空間表現

カルマンフィルターの数学的基礎となるのは，離散時間線形確率システムの状態空間表現である。システムの内部状態を陽に定義し，状態の時間発展と観測の関係をそれぞれ独立した方程式で記述する点が特徴である。

### 状態方程式（システムモデル）

$$\mathbf{x}_{k} = \mathbf{F}_{k}\,\mathbf{x}_{k-1} + \mathbf{B}_{k}\,\mathbf{u}_{k} + \mathbf{w}_{k}$$

各記号の意味は次の通りである。$\mathbf{x}_{k} \in \mathbb{R}^{n}$ は時刻 $k$ の状態ベクトル（例えば位置・速度・温度など直接観測できない内部変数），$\mathbf{F}_{k} \in \mathbb{R}^{n \times n}$ は状態遷移行列（1ステップ先の状態への線形写像），$\mathbf{B}_{k} \in \mathbb{R}^{n \times l}$ は制御入力行列，$\mathbf{u}_{k} \in \mathbb{R}^{l}$ は既知の外部制御入力，$\mathbf{w}_{k} \in \mathbb{R}^{n}$ は過程ノイズである。過程ノイズはモデル化されていない外乱や系の不確かさを表し，

$$\mathbf{w}_{k} \sim \mathcal{N}(\mathbf{0},\,\mathbf{Q}_{k})$$

のガウス分布に従うと仮定する。$\mathbf{Q}_{k} \in \mathbb{R}^{n \times n}$ は過程ノイズ共分散行列（正半定値）である。

### 観測方程式（観測モデル）

$$\mathbf{z}_{k} = \mathbf{H}_{k}\,\mathbf{x}_{k} + \mathbf{v}_{k}$$

$\mathbf{z}_{k} \in \mathbb{R}^{m}$ は時刻 $k$ の観測ベクトル，$\mathbf{H}_{k} \in \mathbb{R}^{m \times n}$ は観測行列（状態を観測空間へ射影する線形写像），$\mathbf{v}_{k} \in \mathbb{R}^{m}$ は観測ノイズ（センサーの測定誤差）であり，

$$\mathbf{v}_{k} \sim \mathcal{N}(\mathbf{0},\,\mathbf{R}_{k})$$

と仮定する。$\mathbf{R}_{k} \in \mathbb{R}^{m \times m}$ は観測ノイズ共分散行列（正定値）である。

ここでは、異なる時刻の雑音は独立で、過程雑音と観測雑音も全時刻にわたり互いに独立とする。このとき二次モーメントは次式を満たす。

$$E[\mathbf{w}_{k}\,\mathbf{v}_{j}^{\top}] = \mathbf{0},\quad E[\mathbf{w}_{k}\,\mathbf{w}_{j}^{\top}] = \mathbf{Q}_{k}\delta_{kj},\quad E[\mathbf{v}_{k}\,\mathbf{v}_{j}^{\top}] = \mathbf{R}_{k}\delta_{kj}$$

ここで $\delta_{kj}$ はクロネッカーのデルタ（$k=j$ のとき1，それ以外は0）である。

初期条件として，

$$\mathbf{x}_{0} \sim \mathcal{N}(\hat{\mathbf{x}}_{0|0},\,\mathbf{P}_{0|0})$$

が与えられ、初期状態はすべての雑音と独立とする。$\hat{\mathbf{x}}_{0|0}$ と $\mathbf{P}_{0|0}$ は初期分布の平均と共分散である。観測による更新を $k=1$ から始め、時刻 $k$ までの観測列を $\mathbf{Z}_k=(\mathbf{z}_1,\ldots,\mathbf{z}_k)$ と書く。

例えば一定速度で動く物体なら、位置と速度を状態とし、位置だけを観測するモデルが考えられる。位置の時間変化に速度の情報が含まれているため、速度も推定できる。

---

## 3. 線形カルマンフィルターの導出と逐次更新式

カルマンフィルターは，ベイズ推論の観点からは逐次的なベイズ更新の解析的実装として理解できる。線形ガウス系では，全ての事後分布がガウス分布に留まるため，平均ベクトルと共分散行列の更新だけで分布が完全に記述できる。

### 予測ステップの導出

時刻 $k-1$ の事後分布 $p(\mathbf{x}_{k-1} \mid \mathbf{Z}_{k-1}) = \mathcal{N}(\hat{\mathbf{x}}_{k-1|k-1},\, \mathbf{P}_{k-1|k-1})$ から，Chapman-Kolmogorov方程式を用いて時刻 $k$ の予測分布（事前分布）を求める：

$$p(\mathbf{x}_{k} \mid \mathbf{Z}_{k-1}) = \int p(\mathbf{x}_{k} \mid \mathbf{x}_{k-1})\, p(\mathbf{x}_{k-1} \mid \mathbf{Z}_{k-1})\, d\mathbf{x}_{k-1}$$

状態方程式の線形性とガウス性から，この積分は解析的に計算でき：

$$\hat{\mathbf{x}}_{k|k-1} = \mathbf{F}_{k}\,\hat{\mathbf{x}}_{k-1|k-1} + \mathbf{B}_{k}\,\mathbf{u}_{k}$$

$$\mathbf{P}_{k|k-1} = \mathbf{F}_{k}\,\mathbf{P}_{k-1|k-1}\,\mathbf{F}_{k}^{\top} + \mathbf{Q}_{k}$$

$\hat{\mathbf{x}}_{k|k-1}$ は時刻 $k-1$ までの情報を用いた時刻 $k$ の状態予測値，$\mathbf{P}_{k|k-1}$ はその予測誤差共分散行列である。$\mathbf{P}_{k|k-1}$ の式において，$\mathbf{F}_{k}\,\mathbf{P}_{k-1|k-1}\,\mathbf{F}_{k}^{\top}$ は前時刻の不確かさが状態遷移を通じて伝播した寄与であり，$\mathbf{Q}_{k}$ はシステム自身のランダム変動による不確かさの増加分を表す。

### 更新ステップの導出

新たな観測 $\mathbf{z}_{k}$ が得られたとき，ベイズの定理より事後分布は：

$$p(\mathbf{x}_{k} \mid \mathbf{Z}_{k}) \propto p(\mathbf{z}_{k} \mid \mathbf{x}_{k})\, p(\mathbf{x}_{k} \mid \mathbf{Z}_{k-1})$$

観測方程式の線形性とガウス性から，この積も再びガウス分布となる。2つのガウス分布の積を完全平方（completing the square）することで，以下の更新式が導出される：

イノベーション（観測残差）：
$$\tilde{\mathbf{y}}_{k} = \mathbf{z}_{k} - \mathbf{H}_{k}\,\hat{\mathbf{x}}_{k|k-1}$$

イノベーション共分散：
$$\mathbf{S}_{k} = \mathbf{H}_{k}\,\mathbf{P}_{k|k-1}\,\mathbf{H}_{k}^{\top} + \mathbf{R}_{k}$$

カルマンゲイン：
$$\mathbf{K}_{k} = \mathbf{P}_{k|k-1}\,\mathbf{H}_{k}^{\top}\,\mathbf{S}_{k}^{-1}$$

状態更新：
$$\hat{\mathbf{x}}_{k|k} = \hat{\mathbf{x}}_{k|k-1} + \mathbf{K}_{k}\,\tilde{\mathbf{y}}_{k}$$

共分散更新（Joseph形式・数値安定版）：
$$\mathbf{P}_{k|k} = (\mathbf{I} - \mathbf{K}_{k}\,\mathbf{H}_{k})\,\mathbf{P}_{k|k-1}\,(\mathbf{I} - \mathbf{K}_{k}\,\mathbf{H}_{k})^{\top} + \mathbf{K}_{k}\,\mathbf{R}_{k}\,\mathbf{K}_{k}^{\top}$$

### 各式の直感的意味

イノベーションは観測値と予測した観測値の差である。位置を直接測る一次元の例で、$H=1$、予測値が $10\,\mathrm{m}$、予測誤差分散が $4\,\mathrm{m}^2$、観測雑音の分散が $1\,\mathrm{m}^2$ とする。観測値が $12\,\mathrm{m}$ なら、イノベーションは $2\,\mathrm{m}$、その分散は $5\,\mathrm{m}^2$ である。ゲインは $K=4/(4+1)=0.8$ となり、更新後の推定値は $10+0.8\times2=11.6\,\mathrm{m}$、誤差分散は $(1-0.8)\times4=0.8\,\mathrm{m}^2$ となる。

最適ゲインを使うと、共分散の更新は $\mathbf{P}_{k|k}=(\mathbf{I}-\mathbf{K}_k\mathbf{H}_k)\mathbf{P}_{k|k-1}$ とも書ける。Joseph 形式は正半定値行列の和で表すため、丸め誤差による対称性や正半定値性の崩れを抑えやすい。実装では逆行列を明示的に作らず、連立一次方程式を解いてゲインを求める方法がある。

---

## 4. 最適性・定常解・収束条件

### 最適性の保証

カルマンフィルターの最適性は2つの観点から議論できる。

第1は，線形ガウス系における厳密な最小平均二乗誤差（MMSE）最適性である。線形ガウス状態空間モデルでは，事後分布 $p(\mathbf{x}_{k} \mid \mathbf{Z}_{k})$ が常にガウス分布であり，その平均がMMSE推定量（事後期待値）と一致する。カルマンフィルターはまさにこの平均と共分散を逐次更新するアルゴリズムであるから，MMSE最適であることが保証される。

第2は、ガウス性を仮定しない場合の線形最小平均二乗誤差（LMMSE）推定である。初期状態と雑音の二次モーメントが有限で、第2節の平均・共分散と無相関の条件が成り立つとする。観測のアフィン関数（定数項を含む線形推定）の範囲で、更新後の誤差共分散のトレース

$$\text{tr}(\mathbf{P}_{k|k}) = \text{tr}\left[(\mathbf{I} - \mathbf{K}_{k}\mathbf{H}_{k})\mathbf{P}_{k|k-1}(\mathbf{I} - \mathbf{K}_{k}\mathbf{H}_{k})^{\top} + \mathbf{K}_{k}\mathbf{R}_{k}\mathbf{K}_{k}^{\top}\right]$$

を $\mathbf{K}_{k}$ に関して最小化することで導出される。偏微分をとってゼロとおくと，

$$\frac{\partial}{\partial \mathbf{K}_{k}} \text{tr}(\mathbf{P}_{k|k}) = -2\,\mathbf{P}_{k|k-1}\,\mathbf{H}_{k}^{\top} + 2\,\mathbf{K}_{k}\,\mathbf{S}_{k} = \mathbf{0}$$

これを解くと $\mathbf{K}_{k}=\mathbf{P}_{k|k-1}\mathbf{H}_{k}^{\top}\mathbf{S}_{k}^{-1}$ となる。非ガウス系では、観測の非線形関数も含めた最適推定値である条件付き平均と一致する保証はない。

### 定常カルマンフィルターと離散時間代数リカッチ方程式

時不変系では $\mathbf{F},\mathbf{H},\mathbf{Q},\mathbf{R}$ が一定である。予測誤差共分散 $\mathbf{P}_{k|k-1}$ が一定値 $\mathbf{P}_{\infty}$ に収束すると、予測と更新を組み合わせた式から、この極限は離散時間代数リカッチ方程式（DARE）

$$\mathbf{P}_{\infty} = \mathbf{F}\,\mathbf{P}_{\infty}\,\mathbf{F}^{\top} + \mathbf{Q} - \mathbf{F}\,\mathbf{P}_{\infty}\,\mathbf{H}^{\top}\,(\mathbf{H}\,\mathbf{P}_{\infty}\,\mathbf{H}^{\top} + \mathbf{R})^{-1}\,\mathbf{H}\,\mathbf{P}_{\infty}\,\mathbf{F}^{\top}$$

の正半定値解である。対応する定常カルマンゲインは：

$$\mathbf{K}_{\infty} = \mathbf{P}_{\infty}\,\mathbf{H}^{\top}\,(\mathbf{H}\,\mathbf{P}_{\infty}\,\mathbf{H}^{\top} + \mathbf{R})^{-1}$$

$\mathbf{K}_{\infty}$ を固定ゲインとして用いることで，毎時刻の共分散伝播計算を省略でき，計算コストを大幅に削減できる。連続時間系では対応する量として連続時間代数リカッチ方程式（CARE）$\mathbf{F}\,\mathbf{P}_{\infty} + \mathbf{P}_{\infty}\,\mathbf{F}^{\top} - \mathbf{P}_{\infty}\,\mathbf{H}^{\top}\,\mathbf{R}^{-1}\,\mathbf{H}\,\mathbf{P}_{\infty} + \mathbf{Q} = \mathbf{0}$ が成立する。

### 収束条件・可観測性・可制御性

時不変系であることだけでは、初期共分散に依存しない定常解への収束は保証されない。まず、観測から状態のどの成分を知ることができるかを調べる。

システム $(\mathbf{F}, \mathbf{H})$ の可観測行列は：

$$\mathcal{O} = \begin{bmatrix} \mathbf{H} \\ \mathbf{H}\,\mathbf{F} \\ \mathbf{H}\,\mathbf{F}^{2} \\ \vdots \\ \mathbf{H}\,\mathbf{F}^{n-1} \end{bmatrix} \in \mathbb{R}^{mn \times n}$$

で与えられ、$\operatorname{rank}(\mathcal{O})=n$ のとき完全可観測という。雑音のない系で入力が既知なら、ある時刻から連続する $n$ 回の観測で、その時刻の状態を一意に復元できる。実際の観測に雑音が含まれると、可観測でも推定には誤差が残る。

次に $\mathbf{Q}=\mathbf{G}\mathbf{G}^{\top}$、$\mathbf{G}\in\mathbb{R}^{n\times p}$ とおく。過程雑音がどの方向に伝わるかを表す可制御行列は次式である。

$$\mathcal{C} = \begin{bmatrix} \mathbf{G} & \mathbf{F}\,\mathbf{G} & \mathbf{F}^{2}\,\mathbf{G} & \cdots & \mathbf{F}^{n-1}\,\mathbf{G} \end{bmatrix} \in \mathbb{R}^{n \times pn}$$

$\text{rank}(\mathcal{C}) = n$ のとき完全可制御という。これは過程ノイズがすべての状態に十分に影響できることを意味する。

定常解への収束の十分条件の一つは、$\mathbf{R}\succ0$ のもとで、観測対 $(\mathbf{F},\mathbf{H})$ が可検出であり、$(\mathbf{F},\mathbf{G})$ が可安定であることである。すなわち、観測できないモードと、$\mathbf{G}$ から到達できないモードの固有値が、いずれも絶対値1未満であればよい。このとき、任意の正半定値の初期共分散から予測誤差共分散は一意な正半定値の安定化解に収束する。

---

## 5. 拡張カルマンフィルター（EKF）

実用的なシステムの多くは非線形であるため，標準カルマンフィルターをそのまま適用できない。拡張カルマンフィルター（Extended Kalman Filter, EKF）は，非線形関数を現在の推定値周りで1次テイラー展開（局所線形化）することでカルマンフィルターの枠組みを非線形系へ拡張した手法であり，実装の容易さから現在も広く使用されている。

### 非線形状態空間モデル

$$\mathbf{x}_{k} = f(\mathbf{x}_{k-1},\, \mathbf{u}_{k}) + \mathbf{w}_{k}$$

$$\mathbf{z}_{k} = h(\mathbf{x}_{k}) + \mathbf{v}_{k}$$

ここでは既知入力 $\mathbf{u}_k$ を固定し、状態について微分可能な関数 $f(\cdot,\mathbf{u}_k):\mathbb{R}^n\to\mathbb{R}^n$ と $h:\mathbb{R}^n\to\mathbb{R}^m$ を考える。

### ヤコビアンによる線形化

EKFは，$f$ と $h$ を現在の推定値周りで1次テイラー展開し，ヤコビアン行列（偏微分行列）に置き換える：

$$\mathbf{F}_{k} = \left.\frac{\partial f}{\partial \mathbf{x}}\right|_{\hat{\mathbf{x}}_{k-1|k-1},\,\mathbf{u}_{k}} \in \mathbb{R}^{n \times n}, \quad \mathbf{H}_{k} = \left.\frac{\partial h}{\partial \mathbf{x}}\right|_{\hat{\mathbf{x}}_{k|k-1}} \in \mathbb{R}^{m \times n}$$

$(\mathbf{F}_{k})_{ij} = \partial f_{i}/\partial x_{j}$，$(\mathbf{H}_{k})_{ij} = \partial h_{i}/\partial x_{j}$ であり，これらは各推定点における接線方向の感度行列を表す。

### EKFのアルゴリズム

予測：
$$\hat{\mathbf{x}}_{k|k-1} = f(\hat{\mathbf{x}}_{k-1|k-1},\, \mathbf{u}_{k})$$
$$\mathbf{P}_{k|k-1} = \mathbf{F}_{k}\,\mathbf{P}_{k-1|k-1}\,\mathbf{F}_{k}^{\top} + \mathbf{Q}_{k}$$

更新（標準形と同一構造）：
$$\tilde{\mathbf{y}}_{k} = \mathbf{z}_{k} - h(\hat{\mathbf{x}}_{k|k-1}), \quad \mathbf{S}_{k} = \mathbf{H}_{k}\,\mathbf{P}_{k|k-1}\,\mathbf{H}_{k}^{\top} + \mathbf{R}_{k}$$
$$\mathbf{K}_{k} = \mathbf{P}_{k|k-1}\,\mathbf{H}_{k}^{\top}\,\mathbf{S}_{k}^{-1}$$
$$\hat{\mathbf{x}}_{k|k} = \hat{\mathbf{x}}_{k|k-1} + \mathbf{K}_{k}\,\tilde{\mathbf{y}}_{k}, \quad \mathbf{P}_{k|k} = (\mathbf{I} - \mathbf{K}_{k}\,\mathbf{H}_{k})\,\mathbf{P}_{k|k-1}$$

### EKFの特性と限界

EKF は推定値の近くで関数を一次近似する。非線形性が強い場合や初期誤差が大きい場合には、線形化誤差の蓄積により推定誤差を過小評価し、推定が発散することがある。ヤコビアンは解析的な微分のほか、自動微分や数値微分でも求められる。

例えば位置から方位角を求める観測モデルでは、センサーの近くで方位角が急変する。推定位置の不確かさがセンサーまでの距離に比べて大きい場合、推定位置での傾きだけでは観測のばらつきを捉えにくい。

---

## 6. アンセンテッドカルマンフィルター（UKF）

アンセンテッドカルマンフィルター（UKF）は、状態の平均と共分散を表す少数の点を選び、それぞれに非線形関数を適用する。この操作をアンセンテッド変換（UT）と呼ぶ。ここではスケール調整を含む対称なシグマ点を使う。

### シグマ点の選択

$n$ 次元のガウス分布 $\mathcal{N}(\hat{\mathbf{x}},\, \mathbf{P})$ を代表する $2n+1$ 個のシグマ点を以下のように決定論的に選ぶ：

$$\boldsymbol{\sigma}^{(0)} = \hat{\mathbf{x}}$$

$$\boldsymbol{\sigma}^{(i)} = \hat{\mathbf{x}} + \left(\sqrt{(n+\lambda)\mathbf{P}}\right)_{i}, \quad i = 1, \ldots, n$$

$$\boldsymbol{\sigma}^{(i+n)} = \hat{\mathbf{x}} - \left(\sqrt{(n+\lambda)\mathbf{P}}\right)_{i}, \quad i = 1, \ldots, n$$

$\left(\sqrt{\cdot}\right)_i$ は $\mathbf{A}\mathbf{A}^{\top}=(n+\lambda)\mathbf{P}$ を満たす行列 $\mathbf{A}$ の第 $i$ 列である。正定値ならコレスキー分解の下三角因子を使える。$\lambda=\alpha^2(n+\kappa)-n$ とし、$n+\lambda>0$ となるように選ぶ。$\alpha$ と $\kappa$ は点の広がりを、$\beta$ は中心点の共分散への重みを調整する。

各シグマ点に対応する重みは：

$$W_{m}^{(0)} = \frac{\lambda}{n+\lambda},\quad W_{c}^{(0)} = \frac{\lambda}{n+\lambda} + (1-\alpha^{2}+\beta)$$

$$W_{m}^{(i)} = W_{c}^{(i)} = \frac{1}{2(n+\lambda)}, \quad i = 1, \ldots, 2n$$

$W_{m}^{(i)}$ は平均の計算に用いる重み，$W_{c}^{(i)}$ は共分散の計算に用いる重みである。

### アンセンテッド変換の実行

各シグマ点を非線形関数 $g$（$f$ または $h$）に通し，変換後のシグマ点 $\boldsymbol{\gamma}^{(i)} = g(\boldsymbol{\sigma}^{(i)})$ を得る。変換後の分布の平均と共分散は：

$$\hat{\mathbf{y}} = \sum_{i=0}^{2n} W_{m}^{(i)}\,\boldsymbol{\gamma}^{(i)}$$

$$\mathbf{P}_{y} = \sum_{i=0}^{2n} W_{c}^{(i)}\,(\boldsymbol{\gamma}^{(i)} - \hat{\mathbf{y}})(\boldsymbol{\gamma}^{(i)} - \hat{\mathbf{y}})^{\top}$$

入力がガウス分布なら、対称なシグマ点は平均と共分散を再現し、奇数次の中心モーメントが消える。このため、三次以下の多項式の期待値を正確に求められる。変換後の分散にはさらに高次のモーメントが現れる。例えば $x\sim\mathcal{N}(0,1)$、$g(x)=x^3$ では真の分散は $E[x^6]=15$ である。$\alpha=1,\ \kappa=0$ で選んだ3点 $0,\pm1$ からは、平均は正しく $0$ と求まるが、分散の推定値は $1$ となる。

### UKFのアルゴリズム

第5節の加法雑音モデルを考える。予測では前時刻のシグマ点を $f$ に通し、変換後の共分散に $\mathbf{Q}_k$ を加える。得られた予測平均と共分散からシグマ点 $\boldsymbol{\sigma}_{k|k-1}^{(i)}$ を改めて生成し、観測関数 $h$ に通す。変換後の平均を $\hat{\mathbf{z}}_{k|k-1}$、共分散に $\mathbf{R}_k$ を加えたものを $\mathbf{S}_k$ とすると、ゲインと交差共分散は次式で求まる。

$$\mathbf{K}_{k} = \mathbf{P}_{xz,k}\,\mathbf{S}_{k}^{-1}, \quad \mathbf{P}_{xz,k} = \sum_{i=0}^{2n} W_{c}^{(i)}\,(\boldsymbol{\sigma}_{k|k-1}^{(i)} - \hat{\mathbf{x}}_{k|k-1})(h(\boldsymbol{\sigma}_{k|k-1}^{(i)}) - \hat{\mathbf{z}}_{k|k-1})^{\top}$$

状態と共分散は次式で更新する。

$$\hat{\mathbf{x}}_{k|k}=\hat{\mathbf{x}}_{k|k-1}+\mathbf{K}_k(\mathbf{z}_k-\hat{\mathbf{z}}_{k|k-1})$$

$$\mathbf{P}_{k|k}=\mathbf{P}_{k|k-1}-\mathbf{K}_k\mathbf{S}_k\mathbf{K}_k^{\top}$$

UKF はヤコビアンを必要としない。一方で、密な共分散行列の分解には通常 $O(n^3)$ の計算が必要であり、各変換で $2n+1$ 回の関数評価を行う。実行時間は状態次元とモデルの評価コストの両方に依存する。

---

## 7. アンサンブルカルマンフィルターと粒子フィルター

線形・ガウス仮定の緩和と高次元化への対応を目的として，確率的サンプリングに基づく2つの重要な手法が発展している。

### アンサンブルカルマンフィルター（EnKF）

アンサンブルカルマンフィルター（Ensemble Kalman Filter, EnKF）はEvensen（1994）が海洋の準地衡流モデルを用いて示した手法で，$N$ 個のアンサンブルメンバー $\{\mathbf{x}_{k}^{(j)}\}_{j=1}^{N}$ によって確率分布を近似する。

予測：
$$\mathbf{x}_{k|k-1}^{(j)} = f(\mathbf{x}_{k-1|k-1}^{(j)},\, \mathbf{u}_{k}) + \boldsymbol{\epsilon}_{k}^{(j)}, \quad \boldsymbol{\epsilon}_{k}^{(j)} \sim \mathcal{N}(\mathbf{0},\, \mathbf{Q}_{k})$$

アンサンブルから共分散を経験的に推定：
$$\hat{\mathbf{x}}_{k|k-1} = \frac{1}{N}\sum_{j=1}^{N}\mathbf{x}_{k|k-1}^{(j)}, \quad \mathbf{P}_{k|k-1} \approx \frac{1}{N-1}\sum_{j=1}^{N}(\mathbf{x}_{k|k-1}^{(j)} - \hat{\mathbf{x}}_{k|k-1})(\mathbf{x}_{k|k-1}^{(j)} - \hat{\mathbf{x}}_{k|k-1})^{\top}$$

確率的な EnKF では各メンバーに独立な観測雑音を加え、$\mathbf{z}_{k}^{(j)}=\mathbf{z}_k+\boldsymbol{\eta}_{k}^{(j)}$、$\boldsymbol{\eta}_{k}^{(j)}\sim\mathcal{N}(\mathbf{0},\mathbf{R}_k)$ とする。状態と予測観測の標本交差共分散を $\mathbf{C}_{xz}$、予測観測の標本共分散を $\mathbf{C}_{zz}$ とすると、$\mathbf{K}_k=\mathbf{C}_{xz}(\mathbf{C}_{zz}+\mathbf{R}_k)^{-1}$ を用いて更新する。

$$\mathbf{x}_{k|k}^{(j)} = \mathbf{x}_{k|k-1}^{(j)} + \mathbf{K}_{k}\,(\mathbf{z}_{k}^{(j)} - h(\mathbf{x}_{k|k-1}^{(j)}))$$

状態の偏差を並べた行列を使えば、$n\times n$ の共分散行列全体を保存せずに更新できる。ただし、標本共分散の階数は高くても $N-1$ である。少数のメンバーから生じる見かけの相関を抑えるため、遠く離れた地点間の共分散を小さくする局所化などを用いる。

### 粒子フィルター（PF）

粒子フィルター（PF）は、逐次モンテカルロ法を用いて状態の条件付き分布を推定する。複数のピークを持つ分布も表現できる。

重み付きサンプル（粒子） $\{(\mathbf{x}_{k}^{(i)},\, w_{k}^{(i)})\}_{i=1}^{N}$ によって事後分布を近似する：

$$p(\mathbf{x}_{k} \mid \mathbf{Z}_{k}) \approx \sum_{i=1}^{N} w_{k}^{(i)}\, \delta(\mathbf{x}_{k} - \mathbf{x}_{k}^{(i)})$$

状態遷移分布から次の粒子を生成するブートストラップ粒子フィルターでは、$w_k^{(i)}\propto w_{k-1}^{(i)}p(\mathbf{z}_k\mid\mathbf{x}_k^{(i)})$ と更新し、総和が1になるように規格化する。直前にリサンプリングして重みを $1/N$ にそろえた場合には、尤度だけに比例する。

少数の粒子に重みが集中すると推定が不安定になる。例えば有効サンプルサイズ $N_{\mathrm{eff}}=1/\sum_i(w_k^{(i)})^2$ を監視し、小さくなったときにリサンプリングする。必要な粒子数は状態次元のほか、観測の精度や提案分布にも依存する。

### 手法比較

| 特性 | 線形KF | EKF | UKF | EnKF | 粒子フィルター |
|------|--------|-----|-----|------|--------------|
| 推定の仕組み | 線形予測と更新 | 局所線形化 | シグマ点 | 標本共分散による更新 | 重み付き粒子 |
| 特徴 | 線形ガウス系で厳密 | 微分を利用 | 微分が不要 | 大規模な状態を扱える | 多峰性を表現できる |
| 注意点 | モデルの妥当性 | 線形化誤差 | 関数の評価回数 | 標本誤差 | 重みの集中 |
| 主な用途 | 制御・航法 | 自動運転・航法 | SOC推定・ロボット | 気象・海洋 | 追跡・SLAM |

---

## 8. 平滑化とノイズパラメータ推定

### Rauch-Tung-Striebel（RTS）平滑化

カルマンフィルターは因果的（causal）な推定器であり，時刻 $k$ の推定には時刻 $k$ までの観測しか用いない。バッチ処理が許される場合は，全観測 $\mathbf{Z}_{N} = \{\mathbf{z}_{1}, \ldots, \mathbf{z}_{N}\}$ を用いた事後平滑化（smoothing）によって，全時刻の推定精度を事後的に向上できる。

線形ガウス系で、まず前向きに予測値と更新値、各誤差共分散を記録する。最終時刻 $N$ の更新値を出発点とし、$k=N-1$ から $0$ までさかのぼる。以下では予測誤差共分散を可逆とする。

後退ゲイン：
$$\mathbf{G}_{k} = \mathbf{P}_{k|k}\,\mathbf{F}_{k+1}^{\top}\,\mathbf{P}_{k+1|k}^{-1}$$

平滑化推定値：
$$\hat{\mathbf{x}}_{k|N} = \hat{\mathbf{x}}_{k|k} + \mathbf{G}_{k}\,(\hat{\mathbf{x}}_{k+1|N} - \hat{\mathbf{x}}_{k+1|k})$$

平滑化共分散：
$$\mathbf{P}_{k|N} = \mathbf{P}_{k|k} + \mathbf{G}_{k}\,(\mathbf{P}_{k+1|N} - \mathbf{P}_{k+1|k})\,\mathbf{G}_{k}^{\top}$$

このモデルでは $\mathbf{P}_{k|N}\preceq\mathbf{P}_{k|k}$ が成り立つ。後の観測を利用すると、平均二乗誤差は増えない。ただし、個々の測定で必ず真値に近づくとは限らない。

### ノイズパラメータの推定

例えば一次元の直接観測では、$\mathbf{Q}$ を大きく見積もると予測の不確かさが増え、新しい観測に重みが移る。逆に $\mathbf{R}$ を大きく見積もると、同じ予測分散に対するゲインは小さくなる。

これらのパラメータを観測データから推定する代表的な手法として，EMアルゴリズム（Expectation-Maximization）がある。観測の対数周辺尤度は，イノベーション系列を用いて：

$$\log p(\mathbf{Z}_{N};\, \theta) = -\frac{1}{2}\sum_{k=1}^{N}\left[\log |\mathbf{S}_{k}| + \tilde{\mathbf{y}}_{k}^{\top}\,\mathbf{S}_{k}^{-1}\,\tilde{\mathbf{y}}_{k} + m\log(2\pi)\right]$$

と表せる。$\theta$ は推定するパラメータの集合である。EM 法の E ステップでは、平滑化で各時刻の平均と共分散に加え、隣接時刻間の交差共分散も求める。M ステップでは、状態と観測の完全データ対数尤度の条件付き期待値を最大化する。初期値によって異なる解に収束することがある。

モデルが正しければ、線形ガウス系のイノベーションは時間的に無相関で、平均はゼロ、共分散は $\mathbf{S}_k$ となる。正規化イノベーション二乗 $\tilde{\mathbf{y}}_k^\top\mathbf{S}_k^{-1}\tilde{\mathbf{y}}_k$ は自由度 $m$ のカイ二乗分布に従う。これらはモデルの診断に使えるが、白色性だけで $\mathbf{Q}$ と $\mathbf{R}$ の両方が正しく設定されたとは判断できない。

---

## 9. 機械学習との融合

モデルの一部しか分からない場合、状態遷移や観測に関する既知の関係を残し、ゲインや雑音の統計量をデータから学習する方法が研究されている。

### KalmanNet

Revach ら（2022）の KalmanNet は、状態の予測と観測による補正という構造を保ち、カルマンゲインに相当する行列を再帰型ニューラルネットワーク（RNN）で推定する。学習したゲインの最適性は訓練条件やモデル誤差に依存する。

### Recursive KalmanNet（2025年）

Mortada ら（2025）は Recursive KalmanNet で、推定誤差の共分散も再帰的に計算する方法を提案した。線形観測モデルにおける Joseph 形式の更新は次のように書ける。

$$\hat{\mathbf{P}}_{k|k} = (\mathbf{I} - \hat{\mathbf{K}}_{k}\,\mathbf{H})\ \hat{\mathbf{P}}_{k|k-1}\ (\mathbf{I} - \hat{\mathbf{K}}_{k}\,\mathbf{H})^{\top} + \hat{\mathbf{K}}_{k}\,\mathbf{R}\,\hat{\mathbf{K}}_{k}^{\top}$$

学習にはガウス分布の負の対数尤度を用いる。著者らは、非ガウスの白色観測雑音を用いた実験で、比較対象の推定器に対する性能改善を報告している。

### GAN-UKF 融合（2025年）

Tobaly ら（2025）は、生成敵対ネットワーク（GAN）で UKF の直近の推定状況に応じて、雑音共分散 $\mathbf{Q},\mathbf{R}$ やシグマ点のパラメータ $\alpha,\kappa,\beta$ を調整する方法を提案した。

### 連合学習との融合（FedKalmanNet）

FedKalmanNet では、複数の端末が各自の観測データを使って学習し、モデルの更新情報を集約する。生データの集中管理を避けられるが、更新情報からの漏えいに対する保護は別途評価する必要がある。

これらの方法を比較するには、学習に使わなかった条件で、推定値の誤差と、予測した不確かさが実際の誤差に見合うかを調べる。

---

## 10. 主要応用分野

### 航法・測位（GNSS/INS 融合）

衛星測位（GNSS）と慣性航法（INS）を組み合わせると、加速度計やジャイロの出力から予測した位置・速度を衛星測位の観測で補正できる。EKF ではセンサーのバイアスも状態に含めて推定する。衛星信号が途絶しても慣性航法で予測を続けられるが、時間とともに誤差が蓄積する。

### 自動運転・ロボティクス

自動運転車では，LiDAR・カメラ・ミリ波レーダーなど異種センサーからの観測を時刻同期しながら融合するためにUKFや EKFが活用される。SLAM（Simultaneous Localization and Mapping）においては，ロボットの自己位置とランドマーク地図を同時推定する拡張問題が定式化され，EKF-SLAMやGraph-SLAMなどの手法が発展した。関節空間の角度推定（工業ロボット）や，ドローンの姿勢・位置制御にも広く使われている。

### 気象・海洋データ同化

気象・海洋の数値モデルでは、風速や水温など多数の格子点上の状態を扱う。EnKF では、初期条件などを変えた複数の予測から得た標本共分散を用いて、観測地点の情報を周囲の格子点や別の物理量の推定にも反映する。

### バッテリー管理（SOC推定）

リチウムイオン電池の残量（State of Charge, SOC）推定は，電気自動車（EV）のバッテリー管理システム（BMS）において安全運用上の最重要課題である。電池の等価回路モデル（RC回路など）や電気化学モデルを状態空間モデルとして定式化し，端子電圧・電流の観測からSOCをEKFまたはUKFで逐次推定する。電池は充放電履歴・温度・経年劣化によって非線形かつ非定常な特性を示すため，適応型EKFや，ヒステリシス現象を考慮した拡張手法（2025年に系統的なEKFチューニング手法が提案）が研究されている。

### 経済・金融時系列

マクロ経済の状態変数（潜在GDP・自然利子率・インフレ期待など）を推定する状態空間モデルにカルマンフィルターが用いられる。時変パラメータの推定（例：時変β値の推定）や，構造変化を含む経済モデルへの適用では，EM法によるパラメータ学習と組み合わせた実装が標準的である。株価・為替レートの確率ボラティリティモデル（Stochastic Volatility Model）の推定にも粒子フィルターやEKFが用いられる。

### 信号処理・神経科学

脳波（EEG）・脳磁図（MEG）の解析では，神経電流源の空間分布を状態変数として定式化し，カルマンフィルターまたはRTSスムーザーによって時空間分布を逐次推定するDynamic Source Localizationが研究されている。音声通信のエコーキャンセラーや，レーダー・ソナーにおける多目標追跡（Multi-Target Tracking, MTT）でも，カルマンフィルターがデータアソシエーション（どの観測点がどの目標に対応するかの推定）と組み合わせて用いられる。

---

## まとめと展望

カルマンフィルターは、予測と観測の不確かさから補正の大きさを決める。線形ガウス系では条件付き平均と共分散を厳密に計算できる。非線形系では、関数の局所的な傾き、シグマ点、標本のどれを使って分布の変化を近似するかで、必要な計算と生じる誤差が異なる。

実測データでは、まずイノベーションの偏りや時間相関を調べる。学習でゲインを調整する場合にも、観測条件が変わったときに推定誤差の大きさを適切に予測できるかが重要な検証課題となる。

---

## その他参考文献

- Julier, S. J. & Uhlmann, J. K., "New extension of the Kalman filter to nonlinear systems," Proc. SPIE 3068 (1997)
- Evensen, G., "Sequential data assimilation with a nonlinear quasi-geostrophic model using Monte Carlo methods to forecast error statistics," J. Geophys. Res. 99(C5), 10143–10162 (1994)
- Rauch, H. E., Tung, F. & Striebel, C. T., "Maximum likelihood estimates of linear dynamic systems," AIAA J. 3(8), 1445–1450 (1965)
- Revach, G. et al., [KalmanNet: Neural Network Aided Kalman Filtering for Partially Known Dynamics](https://doi.org/10.1109/TSP.2022.3158588), IEEE Trans. Signal Process. 70, 1532–1547 (2022).
- Mortada, H. et al., [Recursive KalmanNet: Deep Learning-Augmented Kalman Filtering for State Estimation with Consistent Uncertainty Quantification](https://arxiv.org/abs/2506.11639) (2025).
- Tobaly, L., Yaniv, E. & Zalevsky, Z., [Integrating GAN-based machine learning with nonlinear Kalman filtering for enhanced state estimation](https://www.nature.com/articles/s41598-025-26339-9), Scientific Reports 15, 42361 (2025).
- [Federated Data-Driven Kalman Filtering for State Estimation](https://arxiv.org/abs/2411.05847) (2024).
- Särkkä, S. & Svensson, L., [Bayesian Filtering and Smoothing](https://users.aalto.fi/~ssarkka/pub/bfs_book_2023_online.pdf), 2nd ed. (2023).
- Stanford University, [Kalman filter](https://lall.stanford.edu/engr207b/lectures/kalman_filter_2011_02_22_01.pdf).
