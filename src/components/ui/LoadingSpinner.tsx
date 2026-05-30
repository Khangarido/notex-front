export default function LoadingSpinner({ text = 'Ачааллаж байна...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-accent-border border-t-accent animate-spin" />
      <p className="text-sm text-gray-400 dark:text-gray-500">{text}</p>
    </div>
  );
}

export function PageLoading() {
  return (
    <div className="flex items-center justify-center h-full min-h-[60vh]">
      <LoadingSpinner />
    </div>
  );
}
