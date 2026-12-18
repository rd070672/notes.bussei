# 磁気弾性効果（magnetoelasticity）の定式化

磁化の向きを変えると試料が伸び縮みする磁歪と、応力を加えると磁化がそろいやすい方向が変わる逆磁歪は、同じ自由エネルギーから導ける。長さを固定した試料と、一定の力で引く試料を例に、磁歪定数から応力、磁気異方性、磁化に作用する有効磁界を求める。

## 参考ドキュメント

- 井上順一郎・吉岡匠哉・土浦宏紀，[磁歪と磁気異方性：現象論と電子論](https://www.magnetics.jp/kouenkai/2016/doc/program/7pE-1.pdf)，第40回日本磁気学会学術講演概要集，7pE-1（2016）。結晶対称性と電子状態の両面から磁歪を考える。
- D. Fritsch and C. Ederer, [First-principles calculation of magnetoelastic coefficients and magnetostriction in the spinel ferrites CoFe₂O₄ and NiFe₂O₄](https://doi.org/10.1103/PhysRevB.86.014406), Physical Review B 86, 014406（2012）。式（2）～（7）に立方晶の係数と磁歪の定義がまとまっている。
- C. Mudivarthi ほか，[Anisotropy of constrained magnetostrictive materials](https://doi.org/10.1016/j.jmmm.2010.05.024), Journal of Magnetism and Magnetic Materials 322, 3028–3034（2010）。拘束の有無で磁気異方性が変わる理由を、外力の仕事を含めて導いている。

## 1. 磁化を90度回したときの長さを測る

長さ $L_{0}=10.0\ \mathrm{mm}$ の細い棒に、長手方向の伸びを測るひずみゲージを貼る。棒の両端は自由に動くものとし、磁界で磁化を長手方向にそろえた状態と、そこから90度回して幅方向にそろえた状態を比較する。磁界の方向に磁化が十分にそろったかどうかは、各方向の[磁化曲線](../exp/vsm)で確認しておく。

### 1.1 磁歪の基準長

温度を一定とし、磁化の大きさを変えずに向きだけを変える。以下の例では、局所的な磁化の向きが全方向に等しく分布した理想的な消磁状態の長さを $L_{0}$ とする。磁化方向に依存しない体積変化はこの基準長に含める。

等方的な材料が磁化に平行な方向に $\lambda_{\mathrm s}$ だけ伸びるとする。ここで $\lambda_{\mathrm s}$ は長さの変化率であり、正なら伸び、負なら縮みを表す。磁化に垂直な二方向のひずみを等しく $\varepsilon_{\perp}$ とすれば、体積が一次の精度で変わらない条件は

$$
\frac{\Delta V}{V_{0}}\simeq\lambda_{\mathrm s}+2\varepsilon_{\perp}=0
$$

である。したがって、垂直方向にはそれぞれ $-\lambda_{\mathrm s}/2$ のひずみが生じる。たとえば $\lambda_{\mathrm s}=+30\ \mathrm{ppm}$ なら、$1\ \mathrm{ppm}=10^{-6}$ なので、長手方向の変化は次のようになる。

| 磁化の向き | 長手方向のひずみ | 基準長からの変化 |
|---|---:|---:|
| 長手方向 | +30 ppm | +300 nm |
| 幅方向 | −15 ppm | −150 nm |
| 長手方向と逆向き | +30 ppm | +300 nm |

![自由な棒を長手方向、幅方向、長手方向の逆向きに磁化したときの変形。基準長に比べて順に300 nm伸び、150 nm縮み、300 nm伸びる。](../images/magnetostriction-rotation.svg)

図1　矢印は磁化、破線は変形前の輪郭を示す。形の違いは拡大して描いた。長さの測定軸は常に水平方向であり、磁化を180度反転しても最初と同じ長さに戻る。

### 1.2 なぜ測定値に3分の2を掛けるのか

磁化と測定軸のなす角を $\theta$ とする。測定軸の磁化方向への射影と垂直方向への射影を使うと、軸ひずみは

$$
\begin{aligned}
\varepsilon_{\mathrm L}(\theta)
&=\lambda_{\mathrm s}\cos^{2}\theta
-\frac{\lambda_{\mathrm s}}{2}\sin^{2}\theta\\
&=\frac{3}{2}\lambda_{\mathrm s}
\left(\cos^{2}\theta-\frac13\right).
\end{aligned}
$$

平行に飽和させたときの長さを $L_{\parallel}$、垂直に飽和させたときを $L_{\perp}$ とすると、両者の差は

$$
\begin{aligned}
\frac{L_{\parallel}-L_{\perp}}{L_{0}}&=\frac32\lambda_{\mathrm s},\\
\lambda_{\mathrm s}&=\frac23\frac{L_{\parallel}-L_{\perp}}{L_{0}}.
\end{aligned}
$$

図1の二方向の飽和状態で試料の長さを比べると、その差は $450\ \mathrm{nm}$、ひずみの差は $45\ \mathrm{ppm}$ である。この差に $2/3$ を掛けると飽和磁歪 $30\ \mathrm{ppm}$ を得る。磁歪を比較する際は、ひずみの基準が消磁状態か、別の方向に磁化を飽和させた状態かをそろえる。

実際には、残留磁化がゼロでも理想的な消磁状態とは限らない。長手方向を向いた磁区と逆向きの磁区が等量あれば、平均磁化はゼロだが、どちらの磁区も長手方向に伸びている。180度磁壁が移動して磁化が変わっても、長さはほとんど変わらない場合がある。磁化曲線と磁歪曲線の形が違う理由の一つである。

## 2. 磁化とひずみを独立変数にする

### 2.1 近似の範囲

局所磁化を $\mathbf M=M_{\mathrm s}\mathbf m$ とする。$M_{\mathrm s}$ は飽和磁化、$\mathbf m$ は長さ1のベクトルである。単磁区では磁化が一様だが、多磁区では $\mathbf m$ は位置によって変わる。試料全体で平均した磁化を $M_{\mathrm s}$ で割っても、一般には単位ベクトルにならない。

以下では一定温度、小変形、線形弾性を仮定し、磁化方向に依存する結合のうち、ひずみに一次、磁化に二次の項を残す。外部磁界を除く自由エネルギーが磁化を一斉に反転しても変わらなければ、磁化の奇数次の項は現れない。一方、キュリー温度付近で磁化の大きさが変わる場合や、磁気相転移に伴う体積変化を扱う場合には、この仮定を見直す必要がある。

### 2.2 せん断ひずみとせん断応力

位置 $\mathbf x$ での変位を $\mathbf u$ とし、微小ひずみを

$$
\varepsilon_{ij}=\frac12
\left(\frac{\partial u_{i}}{\partial x_{j}}+
\frac{\partial u_{j}}{\partial x_{i}}\right)
$$

と定義する。$i,j$ は直交座標の $x,y,z$ のいずれかである。垂直応力は引張を正、圧縮を負とする。工学せん断ひずみは $\gamma_{xy}=2\varepsilon_{xy}$ である。たとえば、変位が $u_{x}=s\,y$、$u_{y}=u_{z}=0$ なら $\gamma_{xy}=s$、$\varepsilon_{xy}=\varepsilon_{yx}=s/2$ となる。

単位体積当たりの微小な力学的仕事は、対称な応力テンソル $\boldsymbol\sigma$ を用いて

$$
\begin{aligned}
\delta w
&=\boldsymbol\sigma:\delta\boldsymbol\varepsilon
=\sum_{i,j}\sigma_{ij}\delta\varepsilon_{ij}\\
&=\sum_{i}\sigma_{ii}\delta\varepsilon_{ii}
+\sum_{i<j}\sigma_{ij}\delta\gamma_{ij}.
\end{aligned}
$$

コロンは対応する成分の積を全添字について足す操作である。$i<j$ は $xy,xz,yz$ の各組を1回ずつ数える。$xy$ と $yx$ は同じ値であり、全成分の和には両方が入る。したがって、ひずみを独立な6成分で表すとき、自由エネルギー密度 $f$ から物理的なせん断応力を求める式は

$$
\sigma_{xy}=\frac{\partial f}{\partial\gamma_{xy}}
=\frac12\frac{d}{ds}f(\varepsilon_{xy}=\varepsilon_{yx}=s)
$$

となる。右辺では、ほかのひずみ成分と磁化を固定する。対称な二成分を同時に変えて得た微分値をそのまま $\sigma_{xy}$ とすると、せん断応力を2倍に見積もる。

### 2.3 何を固定してエネルギーを比較するか

磁化方向とひずみが一様な試料について、基準体積当たりの自由エネルギーを

$$
\begin{aligned}
f(\mathbf m,\boldsymbol\varepsilon)
={}&f_{\mathrm{mag}}^{\mathrm{fix}}(\mathbf m)
+f_{\mathrm{el}}(\boldsymbol\varepsilon)\\
&+f_{\mathrm{me}}(\mathbf m,\boldsymbol\varepsilon)
\end{aligned}
$$

と置く。$f_{\mathrm{mag}}^{\mathrm{fix}}$ は基準のひずみを固定したときの磁気エネルギー、$f_{\mathrm{el}}$ は純粋な弾性エネルギー、$f_{\mathrm{me}}$ は磁気弾性結合である。形状変化による反磁界の変化はここでは無視する。

| 試料の条件 | 既知の量 | 解くべき問題 |
|---|---|---|
| 外力のない単結晶 | 外部応力がゼロ | 各磁化方向でひずみを緩和する |
| 変位を固定した試料 | 与えた変位やひずみ | 許された変形の範囲でエネルギーを最小にし、反力を求める |
| 一定の力で引く棒 | 引張応力 | 外力の仕事を差し引いてからひずみを消去する |
| 基板上の薄膜 | 面内ひずみと自由表面の条件 | 膜厚方向など、拘束されていない成分だけを緩和する |

いずれの条件でも磁気弾性結合は同じである。違うのは、磁化が回転したときに動ける自由度と、外部が試料にする仕事である。

## 3. 立方晶の磁気弾性エネルギー

### 3.1 三つの弾性定数と二つの方向依存項

結晶軸 $[100],[010],[001]$ をそれぞれ $x,y,z$ 軸にとり、磁化の方向余弦を $m_{x},m_{y},m_{z}$ とする。体心立方鉄などの高対称な立方晶では、弾性エネルギーは三つの独立な弾性定数で書ける。

$$
\begin{aligned}
f_{\mathrm{el}}={}&\frac{C_{11}}{2}\sum_{i}\varepsilon_{ii}^{2}
+C_{12}\sum_{i<j}\varepsilon_{ii}\varepsilon_{jj}\\
&+2C_{44}\sum_{i<j}\varepsilon_{ij}^{2}.
\end{aligned}
$$

$C_{11}-C_{12}>0$、$C_{11}+2C_{12}>0$、$C_{44}>0$ は、それぞれ体積を保つ軸方向の変形、体積変化、せん断に対して弾性エネルギーが安定な条件である。

磁化とひずみの結合を、[立方晶の弾性・磁気弾性定数](./maelas-cubic)と同じ符号規約で書くと、

$$
\begin{aligned}
f_{\mathrm{me}}={}&b_{0}\,\mathrm{tr}\,\boldsymbol\varepsilon
+b_{1}\sum_{i}m_{i}^{2}\varepsilon_{ii}\\
&+2b_{2}\sum_{i<j}m_{i}m_{j}\varepsilon_{ij}.
\end{aligned}
$$

$\mathrm{tr}\,\boldsymbol\varepsilon=\varepsilon_{xx}+\varepsilon_{yy}+\varepsilon_{zz}$ は一次の体積変化率である。$b_{0},b_{1},b_{2}$ はエネルギー密度の次元を持ち、$1\ \mathrm{J/m^{3}}=1\ \mathrm{Pa}$ である。同じ単位でも、弾性定数はひずみの二次項、磁気弾性定数はひずみの一次項の係数である。

磁化が $x$ 軸に沿うと、方向依存項は $b_{1}\varepsilon_{xx}$ だけになる。$xy$ 面の対角方向では $m_{x}m_{y}=\pm1/2$ をとるので、せん断ひずみによるエネルギーが逆符号になる。これが $b_{1}$ と $b_{2}$ を別々に測れる理由である。

### 3.2 磁化の向きと格子が結び付く理由

原子間距離が変わると、隣り合うスピンの間の交換相互作用も変わる。逆に、磁気秩序が生じてスピン間の相関が変われば、エネルギーが最小になる原子間距離も変わりうる。等方的な交換相互作用は二つのスピンの内積に依存する。すべてのスピンを同じ角度だけ同じ軸の周りに回しても内積は変わらないため、この機構だけでは磁化を $[100]$ から $[010]$ に回したときの伸びの差を説明できない。

方向依存性を生む主な機構は、結晶場とスピン軌道相互作用を通じた結晶磁気異方性の変化である。たとえば $x$ 軸だけを伸ばすと、原子の周囲の電場が変わり、伸ばす前には等価だった $x$ 方向と $y$ 方向の電子軌道に違いが生じる。スピン軌道相互作用を通じて、この違いが磁化の向きによるエネルギー差に現れる。上の式で $\varepsilon_{xx}$ だけを与えると、$[100]$ と $[010]$ の結合エネルギー密度の差は $b_{1}\varepsilon_{xx}$ である。第10節ではこの差から $b_{1}$ を求める。二つの機構の区別は[NievesらによるMAELASの原論文（第2節）](https://doi.org/10.1016/j.cpc.2021.107964)にも述べられている。

### 3.3 体積変化の基準を選ぶ

方向余弦には $\sum_{i}m_{i}^{2}=1$ という制約がある。したがって、垂直ひずみに関する結合は

$$
\left(b_{0}+\frac{b_{1}}{3}\right)\mathrm{tr}\,\boldsymbol\varepsilon
+b_{1}\sum_{i}\left(m_{i}^{2}-\frac13\right)\varepsilon_{ii}
$$

と分けられる。最初の項は磁化の向きによらない。同じひずみの下で磁化方向を変えて全エネルギーの差をとると、この項は消える。体積変化を計算する場合には残る。

実際に外部応力ゼロで三方向の垂直応力の和をゼロにすると、元の基準からの平衡体積ひずみは

$$
\mathrm{tr}\,\boldsymbol\varepsilon^{*}
=-\frac{3b_{0}+b_{1}}{C_{11}+2C_{12}}
$$

である。ここで $b_{0}$ は選んだ基準格子に依存する。磁化の方向を変える実験だけでは、常磁性相と強磁性相の間の体積変化は決まらない。

以下ではこの等方的な膨張・収縮を基準格子に含め、そこからのひずみを改めて $\boldsymbol\varepsilon$ と書く。以後の結合エネルギーには、垂直成分について $b_{1}(m_{i}^{2}-1/3)\varepsilon_{ii}$ を使う。元の式で単に $b_{0}=0$ とする操作とは異なる。

## 4. 応力ゼロの条件から磁歪を導く

### 4.1 垂直成分とせん断成分

結晶全体が一様に変形できるとする。磁化方向を固定し、弾性エネルギーと磁気弾性エネルギーの和をひずみで微分すると、

$$
\begin{aligned}
\sigma_{xx}={}&C_{11}\varepsilon_{xx}
+C_{12}(\varepsilon_{yy}+\varepsilon_{zz})\\
&+b_{1}(m_{x}^{2}-1/3),\\
\sigma_{xy}={}&2C_{44}\varepsilon_{xy}+b_{2}m_{x}m_{y}.
\end{aligned}
$$

残りの成分は $x,y,z$ を順に入れ替えて得られる。せん断項については、$f_{\mathrm{el}}+f_{\mathrm{me}}$ のうち $xy$ に関する部分を $C_{44}\gamma_{xy}^{2}/2+b_{2}m_{x}m_{y}\gamma_{xy}$ と書いてから微分しても同じ結果になる。

外部応力がゼロのときの一様なひずみを、磁歪による固有ひずみ $\boldsymbol\varepsilon^{0}(\mathbf m)$ とする。第3節で基準を取り直したので、三つの垂直応力の和から $\mathrm{tr}\,\boldsymbol\varepsilon^{0}=0$ を得る。$\varepsilon_{yy}^{0}+\varepsilon_{zz}^{0}=-\varepsilon_{xx}^{0}$ を代入し、せん断応力もゼロとおけば、

$$
\begin{aligned}
\varepsilon_{ii}^{0}&=-\frac{b_{1}}{C_{11}-C_{12}}
\left(m_{i}^{2}-\frac13\right),\\
\varepsilon_{ij}^{0}&=-\frac{b_{2}}{2C_{44}}m_{i}m_{j}
\qquad (i\ne j).
\end{aligned}
$$

ここで各式の左辺は指定した一成分を表し、添字については和をとらない。

### 4.2 測定方向に投影する

測定軸の単位ベクトルを $\boldsymbol\beta$ とする。変形前にその方向を向いていた線分の長さの変化率は、微小ひずみの範囲で

$$
\begin{aligned}
\frac{\Delta L}{L_{0}}&=
\boldsymbol\beta^{\mathsf T}\boldsymbol\varepsilon^{0}\boldsymbol\beta\\
&=\sum_{i}\beta_{i}^{2}\varepsilon_{ii}^{0}
+2\sum_{i<j}\beta_{i}\beta_{j}\varepsilon_{ij}^{0}
\end{aligned}
$$

である。磁化と測定軸をともに $[100]$ に向けたときの変化率を $\lambda_{100}$、ともに $[111]$ に向けたときを $\lambda_{111}$ と定める。

- $[100]$ では $m_{x}=\beta_{x}=1$ なので、測定値は $\varepsilon_{xx}^{0}=-2b_{1}/[3(C_{11}-C_{12})]$ となる。
- $[111]$ ではすべての $m_{i}$ と $\beta_{i}$ が $1/\sqrt3$ である。垂直成分はゼロ、せん断成分は各組で $-b_{2}/(6C_{44})$ となり、投影するとその2倍になる。

以上から、磁気弾性定数と磁歪定数は

$$
\begin{aligned}
b_{1}&=-\frac32(C_{11}-C_{12})\lambda_{100},\\
b_{2}&=-3C_{44}\lambda_{111}
\end{aligned}
$$

で結ばれる。立方晶では $[001]$ と $[100]$ が対称性で結ばれるので、同じ規約での $\lambda_{001}$ と $\lambda_{100}$ は等しい。この等価性は[正方晶](./maelas-tetragonal)や[六方晶](./maelas-hexagonal)には一般化できない。

### 4.3 任意方向の磁歪と多結晶平均

上の関係を測定方向への投影式に戻すと、立方晶の磁歪を任意の磁化方向、測定方向について計算できる。

$$
\begin{aligned}
\frac{\Delta L}{L_{0}}={}&
\frac32\lambda_{100}
\left(\sum_{i}m_{i}^{2}\beta_{i}^{2}-\frac13\right)\\
&+3\lambda_{111}\sum_{i<j}m_{i}m_{j}\beta_{i}\beta_{j}.
\end{aligned}
$$

次の表は $\lambda_{100}=+20\ \mathrm{ppm}$、$\lambda_{111}=-15\ \mathrm{ppm}$ とした計算例である。特定の物質の実測値ではない。

| 測定軸 | 磁化方向 | ひずみの式 | 計算値（ppm） |
|---|---|---|---:|
| $[100]$ | $[100]$ | $\lambda_{100}$ | +20 |
| $[100]$ | $[010]$ | $-\lambda_{100}/2$ | −10 |
| $[111]$ | $[111]$ | $\lambda_{111}$ | −15 |
| $[110]$ | $[110]$ | $(\lambda_{100}+3\lambda_{111})/4$ | −6.25 |
| $[110]$ | $[1\bar{1}0]$ | $(\lambda_{100}-3\lambda_{111})/4$ | +16.25 |

最後の2行で測定軸は同一である。磁化を90度回すと $m_{x}m_{y}$ の符号だけが変わるので、上の行から下の行を引けば $(3/2)\lambda_{111}=-22.5\ \mathrm{ppm}$ が得られる。$[111]$ に直接磁化しにくい薄板でも、変形の拘束を無視できれば、面内の測定でせん断に関係する定数を評価できる。

結晶方位がランダムな多結晶で、すべての結晶粒の磁化を測定軸にそろえる。結晶粒間の弾性的な拘束を無視して自由磁歪を平均すると、$\langle m_{i}^{4}\rangle=1/5$、$\langle m_{i}^{2}m_{j}^{2}\rangle=1/15$（$i\ne j$）より

$$
\lambda_{\mathrm s}^{\mathrm{avg}}=\frac25\lambda_{100}+\frac35\lambda_{111}
$$

となる。表の例では $-1\ \mathrm{ppm}$ である。多結晶の平均値が小さくても、各結晶粒の磁歪は小さいとは限らない。集合組織、結晶粒の弾性異方性、粒界での変位の連続性が効く場合は、方位分布を与えて力学平衡を解く必要がある。

## 5. 固有ひずみと磁気異方性

### 5.1 同じ結合を二度数えない

有限要素法では、磁気弾性エネルギーをひずみの一次式で与える代わりに、無応力で生じる変形を固有ひずみとして入力することが多い。二つの表現で磁化の平衡方向まで一致させるには、ひずみに依存しない項にも注意が要る。

剛性テンソルを $\mathbb C$ とし、$(\mathbb C:\boldsymbol\varepsilon)_{ij}=\sum_{k,l}C_{ijkl}\varepsilon_{kl}$ とする。第4節の応力式は

$$
\boldsymbol\sigma=\mathbb C:(\boldsymbol\varepsilon-\boldsymbol\varepsilon^{0})
$$

と書ける。ひずみに一次の結合は $f_{\mathrm{me}}=-\boldsymbol\varepsilon:\mathbb C:\boldsymbol\varepsilon^{0}$ に等しい。したがって平方完成すると、

$$
\begin{aligned}
f_{\mathrm{el}}+f_{\mathrm{me}}
={}&\frac12(\boldsymbol\varepsilon-\boldsymbol\varepsilon^{0})
:\mathbb C:(\boldsymbol\varepsilon-\boldsymbol\varepsilon^{0})\\
&-\frac12\boldsymbol\varepsilon^{0}:\mathbb C:\boldsymbol\varepsilon^{0}.
\end{aligned}
$$

第1項は、固有ひずみどおりに変形できないために蓄えられる弾性エネルギーである。第2項は、基準のひずみを保っていた結晶を自由に変形させたときのエネルギーの低下分である。第2項を省いてもひずみで微分した応力は変わらないが、磁化方向で微分したトルクは一般に変わる。

自由に変形した結晶の磁気エネルギーを

$$
f_{\mathrm{mag}}^{\mathrm{free}}=
f_{\mathrm{mag}}^{\mathrm{fix}}
-\frac12\boldsymbol\varepsilon^{0}:\mathbb C:\boldsymbol\varepsilon^{0}
$$

と定めると、次の二つの組み合わせが等価になる。

| 異方性定数を決めた条件 | その磁気エネルギーに加える項 |
|---|---|
| 基準格子を固定 | $f_{\mathrm{el}}+f_{\mathrm{me}}$ |
| 各磁化方向で応力ゼロまで格子を緩和 | $\tfrac12(\boldsymbol\varepsilon-\boldsymbol\varepsilon^{0}):\mathbb C:(\boldsymbol\varepsilon-\boldsymbol\varepsilon^{0})$ |

下段の式を使うと、展開した交差項がすでに $f_{\mathrm{me}}$ になる。そこに $b_{1},b_{2}$ の一次式をもう一度加えると、同じ磁気弾性結合を二度数えることになる。[磁歪を固有ひずみとして扱う有限要素解析](./fem-maelas)に定数を渡す際は、磁気異方性を求めたときの力学条件も記録しておく。

### 5.2 立方晶の異方性定数はどれだけ変わるか

立方晶の最低次の結晶磁気異方性を $K_{1}P$ と書き、$P=m_{x}^{2}m_{y}^{2}+m_{y}^{2}m_{z}^{2}+m_{z}^{2}m_{x}^{2}$ と置く。$\sum_{i}m_{i}^{4}=1-2P$ なので、

$$
\sum_{i}\left(m_{i}^{2}-\frac13\right)^{2}=\frac23-2P.
$$

第4節の平衡ひずみを平方完成の第2項に入れると、垂直成分からは $-b_{1}^{2}(2/3-2P)/[2(C_{11}-C_{12})]$、せん断成分からは $-b_{2}^{2}P/(2C_{44})$ が得られる。磁化方向に依存しない項を除き、$\Delta K_{1}=K_{1}^{\mathrm{free}}-K_{1}^{\mathrm{fix}}$、$D=C_{11}-C_{12}$ と置くと、

$$
\begin{aligned}
\Delta K_{1}
&=\frac{b_{1}^{2}}{D}-\frac{b_{2}^{2}}{2C_{44}}\\
&=\frac94\left(D\lambda_{100}^{2}
-2C_{44}\lambda_{111}^{2}\right).
\end{aligned}
$$

例として $C_{11}=240\ \mathrm{GPa}$、$C_{12}=140\ \mathrm{GPa}$、$C_{44}=120\ \mathrm{GPa}$ とし、第4節の磁歪定数を使う。$b_{1}=-3.00\ \mathrm{MJ/m^{3}}$、$b_{2}=+5.40\ \mathrm{MJ/m^{3}}$ となり、異方性定数の差は $90.0-121.5=-31.5\ \mathrm{J/m^{3}}$ である。磁気異方性が小さくなる組成や温度では、この差が容易方向の判定に効きうる。

検算として、弾性も磁歪も等方的な極限を考える。$C_{11}-C_{12}=2C_{44}$ かつ $\lambda_{100}=\lambda_{111}$ なら補正はゼロになる。等方体がどの向きに伸びても、自由に変形できれば緩和によるエネルギー低下は等しいからである。

## 6. 一軸応力による逆磁歪

### 6.1 外力の仕事を差し引く

一定の応力 $\boldsymbol\sigma^{\mathrm{ext}}$ を加えておくと、磁化の回転に伴って試料の長さが変わるたびに外力が仕事をする。微小変形で応力を一定に保つときのポテンシャル密度を

$$
g=f-\boldsymbol\sigma^{\mathrm{ext}}:\boldsymbol\varepsilon
$$

とする。$\mathbf m$ を固定して $g$ をひずみについて最小化すれば、内部応力と外部応力が等しくなる。弾性コンプライアンスを $\mathbb S=\mathbb C^{-1}$ とすると、

$$
\boldsymbol\varepsilon^{*}=
\boldsymbol\varepsilon^{0}(\mathbf m)+\mathbb S:\boldsymbol\sigma^{\mathrm{ext}}.
$$

これを $g$ に代入すると、

$$
\begin{aligned}
g^{*}(\mathbf m,\boldsymbol\sigma^{\mathrm{ext}})
={}&f_{\mathrm{mag}}^{\mathrm{free}}(\mathbf m)
-\boldsymbol\sigma^{\mathrm{ext}}:\boldsymbol\varepsilon^{0}(\mathbf m)\\
&-\frac12\boldsymbol\sigma^{\mathrm{ext}}:\mathbb S:\boldsymbol\sigma^{\mathrm{ext}}.
\end{aligned}
$$

弾性定数が磁化方向によらなければ、最後の項は磁化の回転に影響しない。中央の項が、応力によって生じる磁気異方性である。磁歪を実測できれば、その値を使って応力に対する磁気応答を予測できる。

### 6.2 容易軸と容易面

等方体の固有ひずみは、単位テンソルを $\mathbf I$ として

$$
\boldsymbol\varepsilon^{0}
=\frac32\lambda_{\mathrm s}
\left(\mathbf m\otimes\mathbf m-\frac13\mathbf I\right)
$$

と書ける。$\mathbf m\otimes\mathbf m$ の $ij$ 成分は $m_{i}m_{j}$ である。一軸応力を $\boldsymbol\sigma^{\mathrm{ext}}=\sigma\,\mathbf n\otimes\mathbf n$、応力軸 $\mathbf n$ と磁化のなす角を $\theta$ とすると、

$$
\begin{aligned}
f_{\sigma}
&=-\frac32\lambda_{\mathrm s}\sigma\left(\cos^{2}\theta-\frac13\right),\\
f_{\sigma}(\theta)-f_{\sigma}(0)
&=K_{\sigma}\sin^{2}\theta,\\
K_{\sigma}&=\frac32\lambda_{\mathrm s}\sigma.
\end{aligned}
$$

$K_{\sigma}$ は垂直方向のエネルギーから平行方向のエネルギーを引いた値である。符号を次のように判断できる。

| 飽和磁歪 | 引張応力 | 圧縮応力 |
|---|---|---|
| 正 | 応力軸が容易軸 | 応力軸に垂直な面が容易面 |
| 負 | 応力軸に垂直な面が容易面 | 応力軸が容易軸 |

この表は応力による寄与だけを示す。$K_{\sigma}<0$ のとき、応力軸に垂直な面内ではすべての方向のエネルギーが等しい。実際の向きは、結晶磁気異方性、反磁界、磁界などとの和で決まる。また、$\mathbf m$ と $-\mathbf m$ はどちらも同じエネルギーになる。静的な一軸応力だけでは、容易軸の正負を選べない。

静水圧 $p$ では $\boldsymbol\sigma^{\mathrm{ext}}=-p\mathbf I$ なので、応力による項は $p\,\mathrm{tr}\,\boldsymbol\varepsilon^{0}=0$ である。この結論は、方向に依存する体積保存型の磁歪に限られる。圧力が交換相互作用や磁気転移温度に与える影響は別に扱う。

### 6.3 異方性磁界と磁気トルク

応力による有効磁界は、真空の透磁率を $\mu_{0}$ として

$$
\mathbf H_{\sigma}
=-\frac{1}{\mu_{0}M_{\mathrm s}}\frac{\partial f_{\sigma}}{\partial\mathbf m}
=\frac{3\lambda_{\mathrm s}\sigma}{\mu_{0}M_{\mathrm s}}
(\mathbf m\cdot\mathbf n)\mathbf n
$$

となる。磁界は $\mathrm{A/m}$、$\mu_{0}\mathbf H$ は $\mathrm T$ で表す。応力に由来する異方性磁界の大きさ $H_{\mathrm k}$ を磁束密度の単位で表すと、 $\mu_{0}H_{\mathrm k}=2|K_{\sigma}|/M_{\mathrm s}$ である。磁化と平行な磁界成分はトルクを生まないため、磁界の大きさと回転させる作用の強さは区別する。

第1節と同じ $\lambda_{\mathrm s}=+30\ \mathrm{ppm}$ の材料を $\sigma=+100\ \mathrm{MPa}$ で引くと、$K_{\sigma}=4.50\ \mathrm{kJ/m^{3}}$ となる。$M_{\mathrm s}=1.20\ \mathrm{MA/m}$ とすれば、$\mu_{0}H_{\mathrm k}=7.50\ \mathrm{mT}$ である。これは一斉回転を仮定した異方性の尺度であり、磁壁のピン止めなどに依存する保磁力とは区別する。

角度 $\theta$ が増える向きを正としたトルク密度は

$$
\tau_{\theta}=-\frac{\partial f_{\sigma}}{\partial\theta}
=-K_{\sigma}\sin 2\theta.
$$

平行と垂直のときにはゼロ、$45^{\circ}$ で絶対値が最大になる。[磁気トルク測定](../exp/magnetic-torque)で磁化が外部磁界にほぼ追随するなら、応力を変えたときの $\sin 2\theta$ 成分の傾きから磁歪を見積もれる。試料に働く反作用を測る装置では、角度原点とトルクの正負をそろえてから比較する。

### 6.4 磁歪と逆磁歪の相反関係

磁化を回したときの伸びと、力を加えたときのトルクの変化は、どのように対応するだろうか。温度と外部磁界を一定とし、磁化角 $\theta$ と一軸応力 $\sigma$ を独立に指定する。ひずみを緩和した後のポテンシャル $g^{*}(\theta,\sigma)$ から、全トルク密度と軸ひずみはそれぞれ

$$
\tau_{\mathrm{tot}}=-\frac{\partial g^{*}}{\partial\theta},\qquad
\varepsilon^{*}=-\frac{\partial g^{*}}{\partial\sigma}
$$

と求まる。混合偏微分の順序を交換できれば、

$$
\left(\frac{\partial\tau_{\mathrm{tot}}}{\partial\sigma}\right)_{\theta}
=\left(\frac{\partial\varepsilon^{*}}{\partial\theta}\right)_{\sigma}
=-\frac32\lambda_{\mathrm s}\sin 2\theta.
$$

最後の等号では、弾性定数が磁化方向に依存しない等方体を仮定した。第1節の軸ひずみを角度で微分しても、第6.3節のトルクを応力で微分しても、同じ式を得る。磁壁が不連続に移動して履歴が現れるときには、異なる磁区状態にまたがってこの微分関係を使うことはできない。

## 7. 固定した棒と基板上の薄膜

### 7.1 棒の長さを固定すると反力が生じる

第1節の棒に戻る。側面に力がかからず、軸方向の伸びだけを拘束する。ヤング率を $Y$、軸ひずみを $\varepsilon$ として、自由状態からの弾性エネルギーの増分を

$$
f_{\mathrm c}(\varepsilon,\theta)
=\frac{Y}{2}\left[\varepsilon-\varepsilon_{\mathrm L}(\theta)\right]^{2}
$$

と置く。これを $\varepsilon$ で微分すれば、内部応力 $\sigma=Y[\varepsilon-\varepsilon_{\mathrm L}(\theta)]$ が得られる。

![軸ひずみを変えたときの拘束エネルギー。磁化が軸に平行ならプラス30 ppmで、垂直ならマイナス15 ppmで最小となり、ひずみゼロではそれぞれ90と22.5 J毎立方メートルになる。](../images/magnetoelastic-clamp.svg)

図2　$\lambda_{\mathrm s}=+30\ \mathrm{ppm}$、$Y=200\ \mathrm{GPa}$ とした計算例。軸ひずみを無次元量で表したときの曲線の傾きが応力である。図の横軸では、ひずみが $1\ \mathrm{ppm}$ 増すごとにエネルギー密度が $1\ \mathrm{J/m^{3}}$ 増す傾きが、引張応力 $1\ \mathrm{MPa}$ に対応する。自由端では各曲線の底に移れる。基準長に固定すると、両者を縦の破線上で比較することになる。

| 磁化の向き | 自由な棒の軸ひずみ | 基準長に固定したときの応力 | 拘束によるエネルギー増分 |
|---|---:|---:|---:|
| 平行 | +30 ppm | −6.0 MPa | 90.0 J/m³ |
| 垂直 | −15 ppm | +3.0 MPa | 22.5 J/m³ |

棒の長さを変えなくても、磁化を90度回すと内部応力が $9.0\ \mathrm{MPa}$ 変わる。断面積が $1.0\ \mathrm{mm}^{2}$ なら、軸力の変化は $9.0\ \mathrm N$ である。磁化方向ごとに応力が変化するので、初めの $-6.0\ \mathrm{MPa}$ を一定とみなして第6節の式を使うことはできない。

上表では二方向だけを比べた。ほかの磁気エネルギーがなく、回転を許せば、$\varepsilon=0$ でも $\cos^{2}\theta=1/3$、すなわち $\theta\simeq54.7^{\circ}$ で拘束エネルギーはゼロになる。二方向のエネルギー差だけから、全角度での最小値を決められない例である。

### 7.2 薄膜ではどのひずみを緩和させるか

厚い基板に密着した立方晶の（001）薄膜を考える。結晶軸と試料軸をそろえ、膜厚方向を $z$ とする。基板から $\varepsilon_{xx},\varepsilon_{yy},\varepsilon_{xy}$ が与えられ、膜上面は自由とする。端から十分に離れた一様な領域では、$\sigma_{zz}=\sigma_{xz}=\sigma_{yz}=0$ として面外成分を求められる。

$$
\begin{aligned}
\varepsilon_{zz}^{*}
&=-\frac{C_{12}(\varepsilon_{xx}+\varepsilon_{yy})
+b_{1}(m_{z}^{2}-1/3)}{C_{11}},\\
\varepsilon_{xz}^{*}&=-\frac{b_{2}}{2C_{44}}m_{x}m_{z},\\
\varepsilon_{yz}^{*}&=-\frac{b_{2}}{2C_{44}}m_{y}m_{z}.
\end{aligned}
$$

自由表面でゼロになるのは表面力である。面外ひずみまでゼロに固定すると、膜厚方向にも反力が生じる別の力学問題を解くことになる。

磁化が面内にあるとき、$[100]$ からの角度を $\phi$ とし、$\mathbf m=(\cos\phi,\sin\phi,0)$ と書く。面外成分を緩和しても上式の $\varepsilon_{zz}^{*}$ は $\phi$ によらない。角度に依存する結合だけを取り出せば、

$$
\begin{aligned}
f_{\mathrm{me}}^{\parallel}(\phi)
={}&\frac{b_{1}}{2}(\varepsilon_{xx}-\varepsilon_{yy})\cos 2\phi\\
&+b_{2}\varepsilon_{xy}\sin 2\phi
\end{aligned}
$$

となる。等二軸ひずみ $\varepsilon_{xx}=\varepsilon_{yy}$ でせん断もゼロなら、面内の二方向に優劣はつかない。ただし面内と面外のエネルギー差は変わりうる。面外磁化まで比較するときには、各磁化方向で自由表面の条件から面外ひずみを求め直し、弾性エネルギーも含めて比較する。

基板の伸縮軸が結晶軸とずれている場合は、ひずみを結晶座標に変換する。結晶の基底ベクトルを試料座標で表して列に並べた回転行列を $R$ とすれば、$\boldsymbol\varepsilon^{\mathrm{cr}}=R^{\mathsf T}\boldsymbol\varepsilon^{\mathrm{lab}}R$、$\mathbf m^{\mathrm{cr}}=R^{\mathsf T}\mathbf m^{\mathrm{lab}}$ である。たとえば主ひずみ $\varepsilon_{1},\varepsilon_{2}$ の第1主軸が結晶の $[100]$ から面内で $+45^\circ$ 傾くと、結晶座標では $\varepsilon_{xy}=(\varepsilon_{1}-\varepsilon_{2})/2$ となる。基板の伸縮であっても、結晶にはせん断として作用しうる。

## 8. Fe薄膜の磁区像からせん断結合の符号を読む

### 8.1 結晶磁気異方性とせん断の競合

正の立方晶異方性定数 $K_{1}$ を持つ薄膜を考える。ここでの $K_{1}$ は、面内ひずみを固定した膜の面内異方性に用いる係数である。面内の二つの垂直ひずみが $\varepsilon_{xx}=\varepsilon_{yy}$ を満たし、磁化が面内にあるとする。ほかの面内異方性と外部磁界を無視すると、第7節の式に結晶磁気異方性を加えて

$$
f_{\parallel}(\phi)
=\frac{K_{1}}{4}\sin^{2}2\phi+b_{2}\varepsilon_{xy}\sin 2\phi
$$

となる。$K_{1}$ の項は $[100]$ と $[010]$ を、せん断項は符号に応じて二つの対角線の一方を有利にする。

両者の比を $r=2b_{2}\varepsilon_{xy}/K_{1}$ とすれば、

$$
\frac{f_{\parallel}}{K_{1}}
=\frac14(\sin 2\phi+r)^{2}-\frac{r^{2}}4.
$$

$\sin 2\phi$ が取りうる値は $-1$ から $+1$ である。したがって、$|r|<1$ なら $\sin 2\phi=-r$、$r\le-1$ なら $\sin 2\phi=1$、$r\ge1$ なら $\sin 2\phi=-1$ がエネルギーを最小にする。

![せん断と結晶磁気異方性の比rに対する平衡磁化角。マイナス1からプラス1の間で磁化角が連続的に変わり、範囲の外ではプラス45度またはマイナス45度にとどまる。](../images/magnetoelastic-easy-axis.svg)

図3　平衡解のうち $-45^{\circ}\le\phi\le45^{\circ}$ の枝を示す。$|r|<1$ では $90^{\circ}-\phi$ も同じエネルギーを持ち、さらに各方向を180度反転した状態も等価である。印は下記の薄膜の解析とバルク定数を用いた予測を、この式に当てはめた位置である。

### 8.2 Fe/BaTiO₃の測定例

[Maccherozziら（2025年）](https://doi.org/10.1038/s41467-025-62978-2)は、BaTiO₃上の厚さ $2.2\ \mathrm{nm}$ のFe膜（試料A）について、基板の強弾性ドメインとFeの磁区を同じ領域で観察した。基板はTiの吸収端でのX線直線二色性、Fe膜はFeの吸収端での[X線磁気円二色性（XMCD）](../exp/sr-xmcd)を用い、光電子顕微鏡で画像化している。

原著が基板の $a_{1}$ ドメイン上で用いたひずみは、Feの結晶軸で $\varepsilon_{xy}=+0.0055$ である。これに原著が比較に使ったバルクFeの値 $b_{2}=+7.83\ \mathrm{MJ/m^{3}}$、$K_{1}=0.042\ \mathrm{MJ/m^{3}}$ を代入すると、$r\simeq+2.05$ となる。図3の枝では $\phi=-45^{\circ}$、すなわち $[1\bar{1}0]$ 軸が選ばれる。

これに対して、磁区像と計算から求めた同ドメイン上の値は $r=-0.97\pm0.02$ である。中心値を一様磁化の式に入れると $\phi\simeq+38^{\circ}$ となり、$[110]$ 軸から約 $7^{\circ}$ ずれる。原著の観察結果はこの軸から $8\pm2^{\circ}$ である。ひずみの符号を固定したまま、バルク値で予想した対角線とは異なる対角線に磁化が近づいたことが、結合の符号を判定する手掛かりになる。

ただし、角度から直接決まるのは $r$ であり、$b_{2}$ と $K_{1}$ を別々には決められない。著者らは先端が細くなるドメイン付近の磁壁像までマイクロ磁気計算と比べ、$b_{2}=-3\pm1\ \mathrm{MJ/m^{3}}$ と推定した。この値は界面の影響を受けた試料Aの解析値である。計算では $M_{\mathrm s}=1.76\ \mathrm{MA/m}$ とし、$K_{1}$ は $0.022$ から $0.042\ \mathrm{MJ/m^{3}}$ の範囲で検討された。さらに $|r|\ge1$ では平衡角が変わらなくなるため、角度測定だけから結合の大きさを求めることも難しくなる。

### 8.3 磁区像と応力測定が与える係数

原著では、磁区像から推定した係数と、膜が基板に及ぼす応力から決まる係数を区別している。この違いは、せん断ひずみ $e=\varepsilon_{xy}$ に対する結合を $q(e)\sin 2\phi$ と書くと理解しやすい。ここで $q$ はエネルギー密度の次元を持つ。

- 磁化の平衡角には、試料に生じているひずみでの値 $q(e)$ が効く。
- 磁化を $+45^{\circ}$ から $-45^{\circ}$ に回す前後のせん断応力の差は、回転前から回転後を引くと $dq/de$ となる。第2節の定義から各方向の応力がそれぞれ $\pm(dq/de)/2$ になるためである。

一次近似 $q(e)=b_{2}e$ なら、$e\ne0$ で $q(e)/e=dq/de=b_{2}$ が成り立つ。高次項を含むと、同じひずみで比べても $q(e)/e$ と $dq/de$ は一般に異なる。大きな格子ひずみをもつ薄膜について、異なる測定法で得た磁気弾性定数を比較するときに重要な点である。

## 9. 磁化と変位の運動方程式

### 9.1 場所によって磁化が異なるとき

試料の領域を $\Omega$ とする。磁壁を含む試料では、各点で求めた固有ひずみのすべてを、一つの連続な変位場で同時に実現できるとは限らない。たとえば、隣り合う二つの磁区が互いに直交する方向に伸びようとしても、境界で変位をつなげる必要がある。外表面が自由でも内部応力が残りうる。

このような問題では、磁化場 $\mathbf m(\mathbf x)$ と変位場 $\mathbf u(\mathbf x)$ に対する全エネルギーを用いる。一例として、交換スティフネスを $A$、基準格子での異方性エネルギー密度を $f_{\mathrm{ani}}^{\mathrm{fix}}$、外部磁界を $\mathbf H_{\mathrm{ext}}$ とすると、

$$
\begin{aligned}
F={}&\int_{\Omega}\left(A|\nabla\mathbf m|^{2}
+f_{\mathrm{ani}}^{\mathrm{fix}}\right)dV\\
&-\int_{\Omega}\mu_{0}M_{\mathrm s}\mathbf H_{\mathrm{ext}}\cdot\mathbf m\,dV\\
&+\int_{\Omega}(f_{\mathrm{el}}+f_{\mathrm{me}})\,dV+F_{\mathrm d}.
\end{aligned}
$$

$F_{\mathrm d}$ は試料全体の磁化分布がつくる反磁界のエネルギーである。表面力 $\bar{\mathbf t}$ が境界 $\Gamma_{\mathrm t}$ に作用するときは、静的な平衡を求める際に $\int_{\Gamma_{\mathrm t}}\bar{\mathbf t}\cdot\mathbf u\,dS$ を $F$ から差し引く。指定変位の境界ではその変位を保ったまま変分をとる。

体積力を無視し、質量密度を $\rho$ とすると、力学の運動方程式と表面力の条件は

$$
\rho\frac{\partial^{2}\mathbf u}{\partial t^{2}}
=\nabla\cdot\boldsymbol\sigma,\qquad
\boldsymbol\sigma\mathbf n_{\mathrm s}=\bar{\mathbf t}
\quad(\Gamma_{\mathrm t})
$$

である。$\mathbf n_{\mathrm s}$ は外向き単位法線である。磁化が変化する時間が、対象の長さを弾性波が伝わる時間より十分長く、力学共振の影響も小さければ、左辺を無視して $\nabla\cdot\boldsymbol\sigma=0$ を解く準静的近似が使える。これは応力そのものをゼロと置く条件ではない。

### 9.2 磁気弾性有効磁界

磁化の運動を記述する[Landau–Lifshitz–Gilbert方程式](./llg-derivation)をSI単位系で書く。$\gamma>0$ は磁束密度に対するジャイロ磁気比の絶対値、$\alpha_{\mathrm G}$ は無次元のギルバート減衰定数である。

$$
\begin{aligned}
\frac{\partial\mathbf m}{\partial t}
&=-\gamma\mu_{0}\,\mathbf m\times\mathbf H_{\mathrm{eff}}\\
&\quad+\alpha_{\mathrm G}\,\mathbf m\times\frac{\partial\mathbf m}{\partial t},\\
\mathbf H_{\mathrm{eff}}
&=-\frac{1}{\mu_{0}M_{\mathrm s}}\frac{\delta F}{\delta\mathbf m}.
\end{aligned}
$$

磁界を $\mathrm{A/m}$ で扱うときは、歳差項の係数に $\mu_{0}$ が入る。ソフトウェアによっては $\gamma_{0}=\mu_{0}\gamma$ を入力する。[LLG方程式によるマイクロ磁化シミュレーション](./llg)と同じ規約である。

ひずみを固定し、第3節の結合を磁化方向で微分する。対称行列 $\mathbf B_{\varepsilon}$ の対角成分を $b_{1}\varepsilon_{ii}$、非対角成分を $b_{2}\varepsilon_{ij}$ とすると、磁気弾性有効磁界の三成分は次の行列積で求まる。

$$
\begin{aligned}
\mathbf H_{\mathrm{me}}
&=-\frac{2}{\mu_{0}M_{\mathrm s}}\,\mathbf B_{\varepsilon}\mathbf m,\\
\mathbf B_{\varepsilon}
&=\begin{pmatrix}
b_{1}\varepsilon_{xx}&b_{2}\varepsilon_{xy}&b_{2}\varepsilon_{xz}\\
b_{2}\varepsilon_{xy}&b_{1}\varepsilon_{yy}&b_{2}\varepsilon_{yz}\\
b_{2}\varepsilon_{xz}&b_{2}\varepsilon_{yz}&b_{1}\varepsilon_{zz}
\end{pmatrix}.
\end{aligned}
$$

たとえば $x$ 成分は第1行と $\mathbf m$ の内積から

$$
\begin{aligned}
\mu_{0}M_{\mathrm s} H_{\mathrm{me},x}
={}&-2b_{1}\varepsilon_{xx}m_{x}\\
&-2b_{2}(\varepsilon_{xy}m_{y}+\varepsilon_{xz}m_{z})
\end{aligned}
$$

となる。ここでの2は磁化に二次の項を磁化で微分した結果である。第4節でせん断応力を求めたときには、同じ結合項を工学せん断ひずみで微分したため、係数は $b_{2}$ であった。

磁化の長さを固定しているため、磁化に平行な成分を加減しても $\mathbf m\times\mathbf H_{\mathrm{eff}}$ は変わらない。たとえば等方的な一様膨張では、上式の磁界は $\mathbf m$ に平行であり、回転トルクはゼロになる。

固有ひずみで計算する場合は、第5節の平方の項を磁化で微分する。その寄与は

$$
H_{\mathrm c,i}=\frac{1}{\mu_{0}M_{\mathrm s}}\,
\boldsymbol\sigma:\frac{\partial\boldsymbol\varepsilon^{0}}{\partial m_{i}}
$$

となる。これに自由状態の磁気エネルギーから得た磁界を加える。この組み合わせに上の $\mathbf H_{\mathrm{me}}$ をさらに加えてはいけない。

力学を毎回平衡まで解く場合でも、内部の変位自由度について全ポテンシャルの一階変分はゼロである。したがって、磁化に依存しない境界条件の下では、その平衡変位を固定して磁化だけを微分すれば、変位を消去した後のエネルギーの一階微分が得られる。

### 9.3 弾性波が磁化を駆動する条件

平衡磁化が $x$ 方向を向くとき、$\varepsilon_{xx}$ だけを振動させると、磁気弾性磁界も $x$ 方向を向く。初期の磁化に対する一次の駆動トルクはゼロである。一方、$\varepsilon_{xy}$ を振動させると、$\mu_{0}H_{\mathrm{me},y}=-2b_{2}\varepsilon_{xy}/M_{\mathrm s}$ が生じ、磁化を駆動できる。磁化が動けば、今度は $\sigma_{xy}$ の $b_{2}m_{x}m_{y}$ が変わり、弾性波に作用する。

[Ourdaniら（2026年）](https://doi.org/10.1103/t7h3-srtn)は、エピタキシャルFeRh薄膜で、面内の横ずれを伴う表面弾性波（ラブ波）とスピン波の反交差をブリルアン光散乱で観測した。反交差とは、結合がなければ分散曲線が交わる付近で、二つのモードの周波数が互いに離れる現象である。磁化が弾性波の波数ベクトルに平行な配置で強い結合が生じ、磁化と弾性波の連成計算から $|B_{2}|=17\ \mathrm{MJ/m^{3}}$ と評価している。ここで原著の $B_{2}$ はせん断に対する磁気弾性定数であり、報告値はその絶対値である。第8節のように磁化の向きから符号を調べる測定とは、得られる情報が異なる。

結合した二つの振動モードを扱うときは、慣性を残し、磁化から弾性波への作用も計算する。ひずみを既知の時間関数として与えるだけでは、磁化が弾性波に及ぼす影響を含む分散関係は求められない。詳しくは[マグノン・フォノン相互作用](./magnon-phonon)と[電磁場・弾性場との連成解析](./comsol-llg)を参照されたい。

## 10. 第一原理計算で係数を求め、連成計算で検証する

### 10.1 全エネルギー差の傾き

[第一原理計算](./ab-calc)では、基準体積 $V_{0}$ の単位胞に既知のひずみを加え、スピン軌道相互作用を含めて磁化方向ごとの全エネルギーを求める。原子数と基準体積をそろえ、指定したひずみの下で二つの磁化方向を比較する。各方向でセル全体を無応力まで緩和すると、ひずみを与えたときの傾きが失われる。

本稿の規約に合わせた変形を二つ示す。$E_{[uvw]}$ はその方向に磁化を向けた全エネルギー、$\Delta f$ は表に示した順に引いたエネルギー差を $V_{0}$ で割ったものである。表にないひずみ成分はゼロとする。

| 変形パラメーター $s$ | エネルギー差 | ゼロひずみでの $d\Delta f/ds$ |
|---|---|---|
| $\varepsilon_{xx}=s$ | $E_{[100]}-E_{[010]}$ | $b_{1}$ |
| $\gamma_{xy}=s$ | $E_{[110]}-E_{[1\bar{1}0]}$ | $b_{2}$ |

第2行では $\varepsilon_{xy}=\varepsilon_{yx}=s/2$ である。二方向の $m_{x}m_{y}$ はそれぞれ $+1/2$ と $-1/2$ なので、結合エネルギー密度の差は $b_{2}s$ になる。もし入力の $s$ がテンソル成分 $\varepsilon_{xy}$ なら、同じ方向の組でも傾きは $2b_{2}$ となる。また、第1行を $\varepsilon_{xx}=s,\ \varepsilon_{yy}=-s$ に変更すれば傾きは $2b_{1}$ になる。変形の名称だけでは係数は決まらない。

実際の計算では対称な変形勾配を用いるか、変形に伴う結晶軸の回転を考慮して磁化方向を指定する。内部原子座標を固定するか、各ひずみで緩和するかも明記し、[弾性定数](./elastic-constant)と磁気弾性定数で整合する条件を選ぶ。変形と磁化方向の別の選び方は[NievesらのMAELAS 2.0](https://doi.org/10.1016/j.cpc.2021.108197)と[MAELASの計算手順](./maelas)に示されている。

### 10.2 必要なエネルギー精度

小さな正負のひずみを使うと、傾きを

$$
b_{i}\simeq\frac{\Delta f(+s)-\Delta f(-s)}{2s}
$$

で見積もれる。これは上表の変形に対する式である。正負の差で定数項と偶数次の項が消える。複数の $s$ で傾きを求め、三次以上の項が無視できる範囲と、全エネルギーの数値誤差に埋もれる範囲を区別する。

第5節の係数を使い、$V_{0}=24.0\ \mathrm{Å}^{3}$、$s=0.002$ とする。一次項だけを考えたときのエネルギー差の変化 $b_{i}sV_{0}$ は、$b_{1}$ で $-0.899\ \mu\mathrm{eV}$、$b_{2}$ で $+1.62\ \mu\mathrm{eV}$ にすぎない。これは単位胞当たりの計算例である。波数点の密度、基底、スメアリング、電子状態の収束条件を一つずつ変え、差の傾きと符号が再現するかを調べる。

### 10.3 有限要素法と磁化計算をつなぐ

1. 初期磁化と各結晶粒の方位を与える。磁化を結晶座標に変換し、第4節から固有ひずみを求め、試料座標へ戻す。
2. 変位または表面力の境界条件を与えて[弾性問題](./fem-solver)を解く。全ひずみと固有ひずみの差から応力を求める。
3. 第5節で選んだエネルギー表現に対応する磁界を計算する。交換、結晶磁気異方性、反磁界、外部磁界と合わせて磁化を更新する。
4. 静的な平衡を求めるときは、力の残差と磁気トルクの両方を確認する。動的な計算では時間刻みとメッシュ幅を変え、周波数や位相差が収束するかを調べる。

複雑な試料を扱う前に、次の小さな問題で計算を検証できる。

| 検証する条件 | 再現すべき結果 |
|---|---|
| 磁化が一様な自由単結晶 | 剛体運動だけを除くと、全ひずみが固有ひずみに一致し、内部応力はゼロ |
| 全ひずみゼロ、磁化が $[110]$ | $\sigma_{xy}=b_{2}/2$。第5節の係数なら $+2.70\ \mathrm{MPa}$ |
| 等方体の棒を基準長に固定 | 平行・垂直で第7節の反力を再現する |
| 等方的な膨張のみを与える | 磁気弾性トルクはゼロ |
| 外部磁界ゼロで全磁化を一斉に反転 | 本稿の磁気弾性エネルギーと固有ひずみは変わらない |

さらに、単位磁化を軸 $\mathbf a$ の周りに微小角 $\pm\delta\theta$ だけ回したエネルギー差を使えば、トルクの符号と係数を検算できる。$\mathbf a$ を単位ベクトル、回転角をラジアンとし、ひずみを固定した一様系での軸周りのトルク密度を $\tau_{\mathbf a}$ とすると、

$$
\begin{aligned}
\tau_{\mathbf a}
&\simeq-\frac{f(+\delta\theta)-f(-\delta\theta)}{2\delta\theta},\\
\tau_{\mathbf a}
&=\mu_{0}M_{\mathrm s}\,\mathbf a\cdot
(\mathbf m\times\mathbf H_{\mathrm{eff}}).
\end{aligned}
$$

力学側と磁気側で同じ自由エネルギーを使っていれば、どちらの表現で計算しても一致する。外力を一定に保って各角度で変形を緩和する比較には、外力の仕事を含めたポテンシャルを使う。

### 10.4 パラメーターと単位の早見表

第1、5、6節の計算例をSI単位で入力する場合の換算を示す。等方体の棒と立方晶の数値例は、それぞれ別の材料を想定している。

| 物理量 | 表記例 | SI単位での入力例 |
|---|---:|---:|
| 飽和磁化 $M_{\mathrm s}$ | 1.20 MA/m | $1.20\times10^{6}\ \mathrm{A/m}$ |
| 飽和磁歪 $\lambda_{\mathrm s}$ | +30 ppm | $+3.0\times10^{-5}$ |
| 一軸応力 $\sigma$ | +100 MPa | $+1.00\times10^{8}\ \mathrm{Pa}$ |
| 応力による異方性 $K_{\sigma}$ | 4.50 kJ/m³ | $4.50\times10^{3}\ \mathrm{J/m^{3}}$ |
| 単結晶の磁歪 $\lambda_{111}$ | −15 ppm | $-1.5\times10^{-5}$ |
| 弾性定数 $C_{44}$ | 120 GPa | $1.20\times10^{11}\ \mathrm{Pa}$ |
| 磁気弾性定数 $b_{2}$ | +5.40 MJ/m³ | $+5.40\times10^{6}\ \mathrm{J/m^{3}}$ |

たとえば $b_{2}=-3C_{44}\lambda_{111}$ を使うとき、GPaとppmで表した数値をそのまま掛けると、結果の単位は $\mathrm{kJ/m^{3}}$ になる。$-3\times120\times(-15)=5400$ から $5.40\ \mathrm{MJ/m^{3}}$ と換算できる。

## まとめと展望

磁歪定数は、磁化方向に応じて試料が自由に変形したときのひずみを表す。この自由変形をどこまで許すかによって、観測する量は長さの変化、固定端の反力、磁化を回すためのトルクへと変わる。測定と計算を結び付けるには、基準長、試料の拘束、結晶方位、せん断ひずみの定義をそろえる必要がある。

薄膜で磁気弾性定数を決めたい場合には、まず基板から伝わるひずみを結晶座標で測り、磁区像から結合と結晶磁気異方性の比を求める。そのうえで、磁気トルクや弾性波との結合など、異なる量に感度を持つ測定を組み合わせると、磁化方向の変化がひずみの伝達量、磁気異方性、磁気弾性定数のどれに由来するかを検証できる。

## その他参考文献

- F. Vanderveken ほか，[Finite difference magnetoelastic simulator](https://doi.org/10.12688/openreseurope.13302.1)，Open Research Europe（2021）。磁気弾性有効磁界、動弾性方程式、連成計算の検証例。
- [COMSOL, Magnetostriction and Piezomagnetism](https://doc.comsol.com/6.4/doc/com.comsol.help.sme/sme_ug_theory.06.045.html)　磁歪と逆磁歪の構成式、変形を拘束したときの扱い。
