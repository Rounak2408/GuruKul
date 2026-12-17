import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

export function LoadingState({ label = 'Loading institutional records…' }: { label?: string }) {
  return (
    <div
      className="flex min-h-[260px] flex-col items-center justify-center gap-4 px-6 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5E1D8] border-t-[#14243A]" />
      <p className="text-xs uppercase tracking-[0.18em] text-[#5C646E]">{label}</p>
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load this section',
  message = 'Please try again shortly or contact the Gurukul Central School office directly.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="mx-auto my-12 max-w-lg border border-[#E5E1D8] bg-[#F7F5EF] p-8 text-center"
      role="alert"
    >
      <AlertCircle className="mx-auto h-6 w-6 text-[#9B2C2C]" aria-hidden="true" />
      <h3 className="mt-3 font-editorial text-2xl font-medium text-[#14243A]">{title}</h3>
      <p className="mt-2 text-sm text-[#5C646E]">{message}</p>
      {onRetry && (
        <div className="mt-5">
          <Button variant="primary" size="sm" onClick={onRetry}>
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}
