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



export const resumeDataEn: ResumeState = {
  profile: {
    name: 'Oliver Liou',
    title: 'Senior Engineer',
    role: 'Senior Software Engineer',
    headline: 'A software engineer who keeps learning',
    description: '9+ years of enterprise system development experience, focused on full-stack development, system integration and business process digitalization, and continuously exploring better technologies and ways of working.',
    links: [
      {
        label: 'View Featured Projects',
        to: '#featured',
        leadingIcon: 'lucide:arrow-down',
        color: 'primary',
        variant: 'solid',
        size: 'md'
      },
      {
        label: 'Contact Me',
        to: '#contact',
        leadingIcon: 'lucide:mail',
        color: 'neutral',
        variant: 'outline',
        size: 'md'
      }
    ],
    stats: [
      { value: '9+', label: 'Years of Experience' },
      { value: '6+', label: 'Projects' },
      { value: '3', label: 'Roles' },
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
      company: 'Hsin Chong Machinery Works Co., Ltd.',
      logo: hcmfLogo,
      positions: [
        {
          icon: 'mdi:roman-numeral-1',
          title: 'Assistant Engineer',
          period: {
            start: '2017',
            end: '2020',
          },
          descriptions: [
            'Maintained legacy WinForm systems.',
            'Took on new system development.',
            'Learned the MVC web architecture outside working hours.',
          ],
          technologies: ['WinForm', 'MySQL', 'Microsoft Office'],
        },
        {
          icon: 'mdi:roman-numeral-2',
          title: 'Engineer',
          period: {
            start: '2021',
            end: '2024',
          },
          descriptions: [
            'Migrated legacy WinForm systems to MVC web applications.',
            'Modularized commonly used frontend and backend functions.',
            'Built a logging mechanism to strengthen backend change tracking.',
          ],
          technologies: ['.Net Core 5', 'MSSQL', 'Nuxt2'],
        },
        {
          icon: 'mdi:roman-numeral-3',
          title: 'Senior Engineer',
          period: {
            start: '2025',
            end: 'Present',
          },
          descriptions: [
            'Introduced Microsoft Entra SSO.',
            'Took AI courses (Will Bao-Ge’s AI courses, 6 courses).',
            'Applied an AI-assisted workflow to development and maintenance, greatly shortening development and debugging time.',
          ],
          technologies: ['.Net Core 8', 'MSSQL', 'Nuxt3', 'Azure DevOps'],
        },
      ],
    },
  ],
  skills: {
    backend: [
      {
        label: 'Backend Skills:',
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
        label: 'Frontend Skills:',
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
        label: 'Other Skills:',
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
      name: 'Quotation System',
      nameEn: 'Quotation System',
      description:
        'A single collaboration platform covering project initiation, cross-department parallel quoting, progress write-back and standard cost sheet generation for pre-development cost estimation of automotive component projects.',
      technologies: ['.Net 5', 'Nuxt 2', 'SQL Server', 'Oracle', 'Active Directory', 'NPOI'],
      features: [],
      featured: true,
      tagline: 'A cross-department collaboration platform for pre-development cost estimation of automotive component projects, built independently full-stack.',
      background:
        'Replaced a workflow where ten-plus departments passed Excel files back and forth — version chaos, omissions, opaque progress — with one platform for initiation, parallel quoting, progress write-back and cost sheet generation.',
      metrics: [
        { value: '265', label: 'Project initiations' },
        { value: '4,712', label: 'Cross-department quoting tasks (84.9% completed)' },
        { value: '49', label: 'Users across 10+ departments and 15 roles' },
        { value: '5+ yrs', label: 'In stable operation' },
      ],
      highlights: [
        {
          label: 'Cross-department permissions and parallel collaboration',
          description: 'Built 106 APIs and 42 pages solo; the BOM is split automatically across departments for parallel quoting.'
        },
        {
          label: 'Complex manufacturing logic and safeguards',
          description: 'Deep BOM parsing with cross-checks, multi-dimensional pricing, and quote inheritance across revisions.'
        },
        {
          label: 'Cross-system integration',
          description: 'Two-way PLM sync; once every unit has quoted, the case closes and writes back automatically.'
        },
      ],
      deepDive: [
        {
          label: 'Cross-department permissions and parallel collaboration',
          text: 'Independently designed and implemented 106 backend APIs, 42 frontend pages and 36 tables. RBAC (15 roles) combined with dual-domain AD authentication and JWT splits a single engineering BOM automatically across sales, procurement, tooling, testing, production control, costing and pre-engineering, covering 11 cost categories.'
        },
        {
          label: 'Complex manufacturing logic and safeguards',
          text: 'Built three-tab BOM Excel deep parsing and cross-checks (matching BOM, gauges and fixture/equipment lists, blocking format errors before initiation); multi-dimensional pricing logic (in-house parts by metal density, gross weight and yield, with up to 20 stamping process rates; outsourced parts by 5 process types with dynamic completion rules); and a transaction-controlled dual-mode BOM revision quoting inheritance mechanism that carries forward previously quoted data by part number when structures change or parts are replaced, greatly reducing rework from engineering changes.'
        },
        {
          label: 'Cross-system integration',
          text: 'Two-way sync with the PLM staging database automatically brings in initiation schedules and evaluation units; once all units finish quoting, the case closes automatically and its status is written back in real time.'
        },
        {
          label: 'Template-driven dynamic report export',
          text: 'Reads the standard cost sheet template with NPOI, expands cell blocks dynamically by BOM line count, injects line totals and cross-sheet “Analysis Summary” formulas, and forces recalculation.'
        },
        {
          label: 'What came next',
          text: 'Long-term operation showed that while cross-department collaboration and the PLM loop were solved, carried-over (legacy) parts still relied heavily on manual Oracle EBS lookups (only 8.8% auto-imported), taking 1–2+ months for a complete legacy-part quote. A second-generation “Quick Quotation System” was therefore built with .NET 8 + Nuxt 3 (Vue 3) for upfront real-time pricing and estimation. The two systems run independently with no data interchange.'
        },
      ],
      deepDiveMetrics: [
        '761 assembly part numbers',
        '41,449 BOM lines',
      ],
      followUp: {
        text: 'Legacy parts still needed manual EBS lookups (1–2+ months), so a second-generation system was built for real-time pricing.',
        linkText: 'View Quick Quotation System',
        linkTo: '#project-quick-quote',
      },
    },
    {
      name: 'Quickly Price Quotation Program',
      nameEn: 'Quickly Price Quotation Program',
      description:
        'Automatically collects relevant costs from the ERP system based on the Bill of Materials (BOM), calculates costs according to formulas, and generates the company standard cost analysis report.',
      period: {
        start: '2024-12',
        end: '2025-03',
      },
      technologies: ['.Net 8', 'Nuxt 3', 'SQL Server', 'Oracle EBS', 'Active Directory', 'NPOI'],
      features: [
        {
          label: 'BOM Upload',
          description: 'Users can upload BOM lists (xlsx format), and the system automatically parses and reads material information.'
        },
        {
          label: 'Cross-System Integration',
          description: 'Automatically collects relevant cost data from the Oracle EBS system based on fields in the BOM.'
        },
        {
          label: 'Cost Consolidation',
          description: 'Applies standard factory reports to consolidate costs for each material, while also providing a summary of major item amounts.'
        }
      ],
      detailed: true,
      tagline: 'Second-generation quotation system: real-time pricing for legacy parts, launched within 3 months.',
      background:
        'Legacy-part quotes relied on manual Oracle EBS lookups and took 1–2+ months; batch pricing and standardized estimation cut that to as fast as one week.',
      highlights: [
        {
          label: 'Oracle EBS cross-module real-time pricing engine',
          description: 'Real-time contract prices, exchange rates, tariffs and frozen costs, with automatic supplier selection.'
        },
        {
          label: 'Import traceability and full-table audit design',
          description: 'Import overwrite protection, price snapshots and 7 audit logs — every change traceable.'
        },
        {
          label: 'Dynamic forms and report automation',
          description: 'One wide table plus 14 dynamic form components carrying 23 quote sources.'
        },
      ],
      deepDive: [
        {
          label: 'Scale',
          text: 'Planned with the business unit and launched within 3 months: 96 core hand-written files, 27 APIs, 26 tables.'
        },
        {
          label: 'Oracle EBS cross-module real-time pricing engine',
          text: 'Fetches purchase contract prices, same-day exchange rates, tariff/fee flex fields, routing hours and frozen costs in real time; when a part has multiple supplier prices, it selects one automatically via Sourcing Rule default-supplier rules and integrates the external bargaining-card supplier master.'
        },
        {
          label: 'Import traceability and full-table audit design',
          text: 'EBS import overwrite protection, snapshots of original fetched prices, and Reflection-based comparison of key pricing fields to auto-flag “manually edited after import”; 7 full-table audit logs for core business and master data (3,140 records).'
        },
        {
          label: 'Dynamic forms and report automation',
          text: 'Replacing the first generation’s split-table design, a “single wide table + 14 database-driven dynamic Vue form components” now carries 23 quote sources, and NPOI exports standard cost analysis sheets with cross-sheet dynamic formulas.'
        },
      ],
    },
    {
      name: 'Steel Coil Management System',
      nameEn: 'Steel Coil Management System',
      description: 'Integrated with China Steel Corporation (CSC) business processes to handle the complete steel trading workflow.',
      period: {
        start: '2022-08',
        end: '2023-10',
      },
      technologies: ['.Net 6', 'Nuxt 2', 'Hangfire', 'Oracle EBS'],
      features: [
        {
          label: 'Cross-System Data Integration',
          description: 'Retrieves contracts, invoices, shipping documents, etc., from the CSC API to ensure preservation and real-time updates of relevant information.',
        },
        {
          label: 'Automated Updates',
          description: 'Automatically updates steel coil data via scheduled tasks, reducing manual work and improving data accuracy.',
        },
        {
          label: 'Consolidated Reports',
          description: 'The system can instantly grab relevant data for the current month based on part numbers and consolidate it into a progression chart for easy viewing by purchasing personnel.',
        }
      ],
      featured: true,
      tagline: 'Enterprise steel coil procurement management, covering hundred-million-scale purchasing, invoice allowances, bank negotiation and letter-of-credit limits.',
      background:
        'Automation replaces manual checking, reconciliation and data entry, removing risk from high-value purchase documents; maintained long-term since launch.',
      metrics: [
        { value: '2,000+', label: 'High-value B2B core documents' },
        { value: '46,000+', label: 'Automated sync runs (99%+ success)' },
        { value: '99%+', label: 'Negotiation documents auto-issued by the system' },
        { value: '4+ yrs', label: 'In stable operation' },
      ],
      highlights: [
        {
          label: 'Background scheduling and supplier integration',
          description: 'Hangfire jobs call the supplier’s 5 APIs, auto-parsing 80+ fields and 70+ mapping rules.'
        },
        {
          label: 'Oracle EBS ERP integration',
          description: 'Contract prices and purchase orders update automatically in Oracle EBS.'
        },
        {
          label: 'Negotiation automation',
          description: '99%+ of negotiation documents auto-issued; 600+ purchase lines approved without error.'
        },
      ],
      deepDive: [
        {
          label: 'Background scheduling and supplier integration',
          text: 'Built Hangfire background jobs calling the upstream steel supplier’s 5 Web Service APIs, auto-parsing 80+ fields and 70+ specification mapping rules, greatly reducing manual checking and reconciliation.'
        },
        {
          label: 'Oracle EBS ERP integration',
          text: 'Automatically updates contract prices (BPA) and issues purchase orders (PO Release) via Interface Tables and Stored Procedures.'
        },
        {
          label: 'Negotiation automation',
          text: 'After launch, 99%+ of negotiation documents are auto-issued by the system, with 180+ batch issuances and 600+ purchase lines completed, all approved without error. Invoice and letter-of-credit sync success rate reached 100%.'
        },
      ],
      deepDiveMetrics: [
        '15,000+ monthly purchase forecast lines',
        '2,400+ part masters with multi-site processing plant tracking',
        '99.75% automated',
      ],
    },
    {
      name: 'Tempo Production Auto Schedule System',
      nameEn: 'Tempo Production Auto Schedule System',
      description:
        'Manages and controls production schedules by production line based on monthly forecasts, avoiding overstock or material shortages, improving manufacturing efficiency, and achieving production schedule control.',
      period: {
        start: '2021-09',
        end: '2022-07',
      },
      technologies: ['.Net 5', 'Nuxt 2'],
      features: [
        {
          label: 'Calendar Management',
          description: 'Different production lines can have individual calendars configured for flexible production planning.'
        },
        {
          label: 'Multiple Scheduling Strategies',
          description: 'Supports various scheduling strategies such as urgent, continuous, interval, and fixed frequency to meet different production needs.'
        },
        {
          label: 'Report Output',
          description: 'Provides various reports such as monthly schedules and achievement rates for management and decision-making.'
        },
        {
          label: 'System Integration',
          description: 'Performs real-time production monitoring with the Oracle EBS system to ensure data consistency and accuracy.'
        }
      ],
    },
    {
      name: 'Frontend/Backend Development Template',
      nameEn: 'Frontend/Backend Development Template',
      description:
        'Established internal frontend and backend development templates to shorten project development time and improve development efficiency.',
      period: {
        start: '2024-03',
        end: 'Ongoing',
      },
      technologies: ['.Net 8', 'Nuxt 3'],
      features: [
        {
          label: 'Entity Log Recording',
          description: 'Records all data changes, including additions, modifications, and deletions, based on the operator, facilitating tracking and backtracking.'
        },
        {
          label: 'Internal AD Integration',
          description: 'Achieves single sign-on (SSO) for passwords, eliminating the need to remember multiple sets of credentials.'
        },
        {
          label: 'CRUD Shared Interface',
          description: 'Unifies creation, reading, updating, and deletion operations for data tables, improving development efficiency and ensuring consistency.'
        },
        {
          label: 'Unified Frontend Layout',
          description: 'Establishes a unified frontend page layout, including tab navigation and other functions, to enhance user experience.'
        }
      ],
    },
  ],
  education: [
    {
      school: 'Minghsin University of Science and Technology',
      logo: mustLogo,
      degree: 'Master of Information Management',
      period: {
        start: '2015-09',
        end: '2017-06',
      },
      thesis: {
        title: 'Five-round Adaptive Diagnosis on Hypercubes',
        link: 'https://hdl.handle.net/11296/st8q2q',
      },
    },
  ],
  ai: {
    capabilities: [
      {
        title: 'AI-Assisted Development',
        icon: 'lucide:bot',
        items: [
          'Familiar with GitHub Copilot CLI, applying it to requirement breakdown, coding, and technical documentation.',
          'Adopts a Spec-driven approach, clarifying specifications and requirement boundaries before implementation to enhance delivery consistency.',
          'Integrates AI into engineering workflows to shorten iteration cycles from requirement understanding to implementation delivery.',
        ],
      },
      {
        title: 'Prompt Engineering',
        icon: 'lucide:sparkles',
        items: [
          'Design prompt structures according to task types.',
          'Create prompts with clear "output formats" and "boundary conditions".',
          'Leverage AI to refine and enhance prompts, transforming natural language prompts into more precise versions.',
        ],
      },
    ],
    conventionalCommitsDemo: [
      {
        date: '2025-05-01',
        title: 'feat(auth): add JWT-based user login',
        description: 'Implemented JWT authentication flow with access token issuance and refresh token rotation to ensure login security.',
      },
      {
        date: '2025-04-28',
        title: 'fix(api): correct index out-of-bounds in pagination',
        description: 'Pagination logic did not handle empty arrays, causing an IndexOutOfRange exception when the record count was zero.',
      },
      {
        date: '2025-04-20',
        title: 'refactor(store): rewrite Pinia store to Composition API',
        description: 'Rewrote Options API stores to setup stores, improving type inference and aligning coding style with components.',
      },
    ],
    specDrivenSteps: [
      {
        key: 'constitution',
        label: 'constitution',
        description: 'Define the fundamental rules and boundaries for AI collaboration across the entire development process.',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/constitution.md',
        image: _01,
        highlights: [
          'Project Identity & Architecture',
          'Dependency Management',
          'Frontend Engineering & Component Strategy',
          'Data, State & Type Safety',
          'QA & Documentation',
        ],
      },
      {
        key: 'specify',
        label: 'specify',
        description: 'Write structured specifications so both AI and humans clearly understand scope, goals, and acceptance criteria.',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/specify.md',
        image: _02,
        highlights: [
          'Header Component Requirements',
          'Footer Component Requirements',
          'Sidebar Component Requirements',
          'Breadcrumb Component Requirements',
          'Nuxt UI Component Lookup Requirement',
          'Version Alignment Requirement',
          'TypeScript Alignment Principle',
          'Navigation Menu Generation',
          'NavigationItem Submenu Support',
          'Theme Switching',
          'Copyright Year and Plugin Injection',
          'Layout File Location Requirement',
          'app.vue Composition Requirement',
        ],
      },
      {
        key: 'clarify',
        label: 'clarify',
        description: 'Resolve ambiguities through structured Q&A to align understanding before moving forward.',
        image: _03,
      },
      {
        key: 'plan',
        label: 'plan',
        description: 'Generate a concrete implementation plan with ordered steps, technical decisions, and expected deliverables.',
        markdownUrl: 'https://github.com/OliverLiou/dashboard-sdd/blob/master/sdd-docs/plan.md',
        image: _04,
        highlights: [
          'Objective',
          'Template Reference',
          'Layout Structure',
          'Component Specs',
          'Technical Constraints',
        ],
      },
      {
        key: 'tasks',
        label: 'tasks',
        description: 'Break the plan into independent, trackable task units for incremental execution and verification.',
        image: _05,
      },
      {
        key: 'analyze',
        label: 'analyze',
        description: 'Analyze existing code structure and dependencies to ensure implementation aligns with the current architecture.',
        image: _06,
      },
      {
        key: 'implement',
        label: 'implement',
        description: 'Deliver the actual implementation with AI-assisted coding and human review. View the live result directly.',
        image: _07,
      },
    ],
    knowledgeTopics: [
      { name: 'Summarization', input: undefined, tools: undefined, outputLink: undefined },
      { name: 'Slide Planning', input: undefined, tools: undefined, outputLink: undefined },
      { name: 'Image & Content Generation', input: undefined, tools: undefined, outputLink: undefined },
    ],
  },
  // Personal creation: add the resume-based song here once it is ready; the section stays hidden while empty
  personalWorks: [],
}
