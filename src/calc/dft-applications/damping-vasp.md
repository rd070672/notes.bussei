# 磁気ダンピングの第一原理計算

磁気ダンピングの電子系に由来する寄与は、磁化の運動に対する電子系のトルク応答から評価できる。VASPの電子状態を用いる方法とKKRグリーン関数法について、同じ応答関数を計算するための入力と収束条件を整理する。

## 参考ドキュメント

- [H. Ebert et al., Ab Initio Calculation of the Gilbert Damping Parameter via the Linear Response Formalism, Phys. Rev. Lett. 107, 066603 (2011).](https://epub.uni-regensburg.de/24331/1/H_EbertPRL107.pdf)
- [VASP Wiki: LWANNIER90（VASP→Wannier90インターフェース）](https://vasp.at/wiki/LWANNIER90)

## ダンピングテンソルと磁化方向

単位磁化ベクトルを $\mathbf{m}=\mathbf{M}/M_s$、有効磁場を $\mathbf{H}_\mathrm{eff}$、ジャイロ磁気比を $\gamma$ とすると、Landau–Lifshitz–Gilbert（LLG）方程式は

$$
\frac{d\mathbf{m}}{dt}
=
-\gamma\,\mathbf{m}\times\mathbf{H}_\mathrm{eff}
+
\alpha\,\mathbf{m}\times\frac{d\mathbf{m}}{dt}
$$

である。$\alpha$ が無次元のギルバート磁気ダンピング定数であり、エネルギー散逸の強さを表す。

低対称（薄膜、界面、異方性の大きい結晶）では $\alpha$ は一般にテンソルとなり、

$$
\frac{d\mathbf{m}}{dt}
=
-\gamma\,\mathbf{m}\times\mathbf{H}_\mathrm{eff}
+
\mathbf{m}\times\left(\boldsymbol{\alpha}\,\frac{d\mathbf{m}}{dt}\right)
$$

の形で書かれる。立方晶バルクで等方的近似が成り立つ場合はスカラー $\alpha$ に還元できる。

## スピン軌道相互作用と散乱

ギルバートダンピングは、磁化のゆっくりした歳差運動（$\omega\to 0$）が電子系へ角運動量とエネルギーを移し、散乱により不可逆に散逸する現象として理解できる。SOCが無い極限ではスピン角運動量は保存しやすく、均一モード（Kittel mode）の散逸は起こりにくい。SOCがあると、スピンは軌道自由度を介して格子（不純物・格子振動）へ結合し、散逸チャネルが開く。

この考え方は、磁歪・磁気異方性・ダンピングがいずれもSOCの行列要素とエネルギー分母に支配される、という統一的な見方につながる。磁歪や磁気異方性が「エネルギーのSOC起源の異方性」を見るのに対し、ダンピングは「緩和（散乱）を含む線形応答としての散逸」を見る量である。

## トルク相関と低周波極限

### 線形応答としての表現
ダンピングは、横スピン帯磁率（あるいはトルク相関関数）の低周波極限として表される。概念的には

$$
\alpha_{\mu\nu}
\propto
\lim_{\omega\to 0}\frac{1}{\omega}\,\mathrm{Im}\,\chi_{\mu\nu}(\omega)
$$

の形であり、$\chi_{\mu\nu}$ は適切な演算子（トルク、スピン）の応答関数である。

### SOC由来トルク演算子
SOCハミルトニアンを

$$
\hat{H}_\mathrm{SO}=\xi(\mathbf{r})\,\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}
$$

と表す（$\xi$ は位置依存のSOC強度、PAWでも実効的に同様の演算子が定義される）とき、電子スピンに働くトルクは

$$
\hat{\mathbf{T}}
=
\frac{1}{i\hbar}\,[\hat{\mathbf{S}},\hat{H}_\mathrm{SO}]
$$

で定義できる。磁化方向の微小回転に対するエネルギー変化を与える演算子として
$\hat{T}_\mu=\partial \hat{H}/\partial u_\mu$（$u_\mu$ は回転の一般化座標）と書く流儀もあり、両者は同等の物理内容を表す。

### 代表的な数値評価式（一定幅 $\eta$ の導入）
準粒子の有限寿命（散乱）を、1粒子スペクトルのローレンツ幅 $\eta$ として表すと、トルク相関モデルに基づくギルバートダンピング（テンソル）は次の形で書かれる：

$$
\alpha_{\mu\nu}
=
\frac{g}{\pi M_s}
\sum_{\mathbf{k}} w_{\mathbf{k}}
\sum_{n,m}
\langle n\mathbf{k}|\hat{T}_\mu|m\mathbf{k}\rangle
\langle m\mathbf{k}|\hat{T}_\nu|n\mathbf{k}\rangle
\,
\frac{\eta^2}{
\left[(\varepsilon_{n\mathbf{k}}-E_F)^2+\eta^2\right]
\left[(\varepsilon_{m\mathbf{k}}-E_F)^2+\eta^2\right]
}
$$

ここで、
- $|n\mathbf{k}\rangle$ はSOC込みKohn–Sham固有状態（スピノル）である。
- $\varepsilon_{n\mathbf{k}}$ は固有値、$E_F$ はフェルミ準位である。
- $w_{\mathbf{k}}$ はブリルアンゾーン積分の重みである。
- $M_s$ は単位体積当たりの飽和磁化である（VASPの磁気モーメントを体積で割り、SI単位に換算する）。
- $g$ はランデ$g$因子であり、しばしば $g\approx 2$ として扱われる。

幅 $\eta$ と緩和時間 $\tau$ の対応は、簡約化したローレンツ模型では

$$
\eta \sim \frac{\hbar}{2\tau}
$$

として用いられることが多い。抵抗率や温度依存を厳密に取り込むには、散乱の微視的模型（不純物、格子振動、スピン揺らぎ）を別途組み込む必要がある。

### 表式の分解（バンド内・バンド間）
上式の $n=m$ 成分は「バンド内（intraband）」、$n\neq m$ は「バンド間（interband）」として整理される。金属では両方が寄与し、$\eta$ の大きさにより支配的な項が変化する。温度や不純物濃度で $\alpha$ が増減する傾向は、この $\eta$ 依存性とSOC行列要素の分布（フェルミ面近傍の状態密度・混成）から理解される。

表1：トルク相関モデルで現れる量と意味
| 記号 | 次元 | 意味 |
|---|---|---|
| $\alpha$ | 1 | 無次元ダンピング定数 |
| $\hat{T}_\mu$ | エネルギー | SOCに由来するトルク演算子（回転に対する微分、または交換子） |
| $M_s$ | A/m | 飽和磁化（体積密度） |
| $\eta$ | eV（またはJ） | スペクトル幅（散乱の効果を表す） |
| $E_F$ | eV | フェルミ準位 |
| $w_{\mathbf{k}}$ | 1 | $\mathbf{k}$点重み（BZ積分） |

## VASPの電子状態計算

### SOC込み非共線DFTの基本
VASPでSOCを扱うには、非共線（noncollinear）形式のスピノル波動関数を用いる設定が基本である。代表的には以下を用いる。

- SOCを有効化：`LSORBIT = .TRUE.`
- 磁化方向（スピン量子化軸）の指定：`SAXIS = (s_x, s_y, s_z)`
- 非共線の利用：`LNONCOLLINEAR = .TRUE.`（VASPの設定により自動的に必要になる場合もある）
- 対称操作の扱い：磁化方向を固定した比較（異方性や応答）では対称性が結果を混同させ得るため、対称の扱いを慎重に揃える。

磁気異方性（MAE）の計算でも同様に、磁化方向を変えたSOC計算を高精度に比較する手順が広く用いられる。ダンピング評価でも、基礎となる固有状態は同種のSOC計算で得る。

### 自己無撞着（NSCF）で密な$\mathbf{k}$点を用いる理由
トルク相関式はフェルミ準位近傍の状態に極めて敏感であり、ブリルアンゾーン積分の精度が支配的になる。そこで、(i) まず適度な$\mathbf{k}$点でSCF計算により電荷密度を収束させ、(ii) 収束した電荷密度を固定して非常に密な$\mathbf{k}$点でNSCF計算を行い、固有値・固有ベクトルを高密度に得る、という流れが有効である。

VASPでは固定電荷密度でのNSCFに `ICHARG = 11` を用いることが多い。これにより密な$\mathbf{k}$点での電子状態を、SCF反復の不安定さを避けて生成できる。

### 必要となる出力
後処理でトルク行列要素やバンド情報を扱うため、少なくとも以下が必要になる。
- SOC込みの固有値 $\varepsilon_{n\mathbf{k}}$（EIGENVAL、vasprun.xml等）
- SOC込みの波動関数（WAVECAR）
- フェルミ準位 $E_F$、全磁気モーメント（OUTCAR）
- セル体積 $V$（POSCAR/OUTCAR）

表2：VASP出力から得る量と後処理での用途
| VASP出力 | 含まれる主な情報 | 用途 |
|---|---|---|
| OUTCAR | $E_F$、磁気モーメント、体積、設定 | $M_s$換算、条件の整合 |
| WAVECAR | スピノル波動関数 | 演算子行列要素（トルク等）の評価 |
| vasprun.xml | 固有値、占有、DOS関連 | バンド・フェルミ準位の整合、補助解析 |
| EIGENVAL/PROCAR | 固有値、射影 | フェルミ面付近の状態の理解 |

## Wannier補間とトルク行列要素

### Wannier補間の利点
トルク相関式の $\mathbf{k}$点和は非常に密な格子を要求し、直接VASPでその全点の波動関数を扱うと計算資源が大きくなる。そこで、比較的粗い$\mathbf{k}$点で得た第一原理バンドを、最大局在ワニエ関数（MLWF）により実空間ハミルトニアンへ写像し、任意に密な$\mathbf{k}$点で高速に内挿する方法が用いられる。

### VASPのWannier90インターフェース
VASPは `LWANNIER90 = .TRUE.` によりWannier90用の入力（`wannier90.win`）と重なり行列（`wannier90.mmn`）、射影（`wannier90.amn`）、固有値（`wannier90.eig`）等を作成する。`LWRITE_UNK = .TRUE.` を併用すると `UNK` 系ファイル（ブロッホ関数格子表現）も出力できる。

その後、Wannier90でMLWFを構築し、実空間ハミルトニアン $H_{ij}(\mathbf{R})$（`seedname_hr.dat`）を得る。SOC込み計算ではスピノル（spinor）としての取り扱いが本質となるため、Wannier化の範囲（バンド窓）と射影の設計が重要である。

### トルク行列要素をWannier基底へ写像する考え方
トルク演算子 $\hat{T}_\mu$ のバンド表示行列要素 $T_{nm}^{(\mu)}(\mathbf{k})=\langle n\mathbf{k}|\hat{T}_\mu|m\mathbf{k}\rangle$ を得られる場合、Wannier基底への変換により

$$
T^{(\mu)}_{ij}(\mathbf{k})
=
\left[U^\dagger(\mathbf{k})\,T^{(\mu)}(\mathbf{k})\,U(\mathbf{k})\right]_{ij}
$$

と書ける（$U(\mathbf{k})$ はBloch→Wannierのユニタリ変換）。この $T^{(\mu)}_{ij}(\mathbf{k})$ を密な$\mathbf{k}$点に内挿できれば、トルク相関式の評価が可能となる。

実装としては、(i) VASP波動関数から直接 $T_{nm}^{(\mu)}(\mathbf{k})$ を計算してWannier化する方法、(ii) SOC演算子の形を用いてWannierハミルトニアンからトルクを構成する方法、などが研究で用いられている。いずれも「VASPでSOC込み電子状態を得る」ことが前提である。

## 飽和磁化と規格化

VASPが与える全磁気モーメントを $\mu_\mathrm{cell}$（単位：$\mu_B$）、セル体積を $V_\mathrm{cell}$（単位：Å$^3$）とする。これをSIの磁化（A/m）に換算するには、

$$
M_s
=
\frac{\mu_\mathrm{cell}\,\mu_B}{V_\mathrm{cell}}
$$

である。ただし単位換算として
- $\mu_B = 9.2740100783\times 10^{-24}\ \mathrm{A\,m^2}$
- $1\ \mathrm{Å}^3 = 10^{-30}\ \mathrm{m^3}$

を用い、

$$
M_s[\mathrm{A/m}]
=
\frac{\mu_\mathrm{cell}[\mu_B]\times 9.2740\times 10^{-24}}{V_\mathrm{cell}[\mathrm{Å^3}]\times 10^{-30}}
=
9.2740\times 10^{6}\,
\frac{\mu_\mathrm{cell}[\mu_B]}{V_\mathrm{cell}[\mathrm{Å^3}]}
$$

と簡約できる。

表3：よく使う定数
| 量 | 値 |
|---|---|
| $\mu_B$ | $9.2740100783\times 10^{-24}\ \mathrm{A\,m^2}$ |
| $\hbar$ | $1.054571817\times 10^{-34}\ \mathrm{J\,s}$ |
| $1\ \mathrm{Å}^3$ | $10^{-30}\ \mathrm{m^3}$ |

## 波数点とスペクトル幅の収束

### $\mathbf{k}$点密度
金属の $\alpha$ はフェルミ面近傍の微細構造に敏感であるため、$\mathbf{k}$点密度が不十分だと値が大きく変動し得る。Wannier補間による超高密度評価（同一のMLWFを用いた内挿）が、値の安定化に寄与する。

### バンド窓（Wannier化の範囲）
トルク相関式は $n,m$ の二重和を持つため、フェルミ準位近傍のバンドだけでなく、SOCで強く混成する周辺バンドも窓に含める必要がある。窓が狭いとSOC混成の寄与を欠き、窓が広すぎるとWannier化が不安定になり得るため、材料ごとに整合の良い窓設計が要る。

### 幅 $\eta$ の物理的意味
一定幅 $\eta$ は「散乱の代表値」を粗視化したものであり、温度・不純物・格子振動・スピン揺らぎの影響を一つのパラメータで表す。第一原理から $\eta$ を直接決めることは一般には難しく、抵抗率や寿命推定（あるいは複数 $\eta$ の走査）により議論することが多い。

## KKRグリーン関数法 {#kkr}

### 1電子グリーン関数
KKR法は、1電子グリーン関数 $\hat{G}(E)$ を中心に電子状態を記述する。相対論（Dirac）形式を用いる場合、スピノルを扱い、SOCは基礎方程式に内包される。

エネルギー $E$ に対して、（概念的に）

$$
\hat{G}(E)=\left(E-\hat{H}+i0^+\right)^{-1}
$$

である。表面・界面、希薄不純物、無秩序合金など、周期性が部分的または統計的にしか成り立たない系でも、グリーン関数と散乱理論で扱える点がKKR法の特徴である。

### 多重散乱（t行列と散乱路演算子）
KKRでは単一サイト散乱を表す $t$ 行列と、サイト間散乱の総和を表す散乱路演算子（scattering path operator）$\boldsymbol{\tau}$ を用いて、

- 単一サイト：$t_i(E)$
- サイト間の多重散乱：$\tau_{ij}(E)$

として電子状態を構成する。計算上は角運動量展開（$l_\mathrm{max}$ まで）とエネルギー積分（複素エネルギー積分を含む）で表現される。

### 無秩序合金とCPA
無秩序合金では、配置平均（configurational average）$\langle\cdots\rangle_c$ を導入し、CPA（coherent potential approximation）により有効媒質を構成して平均グリーン関数を得る。輸送・応答量では、二粒子相関に由来する頂点補正（vertex corrections）が重要になる場合がある。

## グリーン関数によるトルク相関

### Kubo–Greenwood型（グリーン関数表示）
温度ゼロ近傍の金属で広く用いられる形として、遅延グリーン関数を $G^+(E)$ とし、スペクトル演算子を

$$
\hat{A}(E)= -\frac{1}{\pi}\,\mathrm{Im}\,\hat{G}^+(E)
$$

とおくと、ダンピングテンソルは（規約定数をまとめて）

$$
\alpha_{\mu\nu}
=
\frac{g}{\pi M_s}
\left\langle
\mathrm{Tr}\left[
\hat{T}_\mu\,\mathrm{Im}\,\hat{G}^+(E_F)\,
\hat{T}_\nu\,\mathrm{Im}\,\hat{G}^+(E_F)
\right]
\right\rangle_c
$$

の形で表される。ここで $g$ はランデ因子、$E_F$ はフェルミ準位、$\langle\cdots\rangle_c$ は（必要に応じて）配置平均である。

この式は導電率のKubo–Greenwood式に似た構造を持ち、KKRグリーン関数法では $\hat{G}$ を多重散乱で直接扱えるため、無秩序合金や不純物、表面・界面へ自然に拡張できる。

### 散乱（寿命）とスペクトル幅 $\eta$
実計算では、$\mathrm{Im}\,G^+(E)$ を数値的に安定に扱うため、エネルギーに微小な虚部 $\eta$ を導入し、

$$
\hat{G}^+(E)\to \hat{G}(E+i\eta)
$$

とすることが多い。$\eta$ は準粒子寿命 $\tau$ と

$$
\eta \sim \frac{\hbar}{2\tau}
$$

の対応で理解される。KKR-CPAでは化学的無秩序が散乱源として内在し、さらに有限温度の格子振動散乱を「合金類推模型（alloy-analogy model）」で取り込む展開が用いられる。

## 配置平均と頂点補正

### 配置平均の位置づけ
無秩序合金では $\alpha$ は二つの演算子（トルク）と二つのグリーン関数からなる二粒子量であり、単純な平均 $\langle G\rangle$ のみでは不十分となる場合がある。そこで

- バブル項（平均グリーン関数のみ）
- 頂点補正（vertex corrections）

の和として配置平均を評価する。

### 頂点補正が重要になる状況
頂点補正は、散乱の相関を適切に数え上げる補正であり、濃度依存や不純物散乱が支配的な系で定量的に効くことがある。KKR-CPAは輸送理論と同様の枠組みで頂点補正を導入できるため、合金のダンピングに強い。

## SPR-KKRによる計算手順

### 基底状態（相対論KKR）計算
1. 結晶構造（格子定数、原子座標、占有）を与える
2. 自己無撞着計算により有効ポテンシャルと交換分裂を収束させる（相対論形式）
3. $E_F$、スピン磁気モーメント、全磁化などを得る

### 合金・無秩序の取り扱い
- 無秩序合金：CPAで占有を指定し、配置平均グリーン関数を得る
- 希薄不純物：KKRのグリーン関数埋め込み（embedding）やCPA極限として扱える場合がある
- 有限温度：格子振動を合金類推模型で散乱として導入する展開が使われる

### ダンピング（線形応答）の評価
収束したポテンシャルとグリーン関数表現を入力として、トルク相関式を数値評価する。評価は概念的に

- $\hat{T}_\mu$ の行列要素
- $E_F$ 近傍の $\mathrm{Im}\,G(E_F)$
- 配置平均（CPA＋必要なら頂点補正）
- ブリルアンゾーン積分（$\mathbf{k}$点和、または等価な表現）

から構成され、結果として $\alpha_{\mu\nu}$ を得る。

表1：SPR-KKRでの主要な強み（ダンピング計算の観点）
| 対象 | KKRグリーン関数の利点 |
|---|---|
| 無秩序合金 | CPAで統計平均を直接扱える |
| 不純物・希薄ドープ | 埋め込みやCPA極限で散乱を自然に表現できる |
| 表面・界面 | 半無限系・層状系へ拡張しやすい |
| 応答・輸送量 | Kubo形式と整合し、頂点補正を組み込みやすい |

## 角運動量とエネルギー分解能

ダンピング式はフェルミ準位近傍の状態へ強く重み付けされるため、以下の量が結果の安定性に直結する。

### エネルギー分解能と幅 $\eta$
$E_F$ 近傍のスペクトル関数 $\mathrm{Im}\,G(E)$ をどの程度の分解能で扱うかが重要である。$\eta$ を小さくするとフェルミ面の微細構造に敏感となり、$\eta$ を大きくすると散乱が強い系に対応するが、微細構造の情報は平均化される。

### 角運動量カットオフ $l_\mathrm{max}$
KKRは角運動量展開の切断で精度が変わる。特にSOCと$d$軌道混成（あるいは$f$系）では、$l_\mathrm{max}$ の選択がトルク行列要素に影響し得る。

### $\mathbf{k}$点積分（周期系の場合）
周期系で $\mathbf{k}$ 表現を用いる場合、$\mathbf{k}$点密度が $\alpha$ の精度を支配する。フェルミ面が複雑な遷移金属では、積分誤差が残りやすい。

表2：数値精度に関係する代表パラメータ
| パラメータ | 物理的意味 | 過小設定の影響 |
|---|---|---|
| $\eta$ | 散乱（寿命）の粗視化 | フェルミ面構造の過敏・数値不安定、または過度な平均化 |
| $l_\mathrm{max}$ | 角運動量展開の切断 | SOC混成とトルク行列要素の不足 |
| エネルギー点数 | 積分・スペクトル分解能 | $E_F$ 近傍の寄与の取りこぼし |
| $\mathbf{k}$点密度 | BZ積分精度 | フェルミ面寄与の誤差 |

## 元素別・軌道別の寄与

### バンド内・バンド間の寄与
トルク相関式は、同一状態内（intraband）と異なる状態間（interband）の遷移として整理できる。散乱が弱い極限と強い極限で支配項が入れ替わり得るため、$\eta$ 依存性を追うことで支配機構の理解につながる。

### 元素・サイト・軌道寄与
相対論KKRでは、サイトごとの散乱行列（部分波）に分解できるため、
- 重元素添加でSOCが増したときの $\alpha$ 変化
- $d$ 状態密度のフェルミ準位近傍増加と $\alpha$ の相関
などを、行列要素とエネルギー分母の両面から検討しやすい。

### 非共線・波数依存ダンピング
テクスチャ（スピンらせん、磁壁、スキルミオンなど）では、ダンピングは一様モード（$\mathbf{q}=0$）の $\alpha$ から拡張され、波数依存テンソル $\alpha(\mathbf{q})$ が現れる。KKR線形応答はこの拡張にも適用され、非共線磁性の散逸の増減を議論できる。

## 同一系での照合

まず規則結晶で組成、格子定数、磁化方向と磁気モーメントの規格化をそろえる。散乱幅を一定にして波数点の収束を求め、幅を変えるごとに再確認する。無秩序合金では、化学的な散乱と数値積分のために加えた虚部を区別し、配置平均と頂点補正の条件を併記する。

## まとめと展望

計算値の比較には、散乱模型とトルク演算子の定義、単位胞あたりの磁化の規格化が必要である。[強磁性共鳴の線幅](./damping-mechanism)には、ここで扱った電子系以外の寄与も含まれる。

## その他参考文献

- [Akimasa Sakuma, Microscopic Theory of Gilbert Damping for Transition Metal Systems, Journal of the Magnetics Society of Japan 37(6) (2013).](https://doi.org/10.3379/msjmag.1310R001)
- [S. Mankovsky, D. Ködderitzsch, G. Woltersdorf, H. Ebert, First-principles calculation of the Gilbert damping parameter via the linear response formalism with application to magnetic transition-metals and alloys (arXiv版は全文参照が容易).](https://arxiv.org/pdf/1301.2114)
- V. Kamberský, On the Landau–Lifshitz Relaxation in Ferromagnetic Metals, Czech. J. Phys. B 26, 1366–1383 (1976).
（出版社ページ等：入手経路により異なる）
- [P. Bruno, Tight-binding approach to the orbital magnetic moment and magnetic anisotropy of transition-metal monolayers, Phys. Rev. B 39, 865 (1989).](https://journals.aps.org/prb/abstract/10.1103/PhysRevB.39.865)
- Wannier90 Documentation（ユーザーガイド／ファイル仕様）
https://wannier90.readthedocs.io/
https://wannier.org/support/
- [VASP Wiki: LWANNIER90_RUN（Wannier90をlibrary modeで実行）](https://www.vasp.at/wiki/index.php/LWANNIER90_RUN)
- [VASP Best Practices: ICHARG=11（固定電荷密度のNSCF）](https://enccs.github.io/vasp-best-practices/fcc_Si_DOS/)
- [D. Thonig et al., Magnetic moment of inertia within the torque-torque correlation model, Sci. Rep. 7, 15648 (2017).](https://www.nature.com/articles/s41598-017-01081-z)
- [VASP Wiki（SOC・非共線磁性の設定に関する各ページ）](https://vasp.at/wiki/)
- [S. Mankovsky et al., First-principles calculation of the Gilbert damping parameter…, Phys. Rev. B 87, 014430 (2013).](https://link.aps.org/doi/10.1103/PhysRevB.87.014430)
- [The Munich SPR-KKR program package（機能概要：合金のGilbert damping等）](https://www.ebert.cup.uni-muenchen.de/old/index.php?Itemid=20&func=startdown&id=565&lang=en&option=com_remository)
- [S. Mankovsky, S. Wimmer, H. Ebert, Gilbert damping in noncollinear magnetic systems, Phys. Rev. B 98, 104406 (2018).
（PDF例）](https://epub.uni-regensburg.de/40384/1/SFB1277_A02_1_PhysRevB.98.104406-1.pdf)
- [S. Mankovsky et al., First-principles calculation of the parameters used by atomistic spin dynamics…, Electron. Struct. 4, 034004 (2022).](https://epub.ub.uni-muenchen.de/93786/1/Mankovsky_2022_Electron._Struct._4_034004.pdf)
- [（補助）CiNiiによる文献情報](https://cir.nii.ac.jp/crid/1363951793709388928)
