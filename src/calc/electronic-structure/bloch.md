# ブロッホの定理

## この記事からわかること

- 周期結晶では固有状態を平面波と周期関数の積の形に選べる。
- 波数ごとに単位胞内で固有値問題を解ける。
- 波数点の密度と基底の大きさは別々に収束を調べる。

ブロッホの定理によれば、周期ポテンシャル中の電子のエネルギー固有状態は、平面波と格子周期をもつ関数の積として選べる。独立な波数 $\mathbf{k}$ は第一ブリルアンゾーン内に取れるが、無限結晶では波数は連続であり、数値計算では[波数点の分割](https://www.vasp.at/wiki/index.php/KPOINTS)と[平面波基底の打ち切り](https://www.vasp.at/wiki/index.php/ENCUT)を別々に収束させる。

## 参考ドキュメント
- F. Bloch, Über die Quantenmechanik der Elektronen in Kristallgittern, Zeitschrift für Physik 52, 555–600 (1929), doi:10.1007/BF01339455\
  https://link.springer.com/article/10.1007/BF01339455
- （日本語）井野明洋『固体物理学 I 講義ノート』第7章「周期場中の電子」広島大学（2017年、PDF）\
  https://home.hiroshima-u.ac.jp/ino/lecture/SSP1note7_ino2017.pdf
- （日本語）名古屋大学 OCW, 量子力学 I 講義ノート（ブロッホの定理と周期ポテンシャルの例を含む）（PDF）\
  https://ocw.nagoya-u.jp/files/487/qm1-17v3.pdf

## 1. 位置づけ
格子定数 $a$ の一次元結晶を考える。隣の単位胞に移るたびに電子の波動関数の符号が反転しても、絶対値の二乗で決まる確率密度は各単位胞で同じになる。結晶の周期性は、波動関数の位相が単位胞ごとに変わることと両立する。

周期的な係数をもつ線形固有値問題には、電子以外でもブロッホ形式が現れる。例えば格子振動（フォノン）の原子変位や、フォトニック結晶の電場・磁場の固有モードである。

## 2. 周期ハミルトニアンと並進対称性
三つの基本並進ベクトルの整数倍を足し合わせ、結晶の格子ベクトルを
$$
\mathbf{R}=n_1\mathbf{a}_1+n_2\mathbf{a}_2+n_3\mathbf{a}_3 \quad (n_i\in\mathbb{Z})
$$
とする。単一粒子のハミルトニアンを
$$
\hat{H} = \frac{\hat{\mathbf{p}}^2}{2m}+V(\mathbf{r})
$$
とし、ポテンシャルが格子並進に対して周期的
$$
V(\mathbf{r}+\mathbf{R})=V(\mathbf{r})
$$
であると仮定する。このとき、格子並進演算子 $\hat{T}_{\mathbf{R}}$ を
$$
(\hat{T}_{\mathbf{R}}\psi)(\mathbf{r})=\psi(\mathbf{r}+\mathbf{R})
$$
で定義すると、
$$
[\hat{H},\hat{T}_{\mathbf{R}}]=0
$$
が成り立つ。すなわち、$\hat{H}$ は全ての格子並進と可換である。

格子並進で不変なのはハミルトニアンである。波動関数は並進によって位相が変わってもよい。

## 3. ブロッホの定理
周期ポテンシャル $V(\mathbf{r}+\mathbf{R})=V(\mathbf{r})$ の下で、シュレーディンガー方程式
$$
\hat{H}\psi_{n\mathbf{k}}(\mathbf{r})=E_n(\mathbf{k})\psi_{n\mathbf{k}}(\mathbf{r})
$$
の解を
$$
\psi_{n\mathbf{k}}(\mathbf{r}) = e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}(\mathbf{r})
$$
の形に選べる。$u_{n\mathbf{k}}(\mathbf{r})$ は格子周期性
$$
u_{n\mathbf{k}}(\mathbf{r}+\mathbf{R})=u_{n\mathbf{k}}(\mathbf{r})
$$
を満たす。これがブロッホの定理である。

バンドを整数 n で区別する。$\mathbf{k}$ は波数ベクトル、$\hbar\mathbf{k}$ は結晶運動量である。波数に逆格子ベクトル $\mathbf{G}$ を加えても全ての格子並進で位相因子は変わらない。同じ状態に次のように異なるラベルを付けられる。
$$
\psi_{n,\mathbf{k}+\mathbf{G}}(\mathbf{r}) \sim \psi_{n\mathbf{k}}(\mathbf{r})
$$
各組から代表点を一つずつ第一ブリルアンゾーンに取る。等価な境界点は片方だけを数える。

## 4. 並進演算子による導出
$[\hat{H},\hat{T}_{\mathbf{R}}]=0$ が成り立ち、格子並進どうしも可換なので、$\hat{H}$ の固有状態を全ての $\hat{T}_{\mathbf{R}}$ の同時固有状態に選べる。すなわち
$$
\hat{T}_{\mathbf{R}}\psi(\mathbf{r})=\psi(\mathbf{r}+\mathbf{R})=\lambda(\mathbf{R})\psi(\mathbf{r})
$$
を満たす。$\hat{T}_{\mathbf{R}}$ はユニタリであるから $|\lambda(\mathbf{R})|=1$ が必要であり、
$$
\lambda(\mathbf{R})=e^{i\theta(\mathbf{R})}
$$
と書ける。

さらに、並進群の性質 $\hat{T}_{\mathbf{R}}\hat{T}_{\mathbf{R}'}=\hat{T}_{\mathbf{R}+\mathbf{R}'}$ から
$$
\lambda(\mathbf{R})\lambda(\mathbf{R}')=\lambda(\mathbf{R}+\mathbf{R}')
$$
が成り立つ。一次元なら、基本並進の位相を $ka$ とおくと、格子定数の整数倍 $ma$ の並進では位相因子は $e^{imka}$ となる。三次元でも、三つの基本並進に対する位相を波数ベクトルで指定すれば、任意の格子並進の固有値は
$$
\lambda(\mathbf{R})=e^{i\mathbf{k}\cdot\mathbf{R}}
$$
で与えられる。よって
$$
\psi(\mathbf{r}+\mathbf{R})=e^{i\mathbf{k}\cdot\mathbf{R}}\psi(\mathbf{r})
$$
となる。ここで
$$
u_{n\mathbf{k}}(\mathbf{r}) \equiv e^{-i\mathbf{k}\cdot\mathbf{r}}\psi_{n\mathbf{k}}(\mathbf{r})
$$
と定義すれば
$$
u_{n\mathbf{k}}(\mathbf{r}+\mathbf{R})
= e^{-i\mathbf{k}\cdot(\mathbf{r}+\mathbf{R})}\psi_{n\mathbf{k}}(\mathbf{r}+\mathbf{R})
= e^{-i\mathbf{k}\cdot\mathbf{r}} \psi_{n\mathbf{k}}(\mathbf{r})
= u_{n\mathbf{k}}(\mathbf{r})
$$
となり、$u_{n\mathbf{k}}$ の格子周期性とブロッホ形式が示される。

第1節の例では、並進による位相因子が $e^{ika}=-1$ である。例えば $k=\pi/a$ と $k=-\pi/a$ は、どちらもこの条件を満たす。二つの波数の差 $2\pi/a$ が一次元の基本逆格子ベクトルである。

## 5. 逆格子とブリルアンゾーン：$\mathbf{k}$ の同値性
逆格子ベクトル $\mathbf{G}$ は
$$
e^{i\mathbf{G}\cdot\mathbf{R}}=1 \quad (\forall \mathbf{R})
$$
を満たす。基本逆格子ベクトル $\mathbf{b}_i$ の整数倍の和で
$$
\mathbf{G}=m_1\mathbf{b}_1+m_2\mathbf{b}_2+m_3\mathbf{b}_3 \quad (m_i\in\mathbb{Z})
$$
と表される。

ブロッホ状態において $\mathbf{k}\to \mathbf{k}+\mathbf{G}$ を考えると
$$
\psi_{n,\mathbf{k}+\mathbf{G}}(\mathbf{r})
= e^{i(\mathbf{k}+\mathbf{G})\cdot\mathbf{r}}u_{n,\mathbf{k}+\mathbf{G}}(\mathbf{r})
= e^{i\mathbf{k}\cdot\mathbf{r}}\left(e^{i\mathbf{G}\cdot\mathbf{r}}u_{n,\mathbf{k}+\mathbf{G}}(\mathbf{r})\right)
$$
となる。括弧内は格子周期をもつので、新たな周期部分とみなせる。$\mathbf{k}$ を逆格子ベクトルだけずらしても、同じ状態を表せる。これが $\mathbf{k}$ を第一ブリルアンゾーンに限れる理由である。

## 6. バンド形成の物理：ブラッグ反射とギャップ
自由電子（$V=0$）では
$$
E(\mathbf{k})=\frac{\hbar^2|\mathbf{k}|^2}{2m}
$$
である。周期ポテンシャルは波数 $\mathbf{k}$ と $\mathbf{k}+\mathbf{G}$ の平面波を結び付ける。対応するフーリエ成分が非零で、両者がブラッグ反射の条件に近いとき、自由電子のエネルギーは
$$
E(\mathbf{k}) \approx E(\mathbf{k}+\mathbf{G})
$$
となる。自由電子の二つのエネルギーが一致する点を考え、その値を $E_{0}$ とする。ポテンシャルの空間平均をエネルギー原点に吸収し、縮退した二つの平面波だけを残すと、逆格子ベクトルに対応するフーリエ成分 $V_{\mathbf{G}}$ が二つの波を結び付ける。

$$
H=\begin{pmatrix} E_{0} & V_{\mathbf{G}}^{*}\\ V_{\mathbf{G}} & E_{0}\end{pmatrix},
\qquad E_{\pm}=E_{0}\pm |V_{\mathbf{G}}|.
$$

固有値の差は $2|V_{\mathbf{G}}|$ である。例えば結合の大きさが50 meVなら、この近似での分裂幅は100 meVとなる。これだけで結晶が絶縁体かどうかは判断できない。別の波数や別のバンドに同じエネルギーの状態が残る場合があるからである。

<BookTip asin="4621076531" title="キッテル『固体物理学入門』第8版（上）" />

## 7. 有限サイズと Born–von Karman 境界条件
各基本並進の向きに単位胞を整数個並べた計算セルを考える。その方向の長さを $L_i=N_i a_i$ とし、周期境界条件を課すと
$$
\psi(\mathbf{r}+L_i\hat{\mathbf{e}}_i)=\psi(\mathbf{r})
$$
が要請される。ブロッホ条件 $\psi(\mathbf{r}+\mathbf{R})=e^{i\mathbf{k}\cdot\mathbf{R}}\psi(\mathbf{r})$ と整合させると
$$
e^{i\mathbf{k}\cdot L_i\hat{\mathbf{e}}_i}=1
\quad\Rightarrow\quad
\mathbf{k}\cdot L_i\hat{\mathbf{e}}_i=2\pi m_i
$$
であり、許される $\mathbf{k}$ が離散化される。無限結晶の極限 $N_i\to\infty$ では $\mathbf{k}$ は連続になり、$\mathbf{k}$ 空間積分が現れる。

## 8. フォノンと周期媒質（光）への拡張
### 8.1 フォノン
格子振動では原子の質量と力定数から動力学行列を作り、対角化して振動モードを求める。並進対称性により、各単位胞の同じ位置を占める原子の変位は
$$
\mathbf{u}_{s}(\mathbf{R}_\ell) \propto e^{i\mathbf{q}\cdot\mathbf{R}_\ell}\,\mathbf{e}_{s}(\mathbf{q})
$$
の形（$\mathbf{q}$ はフォノン波数、$\mathbf{e}_s$ は分極ベクトル）を持つ。ここでも波数は第一ブリルアンゾーン内で代表できる。

### 8.2 フォトニック結晶などの周期媒質
誘電率が周期的な媒質 $\varepsilon(\mathbf{r}+\mathbf{R})=\varepsilon(\mathbf{r})$ に対するマクスウェル方程式の固有モードも、同型の議論によりブロッホ形式を満たす。電磁場（例えば $\mathbf{E}(\mathbf{r})$）は
$$
\mathbf{E}_{n\mathbf{k}}(\mathbf{r})=e^{i\mathbf{k}\cdot\mathbf{r}}\,\mathbf{U}_{n\mathbf{k}}(\mathbf{r}),\qquad
\mathbf{U}_{n\mathbf{k}}(\mathbf{r}+\mathbf{R})=\mathbf{U}_{n\mathbf{k}}(\mathbf{r})
$$
と表せる。電子系でのポテンシャルに代わって媒質定数が周期性をもち、光にもバンド構造が現れる。

## 9. 外場がある場合：電場と磁場
### 9.1 一様電場とブロッホ振動
周期結晶中の電子波束に一様電場を加えると、中心波数 $\mathbf{k}$ の時間変化は加速定理
$$
\hbar\frac{d\mathbf{k}}{dt}=-e\mathbf{E}
$$
で与えられる。$e$ は電気素量の大きさである。一次元の孤立したバンドで散乱とバンド間遷移を無視すると、波数が逆格子の一周期分変わる間に群速度が元に戻り、波束の中心の変位の総和はゼロになる。この周期運動がブロッホ振動である。

### 9.2 一様磁場と磁気並進群
一様磁場 $\mathbf{B}$ 中の電子では、最小結合 $\hat{\mathbf{p}}\to\hat{\mathbf{p}}+e\mathbf{A}(\mathbf{r})$ に現れるベクトルポテンシャルが格子周期をもつとは限らない。磁気並進は、空間並進とゲージ変換に伴う位相補正を組み合わせる。

二次元格子の単位胞を貫く磁束が磁束量子（プランク定数を電気素量で割った値）の有理数倍なら、共通の磁気単位胞を取れる。これに対応する磁気ブリルアンゾーンと磁気ブロッホ条件を使い、ホフスタッター模型でランダウ準位に対応する格子系のスペクトルを調べられる。

## 10. ブロッホ基底とワニエ基底の関係
バンド分散やフェルミ面には逆空間のブロッホ状態、局所的な化学結合や強束縛模型には実空間の局在基底が適している。ブロッホ状態の逆フーリエ変換で得るワニエ関数の基本形は
$$
|w_{n\mathbf{R}}\rangle=\frac{1}{N_k}\sum_{\mathbf{k}}e^{-i\mathbf{k}\cdot\mathbf{R}}|\psi_{n\mathbf{k}}\rangle
$$
である。ここではブロッホ状態を単位胞内で規格化し、有限の周期結晶で許される全波数点について和を取って点数で割った。複数バンドでは各波数で状態をユニタリ変換してから和を取れる。

ワニエ関数の局在性は、波数ごとの位相の選び方やバンドの混ぜ方に依存する。どちらの基底も、選んだバンドが張る同じ空間を表す。

## 11. 第一原理計算におけるブロッホの定理の意味
平面波基底を用いる密度汎関数理論（DFT）では、ブロッホ形式により
$$
\psi_{n\mathbf{k}}(\mathbf{r})=e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}(\mathbf{r})
$$
と書き、$u_{n\mathbf{k}}(\mathbf{r})$ を単位胞内でフーリエ展開する。単位胞内の自由度と波数 $\mathbf{k}$ を分けると、実効ポテンシャルを固定したもとで $\mathbf{k}$ 点ごとに独立に固有値問題を解ける。

電子密度や全エネルギーの評価にはブリルアンゾーン積分が必要で、離散的な $\mathbf{k}$ 点の和で近似する。結晶対称性で等価な $\mathbf{k}$ 点をまとめ、その個数を重みに反映すれば、既約ブリルアンゾーンだけを計算できる。

一次元で単位胞の長さを $a$ から $2a$ に変えて同じ結晶を記述すると、第一ブリルアンゾーンの幅は半分になり、元のバンドは折り返される。スーパーセルのバンド図を比較するときは、この表示上の変化と、欠陥や原子変位が実際に準位を変化させた効果を分けて考える。

## 12. ブロッホの定理がそのまま適用できない状況
次の例のように、並進周期が失われた方向には一般にブロッホ形式を適用できない。

- 無秩序（置換乱れ、欠陥、アモルファス）により $V(\mathbf{r}+\mathbf{R})=V(\mathbf{r})$ が破れる場合
- 準結晶のように並進周期が存在しない場合
- 表面・界面・ナノ構造のように、ある方向に周期境界を課せない場合

スーパーセルを周期的に繰り返した近似模型にはブロッホ形式を適用できる。折り畳まれたバンドを元の波数で解釈するには、アンフォールディングで各波数の重みを求め、スペクトル関数で表示する方法がある。

## 13. 重要式の整理
| 概念 | 数式 | 意味 |
|---|---|---|
| 周期性 | $V(\mathbf{r}+\mathbf{R})=V(\mathbf{r})$ | 結晶並進に対する不変性 |
| ブロッホ形式 | $\psi_{n\mathbf{k}}=e^{i\mathbf{k}\cdot\mathbf{r}}u_{n\mathbf{k}}$ | 平面波因子と周期関数の積 |
| 周期部分 | $u_{n\mathbf{k}}(\mathbf{r}+\mathbf{R})=u_{n\mathbf{k}}(\mathbf{r})$ | 単位胞内自由度に還元 |
| ブロッホ条件 | $\psi(\mathbf{r}+\mathbf{R})=e^{i\mathbf{k}\cdot\mathbf{R}}\psi(\mathbf{r})$ | 並進で位相を獲得 |
| 逆格子 | $e^{i\mathbf{G}\cdot\mathbf{R}}=1$ | $\mathbf{k}$ の同値性の生成元 |
| 群速度 | $\mathbf{v}_n(\mathbf{k})=\frac{1}{\hbar}\nabla_{\mathbf{k}}E_n(\mathbf{k})$ | 波束運動の速度 |
| 有効質量 | $(m^*)^{-1}_{ij}=\frac{1}{\hbar^2}\frac{\partial^2 E_n}{\partial k_i\partial k_j}$ | 曲率による応答の尺度 |

## 14. 比較：ブロッホ表現と局在表現
| 表現 | 基底 | 長所 | 主な用途 |
|---|---|---|---|
| ブロッホ表現 | $\lvert \psi_{n\mathbf{k}}\rangle$ | 対称性と逆空間が自然である | バンド分散、フェルミ面、応答関数 |
| ワニエ表現 | $\lvert w_{n\mathbf{R}}\rangle$ | 実空間で局在し解釈しやすい | 有効模型、局所結合像、補間 |
| 原子軌道LCAO | 原子軌道の線形結合 | 化学結合の直観が得やすい | タイトバインディング初期模型 |

## まとめと展望
ブロッホの定理により、無限結晶の固有値問題を、波数ごとに一つの単位胞内で解くことができる。波数点の数と基底関数の数を有限にするのは、その後の数値計算で導入する近似である。[WIEN2kの計算例](/calc/wien2k)では、状態密度とバンド図で波数点の選び方を比較する。

磁場や無秩序のある系では、どの並進対称性が残るかに応じて磁気並進やスペクトル関数を使う。準周期系のスペクトルやベリー位相に関わるバンドの幾何学・トポロジーも、波動関数の位相と対称性から考える課題である。


## その他参考文献 {#その他参考にした資料}
- Chapter 3 Electrons in a periodic potential（Bloch の定理の教科書的導入を含む）（PDF, Universität Stuttgart）\
  https://www.itp3.uni-stuttgart.de/downloads/pdf/Chapter3.pdf
- Bloch’s Theorem and Band Structure in One Dimension（講義ノート）（PDF, UC Berkeley）\
  https://bohr.physics.berkeley.edu/classes/221/9697/blochban.pdf
- MIT OpenCourseWare: Quantum ESPRESSO handout（k点と周期境界条件の背景を含む）（PDF）\
  https://ocw.mit.edu/courses/3-320-atomistic-computer-modeling-of-materials-sma-5107-spring-2005/b5179173234e73513a10bd4dde535da0_pwscf_handout.pdf
- Quantum ESPRESSO 関連資料（平面波基底と Bloch の定理の関係に言及）\
  https://www.materialssquare.com/docs/en/appendix
- （プレスリリース例）東北大学ほか：歪フォトニック結晶による電磁波制御（周期媒質と波動の関係の文脈）（PDF）\
  https://www.tohoku.ac.jp/japanese/newimg/pressimg/tohokuuniv_press0929_04web_photonic.pdf
- （プレスリリース例）KDDI総合研究所：フォトニック結晶レーザーと周期構造の説明（ニュースリリース）\
  https://www.kddi-research.jp/newsrelease/2025/112602.html
- [HofstadterTools, The Hofstadter model](https://hofstadter.tools/theory/model.html)。磁束と磁気単位胞の関係、磁気ブリルアンゾーンの取り方。
- APPENDIX: Magnetic translation group and generalized Bloch theorem（Phys. Rev. B 87, 235429 (2013)）\
  https://link.aps.org/doi/10.1103/PhysRevB.87.235429
