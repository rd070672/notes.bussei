import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

// 旧記事を検索・目次・サイトマップに残さず、保存済みのURLだけを維持する。
export const mergedArticles = {
  "calc/md-machine-learning": "calc/mlmd",
  "data/ml-potential-all": "data/ml-potential",
  "calc/fem-calc": "calc/fem",
  "calc/mc-calc": "calc/mc",
  "data/basis-vector-analysis": "other/enter-vector",
  "exp/sr-amorphous": "calc/amorphous-analysis#synchrotron",
  "calc/eddy-current-damping": "calc/eddy-current#memory",
  "calc/vaspkit": "calc/vasp-dft#vaspkit",
  "data/reservoir-physical": "data/reservoir#physical",
  "data/spectral": "exp/sampling-digital#spectrum",
  "data/db-oqmd": "data/db-materials-project#oqmd",
  "calc/atomic-spin-model": "calc/mc-mag#hamiltonian",
  "calc/spin-glass-remc": "calc/mc-replica#spin-glass",
  "calc/pf-calc": "calc/pf#mesh",
  "calc/md-calc": "calc/md#integration",
  "calc/fem-gauss-seidel": "calc/fem-jacobi#gauss-seidel",
  "data/boosting": "data/decision-tree#boosting",
  "data/rnn-lstm-gru": "data/rnn#lstm",
  "data/perceptron": "data/nn#perceptron",
  "exp/pre-amp": "exp/low-noise#preamplifier",
  "calc/damping-intrinsic": "calc/damping-mechanism#intrinsic",
  "calc/damping-kkr": "calc/damping-vasp#kkr",
  "exp/softmag-rf-phys": "exp/softmag-rf-measurement#fixture",
  "data/ml-potential-basis": "data/ml-potential#energy"
}

export function redirectMergedArticles(outDir) {
  for (const [from, destination] of Object.entries(mergedArticles)) {
    const [to, section] = destination.split('#')
    const fragment = section ? '#' + section : ''
    for (const prefix of ['', 'en/']) {
      const target = '/' + prefix + to
      const file = join(outDir, prefix + from + '.html')
      if (!existsSync(join(outDir, prefix + to + '.html'))) {
        if (prefix) continue // 英語版に未収録のページ
        throw new Error('統合先がありません ' + target)
      }
      // 旧見出しがなくなった場合は統合先の該当節を開く。
      const page = readFileSync(join(outDir, prefix + to + '.html'), 'utf8')
      const headings = Array.from(page.matchAll(/<h[1-6] id="([^"]+)"/g), m => '#' + encodeURI(m[1]))
      if (section && !headings.includes(fragment)) throw new Error('統合先の節がありません ' + destination)
      const label = prefix ? 'Read the merged article' : '統合先の記事を読む'
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, `<!doctype html><html lang="${prefix ? 'en' : 'ja'}"><meta charset="utf-8">
<title>${label}</title><meta name="robots" content="noindex">
<link rel="canonical" href="https://notes.bussei.jp${target}">
<script>const hash=location.hash;location.replace("${target}"+location.search+(${JSON.stringify(headings)}.includes(hash)?hash:"${fragment}"))</script>
<meta http-equiv="refresh" content="0;url=${target}${fragment}">
<a href="${target}${fragment}">${label}</a></html>`)
    }
  }
}
