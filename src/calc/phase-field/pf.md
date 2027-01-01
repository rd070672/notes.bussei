# フェーズフィールド法の原理と数値解法

## この記事からわかること

- 相や組成の連続的な変化で界面を表す。
- 変数の総量が保存されるかで発展方程式を選ぶ。
- 格子幅と時間刻みを別々に変えて収束を確かめる。

フェーズフィールド法は、相や組成の空間分布を連続場で表し、自由エネルギーに基づいて界面の運動を計算する。変数の保存性を出発点に、格子幅と時間刻みの選択を計算結果の検証に結びつける。

## 参考ドキュメント

- [Cahn, J. W. and Hilliard, J. E., Free Energy of a Nonuniform System. I. Interfacial Free Energy, Journal of Chemical Physics (1958)](https://pubs.aip.org/aip/jcp/article/28/2/258/74794/Free-Energy-of-a-Nonuniform-System-I-Interfacial)
- [Boettinger, W. J., Warren, J. A., Beckermann, C., and Karma, A., Phase-field simulation of solidification, Annual Review of Materials Research (2002)](https://iro.uiowa.edu/esploro/outputs/journalArticle/Phase-field-simulation-of-solidification/9984064566902771)
- [小山敏幸, フェーズフィールド法, 応用物理 94巻1号 (2025)](https://www.jstage.jst.go.jp/article/oubutsu/94/1/94_10/_article/-char/ja/)

## 秩序変数と拡散界面

界面を「厚みをもつ遷移領域」として表し、相（または結晶方位、損傷など）を表す場を
秩序変数（phase-field）$\eta(\mathbf{r},t)$ で表現する。組成など保存される量は濃度場 $c(\mathbf{r},t)$（あるいは $\{c_i\}$）で表す。

界面追跡を不要にする代償として、界面幅 $W$ を有限にとる。その結果、幾何学的な界面条件は「自由エネルギー汎関数＋運動学（勾配流）」に置き換わる。

## 自由エネルギー汎関数

典型的には、体積自由エネルギー密度 $f$ と、勾配エネルギー（界面エネルギー）からなる。

単一秩序変数の例：
$$
F[\eta] = \int_{\Omega} \left( f(\eta) + \frac{\kappa}{2}|\nabla \eta|^2 \right)\,dV
$$

組成（保存量）を含む例：
$$
F[c,\eta] = \int_{\Omega}\left( f(c,\eta,T) + \frac{\kappa_c}{2}|\nabla c|^2 + \frac{\kappa_\eta}{2}|\nabla \eta|^2 \right)\,dV
$$

ここで $f$ は二重井戸型ポテンシャル（固・液などの二相）や、CALPHAD に基づく多相多成分の自由エネルギー密度などに置き換えられる。$\kappa$ は界面エネルギー（勾配項係数）に対応し、界面幅と界面張力を規定する。

## 保存場と非保存場

フェーズフィールド方程式は、$F$ の勾配流（エネルギー散逸）として与えられる。

### 非保存秩序変数：Allen–Cahn（反応型）
秩序変数 $\eta$ が保存されないとき、
$$
\frac{\partial \eta}{\partial t} = -L \frac{\delta F}{\delta \eta}
$$
$L$ は動力学係数（モビリティ）であり、界面移動の時間スケールを支配する。

### 保存量：Cahn–Hilliard（拡散型）
濃度 $c$ が保存されるとき、
$$
\frac{\partial c}{\partial t} = \nabla\cdot\left( M \nabla \mu \right),\quad
\mu = \frac{\delta F}{\delta c}
$$
$M$ は拡散モビリティ、$\mu$ は化学ポテンシャルである。スピノーダル分解や析出の粗大化（coarsening）などを自然に再現する。

### 支配方程式の選択
- 相分率・秩序のように「その場で変化してよい」量：Allen–Cahn
- 総量が保存される組成・濃度：Cahn–Hilliard
- 多相・多粒：複数秩序変数（マルチフェーズフィールド）＋必要に応じて $c_i$ を併用

## 熱・弾性・電場との連成

フェーズフィールドは単独でも成立するが、材料の相変態や組織形成では他の場との連成が本質となる。

### 熱伝導との連成（凝固・相変態）
温度場 $T$：
$$
\rho C_p \frac{\partial T}{\partial t} = \nabla\cdot(k\nabla T) + Q(\eta,c,\dot{\eta},\dot{c})
$$
潜熱や反応熱は $Q$ として入る。

### 弾性場（格子ミスマッチ、変態ひずみ、磁歪など）
微小ひずみ $\varepsilon$ に対し、力学平衡：
$$
\nabla\cdot \boldsymbol{\sigma} = \mathbf{0},\quad
\boldsymbol{\sigma} = \mathbf{C}:(\varepsilon-\varepsilon^*(\eta,c))
$$
$\varepsilon^*$ は固有ひずみ（ミスフィット、変態ひずみ等）であり、これを自由エネルギーに組み込むことで析出形状、ツイン、マルテンサイト等の形態が決まる。

### 反応拡散・界面反応
電極材料や表面反応、析出溶解などは、化学ポテンシャルに基づく界面反応項を追加することで拡張される。

## 界面エネルギーと移動度

フェーズフィールドでは、計算で扱う界面幅 $W$ と物理的界面幅は一致しないことが多い。重要なのは「薄界面極限（thin-interface limit）での整合」である。

代表パラメータの役割：
- $\kappa$：勾配エネルギー係数（界面張力・界面幅に関係）
- 二重井戸の高さ：界面プロファイルと安定相を規定
- $L, M$：時間スケール（界面移動・拡散速度）
- $f(c,\eta,T)$：相図・駆動力（CALPHADとの連携が多い）

薄界面極限では、界面幅を大きくしても、適切な補正（反トラップ流など）により自由境界問題の再現性を保つ流儀がある。

## 無次元化と格子幅 {#mesh}

### 界面幅と格子幅
界面を有限幅として表すため、界面幅Wを十分に解像する必要がある。目安として界面に対して数点では不十分であり、界面が滑らかに表現される格子幅Δxを選ぶ。

### 代表的な時間スケール
- 拡散支配（CH）では、$Δx$ が半分になると必要なΔtが急激に小さくなる傾向がある
- 界面移動支配（AC）でも $Δt$ は $Δx$ に強く依存する

このため、計算領域と解像度を先に固定し、時間積分は半陰・陰を基本に設計するのが定石である。

## 空間離散化

### 有限差分法（FDM）
直交格子で最も簡潔に実装できる。ラプラシアンは例えば2次精度で
$$
\nabla^2 u \approx \sum_{\alpha=x,y,z}\frac{u(\mathbf{r}+ \Delta \alpha)-2u(\mathbf{r})+u(\mathbf{r}- \Delta \alpha)}{\Delta \alpha^2}
$$
となる。CHの4階項は、二重ラプラシアン（$\nabla^4\sim\nabla^2(\nabla^2)$）として組むか、後述の分割形で扱う。

### 有限体積法（FVM）
保存形（$\partial_t c + \nabla\cdot \mathbf{J}=0$）との相性が良い。CHをフラックス形式で書けば質量保存を数値的に担保しやすい。

### 有限要素法（FEM）
複雑形状や弾性・熱との連成に強い。一方、CHの4階をそのまま弱形式化すると$C^1$連続要素が必要になりがちであり、実装上は「2階×2」への分割がよく用いられる。

CHの分割形（混合形式）の例：
$$
\mu = \frac{\partial f}{\partial c} - \kappa\nabla^2 c,\qquad
\frac{\partial c}{\partial t} = \nabla\cdot(M\nabla\mu)
$$
未知数を$(c,\mu)$に増やす代わりに、各式は2階となり標準的な$C^0$要素で扱える。

### スペクトル法（FFT）
周期境界条件が自然な相分離・粗大化問題で強力である。空間微分がフーリエ空間で代数演算になるため、半陰解法と組み合わせて高速に計算できる。非線形項は実空間で評価し、FFTで往復する実装が一般的である。

## 境界条件

頻出の選択肢は以下である。
- 周期境界：FFTと相性が良い
- Neumann（勾配ゼロ）：
  - CHでは無流束条件 $\mathbf{n}\cdot \nabla\mu=0$ が質量保存に直結する
  - 追加で $\mathbf{n}\cdot \nabla c=0$ を課す設計もある
- Dirichlet：濃度や秩序変数を固定するが、保存則との整合に注意する

境界条件は「連続系として妥当」でも「離散で破れる」ことがあり、保存量とエネルギーのモニタリングが必須である。

## 時間積分とエネルギー安定性

### 陽解法（推奨されにくい理由）
陽解法は実装は容易だが、CHでは安定条件が厳しすぎて現実的な計算が困難になりやすい。小さなΔtが必要となり、計算時間が大幅に増える。

### 半陰解法（IMEX）という基本戦略
線形で剛な項を陰的に、非線形項を陽的に扱う。
例（概念）：
$$
\frac{c^{n+1}-c^{n}}{\Delta t} = \nabla\cdot\left(M\nabla\mu^{n+1}\right),\quad
\mu^{n+1} = \underbrace{-\kappa\nabla^2 c^{n+1}}_{\text{陰的}} + \underbrace{\left.\frac{\partial f}{\partial c}\right|_{c^n}}_{\text{陽的}}
$$
FFTなら$k$空間で線形問題を直接解け、FEM/FDMなら線形ソルバが必要になる。

### エネルギー安定（離散散逸）を満たす設計
フェーズフィールドは連続系で自由エネルギー$F$が単調減少する構造を持つため、離散化でも
- $F^{n+1}\le F^n$（少なくとも数値的に破れにくい）
- CHでは$\int c\,dV$が保存
を満たすことが望ましい。

代表的な考え方：
- 凸分割（convex splitting）
  自由エネルギーを凸部と凹部に分け、凸部を陰的、凹部を陽的に扱うことで無条件エネルギー安定を狙う。
- 安定化付き半陰解法（stabilized semi-implicit）
  非線形の外挿に安定化項（線形）を足し、エネルギー安定を担保する設計がある。
- SAV/IEQ系（補助変数法）
  非線形自由エネルギーを補助変数で扱い、線形問題として解きつつエネルギー安定を得る設計がある。

## 線形・非線形方程式の解法

### 単一方程式（ACなど）
- 陰解法ではNewton法（または準Newton）＋Krylov法が基本である
- 収束が悪い場合、時間刻みを下げるより前処理・スケーリングの見直しが効くことが多い

### CH（混合形式）のブロック構造
未知$(c,\mu)$の連立はブロック構造を持つ。ブロック前処理（Schur補完近似など）やマルチグリッドが有効になりやすい。

### マルチグリッドとAMR（適応メッシュ）
界面近傍だけ細かくしたい問題では、適応メッシュ（AMR）が計算量を大きく下げうる。ただし、CHの質量保存はメッシュ更新・補間で壊れやすいため、保存性を意識した転送が必要である。

### 連成場の更新順序

熱・弾性・流体などと連成する場合、代表的に2方式がある。
- モノリシック（全未知を同時に解く）
  収束が良く、強連成に向くが、実装と前処理が重い。
- 分割（staggered）
  実装しやすいが、連成が強いと不安定化しやすい。必要なら反復（Picard反復など）で補う。

## 保存性と収束性の検証 {#validation}

外部駆動のない等温系で、周期境界または自然境界条件と流束ゼロの条件を課した[Cahn–Hilliard方程式](./pf-cahn-hilliard)を考える。移動度 $M$ が非負なら、領域 $\Omega$ で積分し、境界項を消すと次の関係を得る。

$$
\frac{d}{dt}\int_{\Omega}c\,dV=0,\qquad \frac{dF}{dt}=-\int_{\Omega}M|\nabla\mu|^2\,dV\leq 0.
$$

離散解では、各時刻でセル体積を重みとした濃度の総量と自由エネルギーを記録する。総量がずれる場合は境界流束と反復解法の残差を、エネルギーが増加する場合は時間刻みと離散化を点検する。[Allen–Cahn方程式](./pf-allen-cahn)で発展する非保存変数には同じ総量保存の判定を適用しない。

初期場と物理的な界面幅を固定し、格子幅と時間刻みを一方ずつ半減する。同じ物理時刻で界面の位置と相分率を比較すれば、時間積分と空間離散化の影響を分けて評価できる。

## 材料組織への応用

- 凝固：デンドライト、共晶、偏析、溶質トラップ
- 相分離・析出：スピノーダル分解、核生成、粗大化
- 粒成長：多結晶の粒界移動、異方性粒界エネルギー
- 固相変態：マルテンサイト、規則化（APB）、相境界移動
- 破壊・損傷：相場（phase-field）による亀裂表現（拡張系）

<BookTip asin="4621086588" title="小山敏幸・高木知弘『フェーズフィールド法入門』" />

### 計算フレームワーク

- 一般に、FEM系は陰的時間積分＋Newton-Krylov＋PETSc等の線形ソルバで頑健性を確保する設計が多い。
- FFT系は半陰解法と組み合わせ、線形ソルバ無しで高速化する設計が多い。
- いずれも、数値の安定化は「モデルの物理」と「離散の構造（保存・散逸）」の両方から評価する必要がある。

## まとめと展望

保存則は支配方程式で決まり、計算の安定性は離散化にも依存する。格子幅と時間刻みに対する収束を確認したうえで、[組織の時間発展を近似するモデル](./simulation-surrogate#phase-field)の教師データを作成する。

## その他参考文献

- [Phase-Field Recommended Practices Guide: Numerical Implementation（NIST）](https://pages.nist.gov/pf-recommended-practices/bp-guide-gh/ch2-numerical-implementation.html)
- [L. Q. Chen, Applications of semi-implicit Fourier-spectral method to phase-field equations, Computer Physics Communications (1998)](https://www.sciencedirect.com/science/article/abs/pii/S001046559700115X)
- [名古屋大学 PFM 講義ノート：第11章 Phase-field法1（凝固）](https://www.material.nagoya-u.ac.jp/PFM/docs/Lecture_H20/H20_Chapter_11.pdf)
