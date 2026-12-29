import Button from '../components/Button';

/**
 * Custom 404 Not Found page for unmatched routes.
 */
function NotFound() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center py-14 px-6 bg-ysse-mint border border-dashed border-ysse-border rounded-xl">
          <span className="inline-block text-5xl sm:text-7xl font-black text-ysse-flag leading-none mb-3">
            404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink mb-3">
            Page Not Found
          </h1>
          <p className="max-w-[52ch] mx-auto text-ysse-muted mb-7 leading-relaxed">
            The route you visited does not exist in the YSSE Main Portal. Check
            the URL or return to one of the main portal sections below.
          </p>
          <div className="flex justify-center flex-wrap gap-3.5">
            <Button to="/" variant="primary" size="lg">
              Back to Home
            </Button>
            <Button to="/programs" variant="outline" size="lg">
              Explore Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
