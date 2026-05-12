export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-muted-foreground text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
