interface PageHeaderProps {
  title: string;
  sub?: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, sub, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">{title}</h1>
        {sub && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{sub}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
