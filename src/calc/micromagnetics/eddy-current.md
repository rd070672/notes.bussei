# 磁壁運動と渦電流ダンピング

導電性の強磁性体で磁壁が移動すると、磁束の変化によって渦電流が生じる。誘導磁場による磁壁への反作用とジュール損失を結び、反作用が磁壁速度の履歴に依存する条件を調べる。

## 参考ドキュメント

- [Colaiori, Durin, Zapperi, Eddy current damping of a moving domain wall: beyond the quasistatic approximation, Phys. Rev. B 76, 224416 (2007)](https://link.aps.org/doi/10.1103/PhysRevB.76.224416)
- [Hayashi et al., Time-Domain Observation of the Spinmotive Force in Permalloy Nanowires, Phys. Rev. Lett. 108, 147202 (2012)](https://link.aps.org/doi/10.1103/PhysRevLett.108.147202)
- [JMAG, 異常渦電流損失計算の高精度化 (1)](https://www.jmag-international.com/jp/whitepapers/w-ma-88/)

## 磁壁運動と磁束変化

磁壁は、磁化が反転する狭い遷移領域（幅 $\Delta$）である。壁が速度 $v$ で移動すると、磁化分布は概ね
$$
\mathbf{M}(\mathbf{r},t)\approx \mathbf{M}(\mathbf{r}-\mathbf{v}t)
$$
のように時間変化し、磁束密度
$$
\mathbf{B}=\mu_0\left(\mathbf{H}+\mathbf{M}\right)
$$
の時間変化 $\partial\mathbf{B}/\partial t$ を生む。導体中ではこの磁束変化が回転電場を生み、渦電流を駆動する。

重要点は、磁壁運動による $\partial\mathbf{M}/\partial t$ が空間的に局在しやすく、試料幾何・境界条件に依存して「局所的に集中した電流ループ」を形成しうる点である。したがって、渦電流は一様磁化回転（全体が同相で変化）から期待される古典渦電流像よりも、空間的に複雑な分布をとりうる。

## 磁気準静近似と構成則

多くの金属磁性体の低〜中周波域では、変位電流を無視した磁気準静近似がよく用いられる。基本式は
$$
\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t},\quad
\nabla\times\mathbf{H}=\mathbf{J},\quad
\nabla\cdot\mathbf{B}=0
$$
であり、材料の構成則は
$$
\mathbf{J}=\sigma\mathbf{E},\quad
\mathbf{B}=\mu_0(\mathbf{H}+\mathbf{M})
$$
である（$\sigma$ は導電率）。渦電流損失（ジュール熱）の局所密度は
$$
p(\mathbf{r},t)=\mathbf{J}\cdot\mathbf{E}=\frac{|\mathbf{J}|^2}{\sigma}=\sigma|\mathbf{E}|^2
$$
で与えられる。

ここで $\mathbf{M}$ は外生的に与える量ではなく、磁壁の内部自由度として運動方程式をもつ。代表的には LLG 方程式により
$$
\frac{\partial\mathbf{m}}{\partial t}
=-\gamma\,\mathbf{m}\times\mathbf{H}_{\mathrm{eff}}
+\alpha\,\mathbf{m}\times\frac{\partial\mathbf{m}}{\partial t},\quad
\mathbf{m}=\frac{\mathbf{M}}{M_s}
$$
と書ける。したがって、電磁場（Maxwell）と磁化ダイナミクス（LLG）が結合した問題となる。

## 一次元磁壁の磁化変化率

例えば Bloch壁を1次元で近似すると、壁中心 $q(t)$ に対して
$$
m_z(x,t)=\tanh\!\left(\frac{x-q(t)}{\Delta}\right),\quad
m_x(x,t)=\mathrm{sech}\!\left(\frac{x-q(t)}{\Delta}\right)
$$
などの形をとる（表式は磁気異方性と交換のバランスで定まる）。壁速度 $v=\dot{q}$ とすると
$$
\frac{\partial m_z}{\partial t}
=-\dot{q}\,\frac{\partial m_z}{\partial x}
\sim \frac{v}{\Delta}
$$
のように、時間変化は壁幅 $\Delta$ によって鋭く局在する。したがって局所的なスケーリングとして
$$
\left|\frac{\partial\mathbf{M}}{\partial t}\right|
\sim v\,\frac{\Delta M}{\Delta}
$$
が得られる。

この局在した $\partial\mathbf{M}/\partial t$ が $\partial\mathbf{B}/\partial t$ を通じて誘導を生み、結果として渦電流分布が磁壁周辺で強くなる。

## 渦電流の大きさと空間尺度

ファラデーの法則
$$
\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}
$$
から、代表長さ $\ell$ を用いた量的見積もりとして
$$
E \sim \ell\,\left|\frac{\partial B}{\partial t}\right|
$$
が得られる。ここで $\ell$ は磁壁幅ではなく、電流ループが回り込む幾何スケール（板厚、線幅、スリット間隔、積層ピッチなど）で決まる量である。

オーム則により
$$
J\sim \sigma E \sim \sigma\,\ell\,\left|\frac{\partial B}{\partial t}\right|
$$
損失密度は
$$
p\sim \frac{J^2}{\sigma}\sim \sigma\,\ell^2\,\left|\frac{\partial B}{\partial t}\right|^2
$$
となり、導電率が大きいほど局所渦電流とジュール散逸が増えることがわかる。磁性体では $\mu$ が大きくなりやすく、後述の磁気拡散時定数や表皮深さにも強く影響するため、単純に「良導体ほど損失増」と言い切れない局面もあるが、局所誘導の感度は概ね増大しやすい。

## 散逸と磁壁の制動

渦電流は自己磁場 $\mathbf{H}_{\mathrm{ec}}$ を作り、レンツの法則に従って磁束変化（＝磁壁運動）を妨げる。磁壁の単位面積あたりに働く圧力は、低速では速度に比例する粘性抵抗として
$$
P_{\mathrm{ec}}\approx -\eta\,v
$$
と書けることがある。

磁気拡散による遅れが無視できない場合は、現在の速度だけで反作用を表せない。

この反作用は磁壁の運動にのみ働くのではなく、磁区構造全体としての動的応答（透磁率スペクトル、磁化過程の緩和）を変えるため、周波数依存の損失成分と密接に結びつく。

## 磁壁への反作用と速度履歴 {#memory}

### 磁気拡散による応答の遅れ

Colaiori らは、磁壁運動が誘起する渦電流によって磁壁に有効な抵抗圧力（retarding pressure）が生じ、一般には速度履歴に依存することを示している。時間領域の表現は概念的に

$$
P_{\mathrm{ec}}(t)=-\int_0^{\infty}K(s)\,v(t-s)\,ds
$$

の畳み込みで与えられ、$K(s)$ は磁気拡散モードの和として表される。

### 低速展開：粘性項と「見かけの慣性項」

$v(t)$ が十分ゆっくり変化する場合、畳み込みを時間微分で展開し

$$
P_{\mathrm{ec}}(t)\approx -\eta\,v(t)-m_{\mathrm{eff}}\frac{dv}{dt}+\cdots
$$

と整理できる。ここで $\eta$ は粘性係数に対応し、$m_{\mathrm{eff}}$ は渦電流の遅れ応答を等価的に表す「慣性様」係数である。Colaiori らは幾何により $m_{\mathrm{eff}}<0$ が現れうることを議論しており、パルス状磁壁運動（Barkhausen パルス）の時間波形や統計に影響しうる。

### 周波数領域：複素的な「摩擦係数」

周波数領域で

$$
P_{\mathrm{ec}}(\omega)=-\hat{\eta}(\omega)\,v(\omega)
$$

と書くと、$\Re[\hat{\eta}(\omega)]$ が散逸、$\Im[\hat{\eta}(\omega)]$ が遅れ（慣性様効果）を担う。渦電流起源のダンピングは一般に周波数分散をもつため、「一定の Gilbert $\alpha$」へ落とし込むときには適用域が生じる。

## 有効ギルバート減衰への換算

ここで $\gamma$ は磁束密度を用いたときの磁気回転比の絶対値である。速度履歴の畳み込みで表した圧力と、以下の体積積分で求める散逸電力とは次元が異なる。磁壁面積を $A$ とすれば、一定速度で外力が反作用に対してする仕事率は $-A P_{\mathrm{ec}}v$ である。

### 散逸の同一視による定義

Gilbert 散逸はエネルギー散逸率として

$$
\left.\frac{dE}{dt}\right|_{\mathrm{G}}
= -\frac{\alpha M_s}{\gamma}\int_V \left|\frac{\partial \mathbf{m}}{\partial t}\right|^2 dV
$$

の形をとる。一方、渦電流散逸は

$$
P_{\mathrm{J}}(t)=\int_V \frac{|\mathbf{J}(\mathbf{r},t)|^2}{\sigma}\,dV
$$

である。特定の運動モード（例えば一様歳差、あるいは集団座標で記述される磁壁モード）に制限すれば、$P_{\mathrm{J}}$ をそのモードの $\partial_t \mathbf{m}$（または $v$）の二乗に比例する形へ縮約でき、比例係数を $\alpha_{\mathrm{ec}}$ や追加摩擦として定義できる。

### 一様歳差（FMR）における eddy-current damping の特徴

薄膜・多層構造では誘導電流が共鳴線幅や有効減衰に寄与しうることが議論され、膜厚や導電率への系統的依存が知られている。近年の整理でも「渦電流が FMR 応答を変形させる」機構としてまとめられている。

ここで重要なのは、FMR の渦電流寄与は「磁壁運動の局在性」とは異なり、モードの空間分布（膜厚方向の磁場・電流分布）で決まる点である。すなわち、同じ導体でも「一様モードの減衰」と「局在磁壁モードの減衰」は、長さスケールの選び方が根本的に異なる。

### 磁壁モードでの写像：集団座標の散逸関数との対応

1 次元磁壁モデルで $q(t)$（壁位置）と $\phi(t)$（壁内部角）を用いる場合、Gilbert 散逸は Rayleigh 散逸関数

$$
\mathcal{R}_{\mathrm{G}}=\frac{1}{2}\Gamma_{\mathrm{G}}\,\dot{q}^2+\cdots
$$

の形に縮約され、$\Gamma_{\mathrm{G}}\propto \alpha$ が得られる。同様に渦電流散逸は

$$
\mathcal{R}_{\mathrm{ec}}=\frac{1}{2}\Gamma_{\mathrm{ec}}(\omega)\,\dot{q}^2+\cdots
$$

または時間領域では畳み込み抵抗に対応し、結果として $\alpha$ の増加として近似できる領域と、できない領域が分かれる。Colaiori らの理論は後者（履歴効果を含む）を明示した点に意義がある。

## 材料定数・形状・周波数への依存性

### 主要パラメータと増減の向き

| 量 | 記号 | 役割 | 電流分布と散逸への影響 |
|---|---|---|---|
| 導電率 | $\sigma$ | 誘導電流の駆動 | 一般に $\lVert\mathbf{J}\rVert$ が増え、散逸と反作用が増す |
| 透磁率（有効） | $\mu$ | 磁気拡散を遅らせる | $\tau_{\mathrm{ec}}\sim \mu\sigma L^2$ が増える |
| 代表長さ | $L$ | 電流ループの幾何スケール | $L^2$ で遅れ・反作用が強まる |
| 表皮深さ | $\delta$ | $\sqrt{2/(\omega\mu\sigma)}$ | $\delta\ll$ 板厚で表層集中し、分布が変わる |
| 壁幅 | $\Delta$ | $\partial_t\mathbf{M}$ の局在 | 小さいほど局所 $\partial_t\mathbf{M}$ が増えやすいが、電流経路は別に支配される |
| 壁速度 | $v$ | 誘導の駆動 | 一般に散逸は $v^2$ の増大方向で増える |

$\sigma$ と $\mu$ は同時に表皮深さ $\delta$ を通じて電流分布を変えるため、単純な単調性が崩れる場合がある点が重要である。

## 古典渦電流損失と過剰損失

交流磁化の損失はしばしば
$$
P_{\mathrm{tot}}=P_{\mathrm{hys}}+P_{\mathrm{cl}}+P_{\mathrm{ex}}
$$
のように分けて議論される。ここで

- $P_{\mathrm{hys}}$ はヒステリシス損失（不可逆過程、ピン止め）
- $P_{\mathrm{cl}}$ は古典渦電流損失（連続体近似・空間平均的誘導）
- $P_{\mathrm{ex}}$ は異常（過剰）損失（局所磁壁運動の統計性・局在誘導などを含む）

である。磁壁移動に伴う局所渦電流は、$P_{\mathrm{ex}}$ の代表的な物理像の一つとして整理される。

周波数依存の典型像として、$P_{\mathrm{cl}}$ が $f^2$ に比例しやすい一方で、$P_{\mathrm{ex}}$ は磁壁密度、磁壁速度の統計、微視的局在スケールの影響を受け、非整数べきに近い依存を示すことがある。現象としては「中周波域で $f^2$ からのずれが現れる」「MBN のパルス形状や統計が変形する」などとして観測される。

注意として、磁歪・内部摩擦・粘弾性、あるいは複素透磁率の周波数分散などが、$P_{\mathrm{ex}}$ と見かけ上似た周波数依存を与える場合がある。したがって局所渦電流起源を主張するには、電気抵抗・試料厚み・絶縁・スリットなど渦電流経路を制御した系統比較が有効である。

## 電流経路と試料形状

局所渦電流は磁壁幅 $\Delta$ だけで決まらず、電流が閉じる経路に支配される。したがって、次の要因が決定的に効く。

- 板厚・線幅・試料形状：電流ループの代表長さ $L$ を変える
- 積層や絶縁膜：ループの閉路を遮断し、等価抵抗を増やす
- スリット・溝加工：渦電流の大域経路を分断する
- 磁区細分化（レーザ処理等）：磁化変化の分担と局所 $\partial\mathbf{M}/\partial t$ ピークを変える

磁気拡散の代表時定数は概念的に
$$
\tau_{\mathrm{ec}}\sim \mu\,\sigma\,L^2
$$
であり、$L$ が大きいほど（厚いほど、幅が広いほど）渦電流応答の遅れが強くなり履歴が出やすい。周波数領域では表皮深さ
$$
\delta=\sqrt{\frac{2}{\omega\,\mu\,\sigma}}
$$
が重要であり、$\delta$ が板厚より小さくなると電流と損失が表層に偏る。磁壁運動が表層で偏在する場合は、局所渦電流との重なりがさらに強くなりうる。

磁区細分化は磁壁本数を増やすが、全体の磁束変化を多数の壁で分担すると各壁の必要速度が下がり、局所的な $|\partial\mathbf{M}/\partial t|$ のピークが下がる方向に働くことがある。一方で、壁本数増加はピン止めイベント数を増やし、$P_{\mathrm{hys}}$ や MBN 統計を変える可能性があるため、単純な単調関係にはならない。

## 磁壁速度と損失の測定

### Barkhausen ノイズ（MBN）とパルス波形

渦電流反作用は磁壁速度の急峻さを抑え、パルス幅や立ち上がり時間、非対称性を変える。さらに $\tau_{\mathrm{ec}}$ が無視できない場合、速度履歴依存が統計の非マルコフ性として現れる可能性がある。Colaiori らの履歴カーネルはこの点を理論的に説明する枠組みを与える。

### 端子電圧・電気信号（スピンモーティブフォースとの共存）

磁壁運動に伴う電圧は、古典誘導（渦電流）と、磁化テクスチャの時空間変化に由来する有効電場（ベリー位相起源）の双方が関与しうる。Hayashi らはパーマロイナノワイヤで磁壁運動に伴う電圧（スピンモーティブフォース）を時間領域で観測している。

本テーマでは、同じ「動く磁壁」が電気信号を生むという意味で、スピンモーティブフォースの測定系は局所渦電流の寄与を判別する参照系にもなりうる。ただし両者の幾何依存性・抵抗依存性・対称性が異なるため、実験条件により寄与の比が変動する。

### FMR 線幅・複素透磁率

渦電流は一様な高周波応答にも影響し、共鳴線幅（見かけの $\alpha$）や透磁率スペクトルを変形しうる。薄膜多層での渦電流制御が FMR 応答を調整し得るという観点の報告もある。

磁気拡散の時定数がパルスの持続時間に近い場合には、瞬間の速度だけから減衰を推定すると履歴の影響が混入する。試料厚さを変えた系列で緩和時定数と波形の非対称性を比較すると、この近似の妥当性を検討できる。

## スピン起電力との区別

磁壁運動に伴う電圧は、古典的なファラデー誘導に加えて、磁化テクスチャの時空間変化に由来する有効電場（ベリー位相起源）として記述されることがある。代表式は
$$
\mathbf{E}_{\mathrm{em}}
=-\frac{\hbar}{2e}\,
\mathbf{m}\cdot\left(\frac{\partial\mathbf{m}}{\partial t}\times\nabla\mathbf{m}\right)
$$
である（係数や符号は規約に依存する）。

SMF はナノワイヤ等で壁運動に同期した端子電圧として観測されるが、同じ実験で古典誘導（渦電流）も同時に起こりうる。切り分けには、以下が手掛かりになりうる。

- 幾何依存：渦電流は電流ループの閉路と抵抗に強く依存する
- 抵抗依存：$\sigma$ の変化や積層絶縁に対する感度が大きい
- 信号対称性：壁の伝搬方向反転や磁化反転に対する符号の変化則
- 周波数・時間スケール：$\tau_{\mathrm{ec}}$ の有無（遅れ・履歴の出現）

## 電磁場と磁化の連成計算

目的に応じてモデルを段階化すると、解釈が安定する。

### 段階A　所定の磁壁運動に対する電磁場
磁壁位置 $q(t)$ あるいは $\mathbf{M}(\mathbf{r},t)$ を外部から与え、Maxwell（準静）を解いて $\mathbf{E},\mathbf{J}$ を得る。損失は
$$
P(t)=\int_V \frac{|\mathbf{J}(\mathbf{r},t)|^2}{\sigma}\,dV
$$
で評価する。境界条件（外部回路に流れない、絶縁境界、電位ゲージなど）の置き方が結果を左右する。

### 段階B　磁壁方程式への反作用項の導入
磁壁座標 $q(t)$ の有効方程式に粘性・履歴を入れ
$$
M_q \ddot{q} + \Gamma \dot{q} + \frac{\partial U}{\partial q} = F_{\mathrm{drive}} + F_{\mathrm{ec}}[v]
$$
のように扱う。$F_{\mathrm{ec}}$ を畳み込みで与えることで、幾何に起因する遅れを再現する。

### 段階C：Maxwell–LLG の結合（自己無撞着）
LLG で $\mathbf{M}$ を更新し、$\partial\mathbf{B}/\partial t$ をソースとして電磁場を解き、得られた $\mathbf{H}_{\mathrm{ec}}$ を有効磁場に戻す。
$$
\mathbf{H}_{\mathrm{eff}}=\mathbf{H}_{\mathrm{ext}}+\mathbf{H}_{\mathrm{ex}}+\mathbf{H}_{\mathrm{ani}}+\mathbf{H}_{\mathrm{demag}}+\mathbf{H}_{\mathrm{ec}}
$$
この結合は計算コストが高くなりやすく、時間刻みは LLG の高速スケールと $\tau_{\mathrm{ec}}$ の双方を解像する必要がある。計算上は、準静近似の妥当性と、電磁場ソルバ（FEM等）の安定性が鍵である。

## まとめと展望

磁壁の運動が磁気拡散より十分遅いとき、反作用の主要項は速度に比例する。急な加減速や厚さの異なる試料を比較する場合は、電流経路と応答の遅れを含めて解析する。

## その他参考文献

- [Flovik, Pettersen, Eddy-current effects on ferromagnetic resonance: (2016)（entry/PDF）](https://www.semanticscholar.org/paper/Eddy-current-effects-on-ferromagnetic-resonance%3A-Flovik-Pettersen/67d930838412a8d57f2c340fc0b312754175abbc)
- [Hayashi et al., Supplemental Material (2012)](https://journals.aps.org/prl/supplemental/10.1103/PhysRevLett.108.147202/LK13276_SOM_032512.pdf)
- [Duine, Spin pumping by a field-driven domain wall, arXiv:0706.3160（PDF）](https://arxiv.org/pdf/0706.3160)
