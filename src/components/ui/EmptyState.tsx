import { Inbox } from 'lucide-react';

export default function EmptyState({ message = 'No data found.' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
        <Inbox className="w-6 h-6 text-gray-300" />
      </div>
      <p className="text-sm text-gray-400 max-w-xs">{message}</p>
    </div>
  );
}
