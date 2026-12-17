const text = "Good marketing starts with understanding people. What they need, what matters to them and why they choose one brand over another. Everything we create begins with that understanding.";

export default function Statement() {
  return (
    <section aria-label="What we do" className="shell py-24 md:py-40">
      <p className="eyebrow mb-6" data-reveal>Strategy first</p>
      <p data-words className="font-head text-[clamp(1.875rem,3.9vw,5rem)] font-bold leading-[1.16] tracking-[-0.01em] text-indigo">
        {text.split(" ").map((word, i) => <span key={i} className="transition-colors duration-300">{word} </span>)}
      </p>
      <dl className="mt-14 grid gap-x-10 gap-y-8 border-t border-hairline pt-8 sm:grid-cols-3 md:mt-20" data-reveal>
        {[["2025", "Founded in Kerala"], ["20+", "Brands served"], ["India + GCC", "Where our work runs"]].map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-2"><dt className="text-muted">{label}</dt><dd className="numeral">{n}</dd></div>
        ))}
      </dl>
    </section>
  );
}
