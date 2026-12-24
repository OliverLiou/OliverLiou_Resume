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
    title: '資深全端軟體工程師',
    role: 'Senior Full-Stack Engineer',
    headline: '專注於企業核心系統與跨系統整合的全端工程師',
    description: '累積 9+ 年製造業企業系統開發與維運經驗，深耕 ASP.NET Core、Vue / Nuxt 與 SQL Server，長期處理跨系統與外部系統介面整合，將複雜作業流程轉化為長期穩定運作的數位化系統。',
    summaryPoints: [
      {
        icon: 'lucide:layers',
        text: '9+ 年製造業企業系統全端開發與維運（ASP.NET Core、Vue / Nuxt、SQL Server）',
      },
      {
        icon: 'lucide:workflow',
        text: '長期處理跨系統與外部系統介面整合，將人工與 Excel 流程轉化為穩定系統',
      },
      {
        icon: 'lucide:sparkles',
        text: '持續推動既有系統架構升級，並以可驗證的工程紀律整合 AI 協作工作流',
      },
    ],
    links: [
      {
        label: '看代表專案',
        to: '#projects',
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
      { value: '9+', label: '年企業系統開發經驗' },
      { value: '5 套', label: '正式上線營運核心系統' },
      { value: '5 年+', label: '多套主力系統連續穩定運行' },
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
            '負責廠內 WinForm 系統維運與問題排查，深耕製造業現場流程。',
            '承接新系統初期開發並進修 Web MVC，奠定全端轉型基礎。',
          ],
          technologies: ['C#', 'WinForm', 'MySQL', 'SQL Server'],
        },
        {
          icon: 'mdi:roman-numeral-2',
          title: '工程師',
          period: {
            start: '2021',
            end: '2024',
          },
          descriptions: [
            '獨立設計實作跨部門報價系統，並承接節拍排程與鋼捲系統實作。',
            '推動 WinForm 轉型前後端分離架構，建立共用模組與稽核日誌。',
          ],
          technologies: ['.NET 5 / 6', 'Nuxt 2', 'Hangfire', 'SQL Server', 'Oracle EBS'],
        },
        {
          icon: 'mdi:roman-numeral-3',
          title: '資深工程師',
          period: {
            start: '2025',
            end: '至今',
          },
          descriptions: [
            '推動新一代系統升級 .NET 8 / Nuxt 3，並導入 Microsoft Entra SSO。',
            '建立「先核對計畫、再實作驗證」的 AI 工程協作紀律。',
          ],
          technologies: ['.NET 8', 'Nuxt 3', 'TypeScript', 'Microsoft Entra SSO', 'Azure DevOps', 'GitHub Copilot CLI', 'Antigravity CLI', 'Claude Code'],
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
              { label: 'GitHub Copilot CLI', icon: 'logos:github-copilot' },
              { label: 'Antigravity CLI', icon: 'vscode-icons:file-type-gemini' },
              { label: 'Claude Code', icon: 'logos:claude-icon' },
              { label: 'GitHub Spec-Kit', icon: 'lucide:sprout' },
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
      anchor: 'project-quotation',
      nameEn: 'Cross-Department Quotation System',
      description:
        '車用零組件新專案跨部門成本報價平台，串聯並行協作與 PLM 雙向同步。',
      period: {
        start: '2021-01',
        end: '至今',
      },
      technologies: ['.NET 5', 'Nuxt 2', 'SQL Server', 'Oracle (PLM / EBS)', 'EF Core', 'Dapper', 'Active Directory', 'NPOI'],
      primaryTechnologies: ['.NET 5', 'Nuxt 2'],
      features: [],
      featured: true,
      tagline: '車用零組件新專案跨部門成本報價平台，串聯並行協作與 PLM 雙向同步。',
      cardSummary: '跨 23 部門新專案報價平台，串聯並行協作與 PLM。',
      cardHighlights: ['15 角色並行分派', '雙模式 BOM 改版繼承', 'PLM 雙向同步'],
      background:
        '取代過去十餘個單位以 Excel 往返報價造成的版本混亂與進度黑箱。承接系統分析規格，從 0 到 1 獨立負責系統設計與全端實作（不含系統分析）。',
      metrics: [
        { value: '近 5 年', label: '正式環境穩定營運' },
        { value: '49 人 / 23 部門', label: '15 種職能角色協作' },
        { value: '265 件', label: '專案立項（761 組總成）' },
        { value: '4,712 筆', label: '完成報價任務（84.9%）' },
      ],
      highlights: [
        {
          label: '跨部門權限與並行分派',
          description: '以 15 種角色權限結合雙網域 AD，將單一工程 BOM 自動拆派至各單位並行報價 11 大類成本。',
        },
        {
          label: '製造業計價與改版防呆',
          description: '實作三頁籤 BOM 交叉檢核、多道沖壓費率計算與 BOM 改版報價繼承，攔截錯誤並大幅減少重工。',
        },
        {
          label: 'PLM 雙向同步與報表自動化',
          description: '各單位報價齊全即自動結案並回寫 PLM，並以 NPOI 動態套版輸出含跨頁公式之標準成本表。',
        },
      ],
      deepDive: [
        {
          label: 'BOM 解析防呆與複雜計價',
          text: '以 NPOI 同步檢核 BOM、量檢具與夾治具三份清單一致性；內建自製件比重步留率與多道沖壓費率、外包件分類完成判定，以及車廠試驗與包裝基準計算。',
        },
        {
          label: '雙模式 BOM 改版報價繼承',
          text: '於資料庫交易內支援「結構未變深拷貝」與「結構變更件號比對繼承」，工程變更時自動沿用舊版已報價項目並重算小計，避免跨單位重複填報。',
        },
        {
          label: 'PLM 與 Oracle EBS 跨系統整合',
          text: '同步 PLM 立項排程並即時回寫結案狀態，並透過 TransactionScope 呼叫 EBS 預存程序帶入部分延用件與組立歷史成本；因舊件仍多須人工查價，後續延伸建置二代快速報價系統。',
        },
      ],
      deepDiveMetrics: [
        '41,449 筆 BOM 零件明細',
        '139 件立項獲合約（52.5%）',
      ],
      followUp: {
        text: '舊件仍仰賴人工查 EBS（耗時 1–2 個月），後續設計並實作二代快速報價系統。',
        linkText: '查看快速報價系統',
        linkTo: '#project-quick-quote',
      },
    },
    {
      name: '節拍生產排程系統',
      nameEn: 'Takt Production Scheduling System',
      description:
        '製造現場月度日節拍排程核心系統，整合多約束演算法、ERP 實績與標籤自動化。',
      period: {
        start: '2021-03',
        end: '至今',
      },
      technologies: ['.NET 5', 'Nuxt 2', 'Hangfire', 'Oracle EBS', 'EF Core', 'Dapper.Oracle', 'VXE-Table', 'SQL Server', 'BarTender COM'],
      primaryTechnologies: ['.NET 5', 'Nuxt 2'],
      features: [],
      featured: true,
      tagline: '製造現場月度日節拍排程核心系統，整合多約束演算法、ERP 實績與標籤自動化。',
      cardSummary: '製造現場日節拍排程引擎，整合多約束演算法與 ERP。',
      cardHighlights: ['多約束日節拍演算法', '每 30 分鐘 ERP 同步', '狀態機與標籤自動化'],
      background:
        '解決人工 Excel 拆解數千料號日節拍計畫耗時且與現場完工脫節的痛點。依系統分析規格負責全端實作與長期維運，涵蓋排程、負荷試算與未達標檢討。',
      metrics: [
        { value: '5 年+', label: '連續月度排程運作' },
        { value: '42 人 / 6 角色', label: '生管與製造現場協作' },
        { value: '37–40 條', label: '每月穩定推移產線' },
        { value: '55.6 萬+', label: '累積排程與 ERP 實績' },
      ],
      highlights: [
        {
          label: '多約束日節拍排程引擎',
          description: '整合多類生產策略、班別行事曆、成臺群組與收容數溢量滾動扣抵，自動推算時間軸與負荷率。',
        },
        {
          label: '準即時 ERP 實績回寫',
          description: '透過 Hangfire 每 30 分鐘同步 Oracle EBS 完工、出貨與庫存實績，自動重算後續推移水位。',
        },
        {
          label: '排程狀態機與標籤自動化',
          description: '以 5 階段狀態機控管排程生命週期並留存變更快照，整合 BarTender COM 自動產出現場作業標籤 PDF。',
        },
      ],
      deepDive: [
        {
          label: '高複雜度排程與負荷計算',
          text: '將特急、連續、定頻等多種生產策略與加班／半天班行事曆參數化；每日產量依收容數進位並將超產溢量滾動扣抵後續需求，同時避開休息時段計算負荷並支援人力增減即時模擬。',
        },
        {
          label: '產線級權限隔離與變更稽核',
          text: '針對生管人員實作產線級資料隔離，正式排程發布後支援插單區間重算與單日調整，並針對預示量、行事曆與排程異動留存完整快照日誌與未達標原因追蹤。',
        },
        {
          label: 'ERP 閉環與現場 BarTender 整合',
          text: '定時呼叫 Oracle EBS 預存程序同步全廠行事曆、料號與完工出貨實績；現場端則讀取 ERP 標籤視圖，透過 Windows COM 驅動 BarTender 套版串流輸出 PDF 供產線列印。',
        },
      ],
      deepDiveMetrics: [
        '45.3 萬+ 筆排程稽核快照',
        '6,895 筆料號 / 275 條產線主檔',
      ],
    },
    {
      name: '快速報價系統',
      anchor: 'project-quick-quote',
      relation: '報價系統 · 二代演進',
      nameEn: 'Quickly Price Quotation Program',
      description:
        '二代 BOM 成本試算平台，以 .NET 8 + Nuxt 3 突破舊件人工查價瓶頸。',
      period: {
        start: '2024-09',
        end: '至今',
      },
      technologies: ['.NET 8', 'Nuxt 3', 'Oracle EBS', 'EF Core 8', 'Vue 3', 'Pinia', 'SQL Server', 'Active Directory', 'NPOI'],
      primaryTechnologies: ['.NET 8', 'Nuxt 3'],
      features: [],
      detailed: true,
      tagline: '二代 BOM 成本試算平台，以 .NET 8 + Nuxt 3 突破舊件人工查價瓶頸。',
      cardSummary: '二代 .NET 8 試算平台，跨模組自動取價、核心碼精簡 60%。',
      headlineMetric: { value: '1–2 月 → 1 週', label: '舊件報價週期改善' },
      background:
        '鎖定舊件人工查 Oracle EBS 耗時 1～2 個月的痛點，承接系統分析規格從 0 到 1 獨立設計與實作（不含系統分析），最快 1 週內完成報價；目前於核心座椅線試點中。',
      highlights: [
        {
          label: 'EBS 跨模組批次取價引擎',
          description: '即時串接合約價、匯率、關稅與凍結成本，多供應商情境自動依 Sourcing Rule 篩選預設單價。',
        },
        {
          label: '動態表單與精簡架構',
          description: '以單一寬表搭配資料庫驅動 14 種動態表單元件承載 23 種報價來源，核心碼較一代精簡約 60%。',
        },
        {
          label: '防覆蓋快照與人工修正溯源',
          description: '留存 EBS 原始抓價快照並防止覆蓋既有報價，透過 Reflection 自動標記匯入後人工微調並全程記帳。',
        },
      ],
      deepDive: [
        {
          label: '敏捷交付與架構演進',
          text: '3 個月內完成 .NET 8 + Nuxt 3 核心上線並持續季度迭代；以單一寬表與動態元件取代一代分表設計，大幅降低維護成本，並以 NPOI 套版輸出含跨頁動態公式之標準成本分析表。',
        },
        {
          label: '跨庫取價與試點驗證',
          text: '整合主資料庫、外部議價卡供應商主檔與 Oracle EBS（採購合約、途程工時與凍結成本），搭配 7 張全表異動稽核日誌；座椅線試點已驗證 10 組總成、1,128 筆 BOM 與多幣別批次取價流程。',
        },
      ],
      deepDiveMetrics: [
        '2 年+ 開發與試點迭代',
        '舊件報價最快 1 週內完成',
        '核心架構程式碼精簡 ~60%',
      ],
      followUp: {
        text: '本系統承接一代報價系統之舊件查價瓶頸，重構為 .NET 8 + Nuxt 3 動態試算架構。',
        linkText: '回看一代報價系統',
        linkTo: '#project-quotation',
      },
    },
    {
      name: '鋼捲原料採購與庫存推移管理系統',
      nameEn: 'Steel Coil Procurement & Inventory Projection System (CMS)',
      description:
        '大宗鋼捲採購與庫存推移系統，打通上游鋼廠 API 與 Oracle EBS 核發閉環。',
      period: {
        start: '2022-08',
        end: '至今',
      },
      technologies: ['.NET 6', 'Hangfire', 'Oracle EBS', 'EF Core 6', 'Dapper.Oracle', 'Nuxt 2', 'SQL Server', 'NPOI'],
      primaryTechnologies: ['.NET 6', 'Nuxt 2'],
      features: [],
      detailed: true,
      tagline: '大宗鋼捲採購與庫存推移系統，打通上游鋼廠 API 與 Oracle EBS 核發閉環。',
      cardSummary: '串接上游鋼廠 API、4 小時自動推移與 EBS 三階段核發閉環。',
      headlineMetric: { value: '近 5 年 · 100%', label: '連續推移 · 184 批全核准' },
      background:
        '依系統分析規格負責全端實作與長期維運，以自動化排程取代人工下載對帳與 ERP 登打。由專責採購窗口集中操作，連續穩定運作近 5 年，2025 年重構為每 4 小時自動推移。',
      highlights: [
        {
          label: '配置化上游 API 解析與排程',
          description: '將上游鋼廠純文字介面欄位與規格對應規則外置於資料庫，透過 Hangfire 自動同步 4 支 API（成功率 99.15%）。',
        },
        {
          label: 'Oracle EBS 三階段核發狀態機',
          description: '建立「介面表寫入 → 協議調價 → 建立採購核發單」防呆閉環，累計 184 批核發 100% 核准無卡關。',
        },
        {
          label: '每 4 小時推移計算與雙頁籤報表',
          description: '定時同步 ERP 實際入領料滾算多月庫存與安全庫存建議採購量，匯出純數值與動態公式雙頁籤 Excel。',
        },
      ],
      deepDive: [
        {
          label: '非標準介面配置化解析',
          text: '針對上游鋼廠特殊分隔純文字格式，以資料庫配置搭配反射動態映射降低格式異動成本；整合合約訂單、複合主鍵發票（含民國年與折讓自動補齊）、信用狀與押匯全流程。',
        },
        {
          label: 'ERP 雙向回寫與滾動推移',
          text: '送出核發前完整檢核料號、單價與協議狀態，92.8% 押匯明細完成 ERP 批次綁定；2025 年重構為每 4 小時同步 ERP 實績重算推移庫存，支援綁定件號用量加總與整批重算。',
        },
      ],
      deepDiveMetrics: [
        '近 5 年連續推移無斷層',
        '4.6 萬+ 次同步（99.15% 成功）',
        '184 批 EBS 核發 100% 核准',
      ],
    },
    {
      name: '模具驗收協作平台',
      nameEn: 'Mold & Fixture Acceptance Platform',
      description:
        '依系統分析規格以 .NET 8 + Nuxt 3 實作之模夾治檢具內外部驗收平台。',
      period: {
        start: '2025-04',
        end: '至今',
      },
      technologies: ['.NET 8', 'Nuxt 3', 'NPOI', 'EF Core 8', 'Vue 3', 'Pinia', 'SQL Server', 'Active Directory', 'jsPDF'],
      primaryTechnologies: ['.NET 8', 'Nuxt 3'],
      tagline: '依系統分析規格以 .NET 8 + Nuxt 3 實作之模夾治檢具內外部驗收平台。',
      cardSummary: '串聯廠內外帳號與動態表單，純記憶體 NPOI 嵌圖匯出 ZIP。',
      headlineMetric: { value: '337 件零件', label: '廠內外雙軌單客戶試點' },
      background:
        '解決模具與治檢具驗收資料分散於廠內多部門與多家外部供應商的痛點。依系統分析規格以 .NET 8 + Nuxt 3 負責全端實作與維護，目前完成主力車廠單客戶 2 件專案試點。',
      features: [
        {
          label: '廠內外協作與純記憶體嵌圖匯出',
          description: '整合廠內 AD 與外部供應商雙軌帳號及客戶動態表單，後端以 NPOI 精準嵌圖並於純記憶體打包 ZIP 串流下載；已完成主力車廠單客戶 2 專案試點（337 件零件、309 MB 照片包）。',
        },
      ],
      deepDiveMetrics: [
        '337 件零件 100% 派工',
        '309 MB 照片與匯出包',
        '廠內 6 人 + 廠外 8 家供應商',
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
          '先透過計畫核對釐清改動邊界，再進入實作與驗證，提升交付一致性。',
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
  aiWorkflow: {
    steps: [
      {
        code: '01',
        title: '盤點規劃',
        description: '分析現況與依賴，擬定改動方案',
      },
      {
        code: '02',
        title: '核對修訂',
        description: '審查風險與範圍，反覆收斂共識',
        highlight: true,
      },
      {
        code: '03',
        title: '確認驗收',
        description: '鎖定改動邊界、測試項目與交付條件',
      },
      {
        code: '04',
        title: '實作驗證',
        description: '核准後改碼，依風險完成測試確認',
      },
    ],
    habits: [
      {
        title: '根因優先，證據驅動',
        description: '先唯讀查核檔案、紀錄與既有實作，確認事實依據再提出修補，不憑猜測改碼。',
        icon: 'i-lucide-search-code',
      },
      {
        title: '最小改動與架構一致',
        description: '嚴控編輯範圍，沿用既有型別、命名與分層，避免 AI 順手重構無關模組。',
        icon: 'i-lucide-clipboard-check',
      },
      {
        title: '依風險分級驗證',
        description: '對應改動影響執行建置、型別檢查、diff 審閱與實機操作確認，不跳過收尾把關。',
        icon: 'i-lucide-shield-check',
      },
      {
        title: '以 Skill 固化工程規範',
        description: '將高頻開發規則與提交慣例寫成可重用 Skill，減少重複交代並維持產出一致。',
        icon: 'i-lucide-book-marked',
      },
    ],
  },
  sideProjects: [
    {
      id: 'fullstack-starter',
      title: '企業應用系統開發樣板',
      subtitle: 'Full-Stack Starter Kit',
      badge: '全端樣板 · 2 Repos',
      summary: '整合企業後台登入驗證、角色權限、使用者管理與異動追蹤的前後端分離開發樣板。',
      features: [
        '一般／AD 登入，401 共用續期換發 Access Token',
        '路由驅動選單、共用表格與 Zod 動態驗證表單',
        '交易內跨表異動追蹤、共用側欄與 API 範本',
      ],
      repos: [
        {
          name: 'nuxt-dashboard-starter',
          url: 'https://github.com/OliverLiou/nuxt-dashboard-starter',
          role: 'frontend',
          stack: 'Nuxt',
        },
        {
          name: 'dotnet-webapi-starter',
          url: 'https://github.com/OliverLiou/dotnet-webapi-starter',
          role: 'backend',
          stack: '.NET Web API',
        },
      ],
    },
    {
      id: 'srt-generator',
      title: 'srt-generator',
      badge: 'Python CLI',
      summary: '搭配 Whisper 對齊歌詞與音檔時間軸，保留原稿繁體用字與斷句的字幕工具。',
      features: [
        '僅做時間對齊，保留原稿繁體用字與分行不重新辨識',
        '自動清理空行與段落標記，支援保留標記及逐字模式',
        '執行前先檢查輸入與 FFmpeg，自動選用 CUDA 或 CPU',
      ],
      repos: [
        {
          name: 'srt-generator',
          url: 'https://github.com/OliverLiou/srt-generator',
        },
      ],
    },
  ],
}
