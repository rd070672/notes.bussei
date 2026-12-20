<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
const lessons=[
 ['calc/physical-constants','物理定数と単位系','Units and physical constants','1 nm は何 m ですか。','10⁻⁹ m です。ナノは10のマイナス9乗を表します。','How many meters are in 1 nm?','1 nm equals 10⁻⁹ m.'],
 ['calc/phase-diagram','平衡状態図の読み方','Reading phase diagrams','固相の組成が20%、液相が60%、合金全体が30%（すべて質量分率）のとき、液相の質量分率は？','(30 − 20) / (60 − 20) = 0.25 なので25%です。','The solute accounts for 20 wt% of the solid, 60 wt% of the liquid and 30 wt% overall. What is the liquid mass fraction?','(30 − 20) / (60 − 20) = 0.25, or 25%.'],
 ['exp/xrd','X線回折の基礎','X-ray diffraction','波長0.154 nm、2θ = 60° の一次反射の面間隔は？','θ = 30° を使い、面間隔は 0.154 / (2 sin 30°) = 0.154 nm です。','For a first-order peak at 2θ = 60° and a wavelength of 0.154 nm, what is the plane spacing?','Use θ = 30°. The spacing is 0.154 / (2 sin 30°) = 0.154 nm.']
]
const en=ref(false),done=ref<string[]>([]),local=ref(true)
const key='bussei.notes.course.intro.v1'
onMounted(()=>{
 en.value=document.documentElement.lang==='en'
 try{const saved=JSON.parse(localStorage.getItem(key)||'[]')
 if(Array.isArray(saved))done.value=lessons.map(x=>x[0]).filter(id=>saved.includes(id))
 }catch{local.value=false}
})
function toggle(id:string){
 done.value=done.value.includes(id)?done.value.filter(x=>x!==id):[...done.value,id]
 try{localStorage.setItem(key,JSON.stringify(done.value))}catch{local.value=false}
}
const count=computed(()=>done.value.length+' / '+lessons.length)
function print(){window.print()}
</script>
<template>
<div class="course" translate="no">
 <div class="progress"><span>{{ en?'Introduction to materials science':'材料科学入門' }}　{{ count }}</span>
 <progress :value="done.length" :max="lessons.length" :aria-label="count"></progress>
 <button @click="print">{{en?'Print':'印刷'}}</button></div>
 <ol>
  <li v-for="(lesson,i) in lessons" :key="lesson[0]">
   <a :href="(en&&i===1?'/en/':'/')+lesson[0]">{{lesson[en?2:1]}}{{en&&i!==1?' (JP)':''}}</a>
   <label><input type="checkbox" :checked="done.includes(lesson[0])" @change="toggle(lesson[0])"> {{ en?'Completed':'学習済み' }}</label>
   <details><summary>{{en?'Quick check':'確認問題'}}</summary>{{lesson[en?5:3]}}
     <details><summary>{{en?'Answer':'解答と考え方'}}</summary>{{lesson[en?6:4]}}</details>
   </details>
  </li>
 </ol>
 <small>{{local?(en?'Progress is saved in this browser.':'進捗はこのブラウザに保存されます。'):(en?'Progress could not be saved.':'進捗を保存できません。')}}</small>
</div>
</template>
<style>
.course ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px;counter-reset:lesson;margin:12px 0;padding:0}
.course ol li{list-style:none;counter-increment:lesson;padding:14px 16px;background:var(--vp-c-bg-soft);border-radius:8px;line-height:1.65}
.course ol li::before{content:counter(lesson) ". ";color:var(--vp-c-brand-1)}
.course .progress{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.course progress{accent-color:var(--accent);max-width:110px}
.course .progress button{margin-left:auto;color:var(--vp-c-brand-1)}
.course label{display:block;cursor:pointer;margin:10px 0}
.course input{appearance:auto;accent-color:var(--accent)}
.course details{font-size:14px;line-height:1.7}
.course summary{cursor:pointer;color:var(--vp-c-brand-1);padding:5px 0}
@media print{
 body:has(.course) :is(.bussei-strip,.VPHomeHero,.VPNav,.recent,.site-links,.course button,.VPHomeContent,.VPHome .vp-doc,.VPFooter){display:none!important}
 .course ol{display:block!important}.course li{break-inside:avoid;margin-bottom:16px!important}
 .course details::details-content{content-visibility:visible}
 .article-page :is(.article-favorite,.article-footer-meta,.site-links,.VPSidebar,.VPNav,.share-x,.VPDocAside,.bussei-strip){display:none!important}
 .article-page :is(figure,table,img){break-inside:avoid}
}
</style>
