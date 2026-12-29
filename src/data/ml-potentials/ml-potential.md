# 機械学習ポテンシャルの数理と構築

機械学習ポテンシャルは原子の種類と配置からエネルギーや力を予測する。対称性を満たす記述子、学習時の損失関数、訓練データの分布を結びつけ、対象に適したモデルの選択条件を示す。

## 参考ドキュメント

- T. W. Ko & S. P. Ong, “Recent advances and outstanding challenges for machine learning interatomic potentials”, *Nat. Comput. Sci.* (2023).
- J. Behler, “Four Generations of High-Dimensional Neural Network Potentials”, *Chem. Rev.* (2021).
- R. Jacobs et al., “A practical guide to machine learning interatomic potentials” (2025, review).

## 古典力場と第一原理計算

### 古典力場の限界と第一原理計算のコスト

分子動力学では各時間ステップで力を計算する。Lennard–Jones 型の二体ポテンシャルは計算が軽い一方，同じ原子間距離でも周囲の配位によって結合が変わる状況を表すには，多体項などが必要になる。

Kohn–Sham 密度汎関数理論（DFT）では電子密度を自己無撞着に求める。密行列の対角化を用いる標準的な実装では，系の規模 $N$ に対して $O(N^3)$ の計算を要する部分がある。実際の所要時間は基底関数，電子状態，解法や計算機に左右される。

この「DFTの精度と古典力場の速度」を両立させる手法として，機械学習ポテンシャルが登場した。

### 機械学習ポテンシャルの歴史

初期のニューラルネットワークによるポテンシャル面の近似では，入力の次元が対象分子の原子数に依存する場合があった。Behler と Parrinello は2007年に，原子ごとの局所環境を入力とし，出力を足し合わせる方法を示した。同じ元素の原子で重みを共有すれば，学習時と原子数が異なる系にも同じ関数を適用できる。

2010年の[ガウス近似ポテンシャル（GAP）](https://doi.org/10.1103/PhysRevLett.104.136403)はバイスペクトル記述子とガウス過程を組み合わせた。現在 GAP で広く使われる [SOAP](https://doi.org/10.1103/PhysRevB.87.184115) は2013年に報告された。

## ポテンシャルエネルギー面 {#energy}

### Born–Oppenheimer 近似

原子核と電子の相互作用を記述するシュレーディンガー方程式は，核座標 $\mathbf{R} = \{\mathbf{R}_I\}$（$I = 1, \ldots, N_{\text{nuc}}$）と電子座標 $\mathbf{r} = \{\mathbf{r}_i\}$（$i = 1, \ldots, N_e$）を含む：

$$\hat{H}\Psi(\mathbf{r}, \mathbf{R}) = E\Psi(\mathbf{r}, \mathbf{R})$$

Born–Oppenheimer 近似では核の配置を固定して電子状態を求める。ここでは一つの断熱的な基底状態の上で核が動き，別の電子状態への遷移を無視できる場合を考える。核の運動エネルギーを除いたポテンシャルエネルギーは

$$V(\mathbf R)=E_{\mathrm{elec}}(\mathbf R)+E_{\mathrm{nuc-nuc}}(\mathbf R)$$

として記述できる。$E_{\text{elec}}(\mathbf{R})$ は固定した核配置での電子エネルギー（DFTで計算），$E_{\text{nuc-nuc}}(\mathbf{R}) = \sum_{I < J} Z_I Z_J e^2 / |\mathbf{R}_I - \mathbf{R}_J|$ はクーロン定数を1とする単位系での核間クーロン反発である。

ポテンシャルエネルギー面（PES）は $N$ 個の原子の $3N$ 個の位置座標に対する関数である。原子 $I$ に働く力は次式で与えられる。

$$\mathbf{F}_I = -\frac{\partial V}{\partial \mathbf{R}_I}$$

であり，分子動力学法では $M_I \ddot{\mathbf{R}}_I = \mathbf{F}_I$（ニュートンの運動方程式）を積分することで原子の軌跡を計算する。

### 機械学習ポテンシャルの目標

機械学習ポテンシャルの目標は，DFT計算によって得られた有限個の「参照配置」（reference configurations）に対するエネルギー $\{E^{\text{DFT}}_s\}$，力 $\{\mathbf{F}^{\text{DFT}}_{I,s}\}$，応力テンソル $\{\sigma^{\text{DFT}}_s\}$ を学習データとして，未知の配置に対しても精度よくこれらの量を予測できる関数 $V_{\text{ML}}(\mathbf{R})$ を学習することである。

$$V_{\text{ML}}(\mathbf{R}) \approx V^{\text{DFT}}(\mathbf{R})$$

未学習の配置にも，訓練データが覆う範囲内の内挿と，その範囲を外れる外挿がある。平衡付近の配置を無作為に分割して得た小さな誤差から，高温の液体や欠陥構造での精度を推定できない。

## 局所エネルギーと対称性

### エネルギーの原子分解

Behler–Parrinelloモデルの根本的なアイデアは，系全体のポテンシャルエネルギーを各原子 $i$ の局所エネルギー $\varepsilon_i$ の和として表現することである：

$$E = \sum_{i=1}^{N} \varepsilon_i(\mathcal{N}_i)$$

$\mathcal N_i$ は中心原子と近傍の原子種・相対配置を表す。単層の局所モデルでは，カットオフ $r_c$ より遠い原子の影響を切り捨てる。多層のメッセージパッシングでは近傍を経由し，より遠方の情報が伝わる。

局所エネルギーの分解は一般に一意ではない。全エネルギーと力の学習に成功しても，個々の $\varepsilon_i$ が観測量として決まるわけではない。イオン結晶の静電相互作用や分散力のように長距離の寄与が大きい系では，明示的な長距離項を組み合わせる方法もある。

### 対称性の要請

外場のない孤立系のスカラーエネルギーを考える。周期系では原子とともに格子ベクトルも変換する。

並進不変性：全原子を同じベクトル $\mathbf{t}$ だけ移動させても $V$ は変わらない。$V(\{\mathbf{R}_I + \mathbf{t}\}) = V(\{\mathbf{R}_I\})$。

回転不変性：全原子を同じ回転行列 $\mathbf{O} \in SO(3)$ で回転させても $V$ は変わらない。$V(\{\mathbf{O}\mathbf{R}_I\}) = V(\{\mathbf{R}_I\})$。

反転不変性：$V(\{-\mathbf{R}_I\}) = V(\{\mathbf{R}_I\})$（$O(3)$ の不変性から従う）。

原子種の置換不変性：同種の原子の番号付けを入れ替えても $V$ は変わらない。$V(\ldots, \mathbf{R}_i, \ldots, \mathbf{R}_j, \ldots) = V(\ldots, \mathbf{R}_j, \ldots, \mathbf{R}_i, \ldots)$（$i, j$ が同種元素の場合）。

原子間距離 $r_{ij} = |\mathbf{R}_i - \mathbf{R}_j|$ や角度 $\theta_{ijk}$ は並進・回転不変だが，原子の番号付けの変更に対する置換不変性は，局所エネルギー分解のもとで各原子を独立に扱い，近傍原子の足し合わせをとることで自動的に保証される。

力（ベクトル量）は $O(3)$ 変換に対して等変（equivariant）である必要がある：$\mathbf{F}'_I = \mathbf{O}\mathbf{F}_I$（スカラーのエネルギーから $\mathbf{F}_I = -\nabla_{\mathbf{R}_I} V$ として自動的に得られる）。

## 対称関数とニューラルネットワーク

Behler–Parrinelloモデルでは，各原子 $i$ の局所環境を「原子中心対称関数（Atom-Centered Symmetry Functions, ACSF）」と呼ばれる記述子ベクトル $\mathbf{G}_i \in \mathbb{R}^M$ に変換する。記述子は並進・回転・同種原子の置換に対して不変に設計されており，これをニューラルネットワークの入力として局所エネルギー $\varepsilon_i = f_{\text{NN}}(\mathbf{G}_i)$ を予測する。

### カットオフ関数

局所性を滑らかに実現するため，カットオフ半径 $r_c$ に向かってなめらかに0に減衰するカットオフ関数を導入する：

$$f_c(r) = \begin{cases} \dfrac{1}{2}\left[\cos\!\left(\dfrac{\pi r}{r_c}\right) + 1\right] & r \leq r_c \\ 0 & r > r_c \end{cases}$$

これにより，カットオフ半径での不連続性がなく，力の計算（エネルギーの微分）も連続になる。

### 2体（動径）対称関数

動径対称関数は中心原子 $i$ と近傍原子 $j$ との距離 $r_{ij}$ の情報を符号化する：

$$G_i^{(2)} = \sum_{j \neq i} e^{-\eta (r_{ij} - r_s)^2} f_c(r_{ij})$$

$\eta > 0$ はガウス関数の幅（小さいほど広距離まで鋭敏），$r_s \geq 0$ は中心距離である。$\eta$ と $r_s$ の組み合わせを複数用意することで，異なるスケールの距離情報を重ね合わせる。例えば $\eta$ を小さくして $r_s = 0$ とした関数は長距離の配位数を反映し，$\eta$ を大きくして $r_s$ を特定の距離に合わせた関数は特定距離のピーク（最近接・次近接など）を選択的に検出する。

### 3体（角度）対称関数

角度対称関数は中心原子 $i$ を頂点とした 3 体（$i$-$j$-$k$）の情報，すなわち距離 $r_{ij}$，$r_{ik}$，$r_{jk}$ と角度 $\theta_{ijk}$（$j$-$i$-$k$ の角）を符号化する：

$$G_i^{(4)} = 2^{1-\zeta} \sum_{j,k\ne i,\ j\ne k} (1 + \lambda\cos\theta_{ijk})^{\zeta}\, e^{-\eta(r_{ij}^2 + r_{ik}^2 + r_{jk}^2)}\, f_c(r_{ij})\,f_c(r_{ik})\,f_c(r_{jk})$$

ここでは Behler の $G^{(4)}$ の形式を使い，異なる近傍原子の順序付き対を足した。$\theta_{ijk}$ の頂点は $i$ と定義する。$\lambda=+1$ では角度がゼロに近い配置，$\lambda=-1$ では $\pi$ に近い配置を強く重み付けする。$\zeta$ は角度の選択性，$\eta$ は距離の減衰を調整する。

多成分系では隣接原子の元素種を区別する。二元素系で中心元素を固定すると，動径関数は隣接元素 A，B を区別し，角度関数は隣接対 AA，AB，BB を区別する。

### ニューラルネットワークへの接続

各元素種 $Z$ に対して独立なフィードフォワードニューラルネットワーク $f_{\text{NN}}^{(Z)}$ を訓練する。原子 $i$（元素種 $Z_i$）の局所エネルギーは：

$$\varepsilon_i = f_{\text{NN}}^{(Z_i)}(\mathbf{G}_i;\, \mathbf{W}^{(Z_i)})$$

ここで $\mathbf{W}^{(Z_i)}$ は元素種 $Z_i$ のニューラルネットワークの重みパラメータである。ネットワークは一般に2〜4層の全結合層（各層20〜500ユニット程度），活性化関数として $\tanh$ または softplus $\ln(1+e^x)$ を用いる。出力層（ユニット数1，活性化なし）がスカラーの局所エネルギーを出力する。

力は自動微分（backpropagation）を用いて：

$$\mathbf{F}_I = -\frac{\partial E}{\partial \mathbf{R}_I} = -\sum_i \frac{\partial \varepsilon_i}{\partial \mathbf{G}_i} \cdot \frac{\partial \mathbf{G}_i}{\partial \mathbf{R}_I}$$

と解析的に計算できる。

## SOAPとガウス近似ポテンシャル

### SOAP 記述子の構成

Smooth Overlap of Atomic Positions（SOAP）はBartók, Kondor, Csányi（2013年）が提案した記述子であり，原子環境を原子密度のスペクトル的特徴量として表現する。

原子 $i$ の周辺の原子密度場を，近傍原子 $j$（$Z_j$ 種）のガウス分布の和として構成する：

$$\rho_i^{Z}(\mathbf{r}) = \sum_{j:\, Z_j=Z,\, r_{ij}<r_c} e^{-\alpha|\mathbf{r} - \mathbf{r}_{ij}|^2} f_c(r_{ij})$$

この密度場を動径基底 $g_n(r)$ とスフェリカルハーモニクス $Y_l^m(\hat{\mathbf{r}})$ で展開する：

$$\rho_i^{Z}(\mathbf{r}) = \sum_{n,l,m} c^{Z}_{nlm}\, g_n(r)\, Y_l^m(\hat{\mathbf{r}})$$

同じ角運動量に属する展開係数どうしの内積を取り，回転不変なパワースペクトルをつくる。規格化の一例を以下に示す。

$$p^{(Z_1,Z_2)}_{nn'l} = \pi\sqrt{\frac{8}{2l+1}} \sum_{m=-l}^{l} (c^{Z_1}_{nlm})^{*} c^{Z_2}_{n'lm}$$

$n, n'$ は動径基底のインデックス（$n_{\max}$ 個），$l$ は角運動量量子数（$0 \leq l \leq l_{\max}$），$m$ は磁気量子数（$-l \leq m \leq l$）である。記述子の次元数は $O(n_{\max}^2 \cdot l_{\max} \cdot N_Z^2)$ であり，$n_{\max} = 9$，$l_{\max} = 9$，$N_Z = 1$ では $9^2 \times 10 / 2 = 405$ 次元となる。

パワースペクトルは回転と反転に不変である。したがって鏡像関係にある環境を区別できない。記述子を選ぶときは，不変性に加えてどの情報が失われるかも考える必要がある。

### ガウス近似ポテンシャル（GAP）の数理

GAPは，局所エネルギーをガウス過程回帰（GPR）で推定する：

$$\varepsilon(\mathbf{G}_i) \sim \mathcal{GP}(0,\, k(\mathbf{G}_i, \mathbf{G}_{i'}))$$

カーネル関数 $k$ として，SOAP記述子から構成した「SOAPカーネル」が用いられる：

$$k(\mathbf{G}_i, \mathbf{G}_{i'}) = \left(\frac{\mathbf{G}_i \cdot \mathbf{G}_{i'}}{\|\mathbf{G}_i\|\|\mathbf{G}_{i'}\|}\right)^{\zeta}$$

$\zeta$ は正整数の指数である。規格化した内積を累乗すると類似度の重みが変わる。指数をそのまま相互作用の体数と読み替えることはできない。

訓練データ $\{(s, E_s^{\text{DFT}}, \{\mathbf{F}_{Is}^{\text{DFT}}\})\}$（$s$ は参照配置のインデックス）に対して，GPRの予測平均が推定局所エネルギーを与える。疎なGPR（Sparse GPR，代表点 $\mathbf{u}_k$（$k=1,\ldots,M_{\text{sparse}}$）を選ぶ変分近似）を用いれば，$N_{\text{train}}^3$ の計算コストを $O(N_{\text{train}} M_{\text{sparse}}^2)$ に削減する：

$$\varepsilon(\mathbf{G}) \approx \sum_{k=1}^{M_{\text{sparse}}} \alpha_k\, k(\mathbf{G}, \mathbf{u}_k)$$

$$\boldsymbol{\alpha} = (\mathbf{K}_{MM} + \mathbf{K}_{MN}\boldsymbol{\Lambda}^{-1}\mathbf{K}_{NM})^{-1}\mathbf{K}_{MN}\boldsymbol{\Lambda}^{-1}\mathbf{y}$$

$\mathbf{K}_{MM}$ は代表点間のカーネル行列，$\mathbf{K}_{MN}$ は代表点と訓練データ間のカーネル行列，$\boldsymbol{\Lambda}$ はノイズ共分散行列，$\mathbf{y}$ は観測値ベクトル（エネルギー・力の組み合わせ）である。GPRの利点として，予測値だけでなく予測の不確かさ（事後分散）が解析的に得られる点があり，これはデータの疎な領域を検出する指標となる。

## 深層学習と等変性

### DeePMD の局所環境

[初期の Deep Potential](https://doi.org/10.1103/PhysRevLett.120.143001) は近傍原子をもとに局所座標軸を選んだ。近傍の並び順や軸の選択が不連続に変わると，予測する力にも不連続が生じうる。後の [Deep Potential Smooth Edition](https://arxiv.org/abs/1805.09003) では，なめらかな距離関数と学習可能な埋め込みを組み合わせる。

例えば中心原子から見た近傍の単位方向ベクトルを $\hat{\mathbf r}_{ij}$，カットオフ付近で減衰する関数を $s$ とする。環境行列の各行を $s(r_{ij})(1,\hat{\mathbf r}_{ij}^{\,T})$ とすれば，行どうしの内積には $1+\cos\theta_{ijk}$ が現れる。これに距離依存の重みを付けて近傍について縮約すると，系全体の回転や同種原子の並べ替えに依存しない特徴量を構成できる。

### NequIP：E(3)-等変グラフニューラルネットワーク

NequIP（Batzner et al. 2022，Nature Communications）は，SO(3) またはより一般の O(3) 群に関して厳密に等変な（equivariant）グラフニューラルネットワークを原子間ポテンシャルに適用した先駆的研究である。

等変性の意味：スカラー量（エネルギー，局所エネルギー）は O(3) 変換に対して不変（invariant），ベクトル量（力）は O(3) 変換に対して等変（equivariant：入力の回転に対して出力も同じ回転を受ける）でなければならない。NequIPは，隠れ状態としてスカラー（$l=0$），ベクトル（$l=1$），テンソル（$l=2$）など複数の角運動量を持つ不可約表現（irreducible representations, irreps）の直和を用いれば，この等変性を構造的に保証する。

NequIP では，近傍原子 $j$ の特徴 $\mathbf h_j$ と，結合方向を表す球面調和関数 $Y_\ell$ のテンソル積を使う。結合できる角運動量チャンネルを選び，動径関数 $R$ で重み付けする。メッセージの一成分を模式的に書くと，

$$\mathbf m_{i,L}=\sum_{j\in\mathcal N_i}\sum_{l,\ell} R_{l\ell L}(r_{ij})[\mathbf h_{j,l}\otimes Y_\ell(\hat{\mathbf r}_{ij})]_L$$

となる。角括弧は Clebsch–Gordan 係数による角運動量 $L$ への射影を表す。反転に対する偶奇性も追跡する。ベクトルやテンソルの向きを中間層に保ち，最後に回転・反転に不変なスカラーの原子エネルギーを読み出す。

### MACE：高次等変メッセージパッシング

MACE（Batatia et al. 2022，NeurIPS 2022）は NequIP の等変メッセージパッシングを多体（many-body）相互作用の記述に拡張したモデルであり，ACE（Atomic Cluster Expansion，後述）の理論的枠組みをメッセージパッシングに組み込んでいる。

MACE では，近傍から集約した特徴を $\nu$ 個掛け合わせ，既約表現に射影する。次式は縮約の考え方を表したものである。

$$\mathbf{A}^{(l_1 \ldots l_\nu)} = \bigotimes_{t=1}^{\nu} \mathbf{m}^{(l_t)} \quad \xrightarrow{\text{CG}} \quad \mathbf{B}^{(L)}$$

$\nu$ は相関次数である。最初の層で各特徴が一つの近傍原子と中心原子に依存するなら，積には最大 $\nu+1$ 個の原子が関わる。例えば $\nu=3$ で中心を含めて最大4体となる。近傍の添字が重なる項には低い体数の寄与もある。

## 線形モデルと基底展開

ニューラルネットワーク手法と並んで，数学的に透明な線形展開や多項式展開に基づく機械学習ポテンシャルの流派がある。

### SNAP：スペクトル近傍解析ポテンシャル

[SNAP](https://docs.lammps.org/pair_snap.html) では動径座標を含めて近傍密度を三次元球面上に写し，四次元超球面調和関数の展開係数からバイスペクトルをつくる。線形版の局所エネルギーは次式になる。

$$\varepsilon_i = \beta_0 + \sum_k \beta_k B^k_i$$

$B_i^k$ はバイスペクトル成分，$\beta_k$ は回帰係数である。基底を固定すれば線形最小二乗法を使える。訓練データの偏りや基底の相関によっては線形モデルでも外挿が不安定になる。

### MTP：モーメントテンソルポテンシャル

[Shapeev の MTP](https://arxiv.org/abs/1512.06054) では，中心原子 $i$ から一つの近傍 $j$ への相対ベクトルを $\mathbf r_{ij}$ として，次のモーメントテンソルを構成する。

$$M_{\mu,\nu}(i)=\sum_{j\in\mathcal N_i} f_\mu(r_{ij},Z_i,Z_j)\,\mathbf r_{ij}^{\otimes\nu}$$

$\mu$ は動径関数の種類，$\nu$ はテンソルの階数である。$\nu=0$ ならスカラー和，$\nu=1$ ならベクトル和となる。例えば二つのベクトル和の内積を展開すると，別々の近傍に対する方向の相関が現れる。このように複数のモーメントを縮約して，回転不変な多体基底をつくる。

### ACE：原子クラスター展開

ACE（Atomic Cluster Expansion, Drautz 2019）は，局所エネルギーを多体相互作用の完全な基底関数系で展開する理論的に最も一般的な枠組みである：

$$\varepsilon_i = \sum_\mathbf{v} c_\mathbf{v} B_\mathbf{v}(\mathcal{N}_i)$$

相関次数 $\nu$ の基底は，近傍密度の展開係数を $\nu$ 個用いて構成できる。中心を含む最大体数は $\nu+1$ である。

$$B_\mathbf{v}^{(\nu)} = \sum_{m_1 \cdots m_\nu} C_{m_1 \cdots m_\nu}^{M=0} \prod_{t=1}^{\nu} A_{n_t l_t m_t}^{(i)}$$

ここで $A_{nlm}^{(i)} = \sum_{j \in \mathcal{N}_i} \phi_{nl}(r_{ij}) Y_l^m(\hat{\mathbf{r}}_{ij})$ は原子基底（atomic basis），$C_{m_1 \cdots m_\nu}^{M=0}$ はClebsch–Gordan 係数（$M = 0$ の角運動量保存条件），$c_\mathbf{v}$ は線形係数である。

実際の ACE では動径基底，角運動量，相関次数を有限で打ち切る。次数を増やす効果は，独立した構造での誤差と計算負荷の両方で評価する。

## 損失関数と学習 {#loss}

### 損失関数

機械学習ポテンシャルの訓練は，エネルギー・力・応力の予測誤差を最小化する最適化問題として定式化される：

$$\mathcal L=\frac{1}{S}\sum_{s=1}^{S}\left[w_E\left(\frac{\Delta E_s}{N_s}\right)^2+\frac{w_F}{3N_s}\sum_{I=1}^{N_s}\|\Delta\mathbf F_{Is}\|^2+\frac{w_\sigma}{6}\sum_{a=1}^{6}(\Delta\sigma_{sa})^2\right]$$

ここでは $S$ 個の構造を等しく重み付けした。$N_s$ は構造 $s$ の原子数，$\Delta$ は予測値と参照値の差である。全エネルギーは原子当たりに換算し，力は全原子の直交3成分，対称応力は独立な6成分で平均する。[DeePMD-kit の学習設定](https://docs.deepmodeling.com/projects/deepmd/en/latest/model/train-energy.html)のように，応力の代わりにビリアルを使う実装では，体積因子と符号規約を確認する。

各項の単位は異なる。例えば力を eV/Å から meV/Å に変えると，同じ残差の二乗の数値は100万倍になる。同じ重み付けを保つには $w_F$ を100万分の1にする必要がある。

### 訓練の実際

最適化手法として，Adam（Adaptive Moment Estimation）やSGD（Stochastic Gradient Descent），L-BFGS（準ニュートン法）が用いられる。ニューラルネットワーク系のMLIPではバッチ学習（Adam）が，線形モデルではバッチ最小二乗法が標準的である。

過学習を防ぐため，学習データと検証データ（validation set）を分離し，検証損失のモニタリングによる早期停止（early stopping）を行う。また，正則化（L2正則化 $\lambda\|\boldsymbol{\theta}\|^2$ の損失への加算）や，ドロップアウト（ニューラルネット系）も用いられる。

近接した MD フレームが訓練用と評価用に分かれると，精度を過大評価しやすい。軌跡や組成ごとに分けて検証し，最後に未使用のテスト集合でエネルギーと力の誤差を測る。弾性定数やフォノン分散など，目的とする物性も独立に評価する。

## 訓練データの生成と能動学習

### 参照データの構成

MLIPの品質は訓練データの多様性と代表性に大きく依存する。訓練データの不足・偏りは，モデルが適用外の領域（out-of-distribution）で大きな誤差を生じさせ，MD計算中に物理的に非現実的な配置を訪れてシミュレーションが発散する原因になる。

訓練データの収集方針として，平衡構造の静的DFT計算のみでなく，以下のような多様な構造を含めることが重要である。(1) 熱揺らぎを含む構造（AB initio MD（AIMD）軌跡から定期的にサンプリング），(2) 欠陥・表面・アモルファス・液体状態，(3) 相転移周辺の非平衡構造，(4) 遷移状態付近の構造（反応経路探索から），(5) 格子定数を±5〜10%変化させた変形構造（弾性定数学習に重要）。

### 能動学習（アクティブラーニング）

訓練データを効率的に収集する方法として，「モデルが最も情報を必要としている配置を選択的にサンプリングしてDFT計算を行う」能動学習が標準的になっている。

委員会モデル（committee model）アプローチでは，同じアーキテクチャで異なる初期値から訓練した複数（通常3〜5個）のMLIPをアンサンブルとして運用する。各委員モデルの予測エネルギー $\{E_s^{(k)}\}_{k=1}^{K}$ の標準偏差：

$$\sigma_\varepsilon = \sqrt{\frac{1}{K-1}\sum_{k=1}^{K}(E^{(k)} - \bar{E})^2}$$

が大きい配置を追加計算の候補にする。同じ偏りを持つモデルは一緒に誤ることもある。予測のばらつきは真の誤差の上限を保証しない。

### DP-GEN：並行学習フレームワーク

[DP-GEN](https://docs.deepmodeling.com/projects/dpgen/en/latest/run/param.html) は探索，参照計算，学習を反復する。力を用いる例では原子ごとの予測のばらつきの最大値を二つの閾値と比較し，中間域の配置から候補を選ぶ。上の全エネルギーの標準偏差とは異なる量である。

探索フェーズでは，現在のMLIPを用いてMD（または変分計算）を実行し，新しい配置をサンプリングする。この際，委員会モデルの不確かさ指標によって「情報量の高い配置」を選別する。ラベル付けフェーズでは，選別された配置に対してDFT計算を実行してエネルギー・力・応力を計算する。訓練フェーズでは，拡張されたデータセットでMLIPを再訓練する。このループを繰り返すことで，最小限のDFT計算コストで広いPES領域をカバーする訓練データセットを自動構築できる。

## 汎用モデルと対象物質

### 汎用基盤モデル（Universal MLIP）

[MACE-MP-0](https://arxiv.org/abs/2401.00096) は Materials Project の緩和軌跡に由来する約150万構造，89元素を含むデータで訓練されたモデルである。元素が収録されていても，その組み合わせや結晶相の精度は個別に調べる必要がある。

[CHGNet](https://doi.org/10.1038/s42256-023-00716-3) はエネルギー，力，応力に加えて原子ごとの磁気モーメントの大きさを学習に利用する。同一の組成・原子配置に対してスピン配列だけが異なる状態のエネルギー差を調べるには，磁気自由度を区別できるモデルや別途の電子状態計算が必要になる。

### 主要な応用

フォノン計算・熱物性：MLIP を用いたフォノン分散・フォノン密度状態・格子熱伝導率（Green–Kubo公式またはBTE法）の計算は，DFTの数倍〜数十倍のスーパーセルで収束した計算が可能であり，アモルファス・合金・ナノ構造の熱伝導を系統的に研究できる。

相転移・自由エネルギー計算：熱力学積分（thermodynamic integration），メタダイナミクス（metadynamics），拡張サンプリング法（Replica Exchange MD, PLUMED）とMLIPを組み合わせることで，第一原理計算では到達できないマイクロ秒スケールの相転移・多形転移を探索できる。

欠陥・拡散：点欠陥（空孔，格子間，不純物）の形成エネルギー・移動エネルギーを大規模超セル（数千〜数万原子）で計算できる。リチウムイオン伝導体のLiイオン拡散係数（Green–Kubo公式），水素の鋼材中拡散など，電池・水素材料の研究に直接応用される。

表面・界面・触媒：MLIP-MDにより，表面再構成・吸脱着ダイナミクス・触媒反応の遷移状態を長時間スケールで追跡できる。Nudged Elastic Band（NEB）法との組み合わせによる反応経路探索（北海道大学ICReDD等）では，MLIPによる粗いスクリーニング後にDFTで精密化するデルタラーニング戦略が用いられる。

大規模計算では原子数だけでなく，実行速度，時間刻み，並列通信，必要メモリを比較する。小さな系での積分誤差やエネルギードリフトを確認してから規模を拡大する。

### 現在の課題と今後の展望

長距離相互作用：局所性の仮定（カットオフ半径内のみ）が成立しないクーロン相互作用・分散力（van der Waals）・磁性交換相互作用を含む系への対応が課題である。長距離クーロン項を古典的なEwald法で別途加算するハイブリッドアプローチや，メッセージパッシングの多重スケール拡張（long-range equivariant GNN）が研究されている。

外挿域での不確かさ：訓練データに含まれない化学空間（新元素，極端な圧力・温度，強く変形した構造）への外挿は依然として課題であり，不確かさ定量化（uncertainty quantification）とオンライン能動学習との自動統合が重要な研究方向である。

電子励起状態・非断熱効果：BO近似が破れる光励起・電子移動・磁気スピン揺らぎのある系では，基底状態のPESのみを学習したMLIPは原理的に適用できない。機械学習と時間依存DFT（TD-DFT）・多状態MDの統合が新しいフロンティアである。

微細チューニングと転移学習：汎用MLIPを特定の系・精度要件にファインチューニングする方法論（少数ショット学習，LoRA型アダプタ，デルタ学習）の体系化が2025年以降の活発な研究課題となっている。

## 汎用モデルの選び方 {#universal}

対象元素を含むことと、調べたい化学状態の学習例が豊富なことは別の条件である。まず、対象を無機結晶、分子、触媒表面、吸着系などに分け、電荷・磁気状態、圧力、温度、欠陥や結合の切断を伴うかを記録する。長距離の静電相互作用や分散力をどのように扱うかも確認する。

| 比較項目 | Matlantis の PFP | FAIRChem の UMA |
|---|---|---|
| 適用範囲の確認 | [PFP v7.0.0 の対応元素](https://matlantis.com/ja/news/pfp-v7-release/)と計算条件を確認する | [UMA の学習対象](https://arxiv.org/abs/2506.23971)から計算対象に対応するタスクを選ぶ |
| 選択例 | 合金の組成や欠陥配置を変えて、緩和後の安定性を比較する | 無機結晶、分子、触媒表面ではそれぞれ OMat、OMol、OC20 の設定を確認する |
| 記録する条件 | モデルの版、計算モード、構造緩和の収束条件 | モデルの版、タスク、電荷やスピンの指定、構造緩和の収束条件 |

モデル選定では、同じ初期構造と参照計算を使う。結晶なら格子定数と体積、欠陥なら形成エネルギーの順位、表面なら面方位による安定性の差を比較する。弾性を調べる場合は正負の微小ひずみを与えて応力を照合する。最安定構造の一致だけで、障壁や高温の原子配置での精度まで保証することはできない。

## まとめと展望

対象元素だけでなく、構造、温度、圧力、電荷や磁気状態が訓練範囲に含まれるかを確認する。静的なエネルギーと力の試験に続き、[分子動力学による検証](/calc/mlmd)で軌道の安定性と物性値の精度を調べる。

## その他参考文献

- [日本金属学会誌「構造材料の原子モデリングのための機械学習ポテンシャル」](https://www.jstage.jst.go.jp/article/jinstmet/90/2/90_J202538/_html/-char/ja)
- [Behler & Parrinello, Generalized Neural-Network Representation of High-Dimensional Potential-Energy Surfaces（2007）](https://doi.org/10.1103/PhysRevLett.98.146401)
- [Batatia ほか，MACE の高次等変メッセージ（2022）](https://arxiv.org/abs/2206.07697)
- [ENEOS による Matlantis の利用事例](https://www.eneos.co.jp/english/newsrelease/2024/pdf/20240917_01.pdf)
- Behler, J., "Atom-centered symmetry functions for constructing high-dimensional neural network potentials," J. Chem. Phys. 134, 074106 (2011).
- Bartók, A. P., Kondor, R. & Csányi, G., "On representing chemical environments," Phys. Rev. B 87, 184115 (2013). [SOAP]
- Zhang, L. et al., "Deep Potential Molecular Dynamics: A Scalable Model with the Accuracy of Quantum Mechanics," Phys. Rev. Lett. 120, 143001 (2018). [DeePMD]
- Batzner, S. et al., "E(3)-equivariant graph neural networks for data-efficient and accurate interatomic potentials," Nat. Commun. 13, 2453 (2022). [NequIP]
- Drautz, R., "Atomic cluster expansion for accurate and transferable interatomic potentials," Phys. Rev. B 99, 014104 (2019). [ACE]
- Thompson, A. P. et al., "Spectral neighbor analysis method for automated generation of quantum-accurate interatomic potentials," J. Comput. Phys. 285, 316 (2015). [SNAP]
- Shapeev, A. V., "Moment Tensor Potentials: A Class of Systematically Improvable Interatomic Potentials," Multiscale Model. Simul. 14, 1153 (2016). [MTP]
- Zhang, Y. et al., "DP-GEN: A concurrent learning platform for the generation of reliable deep learning based potential energy models," Comput. Phys. Commun. 253, 107206 (2020). [DP-GEN]
- [Batatia ほか，汎用の原子モデル MACE-MP-0](https://arxiv.org/abs/2401.00096)
- Deng, B. et al., "CHGNet as a pretrained universal neural network potential for charge-informed atomistic modelling," Nat. Mach. Intell. 5, 1031 (2023). [CHGNet]
- [MACE GitHubリポジトリ:](https://github.com/ACEsuit/mace)
- [DeePMD-kit公式:](https://github.com/deepmodeling/deepmd-kit)
