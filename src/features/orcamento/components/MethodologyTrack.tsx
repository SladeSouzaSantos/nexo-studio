import { methodology } from '@/content/nexo-catalog';
import { SectionHeader } from '@/shared/ui/SectionHeader';

export function MethodologyTrack() {
  return (
    <section id="metodologia" className="nexo-band" aria-labelledby="titulo-metodologia" tabIndex={-1}>
      <div className="nexo-container">
        <SectionHeader id="titulo-metodologia" {...methodology} />
        <ol className="nexo-track" role="list">
          {methodology.steps.map(({ number, title, description }) => (
            <li key={number}>
              <span className="nexo-track-number" aria-hidden="true">{number}</span>
              <div>
                <h3><span className="sr-only">Etapa {Number(number)}. </span>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
