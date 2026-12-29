import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { programs } from '../data/programs';

/**
 * Dynamic program details page reading :id from URL params.
 */
function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find((item) => String(item.id) === id);

  if (!program) {
    return (
      <div>
        <PageHeader
          badge="Not Found"
          title="Program Not Found"
          subtitle="We could not locate a program matching the requested ID."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Programs', to: '/programs' },
            { label: 'Unavailable' },
          ]}
        />

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-5">
            <div className="text-center py-12 px-6 bg-ysse-mint border border-dashed border-ysse-border rounded-xl">
              <h2 className="text-2xl font-bold text-ysse-ink mb-2">
                Invalid or Missing Program ID
              </h2>
              <p className="text-ysse-muted mb-6">
                No program exists for ID{' '}
                <code className="px-1.5 py-0.5 rounded bg-white border border-ysse-border text-ysse-flag font-mono text-sm">
                  {id}
                </code>
                . Please return to the Programs directory to browse available
                tracks.
              </p>
              <Button to="/programs" variant="primary">
                Back to Programs
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        badge={program.category}
        title={program.title}
        subtitle={`${program.duration} • ${program.format}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Programs', to: '/programs' },
          { label: program.title },
        ]}
      />

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.45fr_0.85fr] gap-8 items-start">
          <div>
            <div className="rounded-xl overflow-hidden border border-ysse-border mb-6 shadow-xs">
              <img
                src={program.image}
                alt={program.title}
                className="w-full max-h-96 object-cover block"
              />
            </div>

            <div className="bg-white border border-ysse-border rounded-xl p-6.5 shadow-xs">
              <h2 className="text-xl font-bold text-ysse-ink mb-3">
                About This Program
              </h2>
              <p className="text-ysse-muted leading-relaxed mb-6">
                {program.fullDescription}
              </p>

              <h3 className="text-lg font-bold text-ysse-ink mb-3">
                Key Program Highlights
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-ysse-muted">
                {program.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside>
            <div className="bg-white border border-ysse-border rounded-xl p-6.5 shadow-xs">
              <h3 className="text-lg font-bold text-ysse-ink mb-4">
                Program Overview
              </h3>
              <dl className="mb-6 divide-y divide-ysse-border">
                <div className="py-3 first:pt-0">
                  <dt className="text-xs uppercase tracking-wider text-ysse-muted font-bold">
                    Category
                  </dt>
                  <dd className="mt-1 font-semibold text-ysse-ink">
                    {program.category}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs uppercase tracking-wider text-ysse-muted font-bold">
                    Duration
                  </dt>
                  <dd className="mt-1 font-semibold text-ysse-ink">
                    {program.duration}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs uppercase tracking-wider text-ysse-muted font-bold">
                    Format
                  </dt>
                  <dd className="mt-1 font-semibold text-ysse-ink">
                    {program.format}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs uppercase tracking-wider text-ysse-muted font-bold">
                    Eligibility
                  </dt>
                  <dd className="mt-1 font-semibold text-ysse-ink">
                    {program.eligibility}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3">
                <Button to="/contact" variant="primary">
                  Inquire About Program
                </Button>
                <Button to="/programs" variant="outline">
                  Back to Programs
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default ProgramDetails;
