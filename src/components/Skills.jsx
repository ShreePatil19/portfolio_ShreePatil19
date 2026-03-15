import { useReveal } from '../hooks/useReveal';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    chips: ['Python','Java','JavaScript','C++','SQL','Shell/Bash','TypeScript'],
  },
  {
    title: 'ML / AI',
    chips: ['PyTorch','TensorFlow','LangChain','LangGraph','RAG','FAISS','vLLM','YOLO','Scikit-learn','NLP','Computer Vision'],
  },
  {
    title: 'Backend & APIs',
    chips: ['Node.js','Express.js','Flask','FastAPI','Django','REST API','GraphQL','Microservices'],
  },
  {
    title: 'Data & Databases',
    chips: ['PostgreSQL','MySQL','MongoDB','Redis','PySpark','ETL Pipelines','Power BI'],
  },
  {
    title: 'DevOps & Cloud',
    chips: ['Docker','Kubernetes','AWS','GCP','CI/CD','Concourse CI','Prometheus','Grafana','Nginx','Git'],
  },
];

export default function Skills() {
  const headerRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="skills">
      <div className="section-header reveal" ref={headerRef}>
        <span className="section-num">03</span>
        <h2 className="section-title">Skills</h2>
        <div className="section-line" />
      </div>

      <div className="skills-grid reveal" ref={gridRef}>
        {SKILL_GROUPS.map((group) => (
          <div className="skill-group" key={group.title}>
            <div className="skill-group-title">{group.title}</div>
            <div className="skill-chips">
              {group.chips.map((chip) => (
                <span className="skill-chip" key={chip}>{chip}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
