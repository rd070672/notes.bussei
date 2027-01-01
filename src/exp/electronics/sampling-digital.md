# 信号の標本化とスペクトル解析

## この記事からわかること

- 標本化前の帯域制限で折り返しを抑える。
- 記録時間が長いほど周波数の刻みは細かくなる。
- 窓関数はピークの幅と振幅の両方に影響する。

計測波形のスペクトルは、標本化前の帯域制限、標本化周波数、記録時間、窓関数に依存する。信号の取得からパワースペクトル密度の推定までを通して、ピーク位置と振幅に生じる誤差を区別する。

## 参考ドキュメント

- [Tektronix, What is Aliasing?（オシロスコープにおける折り返しの説明）](https://www.tek.com/en/support/faqs/what-aliasing-and-how-do-i-detect-it-and-fix-it-my-oscilloscope)
- [Analog Devices, MT-003: Understand SINAD, ENOB, SNR, THD, THD+N, and SFDR（SNR式、ENOB定義）](https://www.analog.com/media/en/training-seminars/tutorials/MT-003.pdf)
- [NI, Anti-Aliasing Filters and Their Usage Explained（遷移帯域を含むアンチエイリアス設計の考え方）](https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/anti-aliasing-filters-and-their-usage-explained.html)

## 標本化定理

標本化周波数を $f_s$、標本化間隔を $T_s=1/f_s$、ナイキスト周波数を $f_N=f_s/2$ とする。連続時間信号 $x(t)$ が帯域 $B$ に制限されているとする。すなわちフーリエ変換 $X(f)$ が
$$
X(f)=0\quad (|f|>B)
$$
を満たすとき、サンプリング周波数 $f_{s}$ が
$$
f_{s}>2B
$$
であれば、標本列 $x[n]=x(nT_{s})$ から $x(t)$ を一意に再構成できる。

理想再構成は sinc 補間で与えられる：
$$
x(t)=\sum_{n=-\infty}^{\infty} x[n]\ \mathrm{sinc}\!\left(\frac{t-nT_{s}}{T_{s}}\right),\qquad
\mathrm{sinc}(u)=\frac{\sin(\pi u)}{\pi u}
$$

雑音や高調波で帯域の上限 $B$ は曖昧になる。標本化前にナイキスト周波数を超える成分の減衰を確かめる。

## 折り返し

スペクトル $X(f)$ の信号を $f_{s}$ で標本化すると、$f_{s}$ 間隔で複製が並ぶ。
$$
X_{s}(f)=\frac{1}{T_{s}}\sum_{k=-\infty}^{\infty} X(f-kf_{s})
$$
の形で表され、$|f|\le f_{N}$ の観測域において複数の $k$ 成分が重なれば折り返しが発生する。

単一周波数 $f_{0}$ の成分は、観測帯域内では
$$
f_{\mathrm{alias}}=\left|f_{0}-k f_{s}\right|\qquad (k\in\mathbb{Z})
$$
の周波数へ現れる。ここで $f_{\mathrm{alias}}\le f_{N}$ となる $k$ が選ばれ、実際の高周波成分が低周波へ写り込む。

同じ離散周波数に重なる成分は追加情報なしには分離できない。標本化前に帯域を制限する。

## 帯域制限と遷移帯域

実際のアンチエイリアスフィルタは $f_{N}$ で突然遮断できず、遷移帯域をもつ。

- 通過帯域端 $f_{p}$
- 阻止帯域端 $f_{s\!b}$（ここでは sampling の $f_{s}$ とは別である）
- 遷移帯域幅 $f_{s\!b}-f_{p}$
- 阻止帯域減衰 $A_{s}$

$f_{N}$ を超えるフルスケールの単一成分を考える。折り返しを抑えるために必要な減衰量を $A_{s}$ とし、許容レベルをフルスケール比 $-D$ dBとすると、
$$
A_{s}\gtrsim D
$$
が必要になる。ここで $D$ はADCと前段ノイズを含む系の有効ダイナミックレンジ（後述）である。

過渡波形のひずみを抑えるには、通過帯域で群遅延がほぼ一定のフィルタを選ぶ。

### アナログフィルタの選択

| フィルタ | 振幅特性の傾向 | 位相・群遅延の傾向 | 適用の考え方 |
|---|---|---|---|
| Bessel | 遷移が緩やか | 群遅延が比較的平坦 | 波形歪みを抑えたい場合に選びやすい |
| Butterworth | 通過帯域が平坦 | 群遅延は平坦ではない | まず扱いやすい標準形として使われる |
| Chebyshev（I型） | 遷移が急峻（通過帯域リップル） | 群遅延のうねりが増えやすい | 周波数選別を強めたい場合に使われる |
| Elliptic | 最も急峻（通過・阻止にリップル） | 位相特性が厳しくなりやすい | 遷移帯域を極小化したい場合に使われる |

観測帯域、標本化周波数、必要な減衰量、波形の再現性からフィルタを選ぶ。

## 波形の取得と記録

DAQとオシロスコープでは、標本化周波数、アナログ帯域、記録長、表示設定の関係が異なる。

| 項目 | DAQ（計測モジュール） | デジタルオシロスコープ |
|---|---|---|
| 主目的 | 記録と解析に適した波形・時系列 | 波形の観察とイベント捕捉 |
| 前段帯域 | 目的帯域に合わせたアナログ帯域制限が入ることが多い | 広帯域前段で、条件により折り返しが見えやすい |
| サンプルレート | 設定値がそのまま解析条件になる | 時間軸設定や記録長の選択で実効サンプルレートが変わる場合がある |
| 表示 | 数値が直接解析へ供される | 表示補間・デシメーションにより見かけが変わる場合がある |
| 注意点 | モジュールの内蔵フィルタの仕様確認が重要 | サンプルレート低下時に折り返しが顕在化しやすい |

同じ入力でも平均化や帯域制限で表示が変わる。比較時は帯域、標本化周波数、記録長を固定する。

## 量子化とビット深度

ADCは連続値を有限の離散レベルへ写像する。フルスケール範囲を $V_{\mathrm{FS}}$ とし、$N$ ビット量子化のステップ（LSB）を
$$
\Delta=\frac{V_{\mathrm{FS}}}{2^{N}}
$$
とする。理想的な一様量子化で、量子化誤差 $e$ が $[-\Delta/2,\Delta/2]$ に一様分布し、入力と独立とみなせる条件では、量子化雑音のRMSは
$$
e_{\mathrm{rms}}=\frac{\Delta}{\sqrt{12}}
$$
である。

フルスケール正弦波入力を仮定した理想ADCの量子化雑音によるSNRは
$$
\mathrm{SNR}\approx 6.02N+1.76\ \mathrm{dB}
$$
で与えられる。

熱雑音、基準電圧の揺らぎ、非線形性、ジッタで信号対雑音比は下がる。雑音と歪みを含むSINADから有効ビット数を
$$
\mathrm{ENOB}=\frac{\mathrm{SINAD}-1.76}{6.02}
$$
で定義することが多い。ここでSINADは歪と雑音を含むため、量子化雑音だけでなく系全体の性能を反映する。

### 入力レンジと雑音

ダイナミックレンジは、最大無歪入力（しばしばフルスケール）とノイズ床の比で決まる。観測帯域幅を $B$ とし、等価入力雑音のPSDが $S_{v}(f)$ で平坦近似できるなら、RMS雑音は
$$
v_{\mathrm{n,rms}}\approx \sqrt{\int_{0}^{B} S_{v}(f)\,df}\approx \sqrt{S_{v}B}
$$
である。したがって帯域制限（アナログLPFやデジタルLPF）により $B$ を絞ることは、SNR改善に直結する。

観測帯域へ折り返した雑音は、後段のデジタルフィルタでは信号と分離できない。

### 飽和による高調波

入力範囲を超えるとADCが飽和し、高調波や広帯域の成分が生じる。微弱なピークを解析する前に波形の頭打ちを確認する。

クリッピングの確認は、時間波形の上下端の平坦化、ヒストグラムの端への張り付き、FFTの高調波の異常増加などで行う。

### オーバーサンプリング

オーバーサンプリング比を
$$
\mathrm{OSR}=\frac{f_{s}}{2B}
$$
とする（観測帯域を $B$ とする）。白色雑音が支配的で、適切にデジタルLPFとデシメーションを行うなら、帯域内雑音は概ね $\sqrt{\mathrm{OSR}}$ で低下し、SNRは
$$
\Delta\mathrm{SNR}\approx 10\log_{10}(\mathrm{OSR})\ \mathrm{dB}
$$
だけ改善する。2倍のオーバーサンプリングで約3 dB改善である。

平均化や間引きで短い過渡応答を見落とすことがある。1/f雑音や狭帯域の妨害が支配的なら改善は小さい。

### 標本化時刻の揺らぎ

サンプリング時刻がRMSで $\sigma_{t}$ だけ揺らぐとき、正弦波 $v(t)=A\sin(2\pi f t)$ の微小時間ずれは電圧誤差へ変換される。近似的に
$$
v_{\mathrm{err,rms}}\approx 2\pi f A\,\sigma_{t}
$$
となり、高周波ほど、また振幅が大きいほど影響が増える。これは高周波領域でのSNR低下や位相雑音として観測される。

時間基準の誤差や温度ドリフトで周波数軸がずれる。必要なら外部の10 MHz基準に同期する。

## フーリエ変換と離散周波数 {#spectrum}

### 連続フーリエ変換（概念）
$$
X(f) = \int_{-\infty}^{\infty} x(t)\, e^{-2\pi i f t}\, dt
$$

### 離散フーリエ変換（DFT）
長さ N の離散信号 $x_n$ に対して
$$
X_k = \sum_{n=0}^{N-1} x_n\, e^{-2\pi i kn/N}
\quad (k=0,\dots,N-1)
$$

### FFT
FFTはDFTを高速に計算するアルゴリズム。

#### 周波数分解能（目安）
測定時間 $T=N/f_s$ とすると、周波数刻みは概ね
$$
\Delta f \approx \frac{1}{T}=\frac{f_s}{N}
$$
ゼロ埋めで周波数の表示間隔は狭まるが、近接する信号の分解能は変わらない。

## 折り返しと周波数刻みの数値例

フィルタなしで700 Hzの正弦波を1 kHzで標本化すると、500 Hzを超えるため $|700-1000|=300$ Hzに見える。記録を延ばしても戻らない。

記録時間 $T$ を1秒から2秒に延ばすと周波数刻み $1/T$ は1 Hzから0.5 Hzになる。ピークの分離は窓の主ローブ幅と振幅比にもよる。

<BookTip asin="4274213056" title="有木康雄『ディジタル信号処理』" />

## パワースペクトル密度

### 解析対象と周波数帯
- 周波数帯ごとの平均二乗値を調べる。
- 白色雑音と1/f雑音の識別に使える。

### PSDの単位
信号の単位を [V] とする。
- PSD（density）： [V²/Hz]
- パワースペクトルの単位は [V²] である。

SciPyで `scaling='density'` を選ぶと、PSDの周波数積分が平均二乗値に対応する。`'spectrum'` では規格化が異なる。

### Welch法
Welch法は区間ごとに窓を掛け、ピリオドグラムを平均して分散を下げる。


- 実用の初期値の目安：`window='hann'`, `noverlap ≈ nperseg/2`

## 窓関数とスペクトル漏れ

記録の両端が周期的につながらないと、単一周波数の成分が複数の周波数ビンに広がる。

- この広がりをスペクトル漏れと呼ぶ。
- 窓を変えると漏れ方も変わる。折り返しとは原因が異なる。

### 窓関数の役割
端を滑らかに減衰させる窓は漏れを抑えるが、主ローブを広げる。

代表的な選び方（目安）：

|窓|特徴|向いている場面|
|---|---|---|
|矩形（窓なし）|分解能は良いがリークが大きい|信号が区間内で「整数周期」になると確信できるとき|
|Hann（Hanning）|万能型。実用のデフォルトにしやすい|多くの場合のPSD、一般計測のFFT|
|Hamming|近傍のリークを抑えたい|近接ピークの判別を少し良くしたい|
|Blackman等|リーク抑制が強い（分解能は悪化しやすい）|強いピークの近くに弱いピークがある|
|Flattop|振幅精度を重視（主ローブが広い）|「ピークの高さ（RMS等）」を測りたい|

### 振幅の校正

正弦波の振幅は窓のコヒーレントゲインで補正する。機器の自動補正とピーク値・実効値の区別を確認する。

## 時間周波数解析

### STFT（短時間フーリエ変換）
短い区間ごとにFFTを行い、周波数成分の時間変化を追う。

- スペクトログラムは「STFTの絶対値二乗」を可視化したもの：
  $$
  \mathrm{Spectrogram}(t,f)=|X_\mathrm{STFT}(t,f)|^2
  $$

### ウェーブレット（多重解像度）
低周波に長い窓、高周波に短い窓を使う。

- EXAFSでは波数と距離の両方から寄与を分けられる場合がある。

## 自己相関とスペクトル

定常過程では自己相関関数 $R(\tau)$ とPSD $S(f)$ はフーリエ変換で結ばれる。
$$
S(f) = \mathcal{F}\{R(\tau)\}
$$

### MDでの代表例
- 速度自己相関（VACF）のフーリエ変換 → 振動スペクトル（vDOS相当）
- 拡散係数や粘性など、Green–Kubo型の評価へ発展（別ページ推奨）

## 材料解析への応用

### EXAFS（XAFS）
- 典型フロー：正規化 → 背景除去 → χ(k) → χ(k)のフーリエ変換で R空間へ
- 散乱位相の影響で、振幅のピーク位置は原子間距離からずれる。

### 全散乱/PDF（Pair Distribution Function）
全散乱の構造因子 S(Q) から実空間の G(r) を求める。
$$
G(r)=\frac{2}{\pi} \int_{0}^{Q_\mathrm{max}} Q\,[S(Q)-1]\sin(Qr)\, dQ
$$
- $Q_\mathrm{max}$ が大きいほど r空間分解能が上がる（目安：$\Delta r \sim \pi/Q_\mathrm{max}$）

### MD（フォノン/振動）
- VACFのFTで「振動のパワースペクトル（vDOS相当）」を得る流れが定番
- 実際には有限サイズ・有限時間・温度効果・ポテンシャル依存性に注意

## 測定系の雑音の切り分け

折り返し、量子化、クリッピング、前段雑音、結合ノイズを切り分けるために、次の手順を固定して再現性を持たせる。

- 短絡（入力を低インピーダンスで接地）
- 開放（入力を浮かせる）
- ダミー負荷（抵抗・容量など既知インピーダンスで終端）
- 既知信号注入（周波数・振幅が校正された信号源）

短絡時の雑音は装置内部、開放時の増加は外部結合を疑う。既知信号を入れ、標本化周波数を変えてピークが折り返しの式に従うか調べる。

### SciPyによるスペクトル推定

以下の例では標本化周波数を Hz で与え、少なくとも2048点の実数波形を用いる。区間ごとの周波数刻みは標本化周波数を2048で割った値である。

```python
import numpy as np
from scipy import signal

# x: 時系列（1D numpy array）, fs: サンプリング周波数[Hz]
f, Pxx = signal.welch(
    x, fs=fs,
    window="hann",
    nperseg=2048,
    noverlap=1024,
    scaling="density"   # PSD（単位: x^2/Hz）
)

# 非定常：スペクトログラム（時間×周波数）
f2, t2, Sxx = signal.spectrogram(
    x, fs=fs,
    window="hann",
    nperseg=2048,
    noverlap=1024,
    scaling="density",
    mode="psd"
)
```

## まとめと展望

標本化前に不要な高周波成分を抑え、対象とする周波数差に合わせて記録時間を決める。ピークの高さを比較するときは、振幅スペクトルと密度スペクトルの単位および窓関数の正規化を明記する。

## その他参考文献

- [NI (National Instruments): *Understanding FFTs and Windowing*（FFT・窓関数・リーク・エイリアシングの実用解説）](https://download.ni.com/evaluation/pxi/Understanding%20FFTs%20and%20Windowing.pdf)
- [SciPy: `scipy.signal.welch`（PSD推定：Welch法、`scaling='density'` の単位など）](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html)
- [Rigaku Journal: PDF（Pair Distribution Function）解析の基礎（全散乱→G(r) の式と解釈）](https://rigaku-journal.com/wp-content/uploads/2021/09/V41N1JA.pdf)
- [VASP Wiki: MDの速度自己相関から振動スペクトル（vDOS相当）を得る例](https://www.vasp.at/wiki/index.php/Phonon_w_example)
- [Tektronix, Be Sure to Capture the Complete Picture（サンプルレート不足による折り返しの記述を含む）](https://download.tek.com/document/3GW_17741_4_HR.pdf)
- [Microchip, Anti-Aliasing, Analog Filters for Data Acquisition Systems（折り返し低減としての前段アナログフィルタの役割）](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/00699b.pdf)
- [マクニカ, FFTにおける折り返しノイズ（エイリアス）（日本語）](https://www.macnica.co.jp/business/semiconductor/articles/basic/142820/)
- [A&D, FFTアナライザ入門：エイリアシングと折り返し防止フィルタ（日本語）](https://www.aandd.co.jp/products/nvh_analysis/fft/fft01.html)
- [DigiKey, アンチエイリアシングローパスフィルタの基礎（日本語）](https://www.digikey.jp/ja/articles/the-basics-of-anti-aliasing-low-pass-filters)
- [テクノロジー関連企業資料, AD変換の基礎：アンチエイリアシングフィルター（日本語）](https://www.toyo.co.jp/mecha/casestudy/detail/id%3D12892)
