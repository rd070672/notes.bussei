// Link only to activities that use the quantities or methods in the note.
const activities = [
  ['exp', 'xrd xrd-rietveld', 'tools', 'xrd', '粉末回折パターンを計算'],
  ['exp', 'sr-xafs', 'tools', 'xafs', 'XAFSの試料厚さを計算'],
  ['exp', 'sr-xafs', 'ai', 'xanes', 'Fe・Mnの吸収スペクトルを比較'],
  ['exp', 'sr-xes sr-xmcd sr-axs', 'tools', 'xray', '吸収端と蛍光X線を検索'],
  ['exp', 'xps sr-haxpes', 'tools', 'xps', '光電子の結合エネルギーを検索'],
  ['exp', 'tem 5d-stem', 'tools', 'tem', '電子回折図形を確認'],
  ['exp', 'ebsd', 'tools', 'pole-figure', '結晶方位を極点図に表示'],
  ['exp', 'clebsch-gordan', 'tools', 'clebsch-gordan', 'Clebsch–Gordan係数を計算'],
  ['exp', 'mpms vsm magnetic-torque', 'tools', 'magnetic-units', '磁化・磁場の単位を換算'],
  ['exp', 'b-h-analyzer softmag-phys', 'ai', 'core', 'B–H曲線と鉄損を比較'],
  ['exp', 'softmag-rf softmag-rf-measurement softmag-rf-phys', 'ai', 'ribbons', '薄帯の透磁率を周波数ごとに比較'],
  ['calc', 'demag-calc', 'tools', 'demag', '反磁場係数を計算'],
  ['calc', 'domain-wall-movement', 'tools', 'domain-wall', '磁壁幅を計算'],
  ['calc', 'llg llg-derivation mumax3-llg fem-llg comsol-llg', 'tools', 'micromagnetics', '磁化の時間変化を計算'],
  ['calc', 'eddy-current eddy-current-damping', 'tools', 'skin-depth', '表皮深さを計算'],
  ['calc', 'elastic-constant', 'ai', 'elastic', '材料ごとの弾性率を比較'],
  ['calc', 'maelas maelas-cubic magneto-elasticity magnetoelastic-constant', 'tools', 'magnetostriction', '磁歪と磁気弾性定数を換算'],
  ['calc', 'maelas maelas-cubic magneto-elasticity magnetoelastic-constant', 'ai', 'magnetostriction', '磁歪の文献値を検索'],
  ['calc', 'md md-ase-jax md-calc md-lammps aimd', 'tools', 'trajectory', '分子動力学の軌跡を解析'],
  ['calc', 'bloch dft-unfolding phonon', 'tools', 'brillouin', '逆格子とブリルアンゾーンを表示'],
  ['calc', 'calphad phase-diagram gibbs-alloy chemical-potential', 'ai', 'equilibrium', '合金の平衡組成と相分率を計算'],
  ['calc', 'calphad phase-diagram', 'ai', 'phase', '二元系状態図を比較'],
  ['calc', 'pf pf-calc pf-allen-cahn dendrite', 'tools', 'phase-field', '凝固組織の成長を計算'],
  ['calc', 'aimd-amorphous amorphous-analysis', 'ai', 'glassmd', '金属ガラスの局所構造を比較'],
  ['calc', 'mlmd md-machine-learning', 'ai', 'mlip', '機械学習ポテンシャルを比較'],
  ['data', 'ml-potential ml-potential-all ml-potential-basis', 'ai', 'mlip', '機械学習ポテンシャルを比較'],
  ['data', 'db-materials-project', 'ai', 'stability', '形成エネルギーと相安定性を比較'],
  ['data', 'materials-informatics info-materials', 'ai', 'descriptors', '組成式から記述子を生成'],
  ['data', 'materials-informatics importance boosting decision-tree k-nn svm', 'ai', 'ml', '材料データで回帰分析を試す'],
  ['data', 'inverse-design', 'ai', 'inverse', '目標物性から材料を探索'],
  ['other', 'lecture-phase-field', 'tools', 'phase-field', '凝固組織の成長を計算']
]
export function practiceLinks(path) {
  const [, section, slug] = path.split('/')
  return activities.filter(([group, ids]) => section === group && ids.split(' ').includes(slug))
    .map(([, , site, page, title]) => ({
      href: 'https://' + site + '.bussei.jp/' + (site === 'tools' ? 'tools/' : '') + page,
      site: site === 'tools' ? 'Tools' : 'Data & AI', title
    }))
}
