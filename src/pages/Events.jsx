import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import EventCard from '../components/EventCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import useEvents from '../hooks/useEvents';
import { eventStatus, formatDate } from '../utils/dates';

const STATUS_FILTERS = ['All', 'Upcoming', 'Past'];

function Events() {
  const { events, loading, error, retry } = useEvents();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEvent, setActiveEvent] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(events.map((event) => event.category))],
    [events],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEvents = events
    .filter((event) => {
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || eventStatus(event) === selectedStatus;
      const matchesQuery =
        !normalizedQuery ||
        event.title.toLowerCase().includes(normalizedQuery) ||
        event.description.toLowerCase().includes(normalizedQuery) ||
        event.category.toLowerCase().includes(normalizedQuery) ||
        event.venue.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesStatus && matchesQuery;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedStatus('All');
    setSearchQuery('');
  };

  const filterButton = (active) =>
    `px-3.5 py-1.5 rounded-full border text-sm font-semibold cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30 ${active ? 'bg-ysse-flag border-ysse-flag text-white' : 'bg-white border-ysse-border text-ysse-muted hover:border-ysse-flag hover:text-ysse-flag'}`;

  return (
    <div>
      <PageHeader
        badge="Calendar & Sessions"
        title="Events"
        subtitle="Join upcoming dialogues, workshops, pitch showcases, and live cohort orientations."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Events' }]}
      />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col gap-4 mb-6">
            <div className="max-w-md">
              <label htmlFor="event-search" className="sr-only">Search events</label>
              <input
                id="event-search"
                type="search"
                className="w-full px-3.5 py-2.5 border-[1.5px] border-ysse-border rounded-lg bg-white text-ysse-ink focus:border-ysse-flag focus:outline-none focus:ring-3 focus:ring-ysse-flag/20 transition-colors"
                placeholder="Search events by title, topic, or venue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by status">
              {STATUS_FILTERS.map((status) => (
                <button key={status} type="button" className={filterButton(selectedStatus === status)} onClick={() => setSelectedStatus(status)}>
                  {status === 'All' ? 'All Events' : status}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by category">
              {categories.map((category) => (
                <button key={category} type="button" className={filterButton(selectedCategory === category)} onClick={() => setSelectedCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>

          {!loading && !error && (
            <div className="flex items-center justify-between gap-4 mb-6 text-sm text-ysse-muted">
              <p>Showing <strong className="text-ysse-ink">{filteredEvents.length}</strong> of <strong className="text-ysse-ink">{events.length}</strong> events</p>
              {(selectedCategory !== 'All' || selectedStatus !== 'All' || searchQuery.trim() !== '') && (
                <Button variant="ghost" size="sm" onClick={handleResetFilters}>Clear Filters</Button>
              )}
            </div>
          )}

          {loading ? (
            <LoadingState label="Loading events…" />
          ) : error ? (
            <ErrorState message={error} onRetry={retry} />
          ) : filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} onViewDetails={setActiveEvent} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No Events Found"
              message={events.length === 0 ? 'There are currently no events available.' : 'No events matched your current search or filters.'}
              actionLabel={events.length > 0 ? 'Show All Events' : undefined}
              onAction={events.length > 0 ? handleResetFilters : undefined}
            />
          )}
        </div>
      </section>
      <Modal
        isOpen={Boolean(activeEvent)}
        onClose={() => setActiveEvent(null)}
        title={activeEvent?.title}
        badge={activeEvent?.category}
        subtitle={activeEvent ? `${formatDate(activeEvent.date)} • ${activeEvent.time} • ${activeEvent.venue}` : ''}
        footer={activeEvent && eventStatus(activeEvent) === 'Upcoming' ? (
          <Button to="/contact" variant="primary" size="sm">Register Interest</Button>
        ) : undefined}
      >
        <p>{activeEvent?.fullContent || activeEvent?.description}</p>
      </Modal>
    </div>
  );
}

export default Events;
