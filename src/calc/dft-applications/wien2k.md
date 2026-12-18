# WIEN2k の計算例

WIEN2k は全電子法で結晶の電子状態を計算するプログラムである。原子核を囲む球内では動径関数と球面調和関数を用い、球の外では平面波を用いる。本稿ではTiCを例に、結晶構造の入力から自己無撞着計算、状態密度（DOS）とバンド構造の計算までを扱う。

## 参考リンク  
- WIEN2k ユーザーガイド： 
  http://www.wien2k.at/reg_user/textbooks/usersguide.pdf
- “DFT (WIEN2k) and Wannier orbitals” チュートリアル： 
  https://triqs.github.io/dft_tools/latest/tutorials/sr2mgoso6_soc.html


## 準備と構造定義  
- 対象構造（例：TiC NaCl 構造）を準備。
- `case.struct` ファイルを作成（または CIF → struct 変換）  
- 初期格子定数・原子位置を記入，空間群・対称性を設定  
- `init_lapw` スクリプトを実行して初期化（近傍距離・原子球半径 RMT 等をチェック） 

## 自己無撞着計算 (SCF)  
- メインスクリプト：`run_lapw`（通常モード）や `runsp_lapw`（スピン分極）を実行  
- 例：`run_lapw -ec 0.0001 -cc 0.0001` のようにエネルギー収束（EC）・チャージ収束（CC）を指定。 
- 出力ファイル `case.scf` や `case.dayfile` をチェック：エネルギー変化、チャージ距離 (`:DIS`) を確認。
- 収束後、必要に応じて格子最適化・内部座標最適化を実施  

## DOS／バンド構造計算  
- SCF収束後、DOS 計算用に `x lapw1`, `x lapw2 -qtl`, `x tetra` 等のスクリプトを実行。
- バンド構造取得には k-点パスを定義し、`x spaghetti` 等を用いる。
- 例：FeSe のチュートリアルでは `x lapw1 -band`, `x lapw2 -qtl -band`, `x spaghetti` を順につないでいる。
- 得られた `.agr` / `.ps` ファイルを Gnuplot／Grace 等で可視化  

## 応用設定：スピン軌道 (SOC)、ハイブリッド汎関数  
- SOCを含める場合は `init_so` を実行して、`run_lapw -so` または `runsp_lapw -so` で計算。
- バンドギャップの評価に使う[Tran–BlahaのmBJ交換ポテンシャル](https://doi.org/10.1103/PhysRevLett.102.226401)は半局所型である。厳密交換の一部を混合するハイブリッド汎関数とは区別して、使用した手法を明記する。

## 注意事項・運用上のポイント  
- `RKMAX` は[最小の原子球半径](https://susi.theochem.tuwien.ac.at/reg_user/faq/rmt.html)と球外の平面波の最大波数の積であり、無次元である。同じ値でも原子球半径を変えると基底に含む平面波の範囲が変わる。
- まず原子球半径と波数点を固定して `RKMAX` を増やし、次に基底の条件を固定して波数点を増やす。比較したい全エネルギー差が必要な精度で安定するかをそれぞれ確認する。
- SOC／高精度モードでは計算コストが急増するため、リソース（メモリ・並列数）を考慮。  
- 出力ログを `grep :ENE` や `grep :DIS` などで監視し、計算状態を把握。
