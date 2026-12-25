// All site copy lives here. Edit this file to update the page.

export const profile = {
  name: 'Haomiao (Stone) Shi',
  headline:
    'Software engineer building backend and AI agent infrastructure. Previously at AWS.',
  email: 'stone.haomiao.shi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/stoneshi2000/',
  github: 'https://github.com/stone-coding',
};

export const experience = [
  {
    company: 'Amazon Web Services (AWS)',
    role: 'Software Engineer Intern',
    dates: 'May 2026 – Aug 2026',
    location: 'Seattle, WA',
    points: [
      'Designed and shipped the adapter framework that lets Amazon Bedrock AgentCore customers run DeepEval and Autoevals metrics on their agent traces.',
      'Mapped OpenTelemetry spans from Strands and LangChain agents into evaluator inputs, including tool calls, and verified the flow with 21 end-to-end tests against the live service.',
    ],
  },
  {
    company: 'DeepThink Health, Inc.',
    role: 'Software Engineer Intern',
    dates: 'Sep 2025 – Dec 2025',
    location: 'San Ramon, CA',
    points: [
      'Built validation services that check parsed medical billsheets against PostgreSQL order records, cutting manual verification time by over 40%.',
      'Added retries and paginated batch handling to prevent duplicate financial entries across 5,000+ billsheets.',
    ],
  },
  {
    company: 'Springer Capital',
    role: 'Software Engineer Intern',
    dates: 'May 2025 – Aug 2025',
    location: 'Chicago, IL',
    points: [
      'Built an LLM underwriting assistant with LangChain that extracts financial metrics, such as NOI, operating expenses and occupancy, from leases and multi-page T-12 statements.',
      'Normalized the output with strict Pydantic schemas and served it through a FastAPI service, reducing manual analyst corrections by 32%.',
    ],
  },
  {
    company: 'Enuit LLC',
    role: 'Software Engineer Intern',
    dates: 'Sep 2023 – May 2024',
    location: 'Houston, TX',
    points: [
      'Developed trade capture, scheduling and settlement services for ENTRADE, an energy trading platform used by 45+ firms.',
      'Moved long-running trade processing onto RabbitMQ workers, reducing end-to-end processing time by over 30%.',
    ],
  },
];

export const focus = [
  'Benchmarks for LLM inference serving',
  'Evaluation and observability for multi-agent systems',
];

export const openSource = [
  {
    repo: 'aws/bedrock-agentcore-sdk-python',
    pr: 568,
    merged: 'Jul 2026',
    title: 'Third-party evaluation metrics for AgentCore',
    description:
      'Lets teams score Strands and LangChain traces with DeepEval or Autoevals metrics, without writing their own trace parser.',
    tags: ['Python', 'Evaluation', 'OpenTelemetry'],
  },
  {
    repo: 'aws/agentcore-cli',
    pr: 1828,
    merged: 'Jul 2026',
    title: 'LLM-judge evaluators without API keys',
    description:
      'Generates evaluators that call Amazon Bedrock with IAM credentials, so there is no OpenAI key to create or store.',
    tags: ['TypeScript', 'Evaluation', 'Amazon Bedrock'],
  },
  {
    repo: 'strands-agents/evals',
    pr: 320,
    merged: 'Jul 2026',
    title: 'Correct trace detection for CloudWatch',
    description:
      'Fixes valid traces being sent to the wrong mapper when CloudWatch stores a span’s metadata and body as separate entries.',
    tags: ['Python', 'Observability', 'CloudWatch'],
  },
];

type Note = {
  title: string;
  url: string;
  date: string;
  summary?: string;
};

// The Writing section stays hidden while this list is empty. Newest first, for example:
// {
//   title: 'What I learned benchmarking LLM servers',
//   url: 'https://example.com/post',
//   date: 'Jan 2027',
//   summary: 'One sentence about the article.',
// },
export const notes: Note[] = [];

export const education = [
  {
    school: 'Georgia Institute of Technology',
    degree: 'M.S. in Computer Science (OMSCS)',
    dates: 'Expected Dec 2027',
  },
  {
    school: 'Northeastern University',
    degree: 'M.S. in Computer Science',
    dates: 'Sep 2024 – Dec 2026',
  },
  {
    school: 'Case Western Reserve University',
    degree: 'B.S. in Computer Science',
    dates: 'Aug 2018 – May 2023',
  },
];

export const certifications = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'Issued Jan 2025',
    expires: 'Expires Jan 2028',
    credentialId: 'AWS04723028',
  },
];
