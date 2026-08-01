import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const BUSINESS_CENTER_URL = 'https://kiddd1995.github.io/mobile-office/#/business'

const navLinks = [
  { id: 'highest-rate', label: '最高比例制' },
  { id: 'commission-anchor', label: '佣金計算' },
  { id: 'course-resources', label: '課程資源' },
  { id: 'products-anchor', label: '商品比較' },
]

const personalBonusItems = [
  '01 首年度獎金',
  '02 續年度獎金',
  '03 年終獎金',
  '04 續年度服務獎金',
  '05 繼續率獎金',
]

const organizationBonusItems = [
  '01 首年度組織獎金',
  '02 續年度組織獎金',
  '03 年終組織獎金',
  '04 續年度服務組織獎金',
  '05 繼續率組織獎金',
]

const formulaFactors = ['FYP', '保險公司來佣金%', '0.95', '各職級%']

const supportLevelOptions = [
  { label: '業務協理 85%', rate: 85 },
  { label: '資深業務總監 81%', rate: 81 },
  { label: '業務總監 77%', rate: 77 },
  { label: '業務經理 69%', rate: 69 },
  { label: '儲備主管 57%', rate: 57 },
]

const sameLevelDiff = {
  85: 2,
  81: 2,
  77: 2,
  69: 5,
  57: 5,
}

const timelineItems = [
  {
    year: '第 1 年',
    points: [
      { label: '01.首年度獎金', target: 'aia-first-year-bonus' },
      { label: '03.年終獎金', target: 'aia-year-end-bonus' },
    ],
  },
  {
    year: '第 2 年',
    points: [
      { label: '02.續年度佣金', target: 'aia-renewal-bonus' },
      { label: '05.13月繼續率獎金', target: 'aia-persistency-bonus' },
    ],
  },
  {
    year: '第 3 年',
    points: [
      { label: '02.續年度佣金', target: 'aia-renewal-bonus' },
      { label: '05.25月繼續率獎金', target: 'aia-persistency-bonus' },
    ],
  },
  { year: '第 4～6 年', points: [{ label: '02.續年度佣金', target: 'aia-renewal-bonus' }] },
  { year: '第 7 年～滿期', points: [{ label: '04.續年度服務獎金', target: 'aia-service-bonus' }] },
]

const individualOneMilestones = [
  {
    year: '第 1 年',
    rows: [
      ['協理', '11,642'],
      ['資深總監', '11,094'],
      ['總監', '10,546'],
      ['經理', '9,450'],
      ['主管', '7,807'],
    ],
  },
  {
    year: '第 31 年',
    rows: [
      ['協理', '7,187'],
      ['資深總監', '6,815'],
      ['總監', '6,443'],
      ['經理', '5,746'],
      ['主管', '4,724'],
    ],
  },
  {
    year: '第 61 年',
    rows: [
      ['協理', '4,214'],
      ['資深總監', '3,982'],
      ['總監', '3,751'],
      ['經理', '3,334'],
      ['主管', '2,732'],
    ],
  },
  {
    year: '最後總計',
    highlight: true,
    rows: [
      ['協理', '413,141'],
      ['資深總監', '393,699'],
      ['總監', '374,257'],
      ['經理', '335,373'],
      ['主管', '277,048'],
    ],
  },
]

const personalAccumulation = [
  {
    year: '第 15 年',
    rows: [
      ['協理', '1,021,842'],
      ['資深總監', '969,894'],
      ['總監', '917,946'],
      ['經理', '819,431'],
      ['主管', '674,348'],
    ],
  },
  {
    year: '第 25 年',
    rows: [
      ['協理', '2,013,624'],
      ['資深總監', '1,909,107'],
      ['總監', '1,804,590'],
      ['經理', '1,609,154'],
      ['主管', '1,322,798'],
    ],
  },
  {
    year: '第 31 年',
    rows: [
      ['協理', '3,025,648'],
      ['資深總監', '2,868,280'],
      ['總監', '2,710,911'],
      ['經理', '2,417,055'],
      ['主管', '1,986,711'],
    ],
  },
  {
    year: '第 39 年',
    rows: [
      ['協理', '5,116,714'],
      ['資深總監', '4,851,012'],
      ['總監', '4,585,311'],
      ['經理', '4,088,625'],
      ['主管', '3,360,955'],
    ],
  },
]

const organizationAccumulation = [
  {
    year: '第 12 年',
    total: '1,033,262',
    rows: [
      ['協理', '0'],
      ['資深總監', '168,151'],
      ['總監', '252,227'],
      ['經理', '329,229'],
      ['主管', '283,654'],
    ],
  },
  {
    year: '第 22 年',
    total: '2,125,983',
    rows: [
      ['協理', '0'],
      ['資深總監', '348,956'],
      ['總監', '523,434'],
      ['經理', '675,915'],
      ['主管', '577,677'],
    ],
  },
  {
    year: '第 36 年',
    total: '5,320,851',
    rows: [
      ['協理', '0'],
      ['資深總監', '874,325'],
      ['總監', '1,311,488'],
      ['經理', '1,691,178'],
      ['主管', '1,443,860'],
    ],
  },
  {
    year: '第 46 年',
    total: '10,066,645',
    rows: [
      ['協理', '0'],
      ['資深總監', '1,653,289'],
      ['總監', '2,479,934'],
      ['經理', '3,200,013'],
      ['主管', '2,733,409'],
    ],
  },
]

const courseWeek = [
  { day: 'Mon', theme: 'Case拆解', topic: ['不成交的', 'Case'] },
  { day: 'Tue', theme: '招募拆解', topic: ['網站使用', '同業招募'] },
  { day: 'Wed', theme: '開發', topic: ['超業', '實戰開發技巧'] },
  { day: 'Thu', theme: '投資/財經', topic: ['財商 / 總經'] },
  { day: 'Fri', theme: '房地產', topic: ['房市現況', '轉銷售'] },
]

const resourceEntries = [
  {
    title: '康博診所',
    summary: '電話名單',
    details: ['電話名單轉出', '招募', '醫療險'],
  },
  {
    title: 'Once in Four',
    summary: '金主專案',
    details: ['自備款100', '金主100', '配息系列200', '年息15%配息'],
  },
  {
    title: '房地產',
    summary: '購屋資源',
    details: ['投資客購屋賺價差', '領息20%/年', '自住買房8折'],
  },
  {
    title: '投顧資源',
    summary: '投資市場',
    details: ['台股/美股', '100P+6萬', '貓哥指標'],
  },
]

const resourceBottomItems = [
  '醫療/招募',
  '100P=4.5萬',
  '個案介紹金5-10萬/抽%',
  '成交商品加價購',
]

const productComparisons = [
  {
    title: '配息商品',
    label: '招財進保 vs 一生傳富 比較圖',
    src: `${import.meta.env.BASE_URL}images/dividend-product.png`,
    alt: '招財進保 vs 一生傳富 比較圖',
  },
  {
    title: '定期定額',
    label: '10來旺變額萬能壽險 vs 鴻利鑫喜變額萬能壽險 比較圖',
    src: `${import.meta.env.BASE_URL}images/regular-product.png`,
    alt: '10來旺變額萬能壽險 vs 鴻利鑫喜變額萬能壽險 比較圖',
  },
]

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function CountUp({ value }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    const number = Number(String(value).replace(/,/g, ''))
    if (!Number.isFinite(number)) {
      setDisplay(value)
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setDisplay(number.toLocaleString('en-US'))
      return undefined
    }

    const element = ref.current
    let frame = 0
    let startTime = 0
    const duration = 1100

    const run = (time) => {
      if (!startTime) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(number * eased).toLocaleString('en-US'))
      if (progress < 1) frame = requestAnimationFrame(run)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          frame = requestAnimationFrame(run)
          observer.disconnect()
        }
      },
      { threshold: 0.45 },
    )

    if (element) observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref}>{display}</span>
}

function formatNumber(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0'
  return Math.round(number).toLocaleString('en-US')
}

function BonusItemLabel({ label }) {
  const match = label.match(/^(\d+\.)\s*(.+)$/)

  if (!match) return <span>{label}</span>

  return (
    <span className="bonus-item-label">
      <span>{match[1]}</span>
      <span>{match[2]}</span>
    </span>
  )
}

function calculateAiaBonus(fyp, companyRate, levelRate) {
  return Math.round(Number(fyp) * companyRate * 0.95 * levelRate)
}

function calculateVSeriesBonus(fyp, levelRate) {
  return Math.round(Number(fyp) * 0.065 * 0.95 * levelRate)
}

function App() {
  useScrollReveal()
  const [vSeriesFyp, setVSeriesFyp] = useState(1000000)
  const [aiaFyp, setAiaFyp] = useState(300000)

  const scrollToChapter = () => {
    document.getElementById('chapter-cover')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand-mark" href="#top" aria-label="回到頁首">
          業務制度
        </a>
        <nav className="desktop-nav" aria-label="頁面章節">
          {navLinks.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="center-link" href={BUSINESS_CENTER_URL}>
          回業務中心
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content" data-reveal>
          <p className="eyebrow">BUSINESS SYSTEM</p>
          <h1>
            <span>業務制度，</span>
            <span>不只是佣金制度</span>
          </h1>
          <p className="hero-copy">這是一套讓個人、主管與組織都能長期累積的創業系統。</p>
          <button className="hero-button" type="button" onClick={scrollToChapter}>
            開始了解制度
          </button>
        </div>
      </section>

      <div className="section-stack pdf-stack" aria-label="PDF Chapter 1 制度內容">
        <ChapterCover />
        <BonusOverview />
        <HighestRateVisual id="highest-rate" subtitle="比例固定，努力不歸零。" />
        <VSeriesFormula fyp={vSeriesFyp} onFypChange={setVSeriesFyp} />
        <VSeriesOrganization />
        <AiaFirstYear fyp={aiaFyp} onFypChange={setAiaFyp} />
        <AiaAnnualBonus fyp={aiaFyp} />
        <AiaRenewalPersistency fyp={aiaFyp} />
        <AiaServiceBonus fyp={aiaFyp} />
        <IncomeTimeline fyp={aiaFyp} />
        <IndividualOneCase />
        <AccumulationCase
          title="醫療險｜試算個人30件/每年"
          subtitle="假設個人每年舉績 30 件，全球人壽 + 遠雄人壽 + 新光人壽 - 醫療意外組合，FYP 25,438 元。續佣與續年度服務獎金領到繳費期滿。"
          items={personalAccumulation}
        />
        <AccumulationCase
          title="醫療險｜試算團隊300件/每年"
          subtitle="假設組織每年舉績 300 件，全球人壽 + 遠雄人壽 + 新光人壽 - 醫療意外組合，FYP 25,438 元。制度差額與組織獎金會形成更大的累積效果。"
          items={organizationAccumulation}
          organization
        />
        <HighestRateVisual
          title="確定最高比例制"
          subtitle="制度比例清楚，代數關係明確，讓個人與組織的長期累積有跡可循。"
          closing
        />
        <ChapterTwoCover />
        <CourseSchedule />
        <ResourceSection />
        <ProductSection />
        <DividendCalculatorSection />
      </div>
    </main>
  )
}

function SectionHeading({ title, subtitle, children }) {
  return (
    <div className="section-heading-block">
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
      {children}
    </div>
  )
}

function ChapterCover() {
  return (
    <section className="landing-section chapter-cover glass-card" id="chapter-cover" data-reveal>
      <div className="chapter-copy">
        <p>Chapter 1</p>
        <h2>制度</h2>
        <span>從獎金、職級比例到長期累積，建立一套可以被複製的業務系統。</span>
      </div>
    </section>
  )
}

function ChapterTwoCover() {
  return (
    <section className="landing-section chapter-cover chapter-two-cover glass-card" id="course-resources" data-reveal>
      <div className="chapter-copy">
        <p>Chapter 2</p>
        <h2>課程資源</h2>
        <span>把訓練、資源、商品與工具整理成可複製的業務成長系統。</span>
      </div>
    </section>
  )
}

function BonusOverview() {
  return (
    <section className="landing-section bonus-section glass-card" id="bonus" data-reveal>
      <SectionHeading title="獎金總覽" />
      <div className="bonus-map" aria-label="個人獎金與組織獎金">
        <BonusColumn
          title="個人獎金"
          description="從銷售、續年度服務到繼續率，讓個人努力形成多元收入來源。"
          items={personalBonusItems}
          side="left"
        />
        <div className="bonus-core" aria-label="多元獎金池">
          <span className="core-orbit orbit-one" aria-hidden="true" />
          <span className="core-orbit orbit-two" aria-hidden="true" />
          <strong>多元獎金池</strong>
        </div>
        <BonusColumn
          title="組織獎金"
          description="當組織發展開始累積，團隊績效也能轉化為長期制度利益。"
          items={organizationBonusItems}
          side="right"
        />
      </div>
    </section>
  )
}

function BonusColumn({ title, description, items, side }) {
  return (
    <article className={`bonus-column bonus-${side}`}>
      <div className="bonus-column-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="bonus-items">
        {items.map((item, index) => (
          <div className="bonus-item glass-card" style={{ '--delay': `${index * 90}ms` }} key={item}>
            <strong>{item}</strong>
          </div>
        ))}
      </div>
    </article>
  )
}

function HighestRateVisual({ id, title = '確定最高比例制', subtitle, closing = false }) {
  return (
    <section className={`landing-section highest-rate-section glass-card ${closing ? 'closing-rate' : ''}`} id={id} data-reveal>
      <SectionHeading title={title} subtitle={subtitle} />
      <a
        className="rate-image-card glass-card"
        href={`${import.meta.env.BASE_URL}images/highest-rate-system.jpeg`}
        target="_blank"
        rel="noreferrer"
        aria-label="另開確定最高比例制職級與代數關係圖"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/highest-rate-system.jpeg`}
          alt="確定最高比例制職級與代數關係圖"
        />
      </a>
    </section>
  )
}

function FormulaFlow() {
  return (
    <div className="formula-flow glass-card" aria-label="首年度獎金公式">
      {formulaFactors.map((factor, index) => (
        <React.Fragment key={factor}>
          <span className="formula-token">{factor}</span>
          <span className="formula-operator">{index === formulaFactors.length - 1 ? '=' : '×'}</span>
        </React.Fragment>
      ))}
      <span className="formula-token formula-result">佣金</span>
    </div>
  )
}

function MetaPills({ items }) {
  return (
    <div className="formula-meta-grid">
      {items.map((item) => (
        <span className="formula-meta-chip glass-card" key={item}>{item}</span>
      ))}
    </div>
  )
}

function FypInput({ value, onChange, ariaLabel }) {
  const updateValue = (event) => {
    const rawValue = event.target.value.replace(/[^\d]/g, '')
    onChange(rawValue ? Number(rawValue) : 0)
  }

  return (
    <label className="fyp-input-card glass-card">
      <span>FYP</span>
      <input inputMode="numeric" value={formatNumber(value)} onChange={updateValue} aria-label={ariaLabel} />
    </label>
  )
}

function LevelResults({ rows, focus }) {
  return (
    <div className="case-results">
      {rows.map(([level, value]) => (
        <div className={`case-result ${focus && level !== focus ? 'is-muted' : ''}`} key={level}>
          <span>{level}</span>
          <strong><CountUp value={value} /></strong>
        </div>
      ))}
    </div>
  )
}

function VSeriesFormula({ fyp, onFypChange }) {
  const rows = [
    ['85%', calculateVSeriesBonus(fyp, 0.85)],
    ['81%', calculateVSeriesBonus(fyp, 0.81)],
    ['77%', calculateVSeriesBonus(fyp, 0.77)],
    ['69%', calculateVSeriesBonus(fyp, 0.69)],
    ['57%', calculateVSeriesBonus(fyp, 0.57)],
  ].map(([level, value]) => [level, formatNumber(value)])

  return (
    <section className="landing-section content-section glass-card" id="commission-anchor" data-reveal>
      <SectionHeading title="首年度獎金｜配息商品" />
      <FormulaFlow />
      <div className="formula-meta-grid">
        <FypInput value={fyp} onChange={onFypChange} ariaLabel="配息商品 FYP" />
        <span className="formula-meta-chip glass-card">保險公司來佣金%：6.5%</span>
        <span className="formula-meta-chip glass-card">係數：0.95</span>
      </div>
      <article className="case-card glass-card">
        <LevelResults rows={rows} />
      </article>
    </section>
  )
}

function VSeriesOrganization() {
  const [supporterRate, setSupporterRate] = useState(85)
  const [receiverRate, setReceiverRate] = useState(77)

  const supporter = supportLevelOptions.find((item) => item.rate === supporterRate)
  const receiver = supportLevelOptions.find((item) => item.rate === receiverRate)
  const diffRate = supporterRate > receiverRate
    ? supporterRate - receiverRate
    : supporterRate === receiverRate
      ? sameLevelDiff[supporterRate]
      : 2
  const organizationBonus = Math.round(1000000 * 0.065 * 0.95 * (diffRate / 100))
  const shouldPromote = supporterRate < receiverRate

  return (
    <section className="landing-section content-section calculator-section glass-card" data-reveal>
      <SectionHeading
        title="首年度組織獎金｜差額互動試算"
        subtitle="選擇增援者與被增援者的職級比例，即時計算可領取的差額獎金。"
      />
      <MetaPills items={['FYP：1,000,000', '保險公司來佣金%：6.5%', '係數：0.95']} />

      <div className="support-calculator">
        <div className="support-selectors">
          <label className="support-select-card glass-card">
            <span>增援者職級</span>
            <select value={supporterRate} onChange={(event) => setSupporterRate(Number(event.target.value))}>
              {supportLevelOptions.map((item) => (
                <option value={item.rate} key={`supporter-${item.rate}`}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <div className="support-arrow" aria-hidden="true">→</div>

          <label className="support-select-card glass-card">
            <span>被增援者職級</span>
            <select value={receiverRate} onChange={(event) => setReceiverRate(Number(event.target.value))}>
              {supportLevelOptions.map((item) => (
                <option value={item.rate} key={`receiver-${item.rate}`}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <article className="calculator-result glass-card">
          <p className="org-bonus-formula">1,000,000 × 6.5% × 0.95 × {diffRate}% = 首年度組織獎金</p>
          <div className="calc-detail-grid">
            <div>
              <span>增援者比例</span>
              <strong>{supporter?.rate}%</strong>
              <small>{supporter?.label}</small>
            </div>
            <div>
              <span>被增援者比例</span>
              <strong>{receiver?.rate}%</strong>
              <small>{receiver?.label}</small>
            </div>
            <div>
              <span>相差比例</span>
              <strong>{diffRate}%</strong>
              <small>{shouldPromote ? '低階增援規則' : supporterRate === receiverRate ? '平階規則' : '職級差額'}</small>
            </div>
          </div>
          <div className="highlight-result">
            <span>首年度組織獎金</span>
            <strong>{organizationBonus.toLocaleString('en-US')}</strong>
          </div>
          {shouldPromote ? <p className="calculator-note">維持一年，一年後需晉升。</p> : null}
        </article>
      </div>
    </section>
  )
}

function AiaFirstYear({ fyp, onFypChange }) {
  const rows = [
    ['85%', calculateAiaBonus(fyp, 0.9, 0.85)],
    ['81%', calculateAiaBonus(fyp, 0.9, 0.81)],
    ['77%', calculateAiaBonus(fyp, 0.9, 0.77)],
    ['69%', calculateAiaBonus(fyp, 0.9, 0.69)],
    ['57%', calculateAiaBonus(fyp, 0.9, 0.57)],
  ].map(([level, value]) => [level, formatNumber(value)])

  return (
    <section className="landing-section content-section glass-card" id="aia-first-year-bonus" data-reveal>
      <SectionHeading title="友邦美金 20 年期｜首年度獎金" />
      <FormulaFlow />
      <div className="formula-meta-grid">
        <FypInput value={fyp} onChange={onFypChange} ariaLabel="友邦美金 20 年期 FYP" />
        <span className="formula-meta-chip glass-card">保險公司來佣金%：90%</span>
        <span className="formula-meta-chip glass-card">係數：0.95</span>
      </div>
      <article className="case-card glass-card">
        <LevelResults rows={rows} />
      </article>
    </section>
  )
}

function AiaAnnualBonus({ fyp }) {
  const firstYear = calculateAiaBonus(fyp, 0.9, 0.85)
  const yearEnd = calculateAiaBonus(fyp, 0.08, 0.6)

  return (
    <section className="landing-section content-section glass-card" data-reveal>
      <SectionHeading title="友邦美金 20 年期｜首年度獎金 + 年終獎金" />
      <div className="reward-grid two-rewards">
        <RewardCard title="首年度獎金" formula="FYP × 保險公司來佣金% × 0.95 × 各職級% = 佣金" example={`${formatNumber(fyp)} × 90% × 0.95 × 85%`} value={formatNumber(firstYear)} />
        <RewardCard id="aia-year-end-bonus" title="友邦美金 20 年期｜年終獎金" formula="FYP × 保險公司年終% × 0.95 × 各職級% = 佣金" example={`${formatNumber(fyp)} × 8% × 0.95 × 60%`} value={formatNumber(yearEnd)} note="每間公司不同" />
      </div>
    </section>
  )
}

function AiaRenewalPersistency({ fyp }) {
  const renewal = calculateAiaBonus(fyp, 0.02, 0.85)
  const persistency = calculateAiaBonus(fyp, 0.14, 0.6)

  return (
    <section className="landing-section content-section glass-card" data-reveal>
      <SectionHeading title="友邦美金 20 年期｜續年度獎金 + 繼續率獎金" />
      <div className="reward-grid two-rewards">
        <RewardCard id="aia-renewal-bonus" title="友邦美金 20 年期｜續年度獎金" formula="FYP × 保險公司續佣金% × 0.95 × 各職級% = 佣金" example={`${formatNumber(fyp)} × 2% × 0.95 × 85%`} value={formatNumber(renewal)} />
        <RewardCard id="aia-persistency-bonus" title="友邦美金 20 年期｜繼續率獎金" formula="FYP × 保險公司繼續率% × 0.95 × 各職級% = 佣金" example={`${formatNumber(fyp)} × 14% × 0.95 × 60%`} value={formatNumber(persistency)} note="13 個月 / 25 個月領一次" />
      </div>
    </section>
  )
}

function AiaServiceBonus({ fyp }) {
  const service = calculateAiaBonus(fyp, 0.01, 0.6)

  return (
    <section className="landing-section content-section glass-card" data-reveal>
      <SectionHeading title="友邦美金 20 年期｜續年度服務獎金" />
      <div className="reward-grid single-reward">
        <RewardCard id="aia-service-bonus" title="友邦美金 20 年期｜續年度服務獎金" formula="FYP × 保險公司續佣% × 0.95 × 各職級% = 佣金" example={`${formatNumber(fyp)} × 1% × 0.95 × 60%`} value={formatNumber(service)} />
      </div>
    </section>
  )
}

function RewardCard({ id, title, formula, example, value, note }) {
  return (
    <article className="reward-card glass-card" id={id}>
      <span className="case-label">{title}</span>
      <strong><CountUp value={value} /></strong>
      <p>{formula}</p>
      <div>{example}</div>
      {note ? <small>{note}</small> : null}
    </article>
  )
}

function IncomeTimeline({ fyp }) {
  const ratio = Number(fyp) / 300000
  const details = [
    ['01.首年度獎金', 218025],
    ['02.續年度佣金', 4845],
    ['03.年終獎金', 13680],
    ['04.續年度服務獎金', 1710],
    ['05.繼續率獎金', 23940],
  ].map(([label, value]) => [label, formatNumber(value * ratio)])
  const total = formatNumber(283735 * ratio)
  const fb = formatNumber(188400 * ratio)

  return (
    <section className="landing-section content-section timeline-section glass-card" data-reveal>
      <SectionHeading title="友邦美金 20 年期｜總收" subtitle="友邦美金 20 年期的收入，從首年度一路延伸到滿期。">
        <p className="rate-description">FYP × 保險公司續佣% × 0.95 × 各職級% = 佣金</p>
        <a className="commission-calculator-link" href="https://kiddd1995.github.io/commission-calculator/" target="_blank" rel="noreferrer">
          佣金計算機
        </a>
      </SectionHeading>
      <TimelineCards />
      <div className="income-detail-grid" aria-label="獎金明細">
        {details.map(([label, value]) => (
          <article className="income-detail-card glass-card" key={label}>
            <BonusItemLabel label={label} />
            <strong><CountUp value={value} /></strong>
          </article>
        ))}
      </div>
      <div className="timeline-results">
        <article className="glass-card"><span>總領</span><strong><CountUp value={total} /></strong></article>
        <article className="glass-card"><span>FB</span><strong><CountUp value={fb} /></strong></article>
      </div>
    </section>
  )
}

function TimelineCards() {
  const scrollToTarget = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bonus-timeline" aria-label="獎金時間軸">
      {timelineItems.map((item, index) => (
        <article className="timeline-item glass-card" style={{ '--delay': `${index * 100}ms` }} key={item.year}>
          <span className="timeline-year">{item.year}</span>
          <div className="timeline-pills">
            {item.points.map((point) => (
              point.target ? (
                <button type="button" onClick={() => scrollToTarget(point.target)} key={point.label}>
                  <BonusItemLabel label={point.label} />
                </button>
              ) : (
                <BonusItemLabel label={point.label} key={point.label} />
              )
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

function IndividualOneCase() {
  return (
    <section className="landing-section content-section glass-card" data-reveal>
      <SectionHeading
        title="醫療險｜試算單件"
        subtitle="假設個人舉績 1 件全球人壽 + 遠雄人壽 + 新光人壽 - 醫療意外組合，FYP 25,438 元。續佣與續年度服務獎金領到繳費期滿。"
      />
      <div className="one-case-grid">
        {individualOneMilestones.map((item, index) => (
          <article className={`one-case-card glass-card ${item.highlight ? 'is-total' : ''}`} style={{ '--delay': `${index * 90}ms` }} key={item.year}>
            <div className="one-case-head">{item.year}</div>
            <div className="one-case-list">
              {item.rows.map(([label, value]) => (
                <div key={`${item.year}-${label}`}>
                  <span>{label}</span>
                  <strong><CountUp value={value} /></strong>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function AccumulationCase({ title, subtitle, items, organization = false }) {
  return (
    <section className={`landing-section content-section accumulation-section ${organization ? 'organization-section' : ''} glass-card`} data-reveal>
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="year-card-grid">
        {items.map((item, index) => (
          <article className="year-card glass-card" style={{ '--delay': `${index * 90}ms` }} key={item.year}>
            <div className="year-card-head">
              <span>{item.year}</span>
              {item.total ? (
                <div>
                  <small>總收入</small>
                  <strong><CountUp value={item.total} /></strong>
                </div>
              ) : null}
            </div>
            <div className="year-value-list">
              {item.rows.map(([label, value]) => (
                <div key={`${item.year}-${label}`}>
                  <span>{label}</span>
                  <strong><CountUp value={value} /></strong>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function CourseSchedule() {
  return (
    <section className="landing-section content-section chapter-two-section glass-card" data-reveal>
      <SectionHeading
        title="課程週表"
        subtitle="從 Case 拆解、招募、開發到投資與房地產，建立每週固定訓練節奏。"
      >
        <a className="calendar-link" href="https://kiddd1995.github.io/office-calendar/" target="_blank" rel="noreferrer">
          查看完整行事曆
        </a>
      </SectionHeading>
      <div className="course-schedule-board" aria-label="Mon 到 Fri 課程週表">
        <div className="course-timeline-column" aria-label="固定課程時間">
          <div className="course-timeline-spacer" aria-hidden="true" />
          <div className="course-timeline-card glass-card">
            <span>08:30</span>
          </div>
          <div className="course-timeline-card glass-card">
            <span>09:00</span>
          </div>
          <div className="course-timeline-card glass-card">
            <span>10:00</span>
          </div>
          <div className="course-timeline-focus glass-card">
            <span className="course-focus-title">
              <span>每日課程</span>
              <span>重點</span>
            </span>
          </div>
        </div>
        <div className="course-week-grid">
          {courseWeek.map((day, index) => (
            <article className="course-day-frame" style={{ '--delay': `${index * 90}ms` }} key={day.day}>
              <div className="course-weekday-card glass-card">
                <span>{day.day}</span>
              </div>
              <div className="course-slot-card glass-card">
                <p>話術練習</p>
                <p>{day.theme}</p>
              </div>
              <div className="course-focus-card glass-card">
                <strong className="course-focus-text">
                  {day.topic.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResourceSection() {
  const [isResourceOpen, setIsResourceOpen] = useState(false)

  return (
    <section className="landing-section content-section resource-section glass-card" id="resources-anchor" data-reveal>
      <SectionHeading
        title="四大主要資源"
        subtitle="以配息商品作為主入口，向下展開康博診所、Once in Four、房地產與投顧資源。"
      />

      <button
        className={`resource-main-entry glass-card ${isResourceOpen ? 'is-active' : ''}`}
        type="button"
        aria-expanded={isResourceOpen}
        onClick={() => setIsResourceOpen((open) => !open)}
      >
        <span>主入口</span>
        <strong>配息商品</strong>
        <small>{isResourceOpen ? '收合四大主要資源' : '點擊展開四大主要資源'}</small>
      </button>

      {isResourceOpen ? (
        <div className="resource-expansion resource-major-expansion">
          <div className="resource-branch-lines" aria-hidden="true">
            {resourceEntries.map((resource) => <span key={`line-${resource.title}`} />)}
          </div>
          <div className="resource-major-grid">
            {resourceEntries.map((resource, index) => (
              <article className="resource-major-card glass-card" style={{ '--delay': `${index * 110}ms` }} key={resource.title}>
                <div className="resource-card-copy">
                  <span>{resource.summary}</span>
                  <h3>{resource.title}</h3>
                </div>
                <div className="resource-text-list">
                  {resource.details.map((item) => (
                    <p key={`${resource.title}-${item}`}>{item}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="resource-emphasis-grid" aria-label="資源補充項目">
            {resourceBottomItems.map((item, index) => (
              <div className="resource-emphasis-card glass-card" style={{ '--delay': `${index * 80}ms` }} key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

function ProductSection() {
  return (
    <section className="landing-section content-section product-section glass-card" id="products-anchor" data-reveal>
      <SectionHeading title="商品" subtitle="依 PDF 順序放入商品比較圖，點擊圖片可放大查看。" />
      <div className="product-image-stack">
        {productComparisons.map((comparison, index) => (
          <ProductImageCard comparison={comparison} index={index} key={comparison.title} />
        ))}
      </div>
    </section>
  )
}

function ProductImageCard({ comparison, index }) {
  const [hasImage, setHasImage] = useState(true)

  return (
    <article className="product-image-card glass-card" style={{ '--delay': `${index * 110}ms` }}>
      <div className="product-image-head">
        <span>{comparison.label}</span>
        <h3>{comparison.title}</h3>
      </div>
      {hasImage ? (
        <a href={comparison.src} target="_blank" rel="noreferrer" aria-label={`放大查看${comparison.alt}`}>
          <img src={comparison.src} alt={comparison.alt} onError={() => setHasImage(false)} />
        </a>
      ) : (
        <div className="product-image-missing">
          <strong>等待 PDF 比較圖</strong>
          <p>{comparison.alt}</p>
        </div>
      )}
    </article>
  )
}

function DividendCalculatorSection() {
  return (
    <section className="landing-section content-section calculator-entry-section glass-card" data-reveal>
      <SectionHeading title="配息計算機" subtitle="用工具把商品、資金與配息邏輯轉成可試算的行動方案。" />
      <article className="calculator-tool-card glass-card">
        <div>
          <span>Tool</span>
          <h3>配息計算機</h3>
          <p>協助試算配息商品、資金配置與現金流結果。</p>
        </div>
        <a href="https://kiddd1995.github.io/dividend-calculator/">
          前往配息計算機
        </a>
      </article>
    </section>
  )
}

createRoot(document.getElementById('root')).render(<App />)
