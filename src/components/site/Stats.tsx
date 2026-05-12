import { Counter } from "./Counter";

const stats = [
  { value: 320, suffix: "+", label: "Homes Delivered" },
  { value: 13, suffix: "", label: "Years in Hyderabad" },
  { value: 28, suffix: "", label: "Design Awards" },
  { value: 97, suffix: "%", label: "Happy Families" },
];

export function Stats() {
  return (
    <section className="bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-luxe py-20 grid grid-cols-2 md:grid-cols-4 gap-10 relative">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <div className="font-display text-5xl md:text-6xl text-foreground">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
