# 磁気ダンピングの起源と強磁性共鳴線幅

強磁性共鳴の線幅には、磁化の歳差運動に伴う散逸と試料内の共鳴条件のばらつきが寄与する。電子・格子・スピン系の緩和機構を整理し、測定から求めた有効減衰定数の解釈を検討する。

## 参考ドキュメント

- [講義ノート（日本語）：スピン流・熱流相互変換とスピントロニクスの展望（LLG とギルバート緩和の説明を含む）](https://mercury.yukawa.kyoto-u.ac.jp/~bussei.kenkyu/wp/wp-content/uploads/6200-064223.pdf)
- [レビュー（英語）：Azzawi, Hindmarch, Atkinson, Magnetic damping phenomena in ferromagnetic thin-films and multilayers, J. Phys. D: Appl. Phys. 50, 473001 (2017)（オープンな PDF）](https://durham-repository.worktribe.com/output/824152)
- [基本文献（英語）：Kamberský, On the Landau–Lifshitz relaxation in ferromagnetic metals, Czech. J. Phys. B 26, 1366–1383 (1976)（ジャーナル情報）](https://doi.org/10.1007/BF01690134)

## LLG方程式とギルバート減衰

### LLG 方程式
飽和磁化方向の単位ベクトルを $\mathbf{m}=\mathbf{M}/M_s$、有効磁場を $\mathbf{H}_{\mathrm{eff}}$、磁場を A/m で表したときの磁気回転比の絶対値を $\gamma=\mu_0|\gamma_e|$（$\gamma_e$ は T 基準） とすると、Landau–Lifshitz–Gilbert (LLG) 方程式は

$$
\frac{d\mathbf{m}}{dt}
=
-\gamma\,\mathbf{m}\times \mathbf{H}_{\mathrm{eff}}
+\alpha\,\mathbf{m}\times \frac{d\mathbf{m}}{dt}
$$

である。ここで $\alpha$ はギルバート磁気ダンピング定数であり、無次元である。

異方的な結晶では、より一般にダンピングはテンソルで表されることがある。

$$
\frac{d\mathbf{m}}{dt}
=
-\gamma\,\mathbf{m}\times \mathbf{H}_{\mathrm{eff}}
+\mathbf{m}\times \boldsymbol{\alpha}\,\frac{d\mathbf{m}}{dt}
$$

### 散逸の表式
LLG に基づけば、外場が一定のときの磁気自由エネルギー密度 $E$ の時間変化として散逸パワー密度が定義できる。たとえば等方 $\alpha$ では

$$
-\frac{dE}{dt}
=
\frac{\mu_0\alpha M_s}{\gamma}\left|\frac{d\mathbf{m}}{dt}\right|^2
$$

となり、$\alpha>0$ が散逸（安定化）に対応する。

## 強磁性共鳴の線幅

### 周波数依存線幅の基本形
強磁性共鳴（FMR）では、共鳴線幅（磁場掃引で得る吸収曲線の半値全幅、単位 A/m）$\Delta H$ が緩和の指標となる。磁化と外場が平行で円歳差と近似でき、減衰が小さい場合の関係は

$$
\Delta H(\omega)=\Delta H_0+\frac{2\alpha}{\gamma}\,\omega
$$

である。$\Delta H_0$ は周波数に依らない広がり（不均一広がり、結晶方位分布、内部磁場の空間ゆらぎ等）を表し、傾きがギルバート型緩和（周波数に比例する成分）を与える。

文献・解析手法によって係数（2 の有無）は、線幅定義（吸収の半値幅、微分信号のピーク間、$\Delta H_{1/2}$ か $\Delta H_{\mathrm{pp}}$ か等）に依存する。従って、式を用いる際は採用した線幅定義と換算式を同じ資料内で統一する必要がある。

### 表面・界面効果を含む有効ダンピング
薄膜強磁性体 $F$ を非磁性金属 $N$ に接合すると、スピンポンピングにより線幅が増大し、周波数比例成分として観測されることが多い。しばしば

$$
\alpha_{\mathrm{eff}}
=
\alpha_{\mathrm{int}}+\alpha_{\mathrm{sp}}
$$

と分解され、スピンポンピング由来の寄与は

$$
\alpha_{\mathrm{sp}}
=
\frac{\gamma\hbar}{4\pi M_s t_F}\,g_{\mathrm{eff}}^{\uparrow\downarrow}
$$

と書かれる。$t_F$ は強磁性層厚、$g_{\mathrm{eff}}^{\uparrow\downarrow}$ は有効スピンミキシングコンダクタンスである。これは界面起源であるため、分類としては外因性に置かれることが多いが、周波数依存はギルバート型と同じ形をとる点が重要である。

## 電子系による緩和 {#intrinsic}

内因性ダンピングは、理想的に均一な単結晶においても残る、材料の電子状態とスピン軌道相互作用（SOC）に根差した散逸である。多くの金属強磁性体では、磁化ダイナミクスが SOC を介して電子励起（電子・正孔対）へ結合し、緩和が生じる。

### Kamberský 方式の概念
金属強磁性体の内因性ギルバート減衰は、Kamberský により散逸の線形応答として定式化され、後に torque-correlation model（トルク相関モデル）として広く用いられている。代表的な要点は次である。

- SOC がなければスピン角運動量は保存に近く、ダンピングは弱い
- SOC により磁化歳差運動は電子の軌道自由度と混成し、散乱により不可逆過程へ流れる
- ダンピングはバンド構造とフェルミ準位近傍状態密度、散乱幅（緩和時間）に強く依存する

### トルク相関（線形応答）の一般式
ダンピングは、磁化方向に関するトルク演算子 $\hat{T}_i=\partial \hat{H}/\partial \theta_i$ を用いて、広いクラスの理論で共通に

$$
\alpha_{ij}
=
\frac{\gamma}{M_s V}\lim_{\omega\to 0}\frac{1}{\omega}\,\mathrm{Im}\,\chi_{T_iT_j}(\omega)
$$

と表される。$\chi_{T_iT_j}$ はトルク同士の応答関数（相関関数）である。

バンド表示（$|n\mathbf{k}\rangle$）と散乱幅 $\eta$ を導入した実用形の一つは

$$
\alpha
=
\frac{\gamma}{\pi M_s}
\sum_{n,m}\int_{\mathrm{BZ}}\frac{d\mathbf{k}}{(2\pi)^3}
\,
\left|\langle n\mathbf{k}|\hat{T}|m\mathbf{k}\rangle\right|^2
\,
\frac{\eta\,[f(\epsilon_{n\mathbf{k}})-f(\epsilon_{m\mathbf{k}})]}
{(\epsilon_{n\mathbf{k}}-\epsilon_{m\mathbf{k}})^2+\eta^2}
$$

であり、ここで $f$ はフェルミ分布である。$\eta$ は寿命幅（散乱率）に対応し、不純物・フォノン・電子相関など多様な散乱を現象論的に含む。

この式は、次のような性質を含む。

- バンド間（$n\neq m$）遷移は $\eta$ によって共鳴幅が決まり、温度や抵抗率に対してしばしば増加傾向を示す
- バンド内（$n=m$）に対応する成分は近似の取り方によって $\alpha\propto 1/\eta$ のような振る舞いを与え得ると議論され、清浄極限での扱いは理論上の関心点である
- 結晶異方性により $\alpha(\mathbf{m})$ は磁化方向依存（テンソル化）しうる

### 温度・合金 disorder・抵抗率との関係
内因性ダンピングは、散乱幅 $\eta(T)$ を通じて温度に依存する。合金や欠陥が増えると $\eta$ が増大し、バンド間寄与が増す傾向が現れることが多い。一方で、清浄な系では別の成分が支配的となり得るため、材料ごとに支配機構が変わり得る点が重要である。

## 格子・スピン系と非局所的な緩和

### マグノン–フォノン結合によるスピン格子緩和（磁気弾性起源）

#### 磁気弾性エネルギー（連続体）
磁化方向余弦を$α_i$、ひずみを$ε_{ij}$とすると、立方晶の最低次磁気弾性エネルギー密度は

$$
E_{\mathrm{me}}
=
B_1(\alpha_1^2\varepsilon_{xx}+\alpha_2^2\varepsilon_{yy}+\alpha_3^2\varepsilon_{zz})
+
2B_2(\alpha_1\alpha_2\varepsilon_{xy}+\alpha_2\alpha_3\varepsilon_{yz}+\alpha_3\alpha_1\varepsilon_{zx})
$$

と書ける。ここで$B_1,B_2$は磁気弾性定数（エネルギー密度、$P_a$と同次元）である。変位場$u(r,t)$により

$$
\varepsilon_{ij}=\frac{1}{2}\left(\frac{\partial u_i}{\partial x_j}+\frac{\partial u_j}{\partial x_i}\right)
$$

であり、格子振動（フォノン）は時間依存ひずみとして磁化に摂動を与える。

#### 摂動論的な減衰率（フォノン浴としての見方）
磁化の小振幅運動（マグノン）をフォノン浴に結合した開放系として扱うと、マグノンモードkの減衰率はフェルミの黄金律の形で

$$
\Gamma_k
=
\frac{2\pi}{\hbar}
\sum_{q,\lambda}
\left|g_{k,q}^{(\lambda)}\right|^2
\left[
(n_{q\lambda}+1)\,\delta(\omega_k-\omega_{k-q}-\Omega_{q\lambda})
+
n_{q\lambda}\,\delta(\omega_k-\omega_{k-q}+\Omega_{q\lambda})
\right]
$$

と表される。$Ω_{qλ}$はフォノン分枝λの角周波数、$n_{qλ}$はボース分布である。結合定数$g$は$B_1,B_2$（あるいはより一般には磁気弾性テンソル）と弾性定数、密度$ρ$、音速などで決まる。したがって、磁歪（磁気弾性）が大きい材料ほど、同程度の弾性・フォノン散乱条件のもとでマグノン–フォノン散逸が強まりうる。

#### 緩和時間近似からの$α$（簡易対応）
一様モードを単一緩和時間$τ$で近似できる場合、スペクトル線幅は概ね$1/τ$に比例し、

$$
\alpha_{\mathrm{me}}
\sim
\frac{1}{\omega\,\tau_{\mathrm{mp}}}
$$

の形で見積もれる。より厳密には、磁気弾性結合で生じる散逸は「純粋な粘性型（周波数比例）」から外れる場合もあり、界面へのフォノン放射（phonon pumping）など幾何学依存の効果も含めて理論化されている。

#### 温度依存と代表的な物理像
マグノン–フォノン散逸は、(i) フォノン人口（$n_{qλ}$）、(ii) フォノンの寿命（フォノン–フォノン散乱など）、(iii) 音速と弾性の異方性、(iv) 磁気弾性定数の温度変化、により$T$依存が決まる。低温では位相空間が絞られ減衰が小さく、高温ではフォノン人口増大と寿命短縮が競合し、単純な単調関数にならないこともある。

### マグノン–マグノン相互作用による位相緩和・散逸（非線形起源）

#### 相互作用の由来
連続体の磁気自由エネルギーには、交換・双極子相互作用・結晶異方性などが含まれる。これらは小振幅線形化では独立モードを与えるが、有限振幅ではマグノン間の散乱（3マグノン、4マグノン過程）を生み、エネルギーが別のモード群へ流れることで観測上の線幅増大（有効ダンピング）を生む。

#### 4マグノン散乱の基本式
4マグノン過程を支配する相互作用ハミルトニアンを$H_{4m}$とすると、あるモード0の減衰率は、概念的に

$$
\Gamma_{0}^{(4m)}
\propto
\sum_{k_1,k_2,k_3}
|V_{0,k_1;k_2,k_3}|^2
\,\delta(\omega_0+\omega_{k_1}-\omega_{k_2}-\omega_{k_3})
\,\mathcal{F}(n)
$$

と書ける。$V$は相互作用頂点、$F(n)$は占有数の組合せである。温度上昇でマグノンの占有数が増えると散乱過程の寄与が大きくなり、非線形寄与が顕在化しやすい。これは電子励起を主役に置かない内因性経路として整理できるが、実験的には振幅（励起強度）依存として現れることが多い。

### 空間非一様磁化が作る内部スピン流による非局所ダンピング（$q$依存の内因性）

#### 位置づけ
磁化が空間的に変化すると、交換によりスピンの角運動量流束（内部スピン流）が生じる。内部スピン流は散乱や緩和により不可逆に消散し、結果として「局所$α$」では表しにくい追加の減衰が出る。これは界面スピンポンピングとは異なり、単一磁性体内部だけで成立するため、内因性の一部として扱われることがある。

#### 代表的な形：$q^2$ 項
長波長スピン波の範囲では、有効ギルバート定数を波数で展開し、

$$
\alpha_{\mathrm{eff}}(q)
=
\alpha_0+\eta\,q^2+\mathcal{O}(q^4)
$$

と表すことが多い。$η$ は非局所ダンピング係数であり、材料の電子輸送・スピン拡散・交換強度など（モデルにより）で決まる。ドメインウォール、スキルミオン、短波長マグノンでは $q$ が大きくなり、この寄与が無視できなくなる。

#### トルク相関型との関係
非局所ダンピングのミクロ導出には電子自由度が顔を出す場合も多いが、主題は「一様FMRの$α$」ではなく「テクスチャやスピン波に固有の追加減衰」である点にある。したがって、SOC媒介の一様電子励起モデルとは異なる観測指標（波数依存、テクスチャ依存）で整理するのが有効である。

### 温度ゆらぎと縦磁化緩和（LLB的描像）

#### 横緩和と縦緩和
LLGは|$M$|一定を前提に横方向（歳差）緩和を与える。一方、高温や強励起では|$M$|自体が揺らぎ、縦方向（長さ方向）の緩和が観測ダイナミクスに影響する。これを扱う現象論としてLandau–Lifshitz–Bloch（LLB）方程式が用いられ、横緩和係数と縦緩和係数が独立に入る。

#### 有効 $α$ への投影
LLBでは温度依存の緩和パラメータ（例：$λ_⊥, λ_∥$）により、FMR線幅や過渡応答が変化し、結果として“有効$α$”がTで大きく変わる。特に$T_c$近傍では縦ゆらぎが強く、臨界的な緩和増大（または緩和時間の伸長）が出ることがある。これは電子励起スペクトルを主役に置かずとも、統計力学的なスピンゆらぎの側から散逸を理解する枠組みである。

## 内因性の緩和機構

表1：SOC媒介の電子励起以外を主役に置く内因性ダンピングの整理

| 区分 | 主役の自由度 | 代表的な数式の形 | 依存性の目安 | どの観測量に出やすいか |
|---|---|---|---|---|
| マグノン–フォノン | フォノン | $\Gamma_k$が黄金律の和、$\alpha\sim 1/(\omega\tau_{\mathrm{mp}})$ | 磁気弾性定数、弾性、音速、フォノン寿命、$T$ | FMR線幅のT依存、薄膜で異方的$α$、マグノン減衰 |
| マグノン–マグノン（非線形） | マグノン | $\Gamma\propto V^2\delta(\sum\omega)\mathcal{F}(n)$ | 励起強度、$T$、双極子・交換・異方性の強さ | 高出力FMR、スピン波分光での増幅・不安定 |
| 非局所ダンピング（内部スピン流） | 非一様磁化（テクスチャ） | $\alpha(q)=\alpha_0+\eta q^2$ | 交換長、スピン拡散、短波長モード | スピン波のk依存線幅、DW/Skの運動の粘性 |
| 縦磁化緩和（LLB） | 温度ゆらぎ | 横・縦緩和係数が別に入る | $T$（特に$T_c$近傍）、励起強度 | 温度依存FMR、超高速磁化ダイナミクス |

## 磁気弾性結合の寄与

磁歪定数（例：$λ_{100}, λ_{111}$）や磁気弾性定数（$B_1,B_2$）が大きいことは、静的には磁化回転に伴う格子ひずみの大きさを意味する。動的には、磁化歳差運動が時間依存ひずみを駆動し、逆に格子振動が磁化に摂動を与えうるため、マグノン–フォノン散逸の結合定数gが大きくなる方向に働く。したがって、

$$
\text{大きい磁歪（大きい磁気弾性）}
\Rightarrow
\text{強いスピン格子結合}
\Rightarrow
\alpha_{\mathrm{me}} \text{ が増えうる}
$$

という連鎖が成立しうる。ただし、実際の大小関係はフォノン寿命・欠陥散乱・薄膜の境界条件などにも強く依存し、磁歪が大きいのに$α$が必ず大きいとは限らない。

## 外因性の広がり

外因性は、磁化が完全に一様ではないこと、内部磁場が空間的に一定ではないこと、電磁的結合が試料外部へ開くことなどにより生じる、線幅の増大や見かけの緩和である。FMR の線幅解析では、周波数比例成分に混入して $\alpha$ を過大評価する要因になり得る。

### 不均一広がり（$\Delta H_0$）
局所的な異方性定数、飽和磁化、磁気的体積分率の空間ゆらぎにより、共鳴条件が位置ごとにずれて線幅が生じる。これは周波数に依らない成分として現れやすく、

$$
\Delta H(\omega)=\Delta H_0 + (\mathrm{周波数依存項})
$$

の $\Delta H_0$ に主として入る。

### 二マグノン散乱（two-magnon scattering）
表面粗さ、界面周期欠陥、転位、グレイン境界などがあると、均一モード（$\mathbf{k}=0$）が有限波数スピン波（$\mathbf{k}\neq 0$）へ散乱され、線幅が増大する。二マグノン散乱は、材料・膜質・方位によって強く変わり、周波数依存が単純な一次関数からずれることがあるため、内因性 $\alpha$ と区別する手掛かりとなる。

### スピンポンピング（界面起源の追加ギルバート項）
スピンポンピングによる $\alpha_{\mathrm{sp}}$ は界面起源であり外因性に分類されることが多い。実験的には膜厚依存（$1/t_F$）が強い識別子となる。

### 渦電流損・放射（radiative）損
導電性試料では、時間変化磁束により渦電流が誘起され、電磁エネルギーがジュール熱として散逸する。さらに、共鳴時に導波路・共振器へ電磁エネルギーが再放射される効果（放射損）も現れ得る。これらは試料形状、導電率、測定系の結合条件に依存し、薄膜・厚膜で顕著さが変わる。

## 内因性と外因性の比較

| 区分 | 主因 | 観測上の特徴 | 主な依存性 | 理論・計算での扱い |
|---|---|---|---|---|
| 内因性 | SOC を介した電子励起と散乱 | しばしば $\Delta H\propto \omega$ の成分として現れる | バンド構造、$N(E_F)$、散乱幅 $\eta(T)$、磁化方向 | トルク相関、線形応答、Kubo 形式、Green 関数 |
| 外因性（不均一） | 内部磁場の空間分布 | $\Delta H_0$ として周波数に依らず残る | 膜質、組成揺らぎ、応力・異方性分布 | 実空間モデル、分布関数、統計的平均 |
| 外因性（二マグノン） | 欠陥により $\mathbf{k}=0$ が $\mathbf{k}\neq 0$ へ散乱 | 方位依存、周波数依存が直線から外れることがある | 表面粗さ、欠陥スペクトル、膜厚 | スピン波分散と散乱理論 |
| 外因性（スピンポンピング） | 界面からの角運動量流出 | $1/t_F$ で増大しやすい、直線傾きとして現れる | 界面、隣接層、スピン拡散長 | スピン混合コンダクタンス、散乱理論 |
| 外因性（渦電流・放射） | 電磁誘導による散逸 | 厚み・導電率・測定系結合に強く依存 | $\sigma$、試料寸法、導波路条件 | マクスウェル方程式との連成 |

## 線幅の周波数・角度・膜厚依存性

### 周波数掃引と分解
最も基本的には、複数周波数で FMR を測定し、$\Delta H$ を $\omega$ に対して線形近似して

- 切片：$\Delta H_0$
- 傾き：$\alpha_{\mathrm{eff}}$

を得る。ただし、二マグノン散乱や測定系放射損がある場合、単純直線から外れるため、周波数範囲を変えて整合性を確認することが重要である。

### 膜厚依存
スピンポンピングが支配的なら

$$
\alpha_{\mathrm{eff}}(t_F)=\alpha_{\mathrm{int}}+\frac{C}{t_F}
$$

のような依存が現れやすい。$C$ から $g_{\mathrm{eff}}^{\uparrow\downarrow}$ を推定する流れへ接続できる。

### 角度依存
二マグノン散乱は結晶方位や磁化角度に敏感であることが多い。角度依存線幅が特定の角度で増大する場合、均一なギルバート項だけでは説明できない可能性が高い。

同じ試料でも、測定方位と周波数帯を変えれば二マグノン散乱などの寄与が変わり得る。周波数に対して直線に見える範囲だけで内因性の寄与を決めることは難しい。膜厚系列や隣接層の異なる試料を用い、同じ線幅定義で比較する。

## まとめと展望

線幅の傾きから得る定数には界面や測定系の寄与も含まれ得る。[電子系の第一原理計算](./damping-vasp)と比較するには、温度、磁化方向、散乱条件に加え、実験で分離できた寄与を明記する。

## その他参考文献

- [竹内健太, スピントロニクス理論ノート（LLG、ダンピングの基礎を含む）, 日本語](https://www.sk.tsukuba.ac.jp/~takeuchi/?SpintronicsTheory)
- [東北大学 学位論文・資料（磁気緩和・緩和現象に関する理論的整理を含む）, 日本語](http://hdl.handle.net/10097/38690)
- [Simon Streib, Hedyeh Keshtgar, Gerrit E. W. Bauer, Damping of magnetization dynamics by phonon pumping, arXiv:1804.07080, 英語](https://arxiv.org/abs/1804.07080)
- [Tserkovnyak, Brataas, Bauer, Enhanced Gilbert Damping in Thin Ferromagnetic Films, Phys. Rev. Lett. 88, 117601 (2002)](https://doi.org/10.1103/PhysRevLett.88.117601)
- [Tserkovnyak, Brataas, Bauer, Spin pumping and magnetization dynamics in metallic multilayers, Phys. Rev. B 66, 224403 (2002)](https://doi.org/10.1103/PhysRevB.66.224403)
- [Brataas, Tserkovnyak, Bauer, Halperin, Spin battery operated by ferromagnetic resonance, Phys. Rev. B 66, 060404(R) (2002)](https://doi.org/10.1103/PhysRevB.66.060404)
- [Gilmore, Idzerda, Stiles, Identification of the Dominant Precession-Damping Mechanism in Fe, Co, and Ni by First-Principles Calculations, Phys. Rev. Lett. 99, 027204 (2007)](https://doi.org/10.1103/PhysRevLett.99.027204)
- [Fähnle, Steiauf, Illg, Gilbert damping in itinerant ferromagnets, J. Phys.: Condens. Matter 23, 493201 (2011)](https://doi.org/10.1088/0953-8984/23/49/493201)
- [日本語講義資料：東京シティ大学 講義ノート（LLG とギルバート減衰の導出を含む）](https://www.comm.tcu.ac.jp/quantum-device/semicon4/notes/note14.pdf)
- [東北大学資料（日本語）：磁気緩和に関する理論研究（スピンポンピングと緩和の説明を含む）](https://www.csrn.tohoku.ac.jp/old/uploads/pdf/20210721062821_1762539142.pdf)
- [William K. Peria et al., Magnetoelastic Gilbert damping in magnetostrictive thin films, Phys. Rev. B 103, L220403 (2021)](https://doi.org/10.1103/PhysRevB.103.L220403)
- [Martin A. W. Schoen et al., Ultra-low magnetic damping of a metallic ferromagnet, arXiv:1512.03610（超低ダンピングの実験・理論整理）](https://arxiv.org/abs/1512.03610)
- [H. Suhl, Theory of the magnetic damping constant（非線形過程・スピン波不安定性に関する古典的整理）](https://boulderschool.yale.edu/sites/default/files/files/suhl_ieee.pdf)
- [I. Kurniawan, Theoretical Study on Finite Temperature Effect in Spin ...（ギルバートダンピングや温度効果の整理を含む学位論文）, 英語](https://tsukuba.repo.nii.ac.jp/record/2008300/files/DA010764.pdf)
- [Justin M. Shaw, Ultra-low magnetic damping in metallic（レビュー資料）, 英語](https://www.nims.go.jp/mmu/att/F6.pdf)
