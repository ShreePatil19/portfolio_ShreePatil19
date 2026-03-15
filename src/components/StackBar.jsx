import { useReveal } from '../hooks/useReveal';

const STACK_ITEMS = [
  'Python','Node.js','Java','JavaScript','SQL','C++','PostgreSQL','Redis',
  'MongoDB','Docker','Kubernetes','AWS','LangChain','PyTorch','TensorFlow',
  'FAISS','Flask','Express.js','React','Prometheus','Grafana','PySpark','vLLM',
];

export default function StackBar() {
  const ref = useReveal();

  return (
    <div className="stack-bar reveal" ref={ref}>
      {STACK_ITEMS.map((item) => (
        <span className="stack-item" key={item}>{item}</span>
      ))}
    </div>
  );
}
