import { MilestoneTypes } from '@/types';

export const ExperienceData = [
  {
    id: 1,
    type: MilestoneTypes.Education,
    date: 'April 2010 - August 2014',
    title: 'Bachelor\'s Degree in Computer Science',
    img: '/company-logo/ohio.jpg',
    organization: 'The Ohio State University',
    location: 'Columbus, OH',
    gpa: 4.0,
    description: [
      'Focusing on more advanced topics like bayesian statistics, advanced requirements engineering, QA, and software architecture.',
    ],
    technologies: [
      'C#',
      'Java',
      'SQL',
      'Python',
      'JavaScript',
      'React',
      'Angular',
      'Node.js',
    ],
  },
  {
    id: 2,
    type: MilestoneTypes.Work,
    date: 'May 2020 - December 2025',
    title: 'Lead AI Architect & Senior Engineer',
    img: '/company-logo/presto_ai_logo.jpg',
    organization: "Presto Phoenix, Inc.",
    location: 'San Mateo, CA',
    description: [
      'Leadership (9 Engineers): Spearheaded an elite AI/ML department of 9 engineers to transition the company from legacy automation to Agentic AI, resulting in a 75% reduction in manual data processing cycles.',
      'Full-Stack Innovation: Architected a high-performance Angular 18 frontend integrated with a .NET 8 microservices backend, utilizing Redis for real-time data caching across global regions.',
      'Agentic Orchestration: Designed a multi-agent control plane using LangGraph to coordinate specialized LLMs (GPT-4, Llama 3) for autonomous financial auditing and healthcare diagnostic support.',
      'LLM Fine-Tuning: Led the fine-tuning of open-source models (Mistral/Llama) using PyTorch, achieving a 98% accuracy rate in domain-specific KYC and medical coding tasks.',
      'Cloud MLOps: Directed the deployment of automated ML pipelines on AWS SageMaker, reducing model deployment time from weeks to hours via integrated CI/CD and Docker/Kubernetes.',
      'Strategic Domain Expansion: Designed and deployed HIPAA-compliant healthcare portals and secure fintech engines, ensuring 100% success in annual security and compliance audits.'
    ],    
    technologies: [
      'Generative AI',
      'Machine Learning',
      'AI Infrastructure',
      'Full-Stack & Cloud',
      'Leadership',
    ],
  },
  {
    id: 3,
    type: MilestoneTypes.Work,
    date: 'May 2017 - May 2020',
    title: 'Senior ML Engineer | Team Lead',
    img: '/company-logo/law360_logo.jpg',
    organization: "Law360",
    location: 'New York, NY',
    description: [
      'Leadership (8 Engineers): Promoted to lead an 8-person engineering pod focused on applying NLP to automate the indexing and summarization of 50k+ daily legal filings.',
      'Predictive Analytics: Developed BERT-based models to forecast litigation trends and sentiment analysis, which became a flagship feature driving a 20% increase in premium subscriptions.',
      'Workflow AI: Engineered a .NET-based intelligent workflow orchestrator that utilized ML to auto-categorize legal documents into 50+ practice areas with 94% precision.',
      'Database Scaling: Optimized SQL Server and PostgreSQL performance to handle massive vector-adjacent datasets for real-time legal research tools.',
    ],    
    technologies: [
      'LLM Fine-Tuning (LoRA/QLoRA)',
      'RAG Architectures',
      'NLP',
      'React',
      'Node.js',
      'SQL Server',
    ],
  },
  {
    id: 4,
    type: MilestoneTypes.Work,
    date: 'September 2014 - May 2017',
    title: 'Full-Stack Software Engineer',
    img: '/company-logo/innowiseinc_logo.jpg',
    organization: 'Innowise Inc.',
    location: 'Remote',
    description: [
      'Core Engineering (4 Engineers): Acted as the technical anchor for a 4-person team delivering high-stakes third-party API integrations and automation scripts for global retail clients.',
      'System Integration: Executed a global CRM synchronization project across 12 international regions, ensuring real-time data consistency and high-speed reporting.',
      'Frontend Delivery: Developed responsive enterprise dashboards using Angular and JavaScript, providing stakeholders with real-time supply chain visibility.',
    ],
    technologies: [
      'API integration',
      'CRM',
      'Angular',
      'JavaScript'
    ],
  },
];
