import { onMounted, onUnmounted, ref, shallowRef } from 'vue'

// 公開パスごとに保存し、別タブでの他の記事の変更を上書きしない。
const prefix = 'bussei.wiki:favorite:v1:'

export function useFavorites(links: string[]) {
  const saved = shallowRef(new Map<string, number>())
  const ready = ref(false)
  const error = ref('')

  function refresh() {
    try {
      const next = new Map<string, number>()
      for (const link of links) {
        const time = Number(localStorage.getItem(prefix + link))
        if (Number.isSafeInteger(time) && time > 0 && time <= 8.64e15) next.set(link, time)
      }
      saved.value = next
      ready.value = true
      error.value = ''
    } catch {
      error.value = 'お気に入りを読み込めません。ブラウザのサイトデータの設定をご確認ください。'
    }
  }

  function setFavorite(link: string, save: boolean) {
    try {
      if (save) localStorage.setItem(prefix + link, String(Date.now()))
      else localStorage.removeItem(prefix + link)
      refresh()
      if (!error.value) window.dispatchEvent(new CustomEvent('bussei:metric', { detail: save ? 'favorite_add' : 'favorite_remove' }))
      return !error.value
    } catch {
      error.value = 'お気に入りを変更できません。ブラウザの保存設定や空き容量をご確認ください。'
      return false
    }
  }

  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key.startsWith(prefix)) refresh()
  }

  onMounted(() => {
    refresh()
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', refresh)
  })
  onUnmounted(() => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener('pageshow', refresh)
  })
  return { saved, ready, error, setFavorite }
}
