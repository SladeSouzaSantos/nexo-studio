import { hero, services } from '@/content/nexo-catalog';
import { quoteCopy } from '@/content/nexo-quote-copy';

export function HeroSection() {
  return (
    <section className="nexo-band" aria-labelledby="titulo-abertura">
      <div className="nexo-container nexo-hero">
        <div>
          <p className="nexo-eyebrow">{hero.eyebrow}</p>
          <h1 id="titulo-abertura">{hero.title}</h1>
          <p className="nexo-hero-description">{hero.description}</p>
          <div className="nexo-hero-actions">
            <a className="nexo-primary-link nexo-forced-border" href="#servicos">
              {hero.action}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M12 5v14m-6-6 6 6 6-6" />
              </svg>
            </a>
            <a className="nexo-secondary-action nexo-transition" href="#orcamento">{quoteCopy.title}</a>
          </div>
          <p className="nexo-hero-note">{hero.note}</p>
        </div>

        <div className="nexo-hero-art" aria-hidden="true">
          <div className="nexo-hero-board">
            <div className="nexo-hero-sketch">
              <svg viewBox="0 0 144 76" fill="none">
                <rect x="2" y="2" width="140" height="72" rx="4" />
                <path d="M2 16h140M12 9h6m5 0h6m5 0h6M13 29h42m-42 9h34m-34 9h23M13 61h31" />
                <rect className="nexo-sketch-fill" x="74" y="25" width="57" height="40" rx="3" />
                <path d="m78 58 15-15 9 9 8-7 16 13" />
                <circle cx="116" cy="35" r="3" />
              </svg>
              <span>{services.items[0].title}</span>
            </div>
            <div className="nexo-hero-sketch">
              <svg viewBox="0 0 144 76" fill="none">
                <rect x="2" y="2" width="140" height="72" rx="4" />
                <path d="M2 16h140M13 9h16m82 0h18M45 28h54m-64 9h74m-56 9h38" />
                <rect className="nexo-sketch-solid" x="53" y="55" width="38" height="10" rx="2" />
              </svg>
              <span>{services.items[1].title}</span>
            </div>
            <div className="nexo-hero-sketch">
              <svg viewBox="0 0 144 76" fill="none">
                <rect x="2" y="2" width="40" height="72" rx="4" />
                <path d="M10 12h22m-22 13h16m-16 13h20m-20 13h12M42 24h16m-5-5 5 5-5 5" />
                <rect x="64" y="2" width="78" height="72" rx="4" />
                <path d="M74 14h30m-30 40h25" />
                <rect x="74" y="22" width="58" height="8" rx="2" />
                <rect x="74" y="37" width="58" height="8" rx="2" />
                <rect className="nexo-sketch-solid" x="74" y="60" width="28" height="6" rx="2" />
              </svg>
              <span>{services.items[2].title}</span>
            </div>
            <div className="nexo-hero-sketch">
              <svg viewBox="0 0 144 76" fill="none">
                <path strokeDasharray="3 4" d="M2 18h140M2 57h140M22 2v72m100-72v72" />
                <rect className="nexo-sketch-fill" x="22" y="18" width="100" height="39" rx="5" />
                <path d="M45 37h37m8 0h11m-5-5 5 5-5 5" />
                <path className="nexo-sketch-solid" d="M20 16h4v4h-4zm100 0h4v4h-4zM20 55h4v4h-4zm100 0h4v4h-4z" />
              </svg>
              <span>{services.items[3].title}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
