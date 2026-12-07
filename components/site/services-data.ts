import type { LucideIcon } from 'lucide-react'
import { Bot, Cloud, Code2, Database, Layers3, Waypoints } from 'lucide-react'

export type Service = {
  slug: string
  title: string
  headline?: string
  short: string
  overview: string
  icon: LucideIcon
  capabilities: string[]
  engagements: string[]
  outcomes: string[]
  approach: string
}

export const services: Service[] = [
  {
    slug: 'it-consulting-digital-transformation',
    title: 'IT Consulting & Digital Transformation',
    short: 'Align technology, operating models, and priorities around the outcomes that matter.',
    overview: 'Make complex change more actionable. Novaris helps organizations assess their technology landscape, define a practical direction, and move modernization initiatives forward with delivery in view.',
    icon: Waypoints,
    capabilities: ['Technology strategy and roadmaps', 'Enterprise architecture advisory', 'Process improvement and operating model design', 'Modernization planning and program support'],
    engagements: ['Current-state and readiness assessments', 'Transformation planning and prioritization', 'Architecture and portfolio reviews', 'Program delivery and stakeholder coordination'],
    outcomes: ['A clearer view of technology priorities and dependencies', 'Actionable plans connected to business objectives', 'Better alignment across teams, systems, and delivery'],
    approach: 'We start with the organization’s goals and current environment, then shape a focused plan with clear decision points. Delivery support stays grounded in existing constraints, stakeholder needs, and measurable objectives.',
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    short: 'Build and modernize business applications, APIs, and integrated platforms.',
    overview: 'Create software that fits the way your organization works. Novaris supports application development and modernization from early discovery through implementation and ongoing improvement.',
    icon: Code2,
    capabilities: ['Business application design and development', 'API and platform integration', 'Application modernization', 'Quality engineering and delivery support'],
    engagements: ['Product and technical discovery', 'Application architecture and implementation', 'Integration planning', 'Enhancement and modernization initiatives'],
    outcomes: ['Applications designed around real workflows', 'More connected systems and experiences', 'A maintainable path for continued improvement'],
    approach: 'We work collaboratively with business and technology stakeholders to clarify needs, validate priorities, and deliver in manageable increments. The solution is shaped around fit, usability, and the environment it must support.',
  },
  {
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    short: 'Plan, migrate, and optimize cloud-based applications and data platforms.',
    overview: 'Move cloud initiatives from aspiration to an actionable path. Novaris helps teams evaluate options, plan migrations, and improve cloud environments in support of security, reliability, and business needs.',
    icon: Cloud,
    capabilities: ['Cloud readiness and migration planning', 'Cloud application and platform architecture', 'Workload modernization', 'Cloud operations and optimization advisory'],
    engagements: ['Environment and workload assessments', 'Migration roadmaps and sequencing', 'Architecture and implementation support', 'Operational improvement planning'],
    outcomes: ['A migration plan based on workload realities', 'Clearer architecture and operating decisions', 'A practical foundation for cloud optimization'],
    approach: 'We assess workloads, dependencies, and organizational requirements before recommending a path. Planning and delivery are sequenced to reduce unnecessary complexity and support continuity.',
  },
  {
    slug: 'data-engineering-analytics',
    title: 'Data Engineering & Analytics',
    headline: 'Transform Fragmented Data into Trusted Intelligence.',
    short: 'Turn fragmented information into reliable pipelines, reporting, and insights.',
    overview: 'Build a more dependable foundation for decision-making. Novaris helps organizations connect data sources, establish useful pipelines, and develop analytics that serve operational and strategic questions.',
    icon: Database,
    capabilities: ['Enterprise data warehouses and lakehouse architecture', 'ETL and ELT pipeline development', 'Data integration and dimensional modeling', 'Master data management and governance', 'Data quality, reconciliation and lineage', 'Business intelligence, executive dashboards and self-service analytics', 'BI modernization'],
    engagements: ['Data landscape assessments', 'Pipeline design and development', 'Analytics and reporting initiatives', 'Data governance and quality planning'],
    outcomes: ['More consistent and usable data flows', 'Reporting shaped around business questions', 'A foundation for better-informed decisions'],
    approach: 'We begin with the decisions teams need to make and the data they can responsibly use. From there, we shape architecture, engineering, and reporting work that fits existing systems and governance.',
  },
  {
    slug: 'ai-intelligent-automation',
    title: 'AI & Intelligent Automation',
    headline: 'Practical AI for Real Business Challenges.',
    short: 'Apply practical AI and automation to high-value business processes.',
    overview: 'Explore AI and automation with purpose. Novaris helps teams identify suitable opportunities, assess operational fit, and develop responsible solutions that support people and processes.',
    icon: Bot,
    capabilities: ['Enterprise AI assistants and retrieval-augmented generation', 'Intelligent knowledge search and conversational analytics', 'Intelligent document processing', 'AI-assisted content migration', 'Workflow automation', 'AI readiness assessments', 'Governance, response evaluation and human oversight'],
    engagements: ['Use-case discovery and prioritization', 'Process and automation assessments', 'Proof-of-concept planning', 'Implementation and adoption support'],
    outcomes: ['Clearer prioritization of potential use cases', 'Automation aligned to actual workflows', 'Practical attention to oversight and adoption'],
    approach: 'We focus on the process first: its users, constraints, risks, and intended outcomes. Solutions are evaluated for fit and accountability before teams move toward implementation.',
  },
  {
    slug: 'sap-enterprise-applications',
    title: 'SAP & Enterprise Applications',
    headline: 'Modernize Enterprise Applications. Simplify Business Operations.',
    short: 'Support enterprise application modernization, integration, and reporting.',
    overview: 'Help enterprise systems work harder for the organization. Novaris supports application transformation, integration, and reporting initiatives that connect business needs to delivery.',
    icon: Layers3,
    capabilities: ['SAP ECC and SAP S/4HANA', 'SAP BW and BusinessObjects', 'SAP Data Services', 'SAP financial management', 'Enterprise reporting and master data governance', 'Data migration and business process transformation', 'Enterprise application integration'],
    engagements: ['Enterprise application assessments', 'Modernization and integration planning', 'Reporting and process improvement', 'Implementation and program support'],
    outcomes: ['Clearer application priorities and dependencies', 'Better alignment between process and platforms', 'A practical direction for ongoing modernization'],
    approach: 'We connect business process understanding with enterprise technology context. Our work supports informed planning and coordinated execution across application, data, and operational stakeholders.',
  },
]

services.push(
  { ...services[1], slug: 'digital-experience', title: 'Digital Experience & Application Modernization', headline: 'Modern Digital Platforms Built Around Your Users.', short: 'Modern websites, secure intranets, accessible experiences and integrated applications.', overview: 'Design and modernize digital services around the people who use them. Novaris supports public websites, employee intranets, content management, integrated applications and ongoing application support.', capabilities: ['Public-facing websites', 'Secure employee intranets and enterprise portals', 'Content management systems and content migration', 'Accessible responsive experiences', 'API development and system integration', 'Application modernization, testing and deployment', 'Application support and improvement'] },
  { ...services[2], slug: 'cloud-transformation', title: 'Cloud & Enterprise Transformation', headline: 'Build a Modern, Secure and Sustainable Technology Foundation.', overview: 'Assess cloud readiness and shape an architecture, migration or modernization path around organizational requirements, existing workloads and operating responsibilities.', capabilities: ['Cloud readiness assessments', 'Azure and AWS architecture options', 'Cloud migration and application modernization', 'Enterprise integration', 'Identity and access management', 'DevOps and deployment automation', 'Monitoring, recovery and operational planning', 'Technology roadmap development', 'Cloud cost optimization planning'] },
  { ...services[0], slug: 'it-professional-services', title: 'IT Professional Services', short: 'Specialized technology expertise for complex delivery needs.' }
)
