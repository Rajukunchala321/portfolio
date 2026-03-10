export function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-12 md:mb-16 ${className}`}>
      <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-slate-800 dark:text-slate-100 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
