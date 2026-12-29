# RNN・LSTM・GRUの記憶機構

再帰型ニューラルネットワーク（RNN）は内部状態を順次更新し、過去の情報を現在の予測に用いる。LSTMとGRUでは、情報を保持する経路と更新量をゲートで制御する。

## 参考ドキュメント

- [Elman, J. L. “Finding Structure in Time” (1990)（RNNの古典的論文）](https://papers.baulab.info/papers/Elman-1990.pdf)
- [筒井ほか「Current Trends on Deep Learning Techniques Applied in ...」鉄と鋼（J-STAGE, 2023）（RNN/LSTMの概説を含む）](https://www.jstage.jst.go.jp/article/tetsutohagane/109/6/109_TETSU-2022-098/_html/-char/en)
- [慶應義塾大学スライド「機械学習基礎 再帰型ニューラルネット」(SpeakerDeck, 2021)](https://speakerdeck.com/keio_smilab/keio-univ-intro-to-ml-07-rnn)

## 再帰的な状態更新

時刻（または系列インデックス）t の入力を $x_t$、隠れ状態（内部メモリ）を $h_t$ とすると、基本形（Simple RNN）は

$$
h_t = \phi\left(W_{xh}x_t + W_{hh}h_{t-1} + b_h\right)
$$

出力 $y_t$ を出す場合は

$$
y_t = \psi\left(W_{hy}h_t + b_y\right)
$$

- $W_{xh}, W_{hh}, W_{hy}$: 重み行列
- $b_h, b_y$: バイアス
- $\phi, \psi$: 活性化関数（tanh/ReLU/Softmaxなど）

「同じ重みを全時刻で共有する」ことで系列長が変わっても処理できます。

### 展開（unroll）の直感
RNNは、時間方向に展開すると「深いネットワーク」に見えます（時刻ごとに同じブロックが繰り返される）。

## 時間方向の誤差逆伝播と勾配消失

RNNは一般に、誤差逆伝播を時間方向へ展開した BPTT（Backpropagation Through Time）で学習する。終端でのみ損失 $L$ を評価し、状態を列ベクトルとする。状態更新のヤコビアンを $J_t=\partial h_t/\partial h_{t-1}$ とすると、時刻 $k$ の勾配は

$$
\nabla_{h_k}L=J_{k+1}^{\mathsf T}\cdots J_T^{\mathsf T}\nabla_{h_T}L
$$

である。各時刻に損失がある場合は各項から伝わる勾配を加算する。各ヤコビアンの作用素ノルムが一様に1未満なら、終端から伝わる勾配は指数的に小さくなる。逆に積が特定の方向を強く増幅すると勾配が発散し得る。

このため単純RNNでは、系列を長くすると学習が不安定になりやすい。発散勾配は勾配クリッピングで緩和されることが多いが、消失勾配は構造自体の工夫（ゲートやセル状態）によって根本対処されることが多い。

## LSTMのセル状態とゲート {#lstm}

### LSTMの設計思想
LSTM（Long Short-Term Memory）は、隠れ状態とは別にセル状態 $c_t$ を導入し、時間方向にほぼ線形な経路で情報を保持しやすくする点に特徴がある。セル状態はゲートにより、保持・更新・出力が制御される。

### LSTMの基本式
入力ゲート $i_t$、忘却ゲート $f_t$、出力ゲート $o_t$、候補セル $\tilde{c}_t$ を用いる標準的な表現は次である（$\sigma$ はシグモイド、$\odot$ は要素積）。

$$
i_t = \sigma(W_i x_t + U_i h_{t-1} + b_i)
$$

$$
f_t = \sigma(W_f x_t + U_f h_{t-1} + b_f)
$$

$$
o_t = \sigma(W_o x_t + U_o h_{t-1} + b_o)
$$

$$
\tilde{c}_t = \tanh(W_c x_t + U_c h_{t-1} + b_c)
$$

$$
c_t = f_t \odot c_{t-1} + i_t \odot \tilde{c}_t
$$

$$
h_t = o_t \odot \tanh(c_t)
$$

セル更新式
$$
c_t = f_t \odot c_{t-1} + i_t \odot \tilde{c}_t
$$
が重要であり、$f_t$ が $1$ に近ければ $c_{t-1}$ が保たれ、$0$ に近ければ忘却される。すなわち、忘却ゲートが「どこまで記憶を延命するか」を調整する。

### 勾配伝播の観点
セル状態が加算型で更新されるため、適切なゲート値のもとで時間方向の勾配が極端に減衰しにくい経路が形成される。これにより長距離依存に対する学習性が向上する。ただし、ゲートが飽和（$\sigma$ が 0/1 付近）し続けると勾配が流れにくくなるため、初期化や正則化が依然として重要である。

## GRUの更新ゲートとリセットゲート {#gru}

### GRUの設計思想
GRU（Gated Recurrent Unit）は、LSTMのゲート機構の考え方を維持しつつ、セル状態 $c_t$ と隠れ状態 $h_t$ を明示的に分離しない（または同一視する）簡約化を行う。主に、更新ゲート $z_t$ とリセットゲート $r_t$ によって状態更新を制御する。

### GRUの基本式
標準的なGRUの式は次である。

$$
z_t = \sigma(W_z x_t + U_z h_{t-1} + b_z)
$$

$$
r_t = \sigma(W_r x_t + U_r h_{t-1} + b_r)
$$

$$
\tilde{h}_t = \tanh(W_h x_t + U_h (r_t \odot h_{t-1}) + b_h)
$$

$$
h_t = (1 - z_t)\odot h_{t-1} + z_t \odot \tilde{h}_t
$$

更新ゲート $z_t$ は「どの程度、新しい情報 $\tilde{h}_t$ を採用するか」を制御し、$z_t$ が小さいと $h_{t-1}$ が保持される。リセットゲート $r_t$ は「過去状態をどの程度参照して候補状態を作るか」を制御する。

### 期待される性質
GRUはLSTMに比べてパラメータ数が少なく、同程度の性能が得られる場面が多いと報告されてきた。一方で、タスクやデータ規模、正則化、系列長により優劣が入れ替わり得るため、固定的な序列として理解するのではなく、構造上の違いがもたらす帰結として把握するのが妥当である。

## パラメータ数と記憶機構

### 更新則・状態の持ち方
| 観点 | 単純RNN | LSTM | GRU |
|---|---|---|---|
| 状態 | $h_t$ のみ | $h_t$ と $c_t$ | $h_t$（実装により統合的） |
| ゲート | なし | $i_t,f_t,o_t$（3ゲート） | $z_t,r_t$（2ゲート） |
| 更新の形 | 乗算非線形の反復 | 加算型セル更新 + ゲート | 残差風の補間更新 |
| 長距離依存 | 困難になりやすい | 改善されやすい | 改善されやすい |

### パラメータ数の目安
入力次元 $d$、隠れ次元 $n$ のとき、重みの主要項のオーダーは次である（バイアス等を含め係数は省略する）。

| モデル | 主なパラメータ数（概算） |
|---|---|
| 単純RNN | $n(d+n+1)$ |
| LSTM | $4n(d+n+1)$ |
| GRU | $3n(d+n+1)$ |

同じ $n$ で比較すると、LSTMはGRUよりも重くなりやすい。逆に、同じ計算資源で隠れ次元を調整すれば、表現力と安定性の均衡点が変化する。

### 学習安定性の含意
- 単純RNNは、長い系列で消失勾配の影響を受けやすい。
- LSTMはセル状態の加算経路により、記憶保持をしやすい設計である。
- GRUは状態更新が補間（$h_{t-1}$ と $\tilde{h}_t$ の混合）になっており、更新量が制御されやすい。

## 学習の安定化

### 時間方向の展開長
BPTTは計算量・メモリ消費が系列長 $T$ に比例して増大するため、長系列では「ある長さで時間方向を区切って」学習する設定が広く用いられる。ここで区切り長を短くしすぎると、長距離依存を学習する機会が減るため、タスクに応じた調整が必要である。

### 勾配の制御
発散勾配への対処として、勾配クリッピングが有効である。勾配 $g$ をノルムで制限する例は次である。

$$
g \leftarrow g \cdot \min\left(1,\frac{\tau}{\lVert g\rVert}\right)
$$

ここで $\tau$ はしきい値である。これにより更新が極端に大きくなる事態が緩和され、学習が安定しやすい。

### 忘却ゲートのバイアス初期化（LSTM）
LSTMでは忘却ゲート $f_t$ が小さく出ると、初期段階で記憶が急速に失われやすい。忘却ゲートのバイアスを正に初期化する慣行があり、探索研究でも有効性が議論されている。

### 正則化（ドロップアウト等）
RNNは時間方向に再利用される重みがあるため、全結合ネットワークと同じ感覚でドロップアウトを入れると性能が落ちる場合がある。RNN向けの適用法が検討されており、過学習抑制のための設計が重要である。

### 系列の正規化と欠損
時系列予測では、入力スケールの差が学習の不安定性を増幅することがある。標準化やロバストスケーリング等により、勾配の大きさが極端にならないようにするのが基本である。また、欠損がある場合は、欠損指示変数を追加する、マスクを入れる、補間を行うなど複数の扱いがあり、評価指標と整合する方法を選ぶ必要がある。

## 多層化と双方向化

### 双方向RNN
系列全体を一括で処理できる設定では、順方向と逆方向の両方を走らせて結合する双方向化が用いられる。系列ラベリング（各時刻のタグ付け）で有効になることが多いが、未来情報を参照できない逐次推論では使えない。

### 多層化（スタック）
RNN層（LSTM/GRU）を多層にすると抽象度の異なる時間特徴を表現できる一方、最適化が難しくなる。残差結合や正規化の導入が有効になる場合がある。

### 射影付きLSTM（例：LSTMP）
大規模音声認識では、LSTMの出力に射影層を挿入して計算量と表現力を両立する設計が提案されている。ゲート内部の次元と外部に出す次元を分ける発想であり、計算資源制約下での設計として理解できる。

## 材料プロセスの時系列予測

### スペクトルを「系列」として扱う（XRD/XAFS/ELNES など）
- 入力：強度列 $x_1,\dots,x_T$（角度/エネルギー軸に沿った系列）
- 目的：欠陥率推定、相・結晶性の分類、ピーク形状の回帰、in-situ変化追跡

例：シミュレーションXRDパターンから点欠陥割合をLSTMで推定する枠組みなど。

### 磁気雑音・プロセス波形（MBN、電圧/電流ログ等）
- 入力：時間波形（系列）
- 目的：応力・損傷・粒径などの推定、異常検知、品質モニタリング
- 特徴：ノイズが多いので、窓切り出し（sliding window）＋LSTM/GRUが相性良いことがある

### 微細組織の時間発展（連続観察・シミュレーション）
- 入力：時系列特徴（相分率、粒径統計、形態指標など）
- 目的：組織発展の時系列予測、プロセス条件最適化のサロゲート

### MD軌跡の系列（学習・分類）
- 入力：原子配置から抽出した時系列特徴（RDFの要約、局所秩序パラメータ、拡散係数の時系列など）
- 目的：相転移の予兆検出、緩和過程の分類、メタ安定状態の同定支援

## 時系列の分割と前処理

### 前処理の基本
- スペクトル：ベースライン補正、正規化（pre-edge / post-edge等）、リサンプリング
- 波形：帯域フィルタ、標準化、窓切り出し（$T$ を揃える）
- 欠損：補間か、マスク（モデルに欠損を知らせる）

### データ分割（リーク対策）
同じ試料の波形から切り出した区間を無作為に分けると、訓練用と評価用に似た波形が入り、未知試料での性能を過大評価することがあります。どの条件を未知とするかに合わせて、分割の単位を選びます。
- 組成で分割（未知組成への汎化）
- 試料ID/ロットで分割（同一系列の混入防止）
- 時系列で分割（将来予測を真に評価）

熱処理中の温度履歴から将来の組織変化を予測する場合、同じ試料の重複する時間窓を学習側と評価側に分けると、ほぼ同じ入力が双方に入る。先に試料または処理バッチを分けてから窓を切り出す。逐次予測では予測時点より後の入力を使えないため、双方向モデルの適用範囲も限定される。

## 内部状態の解釈

- 時刻ごとの重要度：勾配ベースの寄与（saliency）、Integrated Gradients
- 入力窓のどこが効いたか：摂動（masking）で性能低下を見る
- 出力に効く時刻の可視化：attention付きRNN（ただし「説明＝因果」ではない点に注意）

## まとめと展望

記憶の効果は、入力できる履歴の長さと予測対象までの時間を独立に変えて調べる。単純RNNとゲート付きモデルを同じ評価期間で比較し、長い履歴を用いる利点を定量化する。

## その他参考文献

- [S. Hochreiter, J. Schmidhuber, Long Short-Term Memory, Neural Computation 9(8), 1735–1780 (1997).](https://direct.mit.edu/neco/article/9/8/1735/6109/Long-Short-Term-Memory)
- [K. Cho et al., Learning Phrase Representations using RNN Encoder–Decoder for Statistical Machine Translation (EMNLP 2014).](https://aclanthology.org/D14-1179/)
- [日立ソリューションズ・クリエイト， 自然言語処理に使われるLSTM（長・短期記憶）とは？（日本語解説）](https://www.hitachi-solutions-create.co.jp/column/technology/lstm.html)
- [R. Pascanu, T. Mikolov, Y. Bengio, On the difficulty of training recurrent neural networks (ICML 2013).](https://proceedings.mlr.press/v28/pascanu13.pdf)
- [J. Chung et al., Empirical Evaluation of Gated Recurrent Neural Networks on Sequence Modeling (2014).](https://arxiv.org/abs/1412.3555)
- [R. Jozefowicz, W. Zaremba, I. Sutskever, An Empirical Exploration of Recurrent Network Architectures (JMLR 2015).](https://proceedings.mlr.press/v37/jozefowicz15.html)
- [W. Zaremba, I. Sutskever, O. Vinyals, Recurrent Neural Network Regularization (2014).](https://arxiv.org/abs/1409.2329)
- [Google Research Blog, The neural networks behind Google Voice transcription (2015).](https://research.google/blog/the-neural-networks-behind-google-voice-transcription/)
- [Google Voice blog, Neon prescription... or rather, New transcription for Google Voice and Project Fi (2015).](https://blog.google/products/google-voice/neon-prescription-or-rather-new/)
- [Keras documentation, GRU layer.](https://keras.io/api/layers/recurrent_layers/gru/)
- [PyTorch documentation, torch.nn.LSTM.](https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html)
- [神戸大学（修士論文）藤田倫弘、高効率な深層学習を目指すRNNの構造設計と性能評価（2021, PDF）](https://da.lib.kobe-u.ac.jp/da/kernel/D1008175/D1008175.pdf)
