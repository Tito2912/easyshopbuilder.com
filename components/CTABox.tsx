export function CTABox({
  title,
  body,
  buttonLabel,
  buttonHref,
}: {
  title: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
}) {
  return (
    <section className="cta" aria-label="Call to action">
      <strong>{title}</strong>
      <p className="muted" style={{ margin: '6px 0 12px' }}>{body}</p>
      <a className="btn cta" href={buttonHref} rel="nofollow sponsored noopener noreferrer" target="_blank">{buttonLabel}</a>
    </section>
  );
}
