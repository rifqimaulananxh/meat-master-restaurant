import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Мастер Мяса — мясной ресторан с блюдами из тандыра'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

async function loadMontserrat() {
  const css = await fetch(
    'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap',
    {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
    },
  ).then((response) => response.text())
  const urls = Array.from(css.matchAll(/https:\/\/[^)]+\.woff2/g)).map((match) => match[0])
  const names = [400, 700]
  const loaded = await Promise.all(
    urls.slice(0, 2).map(async (url, index) => ({
      name: 'Montserrat',
      weight: names[index] as 400 | 700,
      style: 'normal' as const,
      data: await fetch(url).then((response) => response.arrayBuffer()),
    })),
  )
  return loaded
}

export default async function Image() {
  const fonts = await loadMontserrat().catch(() => [])
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
          background: '#121212',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              display: 'flex',
              width: 28,
              height: 44,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
              background: '#d4a373',
              color: '#121212',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            М
          </span>
          <span style={{ fontSize: 16, color: '#aaaaaa', letterSpacing: 4 }}>
            МЯСНОЙ РЕСТОРАН
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Montserrat, sans-serif',
          }}
        >
          <div style={{ fontSize: 116, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>
            МАСТЕР МЯСА
          </div>
          <div style={{ marginTop: 20, fontSize: 30, color: '#cccccc', lineHeight: 1.4 }}>
            Блюда из настоящего тандыра на дровах
          </div>
        </div>
        <div style={{ display: 'flex', gap: 48, color: '#aaaaaa', fontSize: 18 }}>
          <span>Доставка по городу</span>
          <span>Бронирование столиков</span>
          <span>+38(066) 966-0366</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
