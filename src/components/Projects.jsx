import { useReveal } from '../hooks/useReveal';

function RevealDiv({ className, style, children }) {
  const ref = useReveal();
  return (
    <div className={`${className} reveal`} ref={ref} style={style}>
      {children}
    </div>
  );
}

/* ── DATA ── */
const PROJECTS = [
  {
    title: 'DevTrack API',
    date: 'Jan 2024 – Mar 2024',
    type: 'Backend · SD',
    typeColor: 'var(--accent)',
    typeBorder: 'rgba(88,166,255,0.3)',
    cardAccent: '#58a6ff',
    desc: `Production-grade job application tracker REST API. JWT authentication, role-based access control,
full Swagger/OpenAPI documentation, Redis caching & rate limiting, and EC2 deployment behind Nginx —
built to demonstrate clean backend engineering from schema design to deployment.`,
    stats: [
      { value: '85%+', label: 'Test Coverage' },
      { value: '~50%', label: 'DB Round-trip Reduction' },
      { value: '20+', label: 'API Endpoints' },
    ],
    diagram: [
      '<span class="node">Client</span> <span class="arrow">──→</span> <span class="node">Nginx</span> <span class="arrow">──→</span> <span class="node">Express API</span> <span class="arrow">──→</span> <span class="node">Redis</span> <span class="label"> (cache / rate limit)</span>',
      '                              <span class="arrow">│</span>',
      '                              <span class="arrow">└──→</span> <span class="node">PostgreSQL</span> <span class="label"> (pg-pool, indexed schema)</span>',
      '<span class="label">Deploy:</span> <span class="node">AWS EC2</span> <span class="arrow"> + </span><span class="node">PM2</span> <span class="arrow"> + </span><span class="node">Winston logging</span> <span class="arrow"> + </span><span class="node">Health checks</span>',
    ],
    highlights: [
      'Normalised PostgreSQL schema with composite indexes & connection pooling',
      'JWT auth + RBAC middleware, structured error handling throughout',
      'Jest + Supertest integration test suite with 85%+ route coverage',
      'Redis session caching reducing DB round-trips by ~50% under load',
      'PM2 process management with env-based config & structured JSON logging',
      'Full Swagger/OpenAPI docs for all 20+ endpoints',
    ],
    stack: ['Node.js','Express.js','PostgreSQL','Redis','AWS EC2','Nginx','PM2','Jest','Supertest','Swagger','JWT'],
  },
  {
    title: 'Selec AI — On-Premise LLM',
    date: 'Feb 2025 – Present',
    type: 'ML · LLM · RAG',
    typeColor: 'var(--accent3)',
    typeBorder: 'rgba(210,168,255,0.3)',
    cardAccent: '#d2a8ff',
    desc: `Air-gapped LLM assistant for regulatory-compliant industrial document Q&A.
Modular agent system with memory, tools, and fallback mechanisms —
fully isolated from cloud environments with quantized local inference.`,
    stats: [
      { value: '0', label: 'External API Calls' },
      { value: '~40%', label: 'API Response Gain' },
      { value: 'GGUF', label: 'Quantized Inference' },
    ],
    diagram: [
      '<span class="node">PDF Docs</span> <span class="arrow">──→</span> <span class="node">Custom Loader</span> <span class="arrow">──→</span> <span class="node">Chunker</span> <span class="arrow">──→</span> <span class="node">FAISS Index</span>',
      '<span class="node">User Query</span> <span class="arrow">──→</span> <span class="node">LangGraph Agent</span> <span class="arrow">──→</span> <span class="node">Retriever</span> <span class="arrow">──→</span> <span class="node">vLLM</span> <span class="label">(LLaMA2/Mistral)</span>',
      '                    <span class="arrow">│</span>',
      '              <span class="label">Tools / Memory / Fallback</span>',
    ],
    highlights: [
      'LangChain + LangGraph modular agent with tools and memory management',
      'FAISS vector store with custom PDF chunking & semantic precision benchmarking',
      'vLLM serving quantized LLaMA2 & Mistral under strict latency SLAs',
      'Flask REST API + Redis cache deployed via Docker + Kubernetes',
      'Fully air-gapped — zero external network calls for regulatory compliance',
      'Prometheus/Grafana observability with SLI/SLO alerting rules',
    ],
    stack: ['LangChain','LangGraph','FAISS','vLLM','LLaMA2','Mistral','Flask','Redis','Docker','Kubernetes','PostgreSQL'],
  },
  {
    title: 'Federated Learning — Medical Imaging',
    date: 'Feb 2024',
    type: 'ML · Privacy · CV',
    typeColor: 'var(--accent2)',
    typeBorder: 'rgba(63,185,80,0.3)',
    cardAccent: '#3fb950',
    desc: `Privacy-preserving federated learning pipeline for medical image segmentation.
FedAvg aggregation with Secure Aggregation across simulated multi-client Docker
environments — clinical-grade accuracy without centralising patient data.`,
    stats: null,
    diagram: [
      '<span class="node">Client 1</span> <span class="arrow">─┐</span>',
      '<span class="node">Client 2</span> <span class="arrow">─┼──→</span> <span class="node">FedAvg Aggregator</span> <span class="arrow">──→</span> <span class="node">Global Model</span>',
      '<span class="node">Client N</span> <span class="arrow">─┘</span>     <span class="label">(Secure Aggregation)</span>',
      '<span class="label">Each client:</span> <span class="node">VGG19 / ResNet50 / InceptionV3</span> <span class="arrow">+</span> <span class="node">local data only</span>',
    ],
    highlights: [
      'VGG19, ResNet50, InceptionV3 trained across isolated Docker clients',
      'FedAvg + Secure Aggregation — no raw data ever leaves client nodes',
      'Dice Coefficient & IoU evaluation for clinical-grade accuracy benchmarking',
      'OpenCV + Albumentations preprocessing pipeline for medical image augmentation',
    ],
    stack: ['TensorFlow Federated','PyTorch','Docker','OpenCV','Albumentations','VGG19','ResNet50'],
  },
  {
    title: 'Serverless ETL Pipeline',
    date: 'Sep 2024',
    type: 'Data · AWS · ETL',
    typeColor: 'var(--accent4)',
    typeBorder: 'rgba(255,166,87,0.3)',
    cardAccent: '#ffa657',
    desc: `Fully serverless AWS ETL pipeline replacing a legacy SSIS workflow.
Incremental data ingestion from SFTP, PySpark transformation on Glue,
automated validation checks ensuring zero data loss across scheduled runs.`,
    stats: null,
    diagram: [
      '<span class="node">SFTP Source</span> <span class="arrow">──→</span> <span class="node">AWS Lambda</span> <span class="label">(trigger)</span> <span class="arrow">──→</span> <span class="node">Step Functions</span>',
      '                                                   <span class="arrow">│</span>',
      '                                           <span class="node">AWS Glue</span> <span class="label">(PySpark transform)</span>',
      '                                                   <span class="arrow">│</span>',
      '                              <span class="node">Validation</span> <span class="arrow">──→</span> <span class="node">Target DB</span> <span class="arrow">+</span> <span class="node">S3 Archive</span>',
    ],
    highlights: [
      'End-to-end serverless — zero infrastructure management overhead',
      'Automated idempotency checks prevent duplicate loads on retry',
      'PySpark transformations on AWS Glue for scalable data processing',
      'Step Functions orchestration with built-in error handling & retries',
    ],
    stack: ['AWS Glue','AWS Lambda','Step Functions','PySpark','S3','Python'],
  },
];

function ProjectCard({ project }) {
  const ref = useReveal();

  return (
    <div className="project-card reveal" ref={ref} style={{ '--card-accent': project.cardAccent }}>
      <div className="card-top">
        <div>
          <div className="card-title">{project.title}</div>
          <div className="card-date">{project.date}</div>
        </div>
        <span
          className="card-type"
          style={{ color: project.typeColor, borderColor: project.typeBorder }}
        >
          {project.type}
        </span>
      </div>

      <p className="card-desc">{project.desc}</p>

      {project.stats && (
        <div className="stats-row">
          {project.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="arch-diagram">
        <pre dangerouslySetInnerHTML={{ __html: project.diagram.join('\n') }} />
      </div>

      <div className="card-highlights">
        {project.highlights.map((h, i) => (
          <div className="highlight" key={i}>{h}</div>
        ))}
      </div>

      <div className="card-stack">
        {project.stack.map((s) => (
          <span className="stack-badge" key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const headerRef = useReveal();

  return (
    <section id="projects">
      <div className="section-header reveal" ref={headerRef}>
        <span className="section-num">01</span>
        <h2 className="section-title">Projects</h2>
        <div className="section-line" />
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
