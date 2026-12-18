<script setup>
import { ref, computed } from 'vue'

// 共晶温度より高い A 側の枝を直線で近似した教材用の仮想系。組成は wt.%。
const t = ref(800)
const c = ref(20)
const solid = computed(() => (1000 - t.value) / 20)
const liquid = computed(() => (1000 - t.value) / 5)
const both = computed(() => solid.value < c.value && c.value < liquid.value)
const fraction = computed(() => Math.max(0, Math.min(1,
  (liquid.value - c.value) / (liquid.value - solid.value))))
const x = v => 46 + 3.5 * v
const y = v => 29 + (1000 - v) * 0.6
const pct = v => +(100 * v).toFixed(1) + '%'
function reset() {
  t.value = 800
  c.value = 20
}
</script>

<template>
  <figure class="lever" aria-label="仮想二元合金の状態図と質量分率">
    <figcaption>図1　A–B 系の平衡状態図（教材用の仮想例）</figcaption>
    <svg viewBox="0 0 418 303" role="img" :aria-label="t+' ℃、B '+c+' wt.% における平衡状態'">
      <text x="12" y="16" text-anchor="start">温度（℃）</text>
      <g v-for="v of [600,700,800,900,1000]" :key="v">
        <text x="39" :y="y(v)+5" text-anchor="end">{{ v }}</text>
        <path :d="'M46 '+y(v)+'h350'" class="grid"/>
      </g>
      <path d="M46 29L98.5 209H256Z M256 209H343.5L396 89Z" class="mix"/>
      <path d="M98.5 209H343.5L368 269H74Z" class="duplex"/>
      <path d="M46 29L256 209L396 89 M46 29L98.5 209L74 269 M396 89L343.5 209L368 269 M98.5 209H343.5 M46 29V269H396V29"/>
      <g v-for="v of [0,20,40,60,80,100]" :key="v">
        <text :x="x(v)" y="285">{{ v }}</text>
      </g>
      <text x="221" y="301">B の濃度（wt.%）</text>
      <text x="280" y="87">液相 L</text>
      <text x="141" :y="t < 760 ? 158 : 194">α + L</text><text x="319" y="192">L + β</text>
      <text x="65" y="209">α</text><text x="376" y="209">β</text>
      <text x="220" y="247">α + β</text>
      <path :d="'M'+x(c)+' 29V269'" class="guide" style="opacity:.32"/>
      <path :d="'M46 '+y(t)+'H'+x(c)" class="guide"/>
      <g v-if="both">
        <path :d="'M'+x(solid)+' '+y(t)+'H'+x(liquid)" class="tie"/>
        <circle v-for="v in [solid,liquid]" :key="v" :cx="x(v)" :cy="y(t)" r="4.6"/>
      </g>
      <rect :x="x(c)-4.5" :y="y(t)-4.5" width="9" height="9"/>
    </svg>
    <div class="inputs">
      <label>全体の B 濃度　{{ c }} wt.%
        <input v-model.number="c" type="range" min="5" max="55" aria-label="全体の B 濃度（wt.%）">
      </label>
      <label>温度　{{ t }} ℃
        <input v-model.number="t" type="range" min="720" max="960" step="20" aria-label="温度（℃）">
      </label>
    </div>
    <div class="readout" role="status">
      <div v-if="both">● B 濃度　α 相 {{ solid }} wt.%、液相 {{ liquid }} wt.%</div>
      <div v-else>{{ fraction === 1 ? 'α 相' : '液相' }}のみ。B 濃度は全体と同じ {{ c }} wt.%</div>
      <div class="bar"><div :style="{width:pct(fraction)}"></div></div>
      <div>質量分率　α 相 {{ pct(fraction) }}、液相 {{ pct(1-fraction) }}</div>
    </div>
    <button type="button" @click="reset">初期状態に戻す</button>
  </figure>
</template>

<style scoped>
.lever {scroll-margin-top:124px;margin:1.5em auto;padding:16px;border:1px solid var(--vp-c-divider);border-radius:12px;font-size:15px;line-height:1.7;font-variant-numeric:tabular-nums}
figcaption {font-weight:600}
svg {display:block;width:100%;max-width:550px;margin:12px auto 20px;overflow:visible;text-anchor:middle;fill:currentColor;font-size:15px}
path {fill:none;stroke:currentColor;stroke-width:1.5}
.grid {stroke:var(--vp-c-divider);stroke-width:1}
.mix,.duplex {stroke:none;fill:var(--vp-c-brand-soft)}
.duplex {fill:var(--vp-c-bg-alt)}
.guide {stroke-dasharray:4 4;opacity:.65}
.tie {stroke:var(--vp-c-brand-1);stroke-width:4}
circle {fill:var(--vp-c-brand-1);stroke:var(--vp-c-bg);stroke-width:1.5}
rect {stroke:var(--vp-c-bg);stroke-width:1.5}
.inputs {display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px 20px}
input {display:block;appearance:auto;width:100%;height:34px;accent-color:var(--vp-c-brand-1);cursor:pointer}
.bar {height:9px;background:var(--vp-c-text-2);border-radius:5px;overflow:hidden;margin:8px 0}
.bar div {height:100%;background:var(--vp-c-brand-1)}
button {margin-top:12px;min-height:42px;padding:6px 14px;color:var(--vp-c-brand-1);background:var(--vp-c-brand-soft);border-radius:8px;font-weight:600}
:is(button,input):focus-visible {outline:2px solid var(--vp-c-brand-1);outline-offset:2px}
@media(max-width:520px){.lever{padding:10px;font-size:14px}svg{font-size:16px}}
</style>
