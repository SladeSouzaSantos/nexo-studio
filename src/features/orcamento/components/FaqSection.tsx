import { faq } from '@/content/nexo-catalog';
import { SectionHeader } from '@/shared/ui/SectionHeader';

export function FaqSection() {
  return (
    <section id="faq" className="nexo-band" aria-labelledby="titulo-faq" aria-describedby="faq-disponibilidade" tabIndex={-1}>
      <div className="nexo-container nexo-editorial-split">
        <div>
          <SectionHeader id="titulo-faq" title={faq.title} description={faq.description} />
          <p className="nexo-faq-note" id="faq-disponibilidade">{faq.availability}</p>
        </div>
        <div className="nexo-faq">
          {faq.items.map(({ title, description }) => (
            <details key={title}>
              <summary>
                {title}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                  <path d="M5 12h14" />
                  <path className="nexo-faq-vertical" d="M12 5v14" />
                </svg>
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
