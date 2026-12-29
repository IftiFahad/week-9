function LoadingState({ label = 'Loading…' }) {
  return (
    <div role="status" aria-live="polite">
      <p className="text-sm font-semibold text-ysse-flag mb-4">{label}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-hidden="true">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white border border-ysse-border rounded-xl p-5.5 animate-pulse">
            <div className="h-6 w-28 bg-ysse-mint-deep rounded-full mb-4" />
            <div className="h-5 w-4/5 bg-ysse-mint-deep rounded mb-3" />
            <div className="h-4 w-full bg-ysse-mint rounded mb-2" />
            <div className="h-4 w-2/3 bg-ysse-mint rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingState;
