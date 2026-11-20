export function PageIntro({
  number,
  eyebrow,
  title,
  text,
}: {
  number: string;
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="page-intro">
      <div className="section-label">
        <span>{number}</span>
        {eyebrow}
      </div>
      <h1>{title}</h1>
      {text && <p className="intro-text">{text}</p>}
    </section>
  );
}
