import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageProvider.jsx'
import MonthText from './MonthText.jsx'

const INTERVAL = 5500

// 데모 공개 중이거나 개발 중인 게임을 히어로 액자 안에서 번갈아 보여줍니다.
// 첫 장면이 가장 많이 보이므로 앞에 둘수록 더 알리고 싶은 작품입니다.
const SLIDES = [
  {
    key: 'wind-courier',
    name: 'Wind Courier',
    webp: '/img/wind-courier.webp',
    jpg: '/img/wind-courier.jpg',
    width: 1672,
    height: 941,
    alt: 'home.heroImgAlt',
    sticker: 'home.heroSticker',
    tone: 'yellow',
    href: 'https://store.steampowered.com/app/5716890/',
  },
  {
    key: 'naias',
    name: 'NAIAS',
    webp: '/img/naias.webp',
    jpg: '/img/naias.jpg',
    width: 1280,
    height: 720,
    alt: 'home.mintImgAlt',
    sticker: 'home.mintSticker',
    tone: 'blue',
    href: 'https://store.steampowered.com/app/5870550/',
  },
  {
    // 아직 공개 페이지가 없어 링크 없이 그림만 보여줍니다.
    key: 'divided-kingdoms',
    name: 'The Divided Kingdoms',
    webp: '/img/divided-kingdoms.webp',
    jpg: '/img/divided-kingdoms.jpg',
    width: 1365,
    height: 768,
    alt: 'home.kingdomsImgAlt',
    sticker: 'home.kingdomsSticker',
    tone: 'green',
  },
  {
    key: 'unsheathed',
    name: 'Unsheathed',
    webp: '/img/unsheathed.webp',
    jpg: '/img/unsheathed.jpg',
    width: 1672,
    height: 941,
    alt: 'home.unsheathedImgAlt',
    sticker: 'home.unsheathedSticker',
    tone: 'red',
  },
  {
    key: 'where-monsters-live',
    name: 'Where Monsters Live',
    webp: '/img/where-monsters-live.webp',
    jpg: '/img/where-monsters-live.jpg',
    width: 1672,
    height: 941,
    alt: 'home.monstersImgAlt',
    sticker: 'home.monstersSticker',
    tone: 'purple',
  },
  {
    key: 'sunken-garden',
    name: 'Sunken Garden',
    webp: '/img/sunken-garden.webp',
    jpg: '/img/sunken-garden.jpg',
    width: 1672,
    height: 941,
    alt: 'home.gardenImgAlt',
    sticker: 'home.gardenSticker',
    tone: 'green',
  },
  {
    key: 'off-route',
    name: 'OFF ROUTE',
    webp: '/img/off-route.webp',
    jpg: '/img/off-route.jpg',
    width: 1454,
    height: 818,
    alt: 'home.offRouteImgAlt',
    sticker: 'home.offRouteSticker',
    tone: 'blue',
  },
  {
    key: 'windup-guard',
    name: 'Windup Guard',
    webp: '/img/windup-guard.webp',
    jpg: '/img/windup-guard.jpg',
    width: 1672,
    height: 941,
    alt: 'home.windupGuardImgAlt',
    sticker: 'home.windupGuardSticker',
    tone: 'red',
  },
  {
    key: 'equilibra',
    name: 'Equilibra',
    webp: '/img/equilibra.webp',
    jpg: '/img/equilibra.jpg',
    width: 1671,
    height: 941,
    alt: 'home.equilibraImgAlt',
    sticker: 'home.equilibraSticker',
    tone: 'yellow',
  },
  {
    key: 'quixotic',
    name: 'Quixotic',
    webp: '/img/quixotic.webp',
    jpg: '/img/quixotic.jpg',
    width: 1671,
    height: 941,
    alt: 'home.quixoticImgAlt',
    sticker: 'home.quixoticSticker',
    tone: 'purple',
  },
]

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export default function HeroSlider() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  // 모션 최소화를 원하는 사용자에게는 처음부터 멈춘 상태로 보여줍니다.
  // 미리 렌더링된 HTML 과 첫 화면을 맞추려고 초기값은 false 로 두고 마운트 후에 읽습니다.
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (prefersReducedMotion()) setPaused(true)
  }, [])
  // 마우스를 올려 두거나 키보드 초점이 안에 있을 때는 잠시 멈춥니다.
  const [holding, setHolding] = useState(false)

  // 장면이 바뀔 때마다 타이머를 새로 걸어, 점을 눌러 넘겨도 곧바로 다음 장면으로 튀지 않게 합니다.
  useEffect(() => {
    if (paused || holding) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [active, paused, holding])

  const current = SLIDES[active]

  return (
    <div
      className="hero-pop__img-float hero-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={t('home.sliderAria')}
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false)
      }}
    >
      {/* 스티커가 아래 점 버튼이 아니라 액자 모서리에 붙도록 둘을 한 칸에 묶습니다. */}
      <div className="hero-slider__stage">
        <div className="hero-pop__img-frame hero-slider__frame">
          {SLIDES.map((s, i) => {
            const isActive = i === active
            // 링크가 있는 작품만 액자 전체를 눌러 게임 페이지로 갈 수 있게 합니다.
            const Slide = s.href ? 'a' : 'div'
            const linkProps = s.href
              ? {
                  href: s.href,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  // 겹쳐 숨어 있는 장면의 링크는 Tab 순서에서 뺍니다.
                  tabIndex: isActive ? undefined : -1,
                }
              : {}
            return (
              <Slide
                key={s.key}
                className="hero-slider__slide"
                data-active={isActive ? 'true' : 'false'}
                aria-hidden={isActive ? undefined : 'true'}
                {...linkProps}
              >
                <picture>
                  <source srcSet={s.webp} type="image/webp" />
                  <img
                    src={s.jpg}
                    alt={t(s.alt)}
                    width={s.width}
                    height={s.height}
                    fetchPriority={i === 0 ? 'high' : undefined}
                    loading={i === 0 ? undefined : 'lazy'}
                  />
                </picture>
              </Slide>
            )
          })}
        </div>

        {/* key 를 바꿔 장면이 넘어갈 때마다 스티커가 다시 튀어나오게 합니다. */}
        <span key={current.key} className={`hero-pop__sticker hero-pop__sticker--${current.tone}`}>
          <MonthText text={t(current.sticker)} />
        </span>
      </div>

      <div className="hero-slider__controls">
        {SLIDES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className="hero-slider__dot"
            aria-label={s.name}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => setActive(i)}
          />
        ))}
        <button
          type="button"
          className="hero-slider__toggle"
          aria-label={paused ? t('home.sliderPlay') : t('home.sliderPause')}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? '▶' : '❚❚'}
        </button>
      </div>
    </div>
  )
}
