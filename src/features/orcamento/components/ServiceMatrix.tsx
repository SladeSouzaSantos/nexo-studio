import { services } from '@/content/nexo-catalog';
import { SectionHeader } from '@/shared/ui/SectionHeader';

export function ServiceMatrix() {
  return (
    <section id="servicos" className="nexo-band" aria-labelledby="titulo-servicos" tabIndex={-1}>
      <div className="nexo-container">
        <SectionHeader id="titulo-servicos" {...services} />
        <ul className="nexo-service-matrix" role="list">
          {services.items.map(({ title, description, audience, delivery }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <dl>
                <dt>Indicado para</dt>
                <dd>{audience}</dd>
                <dt>O que costuma compor a entrega</dt>
                <dd>{delivery}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
