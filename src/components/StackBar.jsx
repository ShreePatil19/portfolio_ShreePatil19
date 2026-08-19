import { useReveal } from '../hooks/useReveal';
import { STACK_ITEMS } from '../data/skills';

export default function StackBar() {
  const ref = useReveal();
  return (
    <ul className="stack-bar reveal" ref={ref} aria-label="Core stack">
      {STACK_ITEMS.map((item) => (
        <li className="stack-item" key={item}>{item}</li>
      ))}
    </ul>
  );
}
