'use client'

import Image from 'next/image'
import Lenis from 'lenis'
import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

type Dish = { id: string; name: string; grams: string; price: string; description: string; image: string }
const dishes: Dish[] = [
  { id: 'lyulya', name: 'Люля кебаб микс', grams: '200 г', price: '70', description: 'Говядина, курица, свинина, лук, зелень, помидор, огурец, специи', image: 'https://images.unsplash.com/photo-1544025162-811114215b28?q=80&w=400&auto=format&fit=crop' },
  { id: 'chalagach', name: 'Чалагач', grams: '230 г', price: '130', description: 'Свинина, помидор, огурец, лук, кетчуп, зелень', image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=400&auto=format&fit=crop' },
  { id: 'lamb', name: 'Шашлык из баранины', grams: '190 г', price: '145', description: 'Баранина, лук, кетчуп', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=400&auto=format&fit=crop' },
  { id: 'pork', name: 'Стейк из свинины', grams: '250 г', price: '125', description: 'Свиная шейка, помидор, огурец, лук, зелень, маринованный перец', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=400&auto=format&fit=crop' },
]
const categories = ['Мясные блюда', 'Тандырное ассорти', 'Шаурма', 'Пицца', 'Салаты и закуски', 'Напитки', 'Десерты']
const deliverySlots = [
  { id: 'breakfast', title: 'Завтраки', text: 'Будние дни до 12:00\nВыходные до 15:00' },
  { id: 'lunch', title: 'Обеды', text: 'Будние дни\nс 12:00 до 17:00' },
  { id: 'dinner', title: 'Ужины', text: 'Каждый вечер\nс 17:00 до 22:00' },
]

function CartIcon() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg> }
function ArrowIcon() { return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg> }

function MaskedLine({ children, delay = '0ms' }: { children: ReactNode; delay?: string }) {
  return (
    <span className="reveal-line" data-reveal="line" style={{ '--d': delay } as CSSProperties}>
      <span className="reveal-inner">{children}</span>
    </span>
  )
}

function ReservationForm({ onSent }: { onSent: () => void }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '', agree: false })
  const update = (field: string, value: string | boolean) => setForm((current) => ({ ...current, [field]: value }))
  return <form className="reservation-form" data-reveal="fade" style={{ '--d': '220ms' } as CSSProperties} onSubmit={(event) => { event.preventDefault(); onSent() }}><div><label htmlFor="name">Имя</label><input id="name" required value={form.name} onChange={(event) => update('name', event.target.value)} /></div><div><label htmlFor="phone">Телефон</label><input id="phone" type="tel" placeholder="+38 (___) ___-__-__" required value={form.phone} onChange={(event) => update('phone', event.target.value)} /></div><div><label htmlFor="date">Дата</label><input id="date" type="date" required value={form.date} onChange={(event) => update('date', event.target.value)} /></div><div className="form-small"><label htmlFor="time">Время</label><input id="time" type="time" required value={form.time} onChange={(event) => update('time', event.target.value)} /></div><div className="form-small"><label htmlFor="guests">Гости</label><input id="guests" type="number" min="1" max="20" required value={form.guests} onChange={(event) => update('guests', event.target.value)} /></div><label className="agree"><input type="checkbox" required checked={form.agree} onChange={(event) => update('agree', event.target.checked)} />Я даю согласие на обработку <u>персональных данных</u></label><button className="white-button" type="submit">Забронировать</button></form>
}

export default function Home() {
  const [category, setCategory] = useState(categories[0])
  const [offset, setOffset] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [reservationSent, setReservationSent] = useState(false)
  const [deliveryStep, setDeliveryStep] = useState('')
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis
    let raf = requestAnimationFrame(function loop(time: number) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute('href')?.slice(1)
      if (!id || !document.getElementById(id)) return
      event.preventDefault()
      if (lenisRef.current) {
        lenisRef.current.start()
        lenisRef.current.scrollTo(id, { duration: 1.2 })
      } else {
        document.getElementById(id)?.scrollIntoView()
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    document.documentElement.classList.add('reveal-ready')
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((target) => io.observe(target))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!reservationSent) return
    const timer = window.setTimeout(() => setReservationSent(false), 5000)
    return () => window.clearTimeout(timer)
  }, [reservationSent])

  const displayedDishes = [0, 1, 2, 3].map((slot) => dishes[(slot + offset) % dishes.length])
  const scrollTo = (id: string) => {
    if (lenisRef.current) {
      lenisRef.current.start()
      lenisRef.current.scrollTo(id, { duration: 1.2 })
    } else {
      document.getElementById(id)?.scrollIntoView()
    }
  }

  return <div className="meat-page" id="top">
    <a className="skip-link" href="#menu">К содержанию</a>
    <main>
    <div className="browser-line" data-reveal="fade"><span>Тандыр на дровах</span><span>Доставка по городу</span></div>
    <nav className="meat-nav" aria-label="Основная навигация"><div className="nav-left" data-reveal="fade"><a href="#menu" className="is-active">МЕНЮ</a><a href="#about">О НАС</a><a href="#delivery">ДОСТАВКА</a><a href="#contacts">КОНТАКТЫ</a></div><a className="meat-logo" href="#top" data-reveal="fade" style={{ '--d': '80ms' } as CSSProperties}>МАСТЕР МЯСА</a><div className="nav-right" data-reveal="fade" style={{ '--d': '160ms' } as CSSProperties}><a href="tel:+380669660366">+38(066) 966-0366</a><button className="white-button" type="button" onClick={() => scrollTo('reservation')}>БРОНЬ</button><button className="cart-button" type="button" onClick={() => scrollTo('menu')} aria-label="Корзина"><CartIcon />{cartCount ? <span>{cartCount}</span> : null}</button></div></nav>

    <section className="meat-hero"><div className="hero-copy"><h1 aria-label="Сочное мясо"><MaskedLine>С<span className="accent">О</span>ЧН<span className="accent">О</span>Е</MaskedLine><MaskedLine delay="120ms">МЯС<span className="accent">О</span></MaskedLine></h1><p data-reveal="fade" style={{ '--d': '320ms' } as CSSProperties}>Широкий ассортимент мясных блюд, приготовленных в настоящем тандыре на дровах — с огоньком и дымком.</p><button className="white-button" type="button" onClick={() => scrollTo('menu')} data-reveal="fade" style={{ '--d': '440ms' } as CSSProperties}>Посмотреть меню</button><div className="social-links" data-reveal="fade" style={{ '--d': '560ms' } as CSSProperties}><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">IN</a><a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a><a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram">TA</a></div></div><div className="hero-meat-image"><div className="media" data-reveal="image"><Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop" alt="Сочный стейк из тандыра" fill priority sizes="(max-width: 700px) 100vw, 55vw" /></div><button className="hero-booking" type="button" onClick={() => scrollTo('reservation')} data-reveal="fade" style={{ '--d': '420ms' } as CSSProperties}>Забронировать стол <ArrowIcon /></button></div></section>
    <div className="dark-divider" />

    <section className="popular-section" id="menu"><h2 aria-label="Популярные блюда"><MaskedLine>П<span className="accent">О</span>ПУЛЯРНЫЕ</MaskedLine><MaskedLine delay="90ms">БЛЮДА</MaskedLine></h2><div className="dish-tabs" data-reveal="fade" style={{ '--d': '200ms' } as CSSProperties}>{categories.map((item) => <button className={category === item ? 'is-active' : ''} type="button" onClick={() => { setCategory(item); setOffset(0) }} key={item}>{item}</button>)}</div><div className="dish-carousel"><button className="carousel-arrow" type="button" onClick={() => setOffset((current) => (current - 1 + dishes.length) % dishes.length)} aria-label="Предыдущие блюда" data-reveal="fade" style={{ '--d': '260ms' } as CSSProperties}>&lt;</button><div className="dish-grid">{displayedDishes.map((dish, index) => <article className="dish-card" key={dish.id} data-reveal="fade" style={{ '--d': `${320 + index * 110}ms` } as CSSProperties}><div className="dish-image" data-reveal="image"><Image src={dish.image} alt={dish.name} fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="dish-card-copy"><div className="dish-title"><strong>{dish.name}</strong><span>{dish.grams}</span></div><p>{dish.description}</p><div className="dish-buy"><b>{dish.price} <small>грн</small></b><button type="button" onClick={() => setCartCount((current) => current + 1)}>В корзину</button></div></div></article>)}</div><button className="carousel-arrow" type="button" onClick={() => setOffset((current) => (current + 1) % dishes.length)} aria-label="Следующие блюда" data-reveal="fade" style={{ '--d': '260ms' } as CSSProperties}>&gt;</button></div><div className="menu-bottom" data-reveal="fade" style={{ '--d': '460ms' } as CSSProperties}><div className="page-dots">{[0, 1, 2, 3].map((dot) => <button className={offset === dot ? 'is-active' : ''} type="button" onClick={() => setOffset(dot)} aria-label={`Страница ${dot + 1}`} key={dot} />)}</div><button className="white-button" type="button" onClick={() => scrollTo('reservation')}>Открыть полное меню</button></div></section>

    <section className="about-section" id="about"><div className="about-copy"><h2 aria-label="О ресторане"><MaskedLine>О РЕСТ<span className="accent">О</span>РАНЕ</MaskedLine></h2><p data-reveal="fade" style={{ '--d': '180ms' } as CSSProperties}><strong>Мастер Мяса</strong> — изысканный восточный ресторан, приглашающий в гости всех ценителей кавказской и европейской кухни.</p><p data-reveal="fade" style={{ '--d': '280ms' } as CSSProperties}>Гастрономию заведения составляют блюда кавказской, грузинской и европейской кухни: широкий выбор горячих мясных блюд, салатов, супов и десертов.</p><p data-reveal="fade" style={{ '--d': '380ms' } as CSSProperties}>Вас ждет современный интерьер, стилизованный под восточные традиции.</p><button className="round-booking" type="button" onClick={() => scrollTo('reservation')} data-reveal="fade" style={{ '--d': '480ms' } as CSSProperties}>Забронировать стол <ArrowIcon /></button></div><div className="about-image"><div className="media" data-reveal="image"><Image src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop" alt="Интерьер ресторана Мастер Мяса" fill sizes="(max-width: 700px) 100vw, 60vw" /></div><div className="image-dots" aria-hidden="true"><span className="is-active" /><span /><span /></div></div></section>

    <section className="delivery-section" id="delivery"><h2 aria-label="Доставка"><MaskedLine>Д<span className="accent">О</span>СТАВКА</MaskedLine></h2><div className="delivery-content"><div className="delivery-schedule" data-reveal="fade" style={{ '--d': '200ms' } as CSSProperties}>{deliverySlots.map((item, index) => <button className={deliveryStep === item.id ? 'is-active' : ''} type="button" onClick={() => setDeliveryStep(item.id)} key={item.id} style={{ '--d': `${index * 90}ms` } as CSSProperties} data-reveal="fade"><div><strong>{item.title}</strong><span>{item.text}</span></div><i aria-hidden="true">+</i></button>)}</div><div className="meat-board" aria-hidden="true" data-reveal="image" style={{ '--d': '160ms' } as CSSProperties} /><div className="delivery-timeline" data-reveal="fade" style={{ '--d': '320ms' } as CSSProperties}><div><span /><strong>Сделайте заказ</strong><small>Минимальная сумма<br />заказа 250 гривен</small></div><div><span /><strong>Ожидайте звонка</strong><small>После оформления заказа<br />с Вами свяжется оператор</small></div><div><span /><strong>Заказ уже в пути</strong><small>Мы доставим Ваш заказ<br />в течение 1 часа</small></div></div></div></section>

    <section className="reservation-section" id="reservation"><div><h2 aria-label="Столик для вас"><MaskedLine>СТ<span className="accent">О</span>ЛИК</MaskedLine><MaskedLine delay="90ms">ДЛЯ ВАС</MaskedLine></h2>{reservationSent ? <div className="reservation-success"><h3>Спасибо за бронь!</h3><p>Мы перезвоним для подтверждения деталей.</p></div> : <ReservationForm onSent={() => setReservationSent(true)} />}</div><div className="reservation-image"><div className="media" data-reveal="image"><Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" alt="Столики в ресторане Мастер Мяса" fill sizes="(max-width: 700px) 100vw, 50vw" /></div></div></section>

    <section className="contact-section" id="contacts"><div className="contact-details" data-reveal="fade" style={{ '--d': '120ms' } as CSSProperties}><h2 aria-label="Контакты"><MaskedLine>К<span className="accent">О</span>НТАКТЫ</MaskedLine></h2><div><span>Телефон - Telegram - Viber:</span><a href="tel:+380669660366">+38(066) 966-0366</a></div><div><span>Адрес:</span><a href="https://maps.google.com/?q=ул.+Ярославов+вал,+24" target="_blank" rel="noreferrer">ул. Ярославов вал, 24</a></div><div><span>Время работы:</span><p>Пн - пт: 11:00 - 23:00<br />Сб - вс: 10:00 - 23:00</p></div><a className="white-button" href="https://maps.google.com/?q=ул.+Ярославов+вал,+24" target="_blank" rel="noreferrer">Как добраться</a></div><div className="map-image"><div className="media" data-reveal="image"><Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" alt="Карта проезда к ресторану" fill sizes="(max-width: 700px) 100vw, 65vw" /></div><div className="map-pin"><span aria-hidden="true" />Ресторан &quot;Мастер Мяса&quot;</div></div></section>
  </main><footer className="meat-footer"><span>&copy; 2026, Мастер Мяса. Все права защищены.</span><div><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">IN</a><a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a><a href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram">TA</a></div><button type="button" onClick={() => scrollTo('top')}>Вернуться наверх</button></footer></div>
}
