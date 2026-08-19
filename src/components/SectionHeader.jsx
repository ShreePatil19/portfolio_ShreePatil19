import { useReveal } from '../hooks/useReveal';

export default function SectionHeader({ id, num, title }) {
  const ref = useReveal();
  return (
    <div className="section-header reveal" ref={ref}>
      <span className="section-num" aria-hidden="true">{num}</span>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <div className="section-line" aria-hidden="true" />
    </div>
  );
}
