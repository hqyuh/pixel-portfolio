// ===== EDIT YOUR CONTENT HERE =====
// Taken from the CV.

import type { Profile, Project, Stamp } from './types'

export const me: Profile = {
  name: 'Ho Quang Huy',
  intro:
    'Hi, I’m Quang Huy, a fullstack developer in Da Nang. I build front ends with React and Next.js, and back ends with Node.js and NestJS.',
  email: 'hoquanghuy0123@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/hqyuh' },
    { label: 'GitHub', href: 'https://github.com/hqyuh' },
  ],
}

export const projects: Project[] = [
  {
    name: 'Fujifilm Capture/Automation (FICA)',
    code: 'FICA',
    keywords: [
      'AWS Lambda',
      'Astah UML',
      'AWS S3',
      'AWS DocumentDB',
      'AWS ElastiCache',
      'Amazon S3',
      'Grype',
      'OWASP ZAP',
      'Node.js 22',
      'Node.js 26',
    ],
    metric: { value: '80%', label: 'fewer redundant HTTP requests' },
    period: 'Dec 2025 – Present',
    description:
      'Developed and maintained FUJIFILM IWpro, a cloud-based document and workflow management platform for capturing, processing, managing, and distributing business documents, with support for workflow automation, collaboration, and secure printing.',
    role: 'Backend Developer',
    fe: 'HTML, CSS, jQuery, Ajax, JavaScript, Playwright',
    be: 'NodeJS, AWS Lambda, AWS S3, AWS DocumentDB, AWS ElastiCache, AWS CloudWatch, Jest, Mocha, Chai',
    responsibilities: [
      'Developed and maintained serverless back-end services using AWS Lambda to support scalable and event-driven application workflows.',
      'Successfully upgraded 70+ AWS Lambda functions from Node.js 22 to Node.js 26.',
      'Created system design documentation, including Sequence, Class, and Component Diagrams, using Astah UML to communicate and validate architectural decisions with the development team.',
      'Implemented Microsoft Teams notifications for workflow events to improve visibility of application and business-process updates.',
      'Managed document metadata and application configuration data using AWS S3.',
      'Improved reliability of AWS S3 document streaming and AWS DocumentDB operations by implementing retry mechanisms to handle transient failures and replication lag.',
      'Mitigated third-party API rate limiting by implementing data caching with AWS ElastiCache and optimizing Amazon S3 file existence checks, reducing redundant HTTP requests by 80%.',
      'Conducted OSS vulnerability scanning using Grype and resolved identified vulnerabilities. Performed web security testing with OWASP ZAP and addressed Content Security Policy (CSP) issues.',
      'Participated in code reviews to maintain code quality and consistency across the project. Optimized application performance and improved stability to deliver a smooth user experience.',
    ],
    process: 'Scrum/Agile',
  },
  {
    name: 'Operator Integrate System (OpsI)',
    code: 'OpsI',
    keywords: ['ReactJS', 'Redux-Thunk', 'Material UI', 'Go', 'Gin-Gonic', 'GORM', 'Scrum/Agile'],
    period: 'Jan 2025 – Nov 2025',
    description:
      'Developed and maintained a web-based IT Service Management (ITSM) system on the ServiceNow platform to manage and streamline IT service operations. The system supports service requests, incident management, task management, and workflow automation, enabling teams to track and resolve IT-related issues and requests efficiently.',
    role: 'Fullstack Developer',
    fe: 'JavaScript, ReactJS, Redux, Redux Thunk, Material UI, Axios, React Hook Form, Yup',
    be: 'Go, GORM, Gin-Gonic',
    responsibilities: [
      'Developed and maintained frontend features using ReactJS, Redux-Thunk, and Material UI, ensuring consistent functionality and user experience across the application.',
      'Developed and maintained back-end services using Go, Gin-Gonic, and GORM to support IT service management workflows.',
      'Investigated application issues, identified root causes, and implemented solutions to improve system performance and stability.',
      'Collaborated with the development team to analyze requirements, troubleshoot technical issues, and deliver solutions following Scrum/Agile practices.',
    ],
    process: 'Scrum/Agile',
  },
  {
    name: 'Emissions Trading System (ETS)',
    code: 'ETS',
    keywords: ['NextJS', 'ReactJS', 'ExpressJS', 'TypeORM', 'PostgreSQL'],
    period: 'Jun 2024 – Oct 2024',
    description:
      'Developed an Emissions Trading System (ETS) to track carbon emissions and calculate carbon footprints across the product lifecycle, enabling organizations to monitor emissions data and manage emissions-related information for reporting.',
    role: 'Sub Leader, Fullstack Developer',
    fe: 'TypeScript, ReactJS, NextJS, TailwindCSS, Zustand, React Hook Form, Zod, ShadcnUI, Axios, Recharts',
    be: 'ExpressJS, TypeORM, CSV-parser, PostgreSQL, Docker, Jest',
    responsibilities: [
      'Established the initial project architecture and source code structure using NextJS to provide a scalable foundation for development.',
      'Analyzed business requirements and proposed technical solutions and implementation approaches for the development team.',
      'Developed fullstack features using NextJS, ReactJS, ExpressJS, TypeORM, and PostgreSQL based on business requirements.',
      'Assigned tasks to team members and reviewed front-end and back-end implementations to ensure code quality, consistency, and timely delivery.',
      'Presented sprint progress and deliverables to stakeholders, and collaborated with the team to resolve technical issues and clarify requirements.',
      'Managed feature releases and delivered completed functionality to the customer within sprint timelines.',
    ],
    process: 'Scrum/Agile',
  },
  {
    name: 'Environmental Social Governance System (ESG)',
    code: 'ESG',
    keywords: [
      'NextJS',
      'ReactJS',
      'ExpressJS',
      'TypeORM',
      'PostgreSQL',
      'SQL functions',
      'stored procedures',
      'Jest',
      'Playwright',
    ],
    period: 'Oct 2023 – Apr 2024',
    description:
      'Developed a web application to manage and track the company’s environmental, social, and governance (ESG) data. The system helps assess the environmental impact of abandoned buildings and farms.',
    role: 'Fullstack Developer',
    fe: 'TypeScript, ReactJS, NextJS, Redux Toolkit, React Hook Form, Yup, Material UI, Axios, React-chartjs2, React-Leaflet, React-Calendartimeline, Playwright',
    be: 'ExpressJS, TypeORM, PostgreSQL, Docker, Jest, Nginx',
    responsibilities: [
      'Established the initial project architecture and source code structure using NextJS to provide a scalable foundation for development.',
      'Developed fullstack features using ReactJS, NextJS, ExpressJS, TypeORM, and PostgreSQL based on business requirements.',
      'Estimated development tasks, planned implementation efforts, and tracked progress to ensure timely delivery.',
      'Improved server performance by recommending software upgrades and optimizing database operations using SQL functions and stored procedures.',
      'Implemented back-end unit tests using Jest and end-to-end UI automation tests using Playwright to improve application reliability and test coverage.',
    ],
    process: 'Scrum/Agile',
  },
  {
    name: 'E-commerce System',
    code: 'SHOP',
    keywords: ['ReactJS', 'Figma'],
    period: 'Apr 2023 – Sep 2023',
    description:
      'Developed and maintained a web-based e-commerce platform for online product sales and management, including an administrative interface for managing products and improving the user interface based on client requirements.',
    role: 'Fullstack Developer',
    fe: 'JavaScript, ReactJS, Redux Toolkit, Material UI, Axios, React Hook Form, Yup, Progressive Web Apps (PWA)',
    be: 'Java, Spring Boot, Spring Security, Spring Data JPA, Hibernate, MySQL, Lombok, Maven',
    responsibilities: [
      'Established the initial source code structure for the product management platform using ReactJS.',
      'Implemented UI improvements based on client-provided designs in Figma, ensuring consistency between the design and application.',
      'Clarified business requirements and broke them down into manageable tasks for estimation and implementation planning.',
      'Evaluated and recommended development tools and libraries based on project requirements.',
      'Collaborated with team members to troubleshoot and debug code.',
    ],
    process: 'Waterfall',
  },
]

export const stamps: Stamp[] = [
  { big: '4+', text: 'years in web development', tone: 'berry' },
  { big: '5', text: 'projects, from e-commerce to carbon emissions', tone: 'orange' },
  { big: '80%', text: 'fewer redundant HTTP requests on FICA', tone: 'sea' },
  { big: '{ }', text: 'Sub Leader: estimates, code reviews, team coordination', tone: 'brick' },
]

export const tools = [
  'React',
  'Next.js',
  'TypeScript',
  'Redux Toolkit',
  'Zustand',
  'TanStack Query',
  'Material UI',
  'shadcn/ui',
  'Node.js',
  'Express',
  'NestJS',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Redis',
  'AWS',
  'Docker',
  'Jest',
  'Playwright',
  'Astah UML',
]
