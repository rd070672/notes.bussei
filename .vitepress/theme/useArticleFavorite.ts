import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useFavorites } from './favorites'
import { requestLikes } from './likes.mjs'

// 上下は同じ記事と同時にマウント・破棄される。保存状態の監視と件数取得は一度だけ行う。
const articles = new Map<string, ReturnType<typeof createArticleFavorite>>()

export function useArticleFavorite(link: string) {
  if (import.meta.env.SSR) return createArticleFavorite(link)
  const current = articles.get(link)
  if (current) return current

  const state = createArticleFavorite(link)
  articles.set(link, state)
  onUnmounted(() => articles.delete(link))
  return state
}

function createArticleFavorite(link: string) {
  const { saved, error, setFavorite } = useFavorites([link])
  const active = computed(() => saved.value.has(link))

  const count = ref<number | null>(null)
  const notice = ref('')
  let version = 0

  async function updateCount(action: 'get' | 'hit') {
    const current = ++version
    try {
      const value = await requestLikes(link, action)
      if (current === version) {
        count.value = value
        notice.value = ''
      }
    } catch {
      if (current !== version) return
      notice.value = action === 'hit'
        ? 'お気に入りに保存しました。いいねの加算結果を確認できません。'
        : 'いいね数を取得できません。'
    }
  }

  function toggle() {
    const save = !active.value
    if (!setFavorite(link, save)) return
    notice.value = ''
    if (!save) return
    // 解除しても記録を残す。通信が途切れた場合も二重加算を避けて再送しない。
    const key = 'bussei.wiki:liked:v1:' + link
    try {
      if (localStorage.getItem(key) !== null) return
      localStorage.setItem(key, '1')
    } catch {
      notice.value = 'お気に入りに保存しましたが、いいね数には反映できませんでした。'
      return
    }
    void updateCount('hit')
  }

  onMounted(() => updateCount('get'))
  return { active, count, error, notice, toggle }
}
