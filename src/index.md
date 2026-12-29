---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
title: "Bussei Notes"
titleTemplate: false

recent:
  data/prediction-check: "2026-12-29"
  data/prediction-range: "2026-12-29"
  data/physics-correction: "2026-12-29"
  data/crystal-screening: "2026-12-29"
  calc/feff10: "2026-12-29"
  calc/ahe-ane-calc: "2026-12-29"
  calc/llg: "2026-12-29"
  calc/mc-mag: "2026-12-29"
  exp/sr-xafs: "2026-12-29"
  exp/xrd-rietveld: "2026-12-29"
  exp/xrd: "2026-12-29"
  exp/clebsch-gordan: "2026-12-29"
  data/surrogate: "2026-12-29"
  calc/dft-surrogate: "2026-12-29"
  calc/llg-surrogate: "2026-12-29"
  data/experimental-surrogate: "2026-12-29"
  sys/tools-python: "2026-12-29"
  calc/simulation-surrogate: "2026-12-29"
  calc/amorphous-analysis: "2026-12-26"
  calc/aiida-kkr: "2026-12-26"
  calc/dft-software: "2026-12-26"
  calc/phonopy: "2026-12-26"
  calc/vasp-dft: "2026-12-26"
  calc/vaspkit: "2026-12-26"
  calc/kkr-kubo: "2026-12-26"
  calc/kkr: "2026-12-26"
  calc/dft-td: "2026-12-26"
  calc/dft: "2026-12-26"
  calc/calc-history: "2026-12-26"
  calc/rkky: "2026-12-26"

hero:
  text: "Bussei Notes"
  tagline: "物性物理と材料科学の基礎と応用<br>実験・計算・データ解析の原理を学ぶ"
  actions:
    - theme: brand
      text: サイト案内
      link: /about

    - theme: alt
      text: 新着記事
      link: "/#最新記事"

    - theme: alt
      text: お気に入り
      link: /favorites

---

<script setup>
import RecentArticles from '../.vitepress/theme/components/RecentArticles.vue'
</script>

<RecentArticles />

## 理論・計算 {#計算}

電子状態から相平衡や材料組織まで、扱う現象に応じたモデルと計算方法を紹介します。

<div class="topic-grid">

<details>
<summary id="理論">物理数学・基礎理論</summary>

- [物理定数と単位系](calc/physical-constants)
- [常微分方程式（ODE）と偏微分方程式（PDE）の基礎](calc/ode-pde)
- [摂動論の基礎と応用](calc/perturbation)
- [応答理論入門](calc/response-theory)
- [カオス理論と非線形ダイナミクス](calc/chaos)
- [量子カオス理論](calc/chaos-quantum)
- [格子ボルツマン法（LBM）入門](calc/lattice-boltzmann-method)
- [マクスウェル方程式の導出と物質応答](calc/maxwell-derivation)

</details>

<details>
<summary id="量子力学・原子物理">量子力学・原子物理</summary>

- [量子力学とシュレーディンガー方程式](calc/dft-basis)
- [ブラケット記法の体系](calc/bra-ket)
- [水素原子の量子状態を導く](calc/hydrogen-calc)
- [水素原子の電子軌道を導く](calc/hydrogen-calc-2)
- [ヘリウム原子の量子・電子状態を読み解く](calc/helium-calc)
- [ヘリウム原子をDFTで解析する](calc/helium-dft)
- [ディラック方程式の導出と有効模型](calc/dirac-derivation)
- [量子電子動力学（QED）法の原理と活用](calc/qed)
- [格子QCDシミュレーション入門](calc/quantum-dichroism)

</details>

<details>
<summary id="電子状態・バンド理論">電子状態・バンド理論</summary>

- [ブロッホの定理](calc/bloch)
- [低次元物質の電子状態](calc/low-dimentional)
- [配位子場論](calc/ligand-field-theory)
- [バンドアンフォールディング](calc/dft-unfolding)
- [ブリルアンゾーン積分のテトラヘドロン法](calc/tetrahedron)
- [ワニエ関数と局在軌道からの電子物性計算](calc/wannier)
- [ベリー位相とトポロジカル応答](calc/berry)
- [ベリー曲率から求める異常ホール・ネルンスト応答](calc/ahe-ane-calc)
- [線形応答理論とKubo–Greenwood法](calc/kkr-kubo)
- [グリーン関数とKKR法](calc/kkr)
- [非平衡グリーン関数（NEGF）と量子輸送](calc/negf)

</details>

<details>
<summary id="多体理論・量子情報">多体理論・量子情報</summary>

- [フェルミ液体と準粒子](calc/fermi-liquid)
- [金属の低温物性と近藤効果](calc/kondo-effect)
- [ダイソン方程式と多体電子状態の記述](calc/dyson-derivation)
- [ファインマンダイアグラム入門](calc/feynman-diagram)
- [キタエフ模型と量子状態](calc/kitaev-honeycomb-model)
- [密度行列繰り込み群法](calc/density-matrix)
- [テンソルネットワーク入門](calc/tensor-network)
- [量子アニーリング](calc/quantum-annealing)
- [量子コンピュータの物理](calc/quantum-computer)
- [量子コンピュータ開発動向と展望](calc/quantum-computer-trend)

</details>

<details>
<summary id="磁性">磁性・スピントロニクス</summary>

- [スピンの基礎と量子状態の回転](calc/spin)
- [局在電子系の磁性](calc/localized-electron-magnetism)
- [遍歴電子系の磁性](calc/itinerant-electron-magnetism)
- [遍歴電子系のストーナー条件](calc/stoner)
- [キュリー・ワイス則と平均場理論](calc/curie-weiss-law)
- [RKKY相互作用と磁気秩序](calc/rkky)
- [スピン軌道相互作用と行列要素](calc/spin-orbit-coupling)
- [ラシュバ効果とスピン分裂](calc/rashba)
- [磁気ダンピングの発生メカニズム](calc/damping-mechanism)
- [磁気ダンピングの内因的起源](calc/damping-intrinsic)
- [二次摂動理論にもとづく磁気ダンピングの導出](calc/perturbation-damping)

</details>

<details>
<summary id="スピンモデル・スピングラス">スピンモデル・スピングラス</summary>

- [原子論的スピンモデル](calc/atomic-spin-model)
- [スピングラスの物理と応用](calc/spin-glass-phys)
- [計算科学で読み解くスピングラス](calc/spin-glass-calc)
- [RKKY起源スピングラスの数値モデル](calc/rkky-calc)
- [REMC 法によるスピングラス解析](calc/spin-glass-remc)
- [アモルファス磁性におけるスピングラス](calc/spin-glass-amorphous)
- [量子スピングラス](calc/spin-glass-quantum)

</details>

<details>
<summary id="磁気弾性・四重極応答">磁気弾性・四重極応答</summary>

- [電子論に基づく弾性定数の導出](calc/elastic-constant)
- [電子論に基づく磁気弾性定数の導出](calc/magnetoelastic-constant)
- [磁気弾性効果の定式化](calc/magneto-elasticity)
- [二次摂動理論にもとづく磁歪定数の導出](calc/perturbation-maelas)
- [四重極応答理論と磁気弾性](calc/quadrupole)
- [四重極子モーメントと磁歪の統一的記述](calc/quadrupole-maelas)
- [立方晶 (cubic I) 磁性体の弾性・磁気弾性定数](calc/maelas-cubic)
- [六方晶 (Hexagonal I) 磁性体の弾性・磁気弾性定数](calc/maelas-hexagonal)
- [正方晶 (Tetragonal I) 磁性体の弾性・磁気弾性定数](calc/maelas-tetragonal)
- [マグノン・フォノン相互作用と結合定数の計算](calc/magnon-phonon)
- [磁気ダンピング・磁歪・鉄損の関係性](calc/damping-maelas-loss)

</details>

<details>
<summary id="マイクロ磁気学">マイクロ磁気学</summary>

- [LLG方程式の導出とスピンダイナミクス](calc/llg-derivation)
- [LLG方程式で追う薄膜の磁化反転](calc/llg)
- [LLGの反磁界とヒステリシス曲線のサロゲートモデル](calc/llg-surrogate)
- [反磁界（長距離相互作用）の数値解法](calc/demag-calc)
- [有限要素法によるマイクロ磁気計算の設計](calc/fem-llg)
- [MuMax3によるマイクロ磁化・磁気弾性シミュレーション](calc/mumax3-llg)
- [動く磁壁が誘起する局所渦電流](calc/eddy-current)
- [磁壁運動を起点とする電磁誘導と散逸の理論](calc/eddy-current-damping)
- [磁壁移動の粘弾性モデル](calc/domain-wall-movement)

</details>

<details>
<summary id="第一原理計算">第一原理計算</summary>

- [第一原理計算の基本原理](calc/ab-calc)
- [密度汎関数理論（DFT）と固有値問題](calc/dft)
- [第一原理計算のサロゲートモデルと結晶物性の予測](calc/dft-surrogate)
- [第一原理計算を支える数値解法](calc/dft-calc)
- [虚数時間発展法（ITE）の基礎](calc/dft-imarginary)
- [仮想結晶近似とコヒーレントポテンシャル近似](calc/vca-cpa)
- [密度汎関数摂動論](calc/dfpt)
- [時間依存密度汎関数理論（TDDFT）と光応答](calc/dft-td)
- [フォノン物性の基礎](calc/phonon)
- [非調和フォノン理論と有限温度物性](calc/self-consistent-phonon)
- [核量子効果（NQE）と量子統計](calc/nuclear-quantum-effects)

</details>

<details>
<summary id="第一原理計算のソフトウェアと応用">第一原理計算のソフトウェアと応用</summary>

- [第一原理計算ソフトウェアと特徴](calc/dft-software)
- [VASPによる第一原理計算](calc/vasp-dft)
- [VASPKITによる前処理・後処理](calc/vaspkit)
- [Phonopy によるフォノン計算](calc/phonopy)
- [MAELAS による磁気弾性効果の計算](calc/maelas)
- [Bader電荷解析](calc/bader-charge-analysis)
- [WIEN2k の計算例](calc/wien2k)
- [AkaiKKRによる不規則系電子状態計算](calc/akaikkr)
- [SPR-KKRによる磁性計算](calc/sprkkr)
- [JuKKRによる局所電子状態計算](calc/jukkr)
- [FEFF10の導入からXAFS計算まで](calc/feff10)
- [AiiDA-KKRを活用したハイスループット計算](calc/aiida-kkr)
- [TOMBOによる全電子混合基底法](calc/tombo)
- [VASP計算による磁気ダンピング定数](calc/damping-vasp)
- [KKR計算による磁気ダンピング定数](calc/damping-kkr)

</details>

<details>
<summary id="第一原理分子動力学計算">第一原理分子動力学計算</summary>

- [第一原理分子動力学（AIMD）の基礎](calc/aimd)
- [AIMDによるアモルファスシリコンの作製と構造評価](calc/aimd-amorphous)
- [アモルファスの短距離秩序と中距離秩序](calc/amorphous)
- [アモルファスの構造解析と局所物性](calc/amorphous-analysis)
- [アモルファスにおける局所磁気モーメント](calc/amorphous-moment)
- [アモルファス固体の力学](calc/amorphous-solid)

</details>

<details>
<summary id="分子動力学計算">分子動力学計算</summary>

- [分子動力学計算（MD）の原理](calc/md)
- [MD の数値解法](calc/md-calc)
- [MD 計算における原子間ポテンシャル選定](calc/md-potential)
- [LAMMPS による MD 計算](calc/md-lammps)
- [ASE と JAX-MD による分子動力学計算](calc/md-ase-jax)
- [HOOMD-blue入門](calc/hoomd-blue)

</details>

<details>
<summary id="熱力学計算">熱力学計算</summary>

- [熱力学計算の基礎](calc/thermodynamics-calc)
- [化学ポテンシャルと自由エネルギー](calc/chemical-potential)
- [ギブス自由エネルギーに基づく合金設計](calc/gibbs-alloy)
- [平衡状態図の読み方](calc/phase-diagram)
- [CALPHAD法（計算熱力学）による状態図・相平衡予測](calc/calphad)
- [ランダウ理論と自由エネルギー](calc/landau)
- [Ginzburg–Landau理論による相転移と空間秩序の記述](calc/landau-gl-theory)
- [臨界現象とスケーリング則](calc/scaling)

</details>

<details>
<summary id="モンテカルロ計算">モンテカルロ計算</summary>

- [モンテカルロ法の基礎](calc/mc)
- [モンテカルロ法の数値解法](calc/mc-calc)
- [マルコフ連鎖モンテカルロ（MCMC）法](calc/mcmc)
- [モンテカルロ法で求める磁気転移温度](calc/mc-mag)
- [クラスター展開モデル](calc/mc-cluster)
- [リバースモンテカルロ (RMC) 法](calc/mc-reverse)
- [キネティックモンテカルロ（KMC）法](calc/mc-kinetic)
- [量子モンテカルロ（QMC）法](calc/mc-quantum)
- [グランドカノニカルモンテカルロ（GCMC）法](calc/mc-grand-canonical)
- [レプリカ交換モンテカルロ（REMC）法](calc/mc-replica)
- [Wang–Landau法と電子状態](calc/wang-landau)

</details>

<details>
<summary id="フェーズフィールド計算">フェーズフィールド計算</summary>

- [フェーズフィールド計算の原理](calc/pf)
- [フェーズフィールド法の数値解法](calc/pf-calc)
- [Allen–Cahn 法で記述する金属組織シミュレーション](calc/pf-allen-cahn)
- [デンドライト成長のPFシミュレーション](calc/dendrite)
- [Cahn–Hilliard 方程式で記述する金属組織シミュレーション](calc/pf-cahn-hilliard)
- [フェーズフィールドクリスタル（PFC）法の基礎と応用](calc/phase-field-crystal)
- [第一原理計算に基づくフェーズフィールド計算](calc/dft-pf)

</details>

<details>
<summary id="数値解法・有限要素法">数値解法・有限要素法</summary>

- [有限差分法の原理と数値解法](calc/fdm)
- [有限要素法の原理](calc/fem)
- [有限要素法の数値解法](calc/fem-calc)
- [FEMとフェーズフィールドのサロゲートモデルの作り方](calc/simulation-surrogate)
- [不連続ガラーキン法と数値流束](calc/discontinuous-galerkin)
- [離散化とスケーラブル解法](calc/scalable)
- [ヤコビ法と並列計算](calc/fem-jacobi)
- [ガウス・ザイデル法](calc/fem-gauss-seidel)
- [ボロノイ分割法](calc/volonoi)
- [FEniCSによる変分形式ベース有限要素解析](calc/fenics)

</details>

<details>
<summary id="マルチフィジックス計算">連続体力学・マルチフィジックス</summary>

- [粘弾性モデルの基礎](calc/viscoelasticity)
- [弾塑性構成モデルの基本方程式](calc/elasto-plasticity)
- [破壊力学](data/fracture-mechanics)
- [8節点六面体要素による3次元弾性解析](calc/fem-solver)
- [磁歪を固有ひずみとして扱う有限要素解析](calc/fem-maelas)
- [マクスウェル方程式に基づく電磁界解析](calc/maxwell)
- [COMSOL を用いた LLG 計算と連成解析](calc/comsol-llg)

</details>

</div>

## 実験

試料の作製から測定装置の選択、信号の解析、物性値の評価までを扱います。

<div class="topic-grid">

<details>
<summary id="材料合成">材料合成・試料加工</summary>

- [物理蒸着法（PVD）による薄膜形成の基礎](exp/pvd)
- [化学気相成長法（CVD）による薄膜形成の基礎](exp/cvd)
- [赤外線ランプ炉を用いた急速熱処理（RTA）](exp/rapid-annealing)
- [フォトリソグラフィの化学](exp/photo-lithography)
- [マスクレス露光装置の物理](exp/maskless-lithography)
- [鏡面研磨のノウハウ](exp/millor-polishing)

</details>

<details>
<summary id="計測工学">電気・電子計測</summary>

- [高周波計測の基礎と測定系の設計](exp/softmag-rf-phys)
- [ノイズの種類・原因・対策](exp/noise)
- [低ノイズ・高感度な電圧測定技術](exp/low-noise)
- [サンプリング理論と計測デジタル化の基本](exp/sampling-digital)
- [伝達関数とシステム同定](exp/transmission)
- [プリアンプの物理と基礎](exp/pre-amp)
- [パワーエレクトロニクス用受動素子](exp/power-electronics-mag)
- [パワーエレクトロニクス用半導体デバイス](exp/power-electronics-semicon)

</details>

<details>
<summary id="磁気物性">磁気物性測定</summary>

- [軟磁性体の物理](exp/softmag-phys)
- [振動試料型磁力計（VSM）による磁化測定の基礎](exp/vsm)
- [磁気特性測定システム（MPMS）とSQUID磁力計の基礎](exp/mpms)
- [磁気トルク測定による磁気異方性定数の決定](exp/magnetic-torque)
- [磁気光学カー効果顕微鏡（MOKE）による磁区構造・磁化ダイナミクス観察入門](exp/moke)
- [スピントロニクス半導体](exp/semiconductor-spintronics)

</details>

<details>
<summary id="高周波磁気特性・損失評価">高周波磁気特性・損失評価</summary>

- [軟磁性体の高周波特性評価](exp/softmag-rf)
- [高周波磁気特性の測定原理と測定器の選択](exp/softmag-rf-measurement)
- [オシロスコープと電流プローブを用いた損失評価法](exp/osciloscope-measurement)
- [B-Hアナライザによる磁性体の損失評価](exp/b-h-analyzer)
- [LCRメータを用いた透磁率測定](exp/lcr-measurement)
- [VNAによる複素透磁率測定](exp/vna-measurement)

</details>

<details>
<summary id="構造・化学状態解析">構造・化学状態解析</summary>

- [X線回折（XRD）のピークは何を示すか](exp/xrd)
- [実測データで学ぶリートベルト解析](exp/xrd-rietveld)
- [X線光電子分光法（XPS）](exp/xps)
- [電子後方散乱回折法（EBSD）](exp/ebsd)
- [透過型電子顕微鏡（TEM）](exp/tem)
- [5D-STEMの基礎](exp/5d-stem)
- [電子線ホログラフィーの基礎](exp/electron-holography)

</details>

<details>
<summary id="放射光計測">放射光計測の基礎</summary>

- [シンクロトロン放射の基礎](exp/sr)
- [ビームラインの光学設計](exp/sr-optics)
- [フェルミの黄金律](exp/fermi-golden-rule)
- [放射光による構造解析](exp/sr-structure)
- [放射光によるダイナミクス解析](exp/sr-dynamics)
- [アモルファスの構造・物性解析](exp/sr-amorphous)
- [Clebsch–Gordan係数で読み解くXMCD](exp/clebsch-gordan)
- [磁気円二色性（MCD）と磁気直線二色性（MLD）](exp/sr-mcd-mld)
- [完全磁気多極子基底とMCD/MLD総和則](exp/mcd-mld-dipole-sum-rule)

</details>

<details>
<summary id="各手法の原理">放射光分光・散乱・イメージング</summary>

- [XAFSで探る局所構造と電子状態](exp/sr-xafs)
- [X線発光分光（XES）](exp/sr-xes)
- [X線異常散乱（AXS）](exp/sr-axs)
- [光電子ホログラフィー（PEH）](exp/sr-peh)
- [小角X線散乱（SAXS）](exp/sr-saxs)
- [硬X線光電子分光（HAXPES）](exp/sr-haxpes)
- [共鳴軟X線非弾性散乱分光（RIXS）](exp/sr-rixs)
- [コヒーレント回折イメージング（CDI）](exp/sr-cdi)
- [X線磁気円二色性（XMCD）](exp/sr-xmcd)
- [X線磁気直線二色性（XMLD）](exp/sr-xmld)
- [光電子顕微鏡（PEEM）](exp/sr-peem)
- [スピン・角度分解光電子分光（SARPES）](exp/sr-sarpes)
- [X線自由電子レーザー（XFEL）](exp/sr-xfel)

</details>

<details>
<summary id="大型研究施設">大型研究施設</summary>

- [大強度陽子加速器施設J-PARC](exp/j-parc)

</details>

<details id="中性子散乱">
<summary id="中性子科学">中性子科学</summary>

- [中性子ビームの基本](exp/neutron)
- [中性子回折・小角中性子散乱の基礎と応用](exp/neutron-diff-scat)
- [中性子散乱による磁気秩序解析](exp/neutron-mag)

</details>

<details>
<summary id="汎用機器・治具設計">熱物性測定・実験装置</summary>

- [比熱測定の原理と評価式](exp/specific-heat)
- [電磁界シールドの基礎](exp/mag-shield)
- [3Dプリンターと造形技術](exp/3d-printer)

</details>

</div>

## データサイエンス {#データサイエンス}

データの表現と統計解析、機械学習による物性予測、次の実験条件の選び方を紹介します。

<div class="topic-grid">

<details>
<summary id="機械学習のための数理・統計・情報">数理・統計</summary>

- [解析学](data/analysis)
- [機械学習のための線形代数](data/basis-linear-algebra)
- [線形代数とデータサイエンス](data/linear-algebra-data-science)
- [機械学習のための微積分](data/basis-calculus)
- [機械学習のためのベクトル解析](data/basis-vector-analysis)
- [複素解析入門](data/basis-complex-analysis)
- [多変量解析入門](data/basis-multivariate-analysis)
- [確率・統計入門](data/basis-propability)
- [材料実験の統計解析と実験計画](data/statistics)
- [ベイズ統計と少数試料の推定](data/bayes)
- [最適化入門](data/basis-optimization)
- [情報理論入門](data/basis-information-theory)

</details>

<details>
<summary id="特徴量エンジニアリング">データ解析・特徴量設計</summary>

- [時系列解析](data/temporal)
- [カルマンフィルター](data/kalman-filter)
- [スペクトル解析](data/spectral)
- [直積・アダマール積](data/product)
- [パーシステントホモロジーと位相的データ解析](data/persistent)

</details>

<details>
<summary id="次元削減手法・可視化">次元削減・可視化</summary>

- [線形次元削減（PCAなど）](data/dr-linear)
- [非線形次元削減（UMAPなど）](data/dr-nonlinear)
- [確率モデル・ベイズ推論による次元削減](data/dr-probabilistic-bayse)
- [深層学習ベースの次元削減 (VAEなど)](data/dr-deep-learning)

</details>

<details>
<summary id="教師あり学習-予測・分類">機械学習・予測と分類</summary>

- [機械学習の予測精度を散布図と学習曲線で調べる](data/prediction-check)
- [材料物性の予測範囲と不確かさを調べる](data/prediction-range)
- [磁歪を例に物理モデルと機械学習の補正を使い分ける](data/physics-correction)
- [決定木アンサンブル学習](data/decision-tree)
- [勾配ブースティング決定木](data/boosting)
- [サポートベクターマシン](data/svm)
- [k近傍法](data/k-nn)
- [半教師あり学習](data/semi-learning)

</details>

<details>
<summary id="深層学習フレームワーク">深層学習</summary>

- [パーセプトロン](data/perceptron)
- [ニューラルネットワーク（NN）](data/nn)
- [畳み込みニューラルネットワーク（CNN）](data/cnn)
- [時間畳み込みネットワーク（TCN）](data/tcn)
- [リカレントニューラルネットワーク（RNN）](data/rnn)
- [ゲート付きRNNとしてのLSTMとGRU](data/rnn-lstm-gru)
- [グラフニューラルネットワーク（GNN）](data/gnn)
- [Neural Entropyによる深層学習モデル評価](data/neural-entropy)

</details>

<details>
<summary id="説明可能-ai-xai">説明可能なAI</summary>

- [特徴量重要度・寄与分解 (SHAP, LIMEなど)](data/importance)
- [アテンション機構と解釈性](data/attention)
- [Grad-CAMと局所的説明](data/gradcam)
- [シンボリック回帰](data/symbolic)

</details>

<details>
<summary id="最適化手法">最適化・逆設計</summary>

- [実験計画法（DOE）](data/doe)
- [ベイズ最適化（BO）](data/bo)
- [強化学習の基礎と材料探索](data/reinforcement-learning)
- [能動学習（アクティブラーニング）](data/active-learning)
- [遺伝的アルゴリズム（GA）](data/genetic-algorithm)
- [サロゲートモデル入門と材料研究への応用](data/surrogate)
- [実験データのサロゲートモデルと未知試料での検証](data/experimental-surrogate)
- [逆設計モデル](data/inverse-design)

</details>

<details id="生成-ai">
<summary id="生成AI">言語モデルと生成AI</summary>

- [Transformer](data/transformer)
- [PHOTON](data/photon)
- [材料科学分野におけるLLM](data/llm-mat)
- [ファインマンLLM](data/llm-feynman)

</details>

<details>
<summary id="マテリアルズ・インフォマティクス">マテリアルズ・インフォマティクス</summary>

- [マテリアルズ・インフォマティクスの基礎](data/materials-informatics)
- [マテリアルズ・インフォマティクスの最前線](data/materials-informatics-frontiers)
- [AI for Science（AI4S）](data/info-ai4science)
- [マテリアルズ・インフォマティクスの動向と将来展望](data/info)
- [材料インフォマティクスの研究手順と応用例](data/info-materials)
- [計測インフォマティクス](data/info-measure)
- [プロセスインフォマティクス](data/info-process)
- [物理インフォマティクスとPINNs](data/info-physics)
- [Materials Project（材料データベース）](data/db-materials-project)
- [Open Quantum Materials Database (OQMD)](data/db-oqmd)

</details>

<details>
<summary id="モデリング">モデリング</summary>

- [自由エネルギー原理と情報理論](data/free-energy-principle)
- [リザバーコンピューティング](data/reservoir)
- [物理リザバー](data/reservoir-physical)
- [入れ子学習](data/nested-learning)

</details>

<details>
<summary id="結晶構造の生成AI">結晶構造の生成AI</summary>

組成や目標とする物性から結晶構造を生成するための基礎を扱います。

- [結晶構造生成AIの比較と材料候補の検証](data/crystal-screening)
- [GANと拡散モデル](data/gan-diffusion)
- [変分オートエンコーダー（VAE）](data/vae)

</details>

<details>
<summary id="機械学習ポテンシャル">機械学習ポテンシャル</summary>

原子配置からエネルギーや力を予測するモデルの基礎から、追加学習、分子動力学への応用までを扱います。

- [機械学習ポテンシャルの基礎](data/ml-potential)
- [機械学習ポテンシャルの数理と汎用モデル](data/ml-potential-basis)
- [汎用機械学習ポテンシャル](data/ml-potential-all)
- [機械学習ポテンシャルのファインチューニング](data/fine-tuning)
- [MD 計算と機械学習](calc/md-machine-learning)
- [機械学習ポテンシャルを使った分子動力学の検証](calc/mlmd)

</details>

</div>

## 情報基盤

研究用の計算環境、プログラミング、計算機やデータの管理方法を紹介します。

<div class="topic-grid">

<details>
<summary id="データ解析環境">データ解析環境</summary>

- [研究・開発のためのデータ解析環境設計](sys/data-analysis)
- [材料計算ツールと手元のPython環境を連携する](sys/tools-python)
- [Web開発でMCPを活かすための基礎](sys/mcp)
- [MCPの基礎と実装](sys/mcp-2)
- [エッジコンピューティング](sys/edge-computing)

</details>

<details>
<summary id="プログラミング-python">Pythonプログラミング</summary>

- [良いコードを書くために](sys/good-code)
- [Pythonのfor文を速くする](sys/python-for)

</details>

<details>
<summary id="サーバー・hpc管理">計算サーバー・HPC</summary>

- [Linux基礎体系](sys/linux)
- [数値計算のためのCPU・GPU・TPU入門](sys/cpu-gpu-tpu)
- [NASによるデータ管理設計](sys/nas)
- [用途別に見るワークステーションの構成例](sys/workstations)
- [東北大学のスーパーコンピュータ MASAMUNE-弐の使い方](sys/masamune)

</details>

<details>
<summary id="ホームページの管理">ウェブサイトの管理</summary>

- [GitHub Pagesで研究室サイトを開設](sys/website)
- [VitePressで研究室Wikiを構築](sys/website-wiki)
- [独自ドメインの取得とDNS設定](sys/website-domain)
- [GA4とGTMによるアクセス解析](sys/access-analysis)
- [AdSenseとAmazonアソシエイトの導入](sys/github-pages-ads)

</details>

</div>

## 周期表

[周期表を単独で開く](elem/table)

|周期|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|
|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|1|[H](elem/1-h)|||||||||||||||||[He](elem/2-he)|
|2|[Li](elem/3-li)|Be|||||||||||[B](elem/5-b)|[C](elem/6-c)|[N](elem/7-n)|[O](elem/8-o)|F|Ne|
|3|Na|Mg|||||||||||[Al](elem/13-al)|[Si](elem/14-si)|[P](elem/15-p)|S|Cl|[Ar](elem/18-ar)|
|4|K|Ca|Sc|[Ti](elem/22-ti)|V|[Cr](elem/24-cr)|[Mn](elem/25-mn)|[Fe](elem/26-fe)|[Co](elem/27-co)|[Ni](elem/28-ni)|[Cu](elem/29-cu)|[Zn](elem/30-zn)|[Ga](elem/31-ga)|[Ge](elem/32-ge)|[As](elem/33-as)|[Se](elem/34-se)|Br|Kr|
|5|Rb|Sr|Y|[Zr](elem/40-zr)|[Nb](elem/41-nb)|[Mo](elem/42-mo)|Tc|Ru|Rh|[Pd](elem/46-pd)|[Ag](elem/47-ag)|Cd|In|Sn|[Sb](elem/51-sb)|[Te](elem/52-te)|I|Xe|
|6|Cs|Ba|La\*|Hf|[Ta](elem/73-ta)|W|Re|Os|[Ir](elem/77-ir)|[Pt](elem/78-pt)|[Au](elem/79-au)|Hg|Tl|[Pb](elem/82-pb)|Bi|Po|At|Rn|
|7|Fr|Ra|Ac\*|Rf|Db|Sg|Bh|Hs|Mt|Ds|Rg|Cn|Nh|Fl|Mc|Lv|Ts|Og|

|系列（原子番号順）|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|ランタノイド|La|[Ce](elem/58-ce)|Pr|[Nd](elem/60-nd)|Pm|[Sm](elem/62-sm)|Eu|[Gd](elem/64-gd)|[Tb](elem/65-tb)|[Dy](elem/66-dy)|Ho|[Er](elem/68-er)|Tm|Yb|Lu|
|アクチノイド|Ac|Th|Pa|U|Np|Pu|Am|Cm|Bk|Cf|Es|Fm|Md|No|Lr|

## 基礎・講義資料

初めて学ぶ分野の入門記事と、体系的に学ぶための講義資料や教科書の解説をまとめました。

<div class="topic-grid">

<details>
<summary id="初歩">数学・物理の初歩</summary>

- [線形代数の初歩](other/enter-algebra)
- [微積分の初歩](other/enter-calculus)
- [物理のためのベクトル解析入門](other/enter-vector)
- [物理数学の初歩](other/enter-physics-math)
- [電磁気学の初歩](other/enter-electrodynamics)
- [量子力学の初歩](other/enter-quantum)
- [統計物理学の初歩](other/enter-statistical-physics)
- [固体物理学の初歩](other/enter-solid-state-physics)
- [電子回路の初歩](other/enter-electronic-circuit)
- [放射光科学の初歩](other/enter-synchrotron)

</details>

<details>
<summary id="計算・情報科学の初歩">計算・情報科学の初歩</summary>

- [プログラミングの初歩](other/enter-programming)
- [HPCの初歩](other/enter-hpc)
- [数値解法の初歩](other/enter-numerical-method)
- [データサイエンスの初歩](other/enter-data-science)
- [情報システムの初歩](other/enter-Information-systems)

</details>

<details>
<summary id="講義資料">講義資料</summary>

- [材料計算学](other/lecture-computational-materials)
- [フェーズフィールド法の基礎と数値計算](other/lecture-phase-field)
- [計算科学のための大規模数値解法](other/lecture-large-scale-computing)
- [マテリアルズ・インフォマティクス講義](other/lecture-materials-informatics)
- [AI入門](other/lecture-ai)
- [物理学の模型一覧](other/model)

</details>

<details>
<summary id="教科書">教科書</summary>

- [Kittel - 固体物理学入門](other/kittel-solid-state)
- [Bishop - パターン認識と機械学習](other/bishop-prml)
- [Bishop - 深層学習の基礎と概念](other/bishop-deep-learning)

</details>

</div>

## ノーベル賞 {#ノーベル賞}

物理学賞と化学賞の受賞研究を、発見の背景と材料科学へのつながりから解説します。

<div class="topic-grid">

<details>
<summary id="ノーベル物理学賞">物理学賞</summary>

- [2025年　巨視的量子トンネル効果](other/nobel2025-phys)
- [2026年　高エネルギーニュートリノの発見](other/nobel2026-phys)
- [2024年　人工ニューラルネットワーク](other/nobel2024-phys)

</details>

<details>
<summary id="ノーベル化学賞">化学賞</summary>

- [2025年　金属有機構造体（MOF）](other/nobel2025-chem)
- [2026年　不斉有機合成における非線形効果と自己触媒作用の発見](other/nobel2026-chem)
- [2024年　タンパク質の設計と構造予測](other/nobel2024-chem)

</details>

</div>

## その他 {#その他}

研究と社会の関わり、科学の歴史、未解決の問いを取り上げます。

<div class="topic-grid">

<details>
<summary id="科学史">科学史</summary>

- [計算物理の歴史](calc/calc-history)
- [データサイエンスの歴史](data/data-science-history)
- [機械学習の歴史](data/machine-learning-history)

</details>

<details>
<summary id="読み物">研究と社会</summary>

- [データサイエンスと物理](other/essay-data-science)
- [基礎研究と応用研究のあいだ](other/essay-base-apply)
- [材料工学の中で、物性物理を掘り下げる](other/essay-solid-state-physics)
- [理学から工学へ、工学から社会へ](other/essay-science-engineering)
- [Industry 5.0の動向と展望](other/industry5)
- [戦後日本の大学紛争と学生運動](other/student-movement)
- [国立大学法人化とその後の制度変化](other/university-corporation)

</details>

<details>
<summary id="未解決問題">未解決問題</summary>

- [ミレニアム懸賞問題](other/problems-math)
- [数学-2025](other/problems-math-2025)
- [物理学-2025](other/problems-physics-2025)
- [化学-2025](other/problems-chemistry-2025)
- [材料科学-2025](other/problems-materials-2025)

</details>

</div>

<!--
### 研究室運営
- 研究室の運営方針・指針
- 年間スケジュール
- ミーティング運用
- 研究計画書の作成
- 学会カレンダー
- 奨学金
- 留学支援
- 博士進学のすゝめ

### 研究活動
- そもそも研究活動とは？
- 学部・修士・博士における研究活動
- 文献調査の方法
- 論文紹介
- 輪講
- 研究会・学会への参加
- スライド資料の作成
- ポスター資料の作成
- プレゼンテーションの注意点
- 論文執筆

### 共用機器・安全管理・保守点検
- 研究データ・ドキュメント管理
- 予約システム（共用機器）の利用
- 高電圧機器の取り扱い
- 真空装置
- ガスボンベ（Ar, N2, O2など）
- 化学薬品・廃液管理
- 停電対策チェックリスト
- ラボ清掃
- 備品・消耗品の管理

### 立ち上げ期メモ
- 備品・機器類の引っ越し
- 電源容量の確認
- 最大積載荷重の確認
- サーバールームの構築
- クリーンベンチ・実験机
- Wi-Fiのセットアップ
- 机・椅子の新調
- 家電類の整備 -->
