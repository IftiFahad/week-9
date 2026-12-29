import { Link } from 'react-router-dom';

/**
 * Reusable inner-page banner with optional badge, subtitle, and breadcrumbs.
 */
function PageHeader({ title, subtitle, badge, breadcrumbs = [] }) {
  return (
    <section className="bg-gradient-to-br from-ysse-flag to-ysse-leaf text-white py-13">
      <div className="max-w-6xl mx-auto px-5">
        {breadcrumbs.length > 0 && (
          <nav className="mb-4 text-sm text-white/85" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center">
                    {!isLast && crumb.to ? (
                      <Link to={crumb.to} className="hover:underline hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        className={isLast ? 'font-semibold text-white' : undefined}
                        aria-current={isLast ? 'page' : undefined}
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <span className="opacity-65 mx-2" aria-hidden="true">
                        /
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-3">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2.5">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-[68ch] text-white/90 text-base sm:text-[1.03rem] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHeader;
