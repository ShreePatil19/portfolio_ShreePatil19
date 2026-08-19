import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import { SKILL_GROUPS } from '../data/skills';

export default function Skills({ num }) {
  const gridRef = useReveal();
  return (
    <section id="skills" aria-labelledby="skills-title">
      <SectionHeader id="skills" num={num} title="Skills" />
      <div className="skills-grid reveal" ref={gridRef}>
        {SKILL_GROUPS.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3 className="skill-group-title">{group.title}</h3>
            <ul className="skill-chips">
              {group.chips.map((chip) => (
                <li className="skill-chip" key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
