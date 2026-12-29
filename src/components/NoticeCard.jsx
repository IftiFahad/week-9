import Button from './Button';
import { formatDate } from '../utils/dates';

/**
 * Reusable card displaying a notice with category badge, date, summary, and Read More action.
 */
function NoticeCard({ notice, onReadMore }) {
  return (
    <article className="bg-white border border-ysse-border rounded-xl p-5.5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-3.5">
        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-ysse-mint-deep text-ysse-flag">
          {notice.category}
        </span>
        <span className="text-[0.84rem] text-ysse-muted font-medium">
          {formatDate(notice.date)}
        </span>
      </div>

      <h3 className="text-lg font-bold leading-snug text-ysse-ink mb-2.5">
        {notice.title}
      </h3>
      <p className="text-ysse-muted text-[0.95rem] leading-relaxed mb-5 flex-1">
        {notice.description}
      </p>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-ysse-border">
        <span className="text-xs font-semibold text-ysse-flag">{notice.status || 'YSSE Notice'}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onReadMore && onReadMore(notice)}
        >
          Read More
        </Button>
      </div>
    </article>
  );
}

export default NoticeCard;
