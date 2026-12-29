import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ProgramCard from '../components/ProgramCard';
import Button from '../components/Button';
import { programs, PROGRAM_CATEGORIES } from '../data/programs';

/**
 * Programs catalog page displaying YSSE learning and engagement tracks with category filtering.
 */
function Programs() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPrograms =
    selectedCategory === 'All'
      ? programs
      : programs.filter((program) => program.category === selectedCategory);

  return (
    <div>
      <PageHeader
        badge="Opportunities"
        title="YSSE Programs"
        subtitle="Explore our training, leadership, entrepreneurship, virtual internship, community engagement, and digital innovation tracks."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Programs' }]}
      />

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-6">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter programs by category"
            >
              {PROGRAM_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`px-3.5 py-1.5 rounded-full border text-sm font-semibold cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-flag/30 ${
                    selectedCategory === category
                      ? 'bg-ysse-flag border-ysse-flag text-white'
                      : 'bg-white border-ysse-border text-ysse-muted hover:border-ysse-flag hover:text-ysse-flag'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mb-6 text-sm text-ysse-muted">
            <p>
              Showing <strong className="text-ysse-ink">{filteredPrograms.length}</strong> of{' '}
              <strong className="text-ysse-ink">{programs.length}</strong> programs
            </p>
            {selectedCategory !== 'All' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCategory('All')}
              >
                Show All Categories
              </Button>
            )}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-6 bg-ysse-mint border border-dashed border-ysse-border rounded-xl">
              <h3 className="text-lg font-bold text-ysse-ink mb-2">
                No Programs Available
              </h3>
              <p className="text-ysse-muted mb-5">
                {programs.length === 0
                  ? 'No programs are currently listed in the portal.'
                  : `No programs were found under "${selectedCategory}".`}
              </p>
              {programs.length > 0 && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedCategory('All')}
                >
                  Reset Category Filter
                </Button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Programs;
