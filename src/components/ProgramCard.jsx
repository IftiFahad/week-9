import Button from './Button';

/**
 * Reusable card displaying a program summary with image, category, duration, and View Details link.
 */
function ProgramCard({ program }) {
  return (
    <article className="bg-white border border-ysse-border rounded-xl overflow-hidden shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="relative border-b border-ysse-border bg-ysse-mint">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-48 object-cover block"
        />
        <span className="absolute top-3.5 left-3.5 inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-[#e2f9d6] text-[#1c5a12] shadow-xs">
          {program.category}
        </span>
      </div>

      <div className="p-5.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[0.82rem] font-semibold text-ysse-flag">
            {program.duration}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug text-ysse-ink mb-2.5">
          {program.title}
        </h3>
        <p className="text-ysse-muted text-[0.95rem] leading-relaxed mb-5 flex-1">
          {program.shortDescription}
        </p>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-ysse-border">
          <Button to={`/programs/${program.id}`} variant="primary" size="sm">
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProgramCard;
