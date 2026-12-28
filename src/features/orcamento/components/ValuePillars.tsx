import { values } from '@/content/nexo-catalog';
import { SectionHeader } from '@/shared/ui/SectionHeader';

const pillarIcons = [
  'M4 5h16v11H9l-5 4zm4 4h8m-8 4h5',
  'M12 5h.01M4 8l8 2 8-2m-8 2v5m-4 5 4-5 4 5',
  'M3 4h18v13H3zm5 16h8m-4-3v3M7 8h10M7 12h6',
  'M12 3 3 8l9 5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5',
];

export function ValuePillars() {
  return (
    <section className="nexo-band nexo-band-subtle" aria-labelledby="titulo-diferenciais">
      <div className="nexo-container nexo-editorial-split">
        <SectionHeader id="titulo-diferenciais" {...values} />
        <ul className="nexo-pillars" role="list">
          {values.items.map(({ title, description }, index) => (
            <li key={title}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={pillarIcons[index]} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
