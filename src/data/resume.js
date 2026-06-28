export const profile = {
  name: 'Prabhakaran T',
  role: 'Full Stack Developer',
  location: 'Coimbatore, Tamil Nadu',
  email: 'prabhakarant1991@gmail.com',
  phone: '+91 99425 77726',
  whatsapp: 'https://wa.me/919942577726',
  linkedin: 'https://linkedin.com/in/prabhakaran-t',
  linkedinLabel: 'linkedin.com/in/prabhakaran-t',
  github: 'https://github.com/your-username',
  githubLabel: 'github.com/your-username',
  summary:
    "11+ years in IT, the last 5 focused on .NET and Angular. I build cloud-native systems that stay observable in production — microservices on ASP.NET Core, modular Angular front ends, GraphQL APIs, and the CI/CD and APM pipelines that keep them honest. Shipped across payment platforms, HRMS, and ERP systems.",
};

export const skillLayers = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['Angular 2 / 14 / 17 / 20', 'React JS', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['ASP.NET Core 8.0 / 10', 'C#', 'Node.js', 'Microservices', 'RESTful API', 'GraphQL', 'Dapper', 'Fluent Validation', 'Mediator / CQRS'],
  },
  {
    id: 'database',
    label: 'Database',
    items: ['SQL Server 2016 / 2019', 'MongoDB'],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    items: ['Azure App Services', 'Harness CI/CD', 'GitHub', 'Bitbucket', 'IIS', 'Postman', 'SoapUI'],
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    items: ['Dynatrace', 'Application Logging', 'Performance Tuning'],
  },
];

export const strengths = ['Fast Learner', 'Problem Solver', 'Team Collaboration', 'Works Under Pressure', 'End-to-End Delivery'];

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'Navarasam Institute of Arts and Science, Erode',
    year: '2018',
    detail: 'CGPA 8.78 / 10',
  },
];

export const certifications = [];

// status: 'active' -> currently running service, 'resolved' -> completed engagement
export const experience = [
  {
    id: 'knila',
    company: 'Knila IT Solution India Pvt Ltd',
    place: 'Coimbatore',
    title: 'Software Developer',
    start: 'Mar 2024',
    end: 'Present',
    status: 'active',
    projects: [
      {
        name: 'Payment Platform',
        description:
          'Web and mobile payment platform for merchant management, transaction processing, and invoice generation across portal and online form applications.',
        points: [
          'Architected a microservices backend on ASP.NET Core 10, separating Payment, Invoice, Merchant, Customer Vault, and Notification services',
          'Built the Angular 20 frontend with a modular, lazy-loaded architecture across Dashboard, Payments, Invoices, Real-Time Transactions, Customer Vault, and Merchant & Partner Management',
          'Integrated GraphQL for flexible querying and real-time transaction updates',
          'Implemented .NET Worker Services for scheduled payment processing, reconciliation jobs, and notification dispatch',
          'Set up Harness CI/CD pipelines for build, test, and deploy to Azure App Services across Dev, UAT, and Production',
          'Integrated Dynatrace for full-stack APM — logging, performance monitoring, distributed tracing, and alerting across all microservices',
          'Configured a self-service Developer Portal with API key management',
        ],
        stack: ['ASP.NET Core 10', 'C#', 'Angular 20', 'GraphQL', 'Microservices', 'Worker Service', 'Harness CI/CD', 'Dynatrace', 'Azure', 'SQL Server', 'Bitbucket'],
        projectUrl: '#',
      },
    ],
  },
  {
    id: 'madras-silks',
    company: 'The Madras Silks India Pvt Ltd',
    place: 'Chennai',
    title: 'Senior Developer',
    start: 'Jul 2021',
    end: 'Feb 2024',
    status: 'resolved',
    projects: [
      {
        name: 'HRMS Portal',
        description:
          'Integrated HR management system centralizing employee data and automating the full employee lifecycle.',
        points: [
          'Designed Recruitment, Onboarding, Payroll, Leave Management, Time & Attendance, HR Analytics, and Employee Self-Service modules',
          'Built dynamic UI components in Angular 11 with Angular Material; exposed RESTful APIs via ASP.NET MVC and Web API',
          'Integrated SMTP for automated email notifications and tuned SQL Server 2016 for reporting',
        ],
        stack: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'Angular 11', 'Angular Material', 'SQL Server 2016'],
        projectUrl: '#',
      },
      {
        name: 'Daily Chit App',
        description:
          'Gold chit collection system handling daily payment submissions, field verification, document signing, and disbursement.',
        points: [
          'Built Customer Master, Gold Rate Master, Chit Scheme, and Reports modules with business rule validations',
          'Integrated POS hardware for on-site collection and payment processing',
          'Deployed to Azure via Visual Studio 2019 with SQL Server 2016',
        ],
        stack: ['ASP.NET Core', 'C#', 'Angular 14', 'Web API', 'Azure', 'SQL Server 2016', 'POS Integration'],
        projectUrl: '#',
      },
      {
        name: 'Approval Desk App',
        description:
          'Centralized approval workflow application for reviewing and granting internal requests through a structured process.',
        points: [
          'Built end to end with React JS, Node.js, and SQL Database, with JWT auth and role-based access control',
          'Developed Approval, Request, and Communication modules with configurable workflow routing',
          'Managed Azure deployments with Git and Postman-based API testing',
        ],
        stack: ['React JS', 'Node.js', 'SQL Database', 'JWT', 'Azure', 'Git'],
        projectUrl: '#',
      },
    ],
  },
  {
    id: 'silicon-info',
    company: 'Silicon Info Tech',
    place: 'Tirupur',
    title: 'Support Engineer',
    start: 'Sep 2018',
    end: 'Jun 2021',
    status: 'resolved',
    projects: [
      {
        name: 'Infrastructure & Network Support',
        description: 'Desktop, network, and security infrastructure support for end users and business systems.',
        points: [
          'Provided hardware troubleshooting, OS installation, and break-fix support for end users',
          'Installed and maintained SonicWall and Sophos firewalls — security policies, VPN setup, threat monitoring',
          'Configured Cisco routers and switches for stable LAN/WAN connectivity',
          'Administered Windows Server — Active Directory, Group Policy, user account management',
          'Implemented RAID 0, 1, 5, and 10 for redundancy and storage performance',
          'Monitored infrastructure health and coordinated resolution of hardware and network issues',
        ],
        stack: ['SonicWall', 'Sophos', 'Cisco', 'Windows Server', 'Active Directory', 'RAID'],
        projectUrl: '#',
      },
    ],
  },
  {
    id: 'chennai-silks',
    company: 'The Chennai Silks',
    place: 'Tirupur',
    title: 'Systems Engineer',
    start: 'Aug 2014',
    end: 'Aug 2018',
    status: 'resolved',
    projects: [
      {
        name: 'Systems & Virtualization Administration',
        description: 'Windows Server and virtualization infrastructure for retail operations.',
        points: [
          'Administered Windows Server environments — installation, patching, security hardening',
          'Configured and maintained VMware ESXi 6.x with Active Directory role-based permissions',
          'Managed LAN/WAN infrastructure with Cisco Catalyst switches, Sophos, SonicWall, and WatchGuard firewalls',
          'Applied service packs, security patches, and managed OS upgrades',
        ],
        stack: ['Windows Server', 'VMware ESXi', 'Active Directory', 'Cisco Catalyst', 'WatchGuard'],
        projectUrl: '#',
      },
    ],
  },
];
