export const disclosure = 'Amazonのアソシエイトとして、Bussei.jpは適格販売により収入を得ています。'

export function bookUrl(asin: string) {
  return `https://www.amazon.co.jp/dp/${asin}/ref=nosim?tag=bussei-22`
}
