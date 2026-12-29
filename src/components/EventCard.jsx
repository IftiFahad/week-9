import Button from './Button';
import { eventStatus, formatDate } from '../utils/dates';

function EventCard({ event, onViewDetails }) {
  const status = eventStatus(event);
  return (
    <article className="bg-white border border-ysse-border border-t-4 border-t-ysse-leaf rounded-xl p-5.5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-[#e2f9d6] text-[#1c5a12]">
          {event.category}
        </span>
        <span className={`text-xs font-bold ${status === 'Upcoming' ? 'text-ysse-flag' : 'text-ysse-muted'}`}>
          {status}
        </span>
      </div>
      <h3 className="text-lg font-bold text-ysse-ink leading-snug mb-2">{event.title}</h3>
      <p className="text-sm text-ysse-muted leading-relaxed mb-4 flex-1">{event.description}</p>
      <div className="pt-3 border-t border-ysse-border text-xs text-ysse-muted flex flex-col gap-1 mb-4">
        <span><strong className="text-ysse-ink">Date:</strong> {formatDate(event.date)}</span>
        <span><strong className="text-ysse-ink">Time:</strong> {event.time}</span>
        <span><strong className="text-ysse-ink">Venue:</strong> {event.venue}</span>
      </div>
      <div>
        <Button variant="outline" size="sm" onClick={() => onViewDetails && onViewDetails(event)}>
          View Details
        </Button>
      </div>
    </article>
  );
}

export default EventCard;
