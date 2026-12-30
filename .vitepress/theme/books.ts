export const disclosure = 'Amazonのアソシエイトとして、Bussei.jpは適格販売により収入を得ています。'

export function bookUrl(asin: string) {
  return `https://www.amazon.co.jp/dp/${asin}/ref=nosim?tag=bussei-22`
}

export function bookCoverUrl(asin: string) {
  // 材料の熱力学 入門 はASIN指定で透明な1px画像が返るため、商品ページの書影を使う。
  if (asin === '4339066486') return 'https://m.media-amazon.com/images/I/71e3-r7yO4L._SY342_.jpg'
  return `https://m.media-amazon.com/images/P/${asin}.09.MZZZZZZZ.jpg`
}
