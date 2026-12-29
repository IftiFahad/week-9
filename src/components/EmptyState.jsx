import Button from './Button';

function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="text-center py-12 px-6 bg-ysse-mint border border-dashed border-ysse-border rounded-xl">
      <h3 className="text-lg font-bold text-ysse-ink mb-2">{title}</h3>
      <p className="text-ysse-muted mb-5">{message}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
