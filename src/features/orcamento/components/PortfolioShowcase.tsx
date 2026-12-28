import Image from 'next/image';
import { portfolio } from '@/content/nexo-catalog';
import { NEXO_MESSAGES } from '@/content/nexo-messages';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import aurora from '../media/aurora.webp';
import brasa from '../media/brasa.webp';
import vereda from '../media/vereda.webp';

const mockups = { aurora, brasa, vereda };
const imageSizes = '(min-width: 75rem) 34rem, (min-width: 64rem) 44vw, (min-width: 48rem) calc(100vw - 4rem), calc(100vw - 2rem)';

export function PortfolioShowcase() {
  const notice = NEXO_MESSAGES.NEXO_PORTFOLIO_FICTICIO;

  return (
    <section id="portfolio" className="nexo-band nexo-band-subtle" aria-labelledby="titulo-portfolio" tabIndex={-1}>
      <div className="nexo-container">
        <SectionHeader id="titulo-portfolio" label={portfolio.label} title={portfolio.title} />
        <p className="nexo-portfolio-notice"><strong>{notice.title}</strong> — {notice.message}</p>

        <ul className="nexo-portfolio-list" role="list">
          {portfolio.items.map(({ asset, title, category, description, focus, alt }) => (
            <li key={asset}>
              <article className="nexo-project">
                <Image className="nexo-project-image" src={mockups[asset]} alt={alt} sizes={imageSizes} />
                <div className="nexo-project-copy">
                  <p className="nexo-project-meta">
                    <span className="nexo-project-badge nexo-forced-border">{portfolio.badge}</span>
                    <span>{category}</span>
                  </p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <p><strong>Foco da demonstração</strong><br />{focus}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
