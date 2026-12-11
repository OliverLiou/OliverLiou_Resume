import hcmfLogo from '/assets/images/HCMF_SimpleLogo.png'
import profilePicture from '/assets/images/ProfilePicture.jpg'
import mustLogo from '/assets/images/MUST_LOGO.png'
import _01 from '/assets/images/01_constitution.jpg'
import _02 from '/assets/images/02_specify.jpg'
import _03 from '/assets/images/03_clarify.jpg'
import _04 from '/assets/images/04_plan.jpg'
import _05 from '/assets/images/05_tasks.jpg'
import _06 from '/assets/images/06_analyze.jpg'
import _07 from '/assets/images/07_implement.jpg'


import type { ResumeState } from '~/types/resume'

export const resumeDataZh: ResumeState = {
  profile: {
    name: '劉亦剛',
    title: '資深工程師',
    role: 'Senior Software Engineer',
    headline: '一位持續學習的軟體工程師',
    description: '累積 9+ 年企業系統開發經驗，主要專注於全端開發、系統整合與業務流程數位化，並持續探索更合適的技術與開發方式。',
    links: [
      {
        label: '看精選專案',
        to: '#featured',
        leadingIcon: 'lucide:arrow-down',
        color: 'primary',
        variant: 'solid',
        size: 'md'
      },
      {
        label: '聯絡我',
        to: '#contact',
        leadingIcon: 'lucide:mail',
        color: 'neutral',
        variant: 'outline',
        size: 'md'
      }
    ],
    stats: [
      { value: '9+', label: '年開發經驗' },
      { value: '6+', label: '專案' },
      { value: '3', label: '職級' },
    ],
    avatar: profilePicture,
    contacts: {
      email: 'cpsgang@gmail.com',
      github: 'https://github.com/OliverLiou',
      linkedin: 'https://www.linkedin.com/in/亦剛-劉-51980936a',
    },
  },
  experiences: [
    {
      company: '信昌機械股份有限公司',
      logo: hcmfLogo,
      positions: [
        {
          icon: 'mdi:roman-numeral-1',
          title: '助理工程師',
          period: {
            start: '2017',
            end: '2020',
          },
          descriptions: [
            '維運舊有 WinForm 系統',
            '承接新系統的開發',
            '非上班時間主動學習 MVC 網頁架構',
          ],
          technologies: ['WinForm', 'MySQL', 'Microsoft Office'],
        },
        {
          icon: 'mdi:roman-numeral-2',
          title: '工程師',
          period: {
            start: '2021',
            end: '2024',
          },
          descriptions: [
            '將舊有 WinForm 系統轉換成 MVC 架構網頁系統',
            '將前／後端常用的功能模組化',
            '建立 Log 機制，加強後端異動紀錄追蹤',
          ],
          technologies: ['.Net Core 5', 'MSSQL', 'Nuxt2'],
        },
        {
          icon: 'mdi:roman-numeral-3',
          title: '資深工程師',
          period: {
            start: '2025',
            end: '至今',
          },
          descriptions: [
            '導入 Microsoft Entra SSO',
            '主動學習 AI 領域相關技術課程（Will 保哥 AI 相關課程，6 門）',
            '維運與開發過程加入 AI 工作法，大幅縮短開發與除錯所需時間',
          ],
          technologies: ['.Net Core 8', 'MSSQL', 'Nuxt3', 'Azure DevOps'],
        },
      ],
    },
  ],
  skills: {
    backend: [
      {
        label: '後端技能:',
        icon: 'lucide:database',
        defaultExpanded: true,
        children: [
          { label: 'C#', icon: 'logos:c-sharp' },
          { label: 'Asp.Net Core', icon: 'logos:dotnet' },
          { label: 'Microsoft SQL Server', icon: 'devicon:microsoftsqlserver-wordmark' },
          { label: 'RESTful API (swagger)', icon: 'logos:swagger' },
          { label: 'JWT Authentication', icon: 'logos:jwt-icon' },
        ] 
      }
    ],
    frontend: [
      {
        label: '前端技能:',
        icon: 'lucide:app-window',
        defaultExpanded: true,
        children: [
          { label: 'Vue.js', icon: 'logos:vue' },
          { label: 'Nuxt.js', icon: 'logos:nuxt-icon' },
          { label: 'TypeScript', icon: 'logos:typescript-icon-round' },
          { label: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
          { label: 'HTML5', icon: 'logos:html-5' },
        ]
      }
    ],
    others: [
      {
        label: '其它技能:',
        icon: 'lucide:share-2',
        defaultExpanded: true,
        children: [
          { label: 'Git', icon: 'logos:git-icon' },
          { label: 'Azure DevOps', icon: 'devicon:azuredevops' },
          { label: 'Azure CI/CD', icon: 'vscode-icons:file-type-azurepipelines' },
          {
            label: 'AI Coding',
            defaultExpanded: true,
            icon: 'streamline:ai-prompt-spark-remix',
            children: [
              { label: 'GitHub Copilot', icon: 'logos:github-copilot' },
              { label: 'GitHub Spec-Kit', icon: 'lucide:sprout' },
              { label: 'Claude Code', icon: 'logos:claude-icon' },
            ],
          },
          { label: 'Railway', icon: 'simple-icons:railway' },
        ]
      }
    ],
  },
  projects: [
    {
      name: '報價系統',
      nameEn: 'Quotation System',
      description:
        '針對車用零組件新專案開發前期的成本評估作業，打造涵蓋立項承接、跨部門並行報價、進度回寫與標準成本表產出的單一協作平台。',
      technologies: ['.Net 5', 'Nuxt 2', 'SQL Server', 'Oracle', 'Active Directory', 'NPOI'],
      features: [],
      featured: true,
      tagline: '車用零組件新專案前期成本評估的跨部門協作平台，獨立全端開發。',
      background:
        '取代過去十餘個單位以多份 Excel 來回傳遞的舊流程，解決版本混亂、漏項與進度黑箱；涵蓋立項承接、跨部門並行報價、進度回寫與標準成本表產出。',
      metrics: [
        { value: '265', label: '件專案立項' },
        { value: '4,712', label: '筆跨部門報價任務（完成率 84.9%）' },
        { value: '49', label: '位使用者，跨 10+ 部門、15 種角色' },
        { value: '5 年+', label: '穩定運行' },
      ],
      highlights: [
        {
          label: '跨部門權限與並行協作流程',
          description: '獨立完成 106 支 API、42 個頁面，工程 BOM 自動拆解分派至各職能單位並行報價。'
        },
        {
          label: '複雜製造業商業邏輯與防呆',
          description: 'BOM 深度解析交叉檢核、多維度計價邏輯與改版報價繼承，攔截錯誤並減少重工。'
        },
        {
          label: '跨異質企業系統整合',
          description: '串接 PLM 雙向同步，報價齊全自動結案並即時回寫狀態。'
        },
      ],
      deepDive: [
        {
          label: '跨部門權限與並行協作流程',
          text: '獨立設計並實作 106 支後端 API、42 個前端頁面與 36 張資料表，透過 RBAC（15 種角色）結合雙網域 AD 驗證與 JWT 認證機制，將單一工程 BOM 自動拆解分派至營業、採購、工機、試驗、生管、成本與前期工程等職能單位，涵蓋 11 大類成本報價。'
        },
        {
          label: '複雜製造業商業邏輯與防呆',
          text: '實作三頁籤 BOM Excel 深度解析與交叉檢核（比對 BOM、量檢具、夾治具／設備清單一致性，並於立項前攔截格式錯誤）；建置多維度計價邏輯（自製件金屬比重／毛重／步留率與最多 20 道沖壓工程費率計算、外包件依 5 類製程動態判定完成條件）；設計交易控制下的雙模式 BOM 改版報價繼承機制，於總成結構異動或件號替換時自動依件號比對繼承舊版已報價資料，大幅降低工程變更造成的重工。'
        },
        {
          label: '跨異質企業系統整合',
          text: '串接 PLM 中間資料庫雙向同步，自動帶入立項排程與評估單位，各單位報價齊全即自動結案並即時回寫完成狀態。'
        },
        {
          label: '範本驅動動態報表匯出',
          text: '以 NPOI 讀取標準成本表範本，依 BOM 筆數動態展開儲存格區塊、注入明細加總與跨工作表《分析總表》公式並強制重算。'
        },
        {
          label: '後續架構延伸',
          text: '基於本系統長期營運觀察，雖已解決跨部門協作與 PLM 閉環，但因舊件（延用件）仍高度仰賴人工至 Oracle EBS 查詢（系統自動匯入僅佔 8.8%），取得完整舊件報價仍需耗時 1～2 個月以上；因此後續另以 .NET 8 + Nuxt 3（Vue 3）建置二代「快速報價系統」，專攻前期即時取價與試算（兩系統獨立運作、資料不互通）。'
        },
      ],
      deepDiveMetrics: [
        '761 組總成件號',
        '41,449 筆 BOM 零件明細',
      ],
      followUp: {
        text: '舊件報價仍仰賴人工查詢 EBS、耗時 1～2 個月，因此另建二代「快速報價系統」專攻即時取價。',
        linkText: '查看快速報價系統',
        linkTo: '#project-quick-quote',
      },
    },
    {
      name: '快速報價系統',
      nameEn: 'Quickly Price Quotation Program',
      description:
        '根據Bom上的物料清單, 自動至ERP系統蒐集相關成本, 並根據公式計算成本, 最終生成公司的標準成本分析表。',
      period: {
        start: '2024-12',
        end: '2025-03',
      },
      technologies: ['.Net 8', 'Nuxt 3', 'SQL Server', 'Oracle EBS', 'Active Directory', 'NPOI'],
      features: [
        {
          label: '物料清單上傳',
          description: '使用者可上傳Bom物料清單(xlsx格式)，系統自動解析並讀取物料資訊'
        },
        {
          label: '跨系統整合',
          description: '根據物料清單中的欄位，自動至Oracle EBS系統蒐集相關成本資料'
        },
        {
          label: '成本彙整',
          description: '套入廠內制式的報表，將每一個物料的成本進行彙整，同時提供大項目金額彙整'
        }
      ],
      detailed: true,
      tagline: '二代報價系統：舊件即時取價與標準化試算，3 個月內上線。',
      background:
        '鎖定舊件報價仰賴人工查詢 Oracle EBS、耗時 1～2 個月的瓶頸；導入批次取價與標準化試算後，最快可縮短至 1 週內完成。',
      highlights: [
        {
          label: 'Oracle EBS 跨模組即時取價引擎',
          description: '即時串接合約價、匯率、關稅與凍結成本，多供應商自動選價。'
        },
        {
          label: '匯入溯源與全表稽核設計',
          description: '匯入防覆蓋、抓價快照與 7 張稽核日誌，異動全程可追溯。'
        },
        {
          label: '動態表單與報表自動化',
          description: '單一寬表＋14 種動態表單元件，統一承載 23 種報價來源。'
        },
      ],
      deepDive: [
        {
          label: '規模',
          text: '與業務單位合力規劃，3 個月內完成上線：核心手寫碼 96 檔、27 支 API、26 張資料表。'
        },
        {
          label: 'Oracle EBS 跨模組即時取價引擎',
          text: '即時串接採購合約價、當日匯率、料件關稅／費率彈性欄位、途程工時與凍結成本；當單一料號存在多筆供應商價格時，自動透過 Sourcing Rule 預設供應商規則，篩選採用單價，並整合外部議價卡系統供應商主檔。'
        },
        {
          label: '匯入溯源與全表稽核設計',
          text: '實作 EBS 匯入防覆蓋、原始抓價快照留存，以及透過 Reflection 比對關鍵計價欄位自動標記「匯入後人工修正」；為核心業務與主檔配置 7 張全表異動稽核日誌（累計 3,140 筆紀錄）。'
        },
        {
          label: '動態表單與報表自動化',
          text: '相較一代分表架構，改以「單一寬表＋資料庫驅動 14 種動態 Vue 表單元件」統一承載 23 種報價來源，並以 NPOI 套版匯出含跨工作表動態公式之標準成本分析表。'
        },
      ],
    },
    {
      name: '鋼捲管理系統',
      nameEn: 'Steel Coil Management System',
      description: '與中國鋼鐵公司進行業務整合，處理完整的鋼材貿易流程',
      period: {
        start: '2022-08',
        end: '2023-10',
      },
      technologies: ['.Net 6', 'Nuxt 2', 'Hangfire', 'Oracle EBS'],
      features: [
        {
          label: '跨系統整合資料',
          description: '與中鋼API索取合約、發票、押匯...等資料，確保相關資訊的保存與即時更新',
        },
        {
          label: '自動化更新',
          description: '透過定時任務，自動更新鋼捲資料，減少人工作業並提升資料準確性',
        },
        {
          label: '彙整報表',
          description: '根據件號系統可即時抓取當月份相關資料, 並統整在推移表上, 便於採購人員查看資料',
        }
      ],
      featured: true,
      tagline: '企業內部大宗原物料（鋼捲）採購管理系統，支援億元級採購、發票折讓、銀行押匯與信用狀額度控管。',
      background:
        '以系統自動化取代人工查核、對帳與鍵單，降低高單價採購單據的作業風險；開發後長期維運至今。',
      metrics: [
        { value: '2,000+', label: '筆高單價 B2B 核心交易單據' },
        { value: '4.6 萬+', label: '次自動化同步作業（成功率 99%+）' },
        { value: '99%+', label: '押匯單據由系統自動拋轉開立' },
        { value: '4 年+', label: '穩定運行' },
      ],
      highlights: [
        {
          label: '背景排程與供應商整合',
          description: 'Hangfire 串接供應商 5 支 API，自動解析 80+ 欄位與規格對應規則。'
        },
        {
          label: 'Oracle EBS ERP 介接',
          description: '合約單價更新與採購單核發自動化，與 ERP 帳務同步。'
        },
        {
          label: '押匯自動化',
          description: '99%+ 押匯單據自動拋轉開立，600+ 筆採購明細全數核准。'
        },
      ],
      deepDive: [
        {
          label: '背景排程與供應商整合',
          text: '建置 Hangfire 背景排程串接上游鋼鐵供應商 5 支 Web Service API，自動解析 80+ 欄位與 70+ 組規格對應規則，大幅減少人工查核與對帳成本。'
        },
        {
          label: 'Oracle EBS ERP 介接',
          text: '透過 Interface Table 與 Stored Procedure 自動化更新合約單價（BPA）並核發採購單（PO Release）。'
        },
        {
          label: '押匯自動化',
          text: '上線後 99%+ 押匯單據皆由系統自動拋轉開立，累計完成 180+ 次批次核發／600+ 筆採購明細，全數核准無誤。發票與信用狀同步成功率達 100%。'
        },
      ],
      deepDiveMetrics: [
        '1.5 萬筆+ 月度採購預測明細',
        '2400+ 料號主檔與多據點加工廠追蹤',
        '99.75% 自動化',
      ],
    },
    {
      name: '節拍生產排程系統',
      nameEn: 'Tempo Production Auto Schedule System',
      description:
        '以生產線別為單位, 根據每月的預示量, 進行生產排程的管理與控制, 避免庫存過多或缺料, 提升製造效率並實現生產排程控制',
      period: {
        start: '2021-09',
        end: '2022-07',
      },
      technologies: ['.Net 5', 'Nuxt 2'],
      features: [
        {
          label: '行事曆管理',
          description: '不同的生產線別，可設置個別的行事曆，靈活調整生產計劃'
        },
        {
          label: '多種排程策略',
          description: '支援特急、連續、區間、定頻等多種排程策略，滿足不同生產需求'
        },
        {
          label: '報表輸出',
          description: '提供月排程、達成率等各式報表，方便管理與決策'
        },
        {
          label: '系統整合',
          description: '與Oracle EBS系統進行即時生產監控，確保數據一致性與準確性'
        }
      ],
    },
    {
      name: '前端/後端開發模板',
      nameEn: 'Frontend/Backend Development Template',
      description:
        '建立公司內部前端與後端開發模板, 縮短專案開發時間及提升開發效率',
      period: {
        start: '2024-03',
        end: '持續更新中',
      },
      technologies: ['.Net 8', 'Nuxt 3'],
      features: [
        {
          label: 'Entity Log日誌記錄',
          description: '根據操作人員，紀錄所有資料異動，包含新增、修改、刪除等操作，方便追蹤與回溯'
        },
        {
          label: '與內部AD整合',
          description: '實現密碼單一入口登入，不需要記憶多組帳號密碼'
        },
        {
          label: 'CRUD共用介面',
          description: '統一資料表的新增、讀取、更新、刪除操作，提升開發效率並確保一致性'
        },
        {
          label: '前端統一Layout',
          description: '建立統一的前端頁面佈局，包含頁籤導航等功能，提升使用者體驗'
        }
      ],
    },
  ],
  education: [
    {
      school: '明新科技大學',
      logo: mustLogo,
      degree: '資訊管理系碩士班',
      period: {
        start: '2015-09',
        end: '2017-06',
      },
      thesis: {
        title: '五回合自適應偵測診斷於超立方體',
        link: 'https://hdl.handle.net/11296/st8q2q',
      },
    },
  ],
  ai: {
    capabilities: [
      {
        title: 'AI 協作開發',
        icon: 'lucide:bot',
        items: [
          '熟悉 GitHub Copilot CLI，應用於需求拆解、程式開發與技術文件。',
          '採 Spec-driven 方式，先釐清規格與需求邊界，再進入實作，提升交付一致性。',
          '將 AI 融入工程流程，縮短從需求理解到實作交付的迭代週期。',
        ],
      },
      {
        title: '提示工程',
        icon: 'lucide:sparkles',
        items: [
          '依任務類型設計對應的提示詞結構',
          '設計含有明確「輸出格式」與「邊界條件」的 提示詞。',
          '善用魔法戰勝魔法，將自然語言的提示詞，透過 AI 轉化為更精確的版本。',
        ],
      },
    ],
    conventionalCommitsDemo: [
      {
        date: '2025-05-01',
        title: 'feat(auth): 新增使用者 JWT 登入功能',
        description: '實作基於 JWT 的身份驗證流程，包含 access token 發放與 refresh token 輪替機制，確保登入安全性。',
      },
      {
        date: '2025-04-28',
        title: 'fix(api): 修正分頁查詢索引越界錯誤',
        description: '當資料筆數為零時，分頁計算未對空陣列做邊界檢查，導致 IndexOutOfRange 例外。',
      },
      {
        date: '2025-04-20',
        title: 'refactor(store): 重構 Pinia store 為 Composition API 風格',
        description: '將 Options API 形式的 store 改寫為 setup store，提升型別推導能力並統一程式風格。',
      },
    ],
    specDrivenSteps: [
      {
        key: 'constitution',
        label: '協作原則',
        description: '定義 AI 協作的基本規範與邊界，確保整個開發過程有共同遵守的原則與行為準則。',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/constitution.md',
        image: _01,
        highlights: [
          '專案定位與架構原則',
          '相依性與套件管理',
          '前端工程與元件規範',
          '資料流、狀態管理與型別安全',
          '品質保證與文件規範',
        ],
      },
      {
        key: 'specify',
        label: '規格描述',
        description: '以結構化方式撰寫需求規格，讓 AI 與人類都能清楚理解目標範圍與驗收條件。',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/specify.md',
        image: _02,
        highlights: [
          'Header 元件實作規範',
          'Footer 元件實作規範',
          'Sidebar 元件實作規範',
          'Breadcrumb 元件實作規範',
          'Nuxt UI 元件查詢要求',
          '版本對齊要求',
          'TypeScript 對齊原則',
          'Navigation Menu 生成方式',
          'NavigationItem 子選單支援',
          '主題切換機制',
          '版權年份與 Plugin 注入',
          'Layout 檔案位置規範',
          'app.vue 載入要求',
        ],
      },
      {
        key: 'clarify',
        label: '需求釐清',
        description: '透過問答互動釐清模糊需求，消除歧義、對齊認知後再進入下一階段。',
        image: _03,
      },
      {
        key: 'plan',
        label: '建立計畫',
        description: '依據規格產出具體的實作計畫，包含步驟順序、技術決策與預期交付範圍。',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/plan.md',
        image: _04,
        highlights: [
          '任務目標',
          '樣板參考',
          '整體結構 (Layout Structure)',
          '區域詳細規格 (Component Specs)',
          '技術限制',
        ],
      },
      {
        key: 'tasks',
        label: '任務拆解',
        description: '將計畫細化為可獨立執行的任務單元，便於追蹤進度與逐項驗收。',
        image: _05,
      },
      {
        key: 'analyze',
        label: '結構分析',
        description: '分析現有程式碼結構與依賴關係，確保實作方向與既有架構一致、不引入破壞性變更。',
        image: _06,
      },
      {
        key: 'implement',
        label: '功能實作',
        description: '完成實際程式碼交付，AI 協助實作、人工審查把關，可直接查看線上成品。',
        image: _07,
      },
    ],
    knowledgeTopics: [
      { name: '摘要整理', input: undefined, tools: undefined, outputLink: undefined },
      { name: '簡報規劃', input: undefined, tools: undefined, outputLink: undefined },
      { name: '圖文生成', input: undefined, tools: undefined, outputLink: undefined },
    ],
  },
  // 個人創作：以履歷內容創作的歌曲完成後再填入；為空時區塊不顯示
  personalWorks: [],
}
