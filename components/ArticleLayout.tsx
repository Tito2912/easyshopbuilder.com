import Link from 'next/link';
import { TableOfContents } from '@/components/TableOfContents';
import { FAQ } from '@/components/FAQ';
import { CTABox } from '@/components/CTABox';
import { normalizeLang } from '@/lib/site';
import type { Post } from '@/lib/types';

const UI = {
  fr: {
    disclosure: 'Transparence : certains liens vers Shopify sont affiliés. Si vous vous abonnez, nous pouvons toucher une commission, sans surcoût pour vous.',
    jump: 'Aller à',
    quick: 'En bref',
    next: 'Pour aller plus loin',
    toc: 'Sur cette page',
  },
  en: {
    disclosure: 'Disclosure: some links to Shopify are affiliate links. If you sign up, we may earn a commission at no extra cost to you.',
    jump: 'Jump to',
    quick: 'Quick answer',
    next: 'Next steps',
    toc: 'On this page',
  },
  es: {
    disclosure: 'Transparencia: algunos enlaces a Shopify son de afiliado. Si te suscribes, podemos recibir una comisión sin coste adicional para ti.',
    jump: 'Ir a',
    quick: 'En resumen',
    next: 'Siguientes pasos',
    toc: 'En esta página',
  },
  de: {
    disclosure: 'Transparenz: Einige Links zu Shopify sind Affiliate-Links. Wenn du dich anmeldest, können wir eine Provision erhalten, ohne Mehrkosten für dich.',
    jump: 'Direkt zu',
    quick: 'Kurz gesagt',
    next: 'Nächste Schritte',
    toc: 'Auf dieser Seite',
  },
};

export function ArticleLayout({ post }: { post: Post }) {
  const showToc = post.type === 'article' && post.headings.length > 0;
  const t = UI[normalizeLang(post.lang)];

  return (
    <article className="article stack">
      <div className={`grid${showToc ? ' with-toc' : ''}`}>
        <div className="stack">
          {post.type !== 'legal' ? <p className="muted affiliate-note">{t.disclosure}</p> : null}

          {/* Jump links (optional): helps scanning long guides */}
          {post.jumpLinks?.length ? (
            <section className="card" aria-label={t.jump}>
              <strong>{t.jump}</strong>
              <ul className="list">
                {post.jumpLinks.map((j) => (
                  <li key={j.href}>
                    <a href={j.href}>{j.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Quick answer block: visible fast */}
          {post.quickAnswer?.length ? (
            <section className="card" aria-label={t.quick}>
              <strong>{t.quick}</strong>
              <ul className="list">
                {post.quickAnswer.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Early CTA, right after the quick answer */}
          {post.cta && post.quickAnswer?.length ? (
            <p className="cta-row">
              <a className="btn cta" href={post.cta.buttonHref} rel="nofollow sponsored noopener noreferrer" target="_blank">
                {post.cta.buttonLabel}
              </a>
            </p>
          ) : null}

          {/* MDX content */}
          <div className="stack">{post.content}</div>

          {/* CTA */}
          {post.cta ? (
            <CTABox title={post.cta.title} body={post.cta.body} buttonLabel={post.cta.buttonLabel} buttonHref={post.cta.buttonHref} />
          ) : null}

          {post.cta ? <hr className="hr" /> : null}

          {/* FAQ */}
          {post.faq?.length ? <FAQ items={post.faq} /> : null}

          {/* Next steps */}
          {post.internalLinks?.length ? (
            <section className="card">
              <h2 id="next-steps">{t.next}</h2>
              <ul className="list">
                {post.internalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.anchor}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {showToc ? (
          <aside className="toc" aria-label={t.toc}>
            <div className="card">
              <strong>{t.toc}</strong>
              <TableOfContents headings={post.headings} />
            </div>
          </aside>
        ) : null}
      </div>
    </article>
  );
}
