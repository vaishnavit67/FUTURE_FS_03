export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-secondary">
      <div className="container-luxe">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="mt-5 font-display text-5xl md:text-7xl max-w-4xl text-balance leading-[1.05] reveal reveal-delay-1">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl reveal reveal-delay-2">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
