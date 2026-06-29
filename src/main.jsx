import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const BUSINESS_CENTER_URL = 'https://kiddd1995.github.io/business-center/'

const categories = [
  {
    id: 'newcomer',
    title: '新人制度',
    description: '新人入職、登錄、培訓、考核與初期作業流程。',
    accent: '入職',
    items: [
      {
        title: '新人入職作業檢核表',
        description: '整理新人報到、資料繳交、系統開通與主管確認事項。',
        tags: ['入職', '流程', '檢核'],
      },
      {
        title: '新人登錄與資格申請流程',
        description: '說明新人登錄時需要準備的文件、申請節點與常見補件原因。',
        tags: ['登錄', '資格', '文件'],
      },
      {
        title: '初期培訓與考核標準',
        description: '列出新人培訓課程、完成期限、測驗方式與通過門檻。',
        tags: ['培訓', '考核', '新人'],
      },
    ],
  },
  {
    id: 'workflow',
    title: '業務作業流程',
    description: '從客戶接觸、需求分析、送件、照會到核保的標準流程。',
    accent: '流程',
    items: [
      {
        title: '客戶需求分析標準流程',
        description: '建立訪談、需求盤點、風險揭露與方案建議的作業順序。',
        tags: ['客戶', '需求分析', '訪談'],
      },
      {
        title: '送件前資料確認清單',
        description: '確認申請書、財務資料、身分文件與簽名欄位是否完整。',
        tags: ['送件', '文件', '檢核'],
      },
      {
        title: '照會與核保追蹤規範',
        description: '說明照會回覆期限、追蹤紀錄方式與核保進度更新節點。',
        tags: ['照會', '核保', '追蹤'],
      },
    ],
  },
  {
    id: 'performance',
    title: '業績與考核制度',
    description: '業績計算、考核標準、晉升條件與相關注意事項。',
    accent: '考核',
    items: [
      {
        title: '業績計算方式說明',
        description: '整理不同商品、期間與案件狀態對業績認列的基本規則。',
        tags: ['業績', '計算', '認列'],
      },
      {
        title: '月度考核與追蹤規則',
        description: '說明每月考核指標、統計時間、補正方式與主管確認流程。',
        tags: ['月度', '考核', '追蹤'],
      },
      {
        title: '晉升條件與注意事項',
        description: '列出晉升門檻、資格條件、送審資料與常見退件原因。',
        tags: ['晉升', '資格', '送審'],
      },
    ],
  },
  {
    id: 'policy',
    title: '內部規範',
    description: '公司規定、業務品質、合規要求與禁止事項。',
    accent: '規範',
    items: [
      {
        title: '業務品質管理規範',
        description: '定義拜訪紀錄、案件說明、售後服務與資料保存標準。',
        tags: ['品質', '紀錄', '服務'],
      },
      {
        title: '合規要求與禁止事項',
        description: '整理招攬行為、話術使用、文件填寫與資料保護的注意事項。',
        tags: ['合規', '禁止事項', '資料保護'],
      },
      {
        title: '內部公告與更新規則',
        description: '說明制度公告來源、更新頻率、版本控管與閱讀確認方式。',
        tags: ['公告', '版本', '確認'],
      },
    ],
  },
  {
    id: 'faq',
    title: '常見問題',
    description: '整理業務執行時最常遇到的制度問題與回答。',
    accent: 'FAQ',
    items: [
      {
        title: '新人資料何時需要補件？',
        description: '彙整新人登錄資料常見缺漏、補件通知方式與處理期限。',
        tags: ['新人', '補件', '期限'],
      },
      {
        title: '業績認列時間如何判斷？',
        description: '說明不同案件狀態下的業績認列時間與查詢方式。',
        tags: ['業績', '認列', '查詢'],
      },
      {
        title: '送件後可以修改資料嗎？',
        description: '整理送件後可修改項目、不可修改項目與需要重新簽署的情境。',
        tags: ['送件', '修改', '簽署'],
      },
    ],
  },
]

function getRoute() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash || '/'
}

function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const activeCategory = useMemo(() => {
    const match = route.match(/^\/category\/([^/]+)$/)
    return match ? categories.find((category) => category.id === match[1]) : null
  }, [route])

  const goHome = () => {
    window.location.hash = '/'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    if (activeCategory) {
      goHome()
      return
    }

    window.history.back()
  }

  return (
    <main className="app-shell">
      <header className="topbar" aria-label="頁面導覽">
        <button className="ghost-button" type="button" onClick={goBack}>
          <span aria-hidden="true">←</span>
          返回上一頁
        </button>
        <a className="primary-link" href={BUSINESS_CENTER_URL}>
          回業務中心首頁
        </a>
      </header>

      {activeCategory ? (
        <CategoryPage category={activeCategory} onBack={goHome} />
      ) : (
        <HomePage />
      )}
    </main>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">BUSINESS SYSTEM</p>
          <h1>業務制度</h1>
          <p className="hero-description">
            整理業務執行時常用的制度規則、作業流程與內部規範，讓制度查詢更快速。
          </p>
        </div>
        <div className="hero-panel" aria-label="制度總覽">
          <span className="panel-number">05</span>
          <span className="panel-label">制度分類</span>
          <span className="panel-note">快速查詢常用規範</span>
        </div>
      </section>

      <section className="section-heading">
        <p>制度分類</p>
        <h2>選擇要查詢的制度主題</h2>
      </section>

      <section className="category-grid" aria-label="業務制度分類">
        {categories.map((category) => (
          <a className="category-card" href={`#/category/${category.id}`} key={category.id}>
            <span className="category-accent">{category.accent}</span>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <span className="card-action">查看列表 →</span>
          </a>
        ))}
      </section>
    </>
  )
}

function CategoryPage({ category, onBack }) {
  return (
    <>
      <section className="detail-hero">
        <button className="ghost-button compact" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          返回分類
        </button>
        <p className="eyebrow">{category.accent}</p>
        <h1>{category.title}</h1>
        <p>{category.description}</p>
      </section>

      <section className="list-wrap" aria-label={`${category.title}詳細列表`}>
        {category.items.map((item) => (
          <article className="info-card" key={item.title}>
            <div className="info-card-main">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="tag-row" aria-label="標籤">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button className="view-button" type="button">
              查看
            </button>
          </article>
        ))}
      </section>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
