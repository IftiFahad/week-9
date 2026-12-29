import Button from './Button';

function ErrorState({ message, onRetry }) {
  return (
    <div className="text-center py-12 px-6 bg-white border border-dashed border-red-300 rounded-xl" role="alert">
      <h3 className="text-lg font-bold text-ysse-ink mb-2">Something went wrong</h3>
      <p className="text-ysse-muted mb-5">{message}</p>
      {onRetry && (
        <Button variant="primary" size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
