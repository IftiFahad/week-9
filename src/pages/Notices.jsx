import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import NoticeCard from '../components/NoticeCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import useNotices from '../hooks/useNotices';
import { formatDate } from '../utils/dates';

function Notices() {
  const { notices, loading, error, retry } = useNotices();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNotice, setActiveNotice] = useState(null);
  const categories = useMemo(() => ['All', ...new Set(notices.map((n) => n.category))], [notices]);
  const q = searchQuery.trim().toLowerCase();
  const filteredNotices = notices
    .filter((notice) => {
      const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
      const matchesQuery = !q || notice.title.toLowerCase().includes(q) || notice.description.toLowerCase().includes(q) || notice.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const handleResetFilters = () => { setSelectedCategory('All'); setSearchQuery(''); };
  return (
    <div>
      <PageHeader badge="Announcements" title="Notices & Updates" subtitle="Stay up to date with YSSE internship cohorts, campus ambassador orientations, academy workshops, and community drives." breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Notices' }]} />
      <section className="py-16"><div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col gap-4 mb-6">
          <div className="max-w-md">
            <label htmlFor="notice-search" className="sr-only">Search notices</label>
            <input id="notice-search" type="search" className="w-full px-3.5 py-2.5 border-[1.5px] border-ysse-border rounded-lg bg-white text-ysse-ink focus:border-ysse-flag focus:outline-none focus:ring-3 focus:ring-ysse-flag/20 transition-colors" placeholder="Search notices by title or topic..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notices by category">
            {categories.map((category) => (
              <button key={category} type="button" className={`px-3.5 py-1.5 rounded-full border text-sm font-semibold cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30 ${selectedCategory === category ? 'bg-ysse-flag border-ysse-flag text-white' : 'bg-white border-ysse-border text-ysse-muted hover:border-ysse-flag hover:text-ysse-flag'}`} onClick={() => setSelectedCategory(category)}>{category}</button>
            ))}
          </div>
        </div>
        {!loading && !error && (
          <div className="flex items-center justify-between gap-4 mb-6 text-sm text-ysse-muted">
            <p>Showing <strong className="text-ysse-ink">{filteredNotices.length}</strong> of <strong className="text-ysse-ink">{notices.length}</strong> notices</p>
            {(selectedCategory !== 'All' || searchQuery.trim() !== '') && <Button variant="ghost" size="sm" onClick={handleResetFilters}>Clear Filters</Button>}
          </div>
        )}
        {loading ? <LoadingState label="Loading notices…" /> : error ? <ErrorState message={error} onRetry={retry} /> : filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notice) => <NoticeCard key={notice.id} notice={notice} onReadMore={setActiveNotice} />)}
          </div>
        ) : (
          <EmptyState title="No Notices Found" message={notices.length === 0 ? 'There are currently no notices available.' : 'No notices matched your current search or category filter.'} actionLabel={notices.length > 0 ? 'Show All Notices' : undefined} onAction={notices.length > 0 ? handleResetFilters : undefined} />
        )}
      </div></section>
      <Modal isOpen={Boolean(activeNotice)} onClose={() => setActiveNotice(null)} title={activeNotice?.title} badge={activeNotice?.category} subtitle={activeNotice ? `Published: ${formatDate(activeNotice.date)}` : ''}>
        <p>{activeNotice?.fullContent || activeNotice?.description}</p>
      </Modal>
    </div>
  );
}
export default Notices;
