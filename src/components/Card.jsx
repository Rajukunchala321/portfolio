export function Card({ children, className = '', hover = true, ...props }) {
  const hoverClass = hover
    ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:hover:shadow-emerald-500/10'
    : '';
  return (
    <div
      className={`rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
