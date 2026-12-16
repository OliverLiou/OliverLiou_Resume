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
    title: 'Senior Full-Stack Software Engineer',
    role: 'Senior Full-Stack Engineer',
    headline: 'Full-stack engineer focused on mission-critical enterprise systems and cross-system integration',
    description: '9+ years developing and maintaining manufacturing enterprise systems with ASP.NET Core (C#), Vue / Nuxt, and SQL Server, specializing in Oracle EBS, PLM, and external supplier integrations. Experienced in turning complex Excel-driven operations into durable digital platforms while continuously modernizing system architecture and engineering workflows.',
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
      { value: '9+', label: 'Years in Enterprise Systems' },
      { value: '5', label: 'Core Production Systems' },
      { value: '5+ yrs', label: 'Continuous Operation Across Flagship Systems' },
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
            'Maintained, enhanced, and troubleshot legacy internal WinForm applications while building deep domain knowledge across manufacturing production control, procurement, and cost estimation workflows.',
            'Took on early-stage development of new internal systems and systematically trained in Web MVC and decoupled full-stack architectures, laying the foundation for enterprise-wide web modernization.',
          ],
          technologies: ['C#', 'WinForm', 'MySQL', 'SQL Server', 'Microsoft Office'],
        },
        {
          icon: 'mdi:roman-numeral-2',
          title: 'Engineer',
          period: {
            start: '2021',
            end: '2024',
          },
          descriptions: [
            'Based on provided SA specifications, independently owned 0-to-1 system design and full-stack implementation (excluding system analysis) of the Cross-Department Quotation System (49 users across 23 departments and 15 roles), unifying 11 cost categories with two-way PLM synchronization.',
            'Delivered full-stack implementation and long-term maintenance from SA specifications for the Takt Production Scheduling System (556K+ schedule records, 37–40 active lines/month) and the Steel Coil Procurement & Inventory Projection System (3-stage Oracle EBS write-back workflow).',
            'Migrated legacy WinForm applications to decoupled web architectures, modularized shared capabilities, and established backend audit logging to strengthen maintainability and traceability.',
          ],
          technologies: ['.NET 5 / 6', 'EF Core', 'Dapper', 'Hangfire', 'Nuxt 2', 'SQL Server', 'Oracle EBS', 'NPOI'],
        },
        {
          icon: 'mdi:roman-numeral-3',
          title: 'Senior Engineer',
          period: {
            start: '2025',
            end: 'Present',
          },
          descriptions: [
            'Led the migration of new enterprise systems to .NET 8 and Nuxt 3 (Vue 3 / Pinia), independently owning 0-to-1 system design and implementation (from SA specifications, excluding system analysis) of the Quickly Price Quotation Program and full-stack delivery of the Mold & Fixture Acceptance Platform.',
            'Refactored the Steel Coil system to an automated 4-hour rolling inventory projection architecture, and implemented Microsoft Entra SSO to unify enterprise single sign-on and authentication.',
            'Integrated AI-assisted development and Spec-Driven workflows into daily requirement breakdown, implementation, and debugging to improve delivery consistency and maintenance efficiency.',
          ],
          technologies: ['.NET 8', 'EF Core 8', 'Nuxt 3', 'Vue 3', 'TypeScript', 'SQL Server', 'Oracle EBS', 'Microsoft Entra SSO', 'Azure DevOps'],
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
      name: 'Cross-Department Quotation System',
      nameEn: 'Cross-Department Quotation System',
      description:
        'Cross-department cost quotation platform for new automotive component projects, uniting parallel workflows and two-way PLM sync.',
      period: {
        start: '2021-01',
        end: 'Present',
      },
      technologies: ['.NET 5', 'EF Core', 'Dapper', 'Nuxt 2', 'SQL Server', 'Oracle (PLM / EBS)', 'Active Directory', 'NPOI'],
      features: [],
      featured: true,
      tagline: 'Cross-department cost quotation platform for new automotive component projects, uniting parallel workflows and two-way PLM sync.',
      background:
        'Replaced spreadsheet handoffs across a dozen-plus units to eliminate version conflicts and opaque progress. Independently owned 0-to-1 system design and full-stack implementation from SA specifications (excluding system analysis).',
      metrics: [
        { value: '~5 yrs', label: 'Stable production operation' },
        { value: '49 / 23 Depts', label: '15 functional roles collaborating' },
        { value: '265', label: 'Project initiations (761 assemblies)' },
        { value: '4,712', label: 'Completed quoting tasks (84.9%)' },
      ],
      highlights: [
        {
          label: 'Cross-department RBAC & parallel routing',
          description: 'Combines 15-role RBAC with dual-domain AD to automatically dispatch a single BOM across units for 11 cost categories.',
        },
        {
          label: 'Manufacturing pricing & revision safeguards',
          description: 'Implements 3-sheet BOM cross-validation, multi-stage stamping rates, and revision quote inheritance to prevent rework.',
        },
        {
          label: 'Two-way PLM sync & dynamic cost sheets',
          description: 'Auto-closes and writes back to PLM once quoting completes, exporting formula-driven standard cost sheets via NPOI.',
        },
      ],
      deepDive: [
        {
          label: 'BOM validation & manufacturing pricing',
          text: 'Validates consistency across BOM, gauge, and fixture/equipment sheets via NPOI; supports metal density/yield and multi-step stamping rates, outsourced process rules, and OEM testing/packaging benchmarks.',
        },
        {
          label: 'Dual-mode BOM revision quote inheritance',
          text: 'Supports transaction-controlled deep-copying when BOM structure is unchanged, or part-number matching on revised uploads to carry forward completed quotes and recalculate totals without cross-team rework.',
        },
        {
          label: 'PLM & Oracle EBS integration',
          text: 'Syncs PLM schedules with real-time completion write-back and calls EBS stored procedures via TransactionScope to import partial legacy and assembly costs—later inspiring a second-generation quick quotation platform.',
        },
      ],
      deepDiveMetrics: [
        '41,449 BOM part lines',
        '139 projects awarded contracts (52.5%)',
      ],
      followUp: {
        text: 'Legacy parts still required 1–2+ months of manual EBS lookups, prompting a second-generation system.',
        linkText: 'View Quickly Price Quotation Program',
        linkTo: '#project-quick-quote',
      },
    },
    {
      name: 'Takt Production Scheduling System',
      nameEn: 'Takt Production Scheduling System',
      description:
        'Core monthly takt scheduling platform integrating multi-constraint planning, ERP actuals feedback, and shop-floor labeling.',
      period: {
        start: '2021-03',
        end: 'Present',
      },
      technologies: ['.NET 5', 'EF Core', 'Dapper.Oracle', 'Hangfire', 'Nuxt 2', 'VXE-Table', 'SQL Server', 'Oracle EBS', 'BarTender COM'],
      features: [],
      featured: true,
      tagline: 'Core monthly takt scheduling platform integrating multi-constraint planning, ERP actuals feedback, and shop-floor labeling.',
      background:
        'Solved error-prone manual spreadsheet scheduling across thousands of parts disconnected from shop-floor output. Delivered full-stack implementation and long-term maintenance from SA specifications.',
      metrics: [
        { value: '5+ yrs', label: 'Continuous monthly scheduling' },
        { value: '42 / 6 Roles', label: 'Production control & shop floor' },
        { value: '37–40 lines', label: 'Active lines publishing monthly' },
        { value: '556K+', label: 'Cumulative plans & ERP actuals' },
      ],
      highlights: [
        {
          label: 'Multi-constraint takt scheduling engine',
          description: 'Parameterizes production strategies, shift calendars, grouped sets, and container-surplus rollovers to calculate timelines and load.',
        },
        {
          label: 'Near-real-time ERP actuals sync',
          description: 'Hangfire syncs Oracle EBS completions, shipments, and stock every 30 minutes to recalculate forward inventory projections.',
        },
        {
          label: 'Schedule state machine & label automation',
          description: 'Enforces a 5-stage lifecycle with full change snapshots and streams shop-floor label PDFs via BarTender COM.',
        },
      ],
      deepDive: [
        {
          label: 'Scheduling & workload calculation',
          text: 'Parameterizes urgent, continuous, and fixed-frequency strategies alongside overtime and half-day calendars; rounds daily output by container size with surplus rollover, avoids rest breaks, and simulates headcount changes in real time.',
        },
        {
          label: 'Line-level isolation & change auditing',
          text: 'Enforces line-level data isolation for planners, handles post-publication rush-order recalculations and single-day overrides, and retains full snapshot logs and shortfall reason tracking.',
        },
        {
          label: 'ERP feedback loop & BarTender integration',
          text: 'Calls Oracle EBS stored procedures to sync calendars, part masters, and actuals; reads ERP label views and drives BarTender via Windows COM to stream ready-to-print shop-floor PDF labels.',
        },
      ],
      deepDiveMetrics: [
        '453K+ schedule audit snapshots',
        '6,895 part masters / 275 physical lines',
      ],
    },
    {
      name: 'Quickly Price Quotation Program',
      anchor: 'project-quick-quote',
      nameEn: 'Quickly Price Quotation Program',
      description:
        'Second-generation BOM cost estimation platform built on .NET 8 + Nuxt 3 to eliminate manual legacy-part pricing bottlenecks.',
      period: {
        start: '2024-09',
        end: 'Present',
      },
      technologies: ['.NET 8', 'EF Core 8', 'Nuxt 3', 'Vue 3', 'Pinia', 'SQL Server', 'Oracle EBS', 'Active Directory', 'NPOI'],
      features: [],
      detailed: true,
      tagline: 'Second-generation BOM cost estimation platform built on .NET 8 + Nuxt 3 to eliminate manual legacy-part pricing bottlenecks.',
      background:
        'Targeted 1–2+ month manual Oracle EBS lookups for legacy parts. Owned 0-to-1 system design and full-stack implementation from SA specifications (excluding system analysis), cutting turnaround to as fast as 1 week; currently piloting on the seating line.',
      highlights: [
        {
          label: 'EBS cross-module batch pricing engine',
          description: 'Fetches contract prices, FX rates, tariffs, and frozen costs in real time, selecting default suppliers via Sourcing Rules.',
        },
        {
          label: 'Dynamic forms & leaner architecture',
          description: 'Unifies 23 quote sources through a single wide table and 14 DB-driven Vue components—~60% leaner than Gen 1.',
        },
        {
          label: 'Overwrite protection & edit traceability',
          description: 'Saves original EBS snapshots without overwriting existing quotes, auto-flags manual edits via Reflection, and logs all changes.',
        },
      ],
      deepDive: [
        {
          label: 'Rapid delivery & architecture refactoring',
          text: 'Launched core workflows on .NET 8 and Nuxt 3 within 3 months with ongoing quarterly iterations; replaced Gen-1 split tables with a unified wide table and dynamic forms, exporting formula-driven cost sheets via NPOI.',
        },
        {
          label: 'Multi-database pricing & pilot validation',
          text: 'Connects SQL Server, an external supplier bargaining master, and Oracle EBS (contracts, routings, frozen costs) with 7 full-table audit logs; validated across 10 seating assemblies and 1,128 BOM items in pilot.',
        },
      ],
      deepDiveMetrics: [
        '2+ yrs development & pilot iteration',
        'Legacy quoting cut to as fast as 1 week',
        '~60% leaner core codebase',
      ],
    },
    {
      name: 'Steel Coil Procurement & Inventory Projection System (CMS)',
      nameEn: 'Steel Coil Procurement & Inventory Projection System (CMS)',
      description:
        'Bulk steel coil procurement and rolling projection platform connecting upstream supplier APIs with Oracle EBS purchase releases.',
      period: {
        start: '2022-08',
        end: 'Present',
      },
      technologies: ['.NET 6', 'EF Core 6', 'Dapper.Oracle', 'Hangfire', 'Nuxt 2', 'SQL Server', 'Oracle EBS', 'NPOI'],
      features: [],
      detailed: true,
      tagline: 'Bulk steel coil procurement and rolling projection platform connecting upstream supplier APIs with Oracle EBS purchase releases.',
      background:
        'Implemented and maintained long-term from SA specifications to automate upstream supplier downloads and ERP entry. Operated by a focused procurement team for ~5 years continuously, refactored in 2025 for 4-hour automated projections.',
      highlights: [
        {
          label: 'Config-driven upstream API parser & sync',
          description: 'Externalizes plain-text field indices and spec mappings into the database; Hangfire syncs 4 active APIs at a 99.15% success rate.',
        },
        {
          label: 'Three-stage Oracle EBS write-back workflow',
          description: 'Safeguards transitions from interface staging and BPA price updates to PO Releases, approving 184 batches at 100%.',
        },
        {
          label: '4-hour projections & dual-sheet Excel',
          description: 'Syncs ERP receipts and usage to project inventory and MOQ orders, exporting both static values and live formulas.',
        },
      ],
      deepDive: [
        {
          label: 'Config-driven plain-text integration',
          text: 'Maps non-standard delimited upstream supplier payloads dynamically via database configuration and Reflection, covering contract orders, composite-key invoices (with ROC dates and credit notes), LCs, and bank negotiations.',
        },
        {
          label: 'ERP write-back & rolling projections',
          text: 'Validates part numbers, unit prices, and blanket PO status before write-back (92.8% of negotiations linked); refactored in 2025 to recalculate rolling projections every 4 hours with linked-part aggregation.',
        },
      ],
      deepDiveMetrics: [
        '~5 yrs of uninterrupted projections',
        '46K+ sync runs (99.15% success)',
        '184 EBS batches 100% approved',
      ],
    },
    {
      name: 'Mold & Fixture Acceptance Platform',
      nameEn: 'Mold & Fixture Acceptance Platform',
      description:
        'Internal-external mold, fixture, and gauge acceptance platform implemented on .NET 8 and Nuxt 3 from SA specifications.',
      period: {
        start: '2025-04',
        end: 'Present',
      },
      technologies: ['.NET 8', 'EF Core 8', 'Nuxt 3', 'Vue 3', 'Pinia', 'SQL Server', 'Active Directory', 'NPOI', 'jsPDF'],
      tagline: 'Internal-external mold, fixture, and gauge acceptance platform implemented on .NET 8 and Nuxt 3 from SA specifications.',
      features: [
        {
          label: 'Internal-external workflow & in-memory photo ZIP streaming',
          description: 'Combines internal AD and external supplier accounts with customer-driven dynamic forms, embedding mold photos via NPOI into in-memory ZIP streams; completed a 2-project pilot for one OEM (337 parts, 309 MB photo archives).',
        },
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
