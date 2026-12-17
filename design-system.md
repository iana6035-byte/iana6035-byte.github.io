# Design System — Yana Portfolio

Reference-документ з токенами проєкту. Усі стилі в `index.html` мають спиратись на ці значення.

---

## 1. Кольори

### Нейтральні
| Токен        | HEX        | Призначення                          |
| ------------ | ---------- | ------------------------------------ |
| `--paper`    | `#F4F1EA`  | Основний фон                         |
| `--paper-2`  | `#EDE9DE`  | Вторинний фон, картки                |
| `--ink`      | `#0E0F12`  | Основний текст, темні поверхні       |
| `--ink-2`    | `#2A2B30`  | Вторинний текст                      |
| `--ink-3`    | `#6B6C72`  | Приглушений текст, мітки             |
| `--rule`     | `#D9D5C7`  | Розділювачі, бордери                 |

### Акцентні
| Токен        | HEX        | Призначення                          |
| ------------ | ---------- | ------------------------------------ |
| `--lime`     | `#C6F24C`  | Primary accent (CTA, highlight)      |
| `--magenta`  | `#FF3E8A`  | Secondary accent (italic, highlight) |
| `--error`    | `#FF5A5F`  | Семантичний: помилки форм. НЕ брати акцент — на головній `--magenta` перевизначається темою (secondary = cobalt) |
| `--cobalt`   | `#2F4DFF`  | Accent (рідко, для контрасту)        |
| `--sun`      | `#FFC93A`  | Accent (стікери, badges)             |

---

## 2. Типографіка

### Шрифти
| Токен      | Сімейство         | Призначення                         |
| ---------- | ----------------- | ----------------------------------- |
| `--sans`   | Space Grotesk     | Усі заголовки, display, акцент-UI   |
| `--body`   | Inter             | Основний текст (параграфи, UI)      |
| `--mono`   | JetBrains Mono    | Мікротипографіка, мітки, eyebrow    |

Підключення через Google Fonts:
- Space Grotesk: 400, 500, 600, 700
- Inter: 400, 500, 600
- JetBrains Mono: 400, 500

### Шкала розмірів (базова, MUI-style)
Базовий розмір — **16px (1rem)**. Шкала наслідує Material UI Typography.

| Токен          | px      | rem      | Weight | Призначення           |
| -------------- | ------- | -------- | ------ | --------------------- |
| `--text-display` | clamp(96px, 11vw, 188px) | — | 700 | Hero, Reel, Wordmark  |
| `--text-h1`    | 96px    | 6rem     | 700    | Великі секційні       |
| `--text-h2`    | 60px    | 3.75rem  | 700    | Section title         |
| `--text-h3`    | 44px    | 2.75rem  | 600    | Підсекції             |
| `--text-h4`    | 34px    | 2.125rem | 600    | Картки, lede          |
| `--text-h5`    | 24px    | 1.5rem   | 600    | Subheading            |
| `--text-h6`    | 20px    | 1.25rem  | 600    | Card title            |
| `--text-subtitle1` | 16px | 1rem    | 500    | Lede, акцентний body  |
| `--text-subtitle2` | 14px | 0.875rem | 500   | Мітки UI              |
| `--text-body1` | 16px    | 1rem     | 400    | Основний текст        |
| `--text-body2` | 14px    | 0.875rem | 400    | Вторинний текст       |
| `--text-button`| 14px    | 0.875rem | 500    | CTA, кнопки           |
| `--text-caption`| 12px   | 0.75rem  | 400    | Підписи, нотатки      |
| `--text-overline`| 12px  | 0.75rem  | 500    | Eyebrow (UPPERCASE)   |

### Правила застосування
- **Заголовки** (h1–h6, display) — `font-family: var(--sans)`
- **Текст** (p, li, input, body) — `font-family: var(--body)`
- **Мітки/eyebrow/мікро** — `font-family: var(--mono)`, uppercase, letter-spacing: 0.08–0.1em
- **Italic-акценти** в заголовках — Fraunces можна повернути окремим токеном `--accent-serif`, якщо треба буде

---

## 3. Відступи

Усі значення — **кратні 4px**. Padding/margin/gap беруться лише зі шкали.

| Токен        | px    | Призначення                          |
| ------------ | ----- | ------------------------------------ |
| `--space-1`  | 4px   | Дрібні зазори (icon ↔ text)          |
| `--space-2`  | 8px   | Inline gap між пов'язаними елементами|
| `--space-3`  | 12px  | Padding chips, малі кнопки           |
| `--space-4`  | 16px  | Стандартний padding карток           |
| `--space-5`  | 20px  | Card padding, проміжний gap          |
| `--space-6`  | 24px  | Gap між елементами секції            |
| `--space-7`  | 28px  | Marquee padding, section gap         |
| `--space-8`  | 32px  | Padding великих блоків               |
| `--space-9`  | 40px  | Hero title margin                    |
| `--space-10` | 48px  | Section padding (внутрішній)         |
| `--space-11` | 56px  | Hero footer top                      |
| `--space-12` | 64px  | Section margin (між секціями)        |
| `--space-13` | 96px  | Hero padding-top                     |
| `--space-14` | 128px | Великі вертикальні розриви           |

---

## 4. Радіуси

Усі значення — **кратні 4px**.

| Токен        | px    | Призначення                          |
| ------------ | ----- | ------------------------------------ |
| `--r-sm`     | 8px   | Стікери, малі акценти                |
| `--r-md`     | 12px  | Inputs, малі картки                  |
| `--r-lg`     | 16px  | Картки, портрет                      |
| `--r-xl`     | 24px  | Reel, contact form                   |
| `--r-pill`   | 999px | Pills, chips, кнопки nav             |

---

## 5. Border-width

| Токен        | px    | Призначення                          |
| ------------ | ----- | ------------------------------------ |
| `--bw-1`     | 1px   | Тонкі розділювачі (`--rule`)         |
| `--bw-2`     | 1.5px | Стандартний бордер карток            |
| `--bw-3`     | 4px   | Акцентний бордер (Hero `.convert`)   |

---

## 6. Принципи

- **Не використовувати магічні числа.** Якщо потрібного значення немає в шкалі — спочатку обговорити, чи варто додати токен.
- **Контраст:** основний текст лише `--ink` на `--paper`. `--ink-3` — тільки для допоміжних міток.
- **Акценти:** `--lime` — primary, `--magenta` — secondary. `--cobalt` і `--sun` — рідко, для виразності окремих елементів.
- **Шрифти:** заголовки = Space Grotesk, body = Inter. Mono лише для мікротипографіки.
- **Адаптивність:** display і h1–h2 — через `clamp()` з обмеженням мін/макс. Решта — фіксовані px.
- **Inline-стилі ≠ DS.** Якщо в JSX доводиться писати `style={{ fontSize:..., padding:... }}`, що перевизначає клас — це сигнал додати **новий варіант компонента** в DS, а не зашити magic value в розмітку.
- **Сітка 2×2 (4 блоки) — тільки внутрішні лінії.** Будь-яка сітка з 4 блоків (Goals, Impact metrics і подібні) рендериться **без зовнішньої рамки** — лише розділові лінії всередині (вертикаль по центру + горизонталь між рядами). Патерн: `grid-template-columns:1fr 1fr`, `nth-child(odd){border-right}`, `nth-child(-n+2){border-bottom}`, колір `1px solid var(--ink)`. На мобільному (1 колонка) права лінія ховається, лишаються тільки горизонтальні розділювачі.

---

## 7. Компоненти

### 7.1 Pills

5 ролей пілюль. Усі — `border-radius: var(--r-pill)`. Розрізняються за призначенням, не за розміром.

| Роль | Призначення | CSS-клас | Шрифт | Розмір | Uppercase | letter-spacing | Padding (V × H) | Border | Background → Color |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Pill Chip** | Теги на картках | `.chip` | `--mono` | `--text-caption` (12px) | yes | `0.06em` | `--space-1` × `--space-3` (4 × 12) | 1px `--rule` | `--paper-2` → `--ink-2` |
| **Pill Tag** | Eyebrow-мітка, статус-індикатор | `.tag` (+ `.tag--ink` інверсія) | `--mono` | `--text-caption` (12px) | yes | `0.08em` | `--space-2` × `--space-4` (8 × 16) | 1px `--ink` | default: `--lime` → `--ink`; `.tag--ink`: `--ink` → `--paper` |
| **Pill Filter** | Фільтри (Hero breadcrumb) | `.breadcrumb button` | `--mono` | `--text-button` (14px) | yes | `0.06em` | `--space-2` × `--space-4` (8 × 16) | 1px `--ink` | `--paper` → `--ink`; hover → `--ink` → `--lime` + `translateY(-1px)` |
| **Pill Nav** | Top-навігація | `.nav__pill` | `--sans` `--fw-medium` | `--text-body1` (16px) | no | — | `--space-2` × `--space-5` (8 × 20) | — | контейнер `rgba(255,255,255,.08)` → текст `rgba(255,255,255,.85)`; hover → `--lime` → `--ink` |
| **Pill CTA** | Primary action | `.nav__cta` | `--sans` `--fw-semibold` | `--text-body1` (16px) | no | — | V `--space-3`, R `--space-3`, L `--space-5` (12 / 12 / 20) | — | `--lime` → `--ink` |

**Деталі по варіантах:**

- **Pill Tag · `.tag__dot`** — кругла світлодіодна крапка `●` перед текстом. Шрифт `--text-button` (14px), колір `--lime`, `line-height: 1`, `margin-right: 2px`.
- **Pill CTA · icon-кружок** — `.nav__cta .arr` справа: `32 × 32px`, `border-radius: 50%`, шрифт `--text-body1` (16px), фон `--ink`, колір символу `→` = `--lime`.
- **Pill CTA на ≤640px** — текст ховається, лишається лише `.arr` кружок. Тач-таргет ≈ 48px завдяки padding `--space-2`.
- **Pill Filter на ≤640px** — розмір спадає до `--text-caption` (12px), `letter-spacing: 0.05em`, padding `--space-2` × `--space-3`.

### 7.2 Принципи побудови пілюль

- **Один радіус для всіх:** `var(--r-pill)` (999px).
- **Hover-стани:** `transition: background .15s, color .15s`. Pill Filter додатково має `transform: translateY(-1px)`.
- **Розмір тексту — від ролі, не від вигляду:** Chip/Tag/Filter — eyebrow (mono uppercase, дрібно); Nav/CTA — дія/навігація (sans, без uppercase).
- **Mono uppercase — лише для мікротипографіки** (Chip, Tag, Filter). Дії і навігація — Space Grotesk без uppercase.

### 7.3 Buttons

| Роль | CSS-клас | Шрифт | Розмір | Padding | Стиль | Hover |
| --- | --- | --- | --- | --- | --- | --- |
| **Primary CTA · header** | `.nav__cta` | `--body` `--fw-semibold` | `--text-body1` | V `--space-3`, L `--space-5` | `--lime` фон, `--ink` текст, icon-кружок 32px | `translateY(-1px)` |
| **Primary CTA · on light** | `.btn-outline` | `--body` `--fw-semibold` | `--text-body1` | V `--space-3`, R `--space-3`, L `--space-5` | `--lime` фон, `--ink` текст, `--bw-2` `--ink` бордер, icon-кружок 32px | `translateY(-1px)` |

**Primary CTA** має два контексти, обидва — primary (не secondary):
- `.nav__cta` — у хедері, на темному фоні, без обводки.
- `.btn-outline` — у світлих секціях (напр. «View all cases» під Work-гридом), з темною обводкою `--bw-2 --ink` для чіткості на світлому.

Обидві однакові за шрифтом (`--body` / Inter), розміром і лаймовим стилем з icon-кружком 32px. Окремого outline/secondary варіанту наразі немає. (Рішення Yana, 2026-05-27.)

> ⚠️ Імʼя класу `.btn-outline` — історичне (раніше це була outline-кнопка). Семантично це **Primary**; за бажання перейменувати на `.btn-primary`.

### 7.4 Case card (scroll-preview)

Картка кейсу в Work-гриді. Тематичне фото на фоні + floating-прямокутник зі скріном сайту, що скролиться при hover (Dribbble-стиль, без браузерної рамки). Класи: `.card.card--shot`.

| Елемент | Значення |
| --- | --- |
| Фон картки (`.card__cover--bg`) | тематичне фото `background-size: cover; center` + overlay затемнення `linear-gradient(180deg, rgba(14,15,18,.28), rgba(14,15,18,.5))` для читабельності |
| Відступи cover | `var(--space-10)` верт / `var(--space-8)` гориз (48 / 32) — **вертикальні більші за бічні**, щоб зверху/знизу було видно тематичний фон |
| Прямокутник (`.shot`) | `width:100%`, фон `--paper`, бордер `--bw-2` `--ink`, радіус `--r-md`, `z-index:1` над overlay |
| Тінь прямокутника | soft: `0 24px 50px -18px rgba(14,15,18,.55), 0 8px 18px -10px rgba(14,15,18,.35)` |
| Вьюпорт (`.shot__view`) | `height: 320px`, `overflow:hidden` — пропорція ≈ desktop-landscape |
| Скрін (`.shot__page-img`) | довге зображення (1440px шир., повна висота сторінки), `width:100%`, `position:absolute` |
| Скрол при hover | `translateY(0)` → `translateY(calc(-100% + 320px))`, **8s** `cubic-bezier(.33,0,.2,1)` на вхід, **0.6s** `ease` на повернення |
| Lift при hover | прямокутник `translateY(calc(-1 * var(--space-2)))`, 0.3s |
| Дані (масив `PROJECTS`) | `shot:` шлях до скріна, `bg:` тематичний фон, `title:` функціональний дескриптор (тип роботи + домен), `metric:` цифра-результат |

**Gradient covers** (фолбек, якщо нема `bg`): `.cov-grad-mix` (cobalt→magenta), `.cov-grad-cool` (lime→cobalt), `.cov-grad-warm` (sun→magenta).

**Coming-soon плейсхолдер** (`.soon`): на час підготовки кейсу — `Coming soon` + категорія по центру кольорового cover'а; прапор `soon: true` у `PROJECTS`.

### 7.5 Тіні

- **Hard shadow** (картки в гриді, tweaks): `6px 6px 0 var(--ink)` — графічна, без розмиття. Базовий стиль проєкту.
- **Soft shadow** (floating-елементи: case-мокап): подвійна, розмита, з кольору `--ink` з прозорістю — `0 24px 50px -18px rgba(14,15,18,.55), 0 8px 18px -10px rgba(14,15,18,.35)`. Для відчуття глибини/«плавання».

### 7.6 Case-detail page (шаблон кейс-сторінки)

Єдиний шаблон для всіх детальних сторінок кейсів (`cases/*.html`). Референс-реалізація — `cases/totul.html`. Порядок секцій фіксований:

1. **Nav** — ідентичний головній.
2. **Hero** (`.case-hero`) — великий заголовок зліва + meta справа: kicker `(Featured project)`, sub-опис (180–250 симв.), 2–3 теги (`.case-hero__tag`).
3. **Cover** (`.case-media--anim` / `--long` / `--ph`) — головний візуал/анімація на всю ширину.
4. **01 · The project** — `.case-split`: зліва заголовок+опис, справа **Goals grid**.
5. **02 · Design decisions** — 4 блоки `.case-decision` (title + subtitle + 2 медіа).
6. **Full screen** (`.case-media--long`) — довгий скрін сторінки (для web) або **ряд iPhone-мокапів** (для app).
7. **03 · Project impact** — `.case-split`: зліва заголовок+текст, справа **Impact metrics** (4 цифри-результати).
8. **04 · More works** → **05 · Contact** → **Footer** — повні копії з головної.

**Goals grid** (`.case-goals` + `.goal`): сітка 2×2 з бордерами `1px --ink`. Кожна ціль — `.goal__n` (mono uppercase «Goal 0X») + `.goal__t` (Space Grotesk semibold, `--text-h6`). На мобільному — 1 колонка.

**Decision block** (`.case-decision`): роздільник зверху `1px --rule`. `.case-decision__kicker` (mono `(Decision 0X)`) + `.case-decision__title` (bold `--text-h4`) + `.case-decision__text` (opис, max 64ch) + `.case-decision__media` (flex-ряд: `--desktop` `flex:4` та `--mobile` `flex:3`; сторони чергуються по блоках). На мобільному медіа стають у колонку.

**Impact metrics** (`.case-metrics` + `.case-metric`): та сама сітка 2×2, що й «Outcomes» — велика цифра `.case-metric__n` (з `<sup>` акцентом `--cobalt`) + label `.case-metric__l` + опис `.case-metric__d`.

**Джерело контенту:** Google-таблиця з описами кейсів (Hero description, Goal1–4, Decision1–4 Title/Subtitle/screen, Result1–4). Плейсхолдери медіа (`.case-media--ph`) підписуються назвами екранів із колонки `screen` — замінюються реальними експортами.

**Розкладка медіа в Decision-блоці — за кількістю екранів:** 1 → на всю ширину (`aspect 16/10`); 2 → `.case-media-row` (2 колонки); 3 → 1 широкий + `.case-media-row`; 4 → `.case-media-grid` (2×2) або 1 широкий + 2 ряди по 2 (як 5 екранів). Відео `.mp4` — `<video autoplay muted loop playsinline>` у `.case-media`. Vimeo — `.case-media--embed` (position:relative, iframe absolute inset) з `aspect-ratio` кадру; URL `player.vimeo.com/video/<id>?background=1&autoplay=1&loop=1&muted=1&autopause=0` (autoplay-loop, muted, без контролів).

**Decision-медіа для мобільних застосунків** (`.case-phones`): 5 прозорих екранів у рамці телефону (WebP 700px з альфою, джерело — PNG) стоять в один ряд (`.case-phones--5`), на мобільному у 2 колонки. Вони отримують `.case-media--device` (без рамки, `drop-shadow`). 4 JPG-сцени на кольоровому фоні верстаються сіткою 2×2 (`.case-media-grid`) як звичайна `.case-media` з бордером. Референс: `cases/clarity.html`. Для app-кейсу кавер = `.case-mobiles` з 4 екранів, окремий блок мокапів після Decisions не потрібен.

**Блок мобільних мокапів** (після Decisions): `.case-mobiles` — 4 айфони staggered, прозорий PNG, `filter:drop-shadow`, gap 40px. Джерело — PNG ≥600px завширшки (експорт 3x), інакше розмито.

---

## TODO / Open Questions

- **Letter-spacing шкала.** У проекті mono uppercase зустрічається з різними значеннями: `0.06em` (Chip, Filter, `.card__top`), `0.08em` (Tag, `.stat__l`, `.hero__scroll`, `.marquee` зона), `0.1em` (`.micro`), `0.15em` (`.section__kl`). Варіантів забагато — узгодити під 1–2 і/або токенізувати (`--ls-tight`, `--ls-wide`).
- **Pill для inputs / form-chips.** У Contact-формі є `.chip--sel` (вибір project type / budget). Це фактично Pill Filter у формі — звести до існуючого Pill Filter, чи лишити окремий варіант? Стани: default → hover (рамка `--lime`) → selected `.chip--on` (фон `--lime`, текст `--ink`). **Hover на вибраному чипі не змінює кольори** (`.chip--sel.chip--on:hover`), інакше текст зливається з лаймовим фоном — виправлено 2026-12-09 на всіх сторінках.

## Contact form (brief) — v2, 2026-12-09

Однакова на всіх сторінках. Логіка: `index.html` → React `Contact`; решта сторінок → `assets/brief-form.js` (форма з `data-brief`). Міняти обидва місця синхронно.

- **Відправка:** Google Apps Script web app (`workspace/google-apps-script/brief-to-sheet.gs`) → рядок у Google-таблиці «Briefs» + лист на `iana6035@gmail.com`. POST з `Content-Type: text/plain` (без CORS preflight), таймаут 20 с → стан помилки. Honeypot-поле `_honey` (`.field__hp`). URL однаковий у `index.html` (Contact) і `assets/brief-form.js`; після нового «Нового розгортання» URL змінюється — оновити в обох.
- **Обовʼязкові поля:** name, email (перевірка формату). Решта опційні.
- **Стани поля:** default → `.field--focus` (нижня лінія `--lime`) → `.field--error` (лінія й label `--error` #FF5A5F, текст помилки `.field__err` mono caption під полем). Помилка знімається під час введення.
- **Стани кнопки:** «Send the brief →» → «Sending…» (disabled, `aria-busy`) → «Thanks — talk soon ✓» (6 с, форма очищується, статус «✓ SENT»).
- **Помилка відправки:** `.contact__error` (`--error`) з запасним email.
- **Лічильник** у шапці форми — живий прогрес заповнення `0N / 05`.
- **Під кнопкою:** `.contact__legal` — посилання на Privacy Policy.
- **Budget:** `< 1k / 1–3k / 3–5k / 5k+` (під Upwork-клієнтів). **Project type:** Web design / E‑commerce / Mobile app / Redesign / UX audit / Other.
- **Доступність:** label↔input через `for/id`, чипи `aria-pressed`, групи `role="group"`, помилки через `aria-describedby` / `aria-invalid`.

## Services accordion — case link, 2026-12-09

- Дані: масив `SERVICES` в `index.html`; опційне поле `work: { client, metric, href }`.
- Якщо `work` є, у розгорнутій послузі 4 колонки: Deliverables · Engagement · **Case study** · Next step (`.service__drawerInner--work`, `2fr 1fr .8fr 1.3fr`, gap `--space-6`). Без `work` лишається 3 колонки. На мобільному все в 1 колонку.
- `.svc-case`: без мініатюри (рішення Yana: вона нічого не показує). Назва `--text-h6` bold + ↗ поруч, метрика `--text-body2` `--ink-2`. На hover назва підкреслюється, стрілка зсувається.
- Deliverables: `li` — flex, тире `flex:none`, тож перенесений рядок вирівнюється по тексту, а не під тире. `.svc-big` — nowrap.
- Мобільна (≤640): ряд послуги `28px minmax(0,1fr) 40px`, назва `--text-h4`; hero-заголовок `min(var(--text-display),18vw)`; футер-колонки `flex-wrap`.
- Зараз: Web design → Kirsan, E‑commerce → Add some color, Mobile app → By Levels, UX audit → E‑wallet. UX/UI redesign — без кейсу, поки немає сторінки редизайну.
- Глибокі посилання: `index.html#service-01…05` прокручують до Services і відкривають потрібну послугу; `#services` просто прокручує. Футер на всіх сторінках веде на конкретну послугу; кнопки-теги в hero теж відкривають свою.

## Mobile nav menu — 2026-12-11

Shared script `assets/nav-menu.js`, included on **every** page before `</body>` (`assets/…` on root pages, `../assets/…` in `cases/`). Do not copy its markup into pages — the script injects it.

- **Burger** `.nav__burger`: 40×40 circle, `rgba(255,255,255,.08)` bg, two 16px lines → ✕ when open. Appended to `.nav__right` after the CTA.
- **When it shows:** exactly when the page's own CSS hides `.nav__pills` (index ≤980px, other pages at their breakpoint). The script toggles `.nav--compact` on resize — no separate breakpoint to keep in sync.
- **Panel** `.nav-menu`: fixed, 8px below the nav, `left/right: var(--space-2)`, `--ink` bg, `--r-xl`, padding `12 20 20`. Fade + 8px slide, 200ms.
  - Links `.nav-menu__link`: Works / Services / About me, `--sans` `--text-h5` medium, 20px vertical padding, 1px `rgba(255,255,255,.12)` dividers, `→` on the right (lime + shift on hover).
  - CTA `.nav-menu__cta`: full-width lime pill "Start a project" with the ink arrow circle; href copied from the page's `.nav__cta` (button on index → `#contact`).
- **Behaviour:** closes on link click, Esc, outside click, or resize to desktop. Same-page anchors scroll smoothly with a 20px offset. `aria-expanded`/`aria-controls`, links not tabbable while closed, transitions off for `prefers-reduced-motion`.
- Link paths are derived from the existing Works pill (`cases.html` vs `../cases.html`), so new pages only need the nav markup + the script tag.
- **Phone header (≤640px) is also set by this script**, so it's identical on every page: nav `top/left/right: var(--space-2)`, padding `16 12 16 20`, logo text `--text-body1`, CTA collapses to the arrow circle only (`.nav__cta` padding `var(--space-2)`, label hidden) + burger.

## Mobile 390 — mobile review, 2026-12-13

Source: Yana's `mobile_390_ux_review.pdf`. Only phone styles changed (≤640px); desktop is pixel-identical (verified at 1440).

**Where the rules live**
- `index.html` → `@media (max-width:640px)` block: hero, work cards, services, about.
- `assets/mobile-shared.css` → linked after the inline `<style>` on **all 15 pages**: contact block + brief form, footer, case-page Project impact + case titles. Edit here, not in page copies.
- `assets/nav-menu.js` → phone header (all pages).

**Base:** 390 viewport, `.wrap` 20px side padding → 350 content (section side padding 0). Section gap 64px (`--space-12`).

- **Header:** 366×56, 12px from edges, padding `6 6 6 16`; arrow-only CTA 44×44 + burger 44×44; menu panel aligned 12px.
- **Hero:** H1 `min(48px,12.4vw)` / 1.04 → 3 lines at 320–430. Tags compact (6px 12px). Intro 16/24. Stats in one row of 3 (32px numbers, 11px labels). Marquee unchanged (no overflow).
- **Section titles:** 32/36, `text-wrap:balance`.
- **Work cards:** 1 per row, gap 16, no hover lift. Shot previews 16:10 (`.shot__view{aspect-ratio:16/10}`), app card cover 16:10 with phones 96px max. Meta padding 16, title 18/24, metric = lime pill.
- **Services:** row is now a real `<button class="service__row" aria-expanded aria-controls>` inside `div.service` (links no longer nested in a button; `:focus-visible` outline). Phone: grid areas `n name toggle / . blurb blurb`, min-height 64, padding 12/16, name 22/26, blurb shown only in the open item (14/20). Drawer: Deliverables (1 column) → Engagement | Case study → full-width CTA (48px).
- **About:** gap 24, sticker 72px, lede 28/32, text 16/24, stats in one row of 3 (32px, labels 12/16, notes 11/14), black middle cell kept.
- **Contact (shared):** title 44/46; c-links 48px rows; form padding 20, group gap 24, shadow 6px; inputs 16px text, min 44px; chips min 44px, 12px text; submit = full-width 52px button, "Replies in 24h" centered below.
- **Footer (shared):** padding 20, 2-column grid (Pages | Services), Elsewhere below; links 14/20 with 8px vertical hit padding; meta stacked.
- **Case pages (shared):** hero title `clamp(32px,10vw,44px)`, decision titles `clamp(24px,7.5vw,28px)`; Project impact 2×2 with smaller padding, and **1 column ≤400px** (inner dividers only).

QA done: no horizontal scroll on all 15 pages at 320/375/390/430 (+ index at 360/414/768); accordion toggles with aria-expanded; menu opens aligned with header. Not done: real iOS Safari test, WCAG contrast measurement.

### Mobile 390 — round 2 (2026-12-13, Yana's iPhone notes)
- **Hero:** «Available for projects» tag hidden on ≤640; «UX audit» chip goes first (`order:-1`) → 3 chips in row 1.
- **Services (≤640):** blurb aligns with the number column — areas `"n name toggle" "blurb blurb blurb"`.
- **Section rhythm (≤640, whole site):** every gap between sections = **84px** (section padding 64 top / 20 bottom). Applies to index sections, case pages (`.case-hero` bottom 20, `.case-block` 64/20) and cases.html grid → contact.
- **Case card metric = lime pill on ALL breakpoints** (index + cases.html base CSS): lime bg, 1px ink border, pill radius, `2px 8px`, regular weight (not bold), `white-space:nowrap`.
- **Case cards ≤640** now live in `assets/mobile-shared.css` (shared by index + cases.html): title 17/22 (By Levels fits one line at 390), app cover 16:10 with all 3 phones fully visible (phone height = cover − 8px, middle one raised 8px).

### Logo mark (2026-12-13)
- `.nav__spark` = 24px lime circle + inline **SVG «Y» monogram** (16px, ink stroke 2.6, round caps), `aria-hidden`. No rotation.
- Replaced the `✳` character: iOS rendered it as a green emoji square (mobile ≠ desktop), and the asterisk read as the Claude logo.
- Same markup on all 15 pages — copy from index.html (`<path d="M7 6.5l5 6 5-6M12 12.5v5.5"/>`).
- **Case Goals (≤640):** `.goal{padding:20px 0;min-height:0;gap:8px}` — equal 20px above/below every goal, text flush with the divider (in mobile-shared.css, all 12 cases).

### Brief form shadow (2026-12-16)
- `.contact__form` identical on all pages: border 1.5px ink, radius r-xl, padding 28, **shadow 8px 8px 0 var(--cobalt)** (desktop) / 6px (≤640, mobile-shared.css).
- Note: on index, JS palette tweak sets `--magenta` = cobalt at runtime (secondary: cobalt), so use `var(--cobalt)` explicitly on static pages.
