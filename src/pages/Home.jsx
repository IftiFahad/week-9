import { useState } from 'react';
import Button from '../components/Button';
import ProgramCard from '../components/ProgramCard';
import NoticeCard from '../components/NoticeCard';
import EventCard from '../components/EventCard';
import Modal from '../components/Modal';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { programs } from '../data/programs';
import useNotices from '../hooks/useNotices';
import useEvents from '../hooks/useEvents';
import { formatDate, isUpcomingEvent } from '../utils/dates';
import heroPhoto from '../assets/images/ysse-hero.jpg';
import aboutPhoto from '../assets/images/ysse-about.jpg';

/**
 * Home page presenting the YSSE overview, featured programs, latest notices, upcoming events, and CTAs.
 */
function Home() {
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { notices, loading: noticesLoading, error: noticesError, retry: retryNotices } = useNotices();
  const { events, loading: eventsLoading, error: eventsError, retry: retryEvents } = useEvents();

  const featuredPrograms = programs.slice(0, 3);
  const latestNotices = [...notices].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  const upcomingEvents = events.filter(isUpcomingEvent).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="py-16 lg:py-18 bg-gradient-to-br from-ysse-mint via-[#e1f5e7] to-[#ecfce5] border-b border-ysse-border">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#dcf7d0] text-ysse-flag text-xs font-bold tracking-wide mb-4">
              Stage of Innovation &bull; Est. 2015
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ysse-ink leading-[1.14] mb-4">
              Empowering Youth to Build Social Impact &amp; Leadership
            </h1>
            <p className="text-base sm:text-lg text-ysse-muted leading-relaxed max-w-[56ch] mb-7">
              Youth School for Social Entrepreneurs (YSSE) is a youth-led global
              platform advancing social entrepreneurship, skill development,
              and community transformation across more than 36 countries.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Button to="/programs" variant="primary" size="lg">
                Explore Programs
              </Button>
              <Button to="/about" variant="outline" size="lg">
                About YSSE
              </Button>
            </div>
          </div>

          <div>
            <img
              src={heroPhoto}
              alt="YSSE members wearing green YSSE team polos at an interactive gathering"
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* 2. About YSSE Preview */}
      <section className="py-16 lg:py-18 bg-ysse-mint border-b border-ysse-border">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 items-center gap-11">
          <div>
            <img
              src={aboutPhoto}
              alt="YSSE leadership and volunteers collaborating"
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-sm"
            />
          </div>
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink leading-tight mb-3.5">
              Empowering Youth With Purpose
            </h2>
            <p className="text-ysse-muted text-base leading-relaxed mb-4">
              Founded in 2015, YSSE works to eradicate extreme poverty, address
              youth unemployment, and foster sustainable community development by
              nurturing socially conscious young entrepreneurs.
            </p>
            <p className="text-ysse-muted text-base leading-relaxed mb-6">
              Through YSSE Academy, Virtual Internships, Youth Ambassadors,
              Charity Hub, and YSSE Shop, young people gain practical mentorship
              and create measurable impact.
            </p>
            <Button to="/about" variant="secondary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Featured Programs */}
      <section className="py-16 lg:py-18">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-9">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
                Flagship Initiatives
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink leading-tight mb-2">
                Programs &amp; Activities
              </h2>
              <p className="text-ysse-muted text-base">
                Discover opportunities across entrepreneurship, leadership,
                career readiness, and technology.
              </p>
            </div>
            <Button to="/programs" variant="outline">
              Explore All Programs
            </Button>
          </div>

          {featuredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-6 bg-ysse-mint border border-dashed border-ysse-border rounded-xl text-ysse-muted">
              <p>No featured programs are currently available.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Latest Notices */}
      <section className="py-16 lg:py-18 bg-ysse-mint border-y border-ysse-border">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-9">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
                Latest Updates
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink leading-tight mb-2">
                Latest Notices
              </h2>
              <p className="text-ysse-muted text-base">
                Stay informed on cohort openings, workshops, events, and
                community initiatives.
              </p>
            </div>
            <Button to="/notices" variant="outline">
              View All Notices
            </Button>
          </div>

          {noticesLoading ? (
            <LoadingState label="Loading latest notices…" />
          ) : noticesError ? (
            <ErrorState message={noticesError} onRetry={retryNotices} />
          ) : latestNotices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestNotices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} onReadMore={setSelectedNotice} />
              ))}
            </div>
          ) : (
            <EmptyState title="No Notices Yet" message="No recent notices are available at this moment." />
          )}
        </div>
      </section>

      {/* 5. Upcoming Events */}
      <section className="py-16 lg:py-18">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-9">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
                Calendar &amp; Sessions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink leading-tight mb-2">
                Upcoming Events
              </h2>
              <p className="text-ysse-muted text-base">
                Join upcoming dialogues, pitch showcases, and live cohort
                orientations.
              </p>
            </div>
            <Button to="/events" variant="outline">
              View All Events
            </Button>
          </div>

          {eventsLoading ? (
            <LoadingState label="Loading upcoming events…" />
          ) : eventsError ? (
            <ErrorState message={eventsError} onRetry={retryEvents} />
          ) : upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((eventItem) => (
                <EventCard key={eventItem.id} event={eventItem} onViewDetails={setSelectedEvent} />
              ))}
            </div>
          ) : (
            <EmptyState title="No Upcoming Events" message="No upcoming events are scheduled at this moment." />
          )}
        </div>
      </section>

      {/* 6. Call-to-Action Section */}
      <section className="pb-16 lg:pb-18">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-gradient-to-br from-ysse-flag via-[#157347] to-ysse-leaf text-white rounded-2xl p-7 sm:p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                Ready to Join the Stage of Innovation?
              </h2>
              <p className="text-white/90 max-w-[56ch] text-base">
                Explore our programs to find the right cohort for your journey,
                or reach out directly with partnership and membership inquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Button to="/contact" variant="accent" size="lg">
                Contact Us
              </Button>
              <Button to="/programs" variant="light" size="lg">
                Browse Programs
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedNotice)}
        onClose={() => setSelectedNotice(null)}
        title={selectedNotice?.title}
        badge={selectedNotice?.category}
        subtitle={selectedNotice ? `Published: ${formatDate(selectedNotice.date)}` : ''}
      >
        <p>{selectedNotice?.fullContent || selectedNotice?.description}</p>
      </Modal>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title}
        badge={selectedEvent?.category}
        subtitle={selectedEvent ? `${formatDate(selectedEvent.date)} • ${selectedEvent.time} • ${selectedEvent.venue}` : ''}
        footer={selectedEvent ? <Button to="/contact" variant="primary" size="sm">Register Interest</Button> : undefined}
      >
        <p>{selectedEvent?.fullContent || selectedEvent?.description}</p>
      </Modal>
    </div>
  );
}

export default Home;
