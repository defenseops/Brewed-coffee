# Brewed — Specialty Coffee Landing Page

Премиум лендинг для кофейни. React + Framer Motion, тёплая коричнево-кремовая палитра, glassmorphism-акценты, анимации на скролле.

## Стек

- **React 18** + **Vite 6**
- **Framer Motion 12** — все анимации
- **Google Fonts** — Playfair Display + Inter
- Чистый CSS через CSS-переменные (без Tailwind)

## Запуск

```bash
npm install
npm run dev
```

Открыть: [http://localhost:5173](http://localhost:5173)

```bash
npm run build    # продакшн-сборка в /dist
npm run preview  # превью сборки
```

## Структура

```
src/
├── components/
│   ├── Navbar.jsx        # Floating nav, glassmorphism, мобильное меню
│   ├── Hero.jsx          # Parallax-герой, оверлей, dual CTA
│   ├── Menu.jsx          # Карточки меню с фильтрами по категориям
│   ├── About.jsx         # История бренда, статистика, parallax-фото
│   ├── Featured.jsx      # Карточки продуктов на тёмном фоне
│   ├── Testimonials.jsx  # Автоматический карусель с отзывами
│   ├── Booking.jsx       # Форма бронирования с валидацией
│   └── Footer.jsx        # Колонки ссылок, соцсети, newsletter
├── hooks/
│   └── useScrollAnimation.js  # useInView-хук для scroll-триггеров
├── App.jsx
├── main.jsx
└── index.css             # CSS-переменные, типографика, скроллбар, grain-текстура
```

## Дизайн-система

| Токен | Значение |
|---|---|
| Primary | `#78350F` |
| Gold / CTA | `#FBBF24` |
| Background | `#FFFBF0` |
| Text | `#451A03` |
| Border-radius | `16–24px` |
| Transition | `150–300ms ease` |

**Шрифты:** Playfair Display (заголовки) · Inter (тело)

## Секции

| Секция | Что делает |
|---|---|
| Navbar | Плавающий glassmorphism-бар, меняет прозрачность при скролле |
| Hero | Parallax-фото, cinematic overlay, анимированный headline |
| Menu | Фильтр по категориям, карточки с hover-zoom и кнопкой заказа |
| About | Двухколоночный layout, плавающая stat-карточка, parallax на фото |
| Featured | Тёмные карточки с бейджами, hover меняет CTA-кнопку |
| Testimonials | Карусель с auto-play (6 сек), AnimatePresence slide |
| Booking | Форма с валидацией, success-стейт после отправки |
| Footer | 4-колоночная сетка, соцсети SVG-иконками, newsletter |

## Анимации

- **Scroll fade+slide** — `useInView` + `motion.div` на каждой секции
- **Parallax** — `useScroll` + `useTransform` в Hero и About
- **Hover** — `whileHover` scale/shadow/color на всех интерактивных элементах
- **Carousel** — `AnimatePresence` с direction-aware slide
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` отключает всё

## Доступность

- Все изображения имеют `alt`
- Все кнопки-иконки имеют `aria-label`
- Форма с `label` для каждого поля
- `focus-visible` с видимым outline
- Keyboard-навигация в карусели
