import { ProjectCategories } from '@/types';

/**
 * Add your GitHub repo (githubUrl), live demo (sourceUrl), or YouTube (youtubeUrl)
 * when available. Leave null for proprietary or private projects.
 */
export interface Project {
  id: number;
  src: string;
  title: string;
  description: string;
  githubUrl: string | null;
  sourceUrl: string | null;
  youtubeUrl: string | null;
  startDate: string;
  endDate: string | null;
  technologyStack: string[];
  features?: string[];
  challenges?: string[];
  accomplishments?: string[];
  category: ProjectCategories;
}

// Local project images in public/images/projects/
export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Agentic AI Control Plane',
    description:
      'Multi-agent orchestration system using LangGraph for autonomous financial auditing and healthcare diagnostic support.',
    src: '/images/projects/agentic-ai.jpg',
    githubUrl: null, // e.g. 'https://github.com/yourusername/agentic-ai'
    sourceUrl: null, // e.g. 'https://your-demo.vercel.app'
    youtubeUrl: null,
    startDate: '2024',
    endDate: null,
    technologyStack: ['LangGraph', 'GPT-4', 'Llama', 'Python', 'Redis'],
    category: ProjectCategories.WebApplication,
    features: [
      'Multi-agent coordination with specialized LLMs',
      'Real-time data pipelines and caching',
      'Domain-specific KYC and medical coding',
    ],
    accomplishments: [
      '98% accuracy on domain-specific tasks',
      '75% reduction in manual processing cycles',
    ],
  },
  {
    id: 2,
    title: 'Full-Stack Fintech Portal',
    description:
      'High-performance Angular 18 frontend with .NET 8 microservices backend and HIPAA-compliant healthcare integrations.',
    src: '/images/projects/fintech-portal.jpg',
    githubUrl: null,
    sourceUrl: null,
    youtubeUrl: null,
    startDate: '2023',
    endDate: '2025',
    technologyStack: ['Angular 18', '.NET 8', 'Redis', 'AWS', 'Docker'],
    category: ProjectCategories.WebApplication,
    features: [
      'Real-time dashboards and reporting',
      'Secure API integrations',
      'Multi-region deployment',
    ],
  },
  {
    id: 3,
    title: 'NLP Legal Indexing Pipeline',
    description:
      'BERT-based models for automated indexing and summarization of legal filings with predictive analytics.',
    src: '/images/projects/nlp-legal.jpg',
    githubUrl: null,
    sourceUrl: null,
    youtubeUrl: null,
    startDate: '2018',
    endDate: '2020',
    technologyStack: ['Python', 'BERT', '.NET', 'SQL Server', 'PostgreSQL'],
    category: ProjectCategories.WebApplication,
    accomplishments: ['20% increase in premium subscriptions', '94% categorization precision'],
  },
  {
    id: 4,
    title: 'ML Model Deployment Pipeline',
    description:
      'Automated ML pipelines on AWS SageMaker with CI/CD, Docker, and Kubernetes for model deployment.',
    src: '/images/projects/ml-pipeline.jpg',
    githubUrl: null,
    sourceUrl: null,
    youtubeUrl: null,
    startDate: '2024',
    endDate: null,
    technologyStack: ['AWS SageMaker', 'Docker', 'Kubernetes', 'Terraform', 'Python'],
    category: ProjectCategories.DevOps,
    features: [
      'Model versioning and A/B deployment',
      'Reduced deployment time from weeks to hours',
    ],
  },
  {
    id: 5,
    title: 'CRM Sync Automation',
    description:
      'Global CRM synchronization across 12 regions with real-time consistency and supply chain dashboards.',
    src: '/images/projects/crm-sync.jpg',
    githubUrl: null,
    sourceUrl: null,
    youtubeUrl: null,
    startDate: '2015',
    endDate: '2017',
    technologyStack: ['Angular', 'JavaScript', 'API integration', 'CRM'],
    category: ProjectCategories.DesktopApplication,
  },
];
