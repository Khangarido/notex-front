'use client';

import { useEffect, useState, useCallback } from 'react';
import { api } from '@/lib/api';
import { Teacher } from '@/types';
import PageHeader from '@/components/ui/PageHeader';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import ErrorBanner from '@/components/ui/ErrorBanner';

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeOnly, setActiveOnly] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await api.teachers.list(activeOnly);
      setTeachers(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Багшийн мэдээлэл ачааллахад алдаа гарлаа');
    } finally { setLoading(false); }
  }, [activeOnly]);

  useEffect(() => { load(); }, [load]);

  const filtered = teachers.filter(t =>
    !search || t.fullName.toLowerCase().includes(search.toLowerCase()) ||
    t.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <PageHeader title="Багш нар" sub={`${filtered.length.toLocaleString()} багш`}>
        <div className="flex items-center gap-2">
          <div className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Багш хайх…" className="input pl-9 w-56" />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <button onClick={() => setActiveOnly(!activeOnly)}
            className={`btn-ghost border ${activeOnly
              ? 'border-accent-border text-accent bg-accent-light'
              : 'border-[var(--color-border)]'}`}>
            {activeOnly ? 'Зөвхөн идэвхтэй' : 'Бүх багш'}
          </button>
        </div>
      </PageHeader>

      {error && <div className="mb-4"><ErrorBanner message={error} onRetry={load} /></div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-muted/50">
                <th className="th">Багш</th>
                <th className="th">Тэнхим</th>
                <th className="th">Зэрэг</th>
                <th className="th">Мэргэшил</th>
                <th className="th">Жил</th>
                <th className="th">Төлөв</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="td">
                          <div className="h-4 bg-muted rounded-lg animate-pulse w-28" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map(t => (
                    <tr key={t.id} className="hover:bg-muted/50 transition-colors">
                      <td className="td">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-accent-light text-accent text-xs font-bold
                                          flex items-center justify-center shrink-0">
                            {t.fullName.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-gray-100">{t.fullName}</span>
                        </div>
                      </td>
                      <td className="td text-gray-600 dark:text-gray-400">{t.department}</td>
                      <td className="td"><Badge variant="accent">{t.rank}</Badge></td>
                      <td className="td text-gray-500 dark:text-gray-400">
                        <span className="max-w-[180px] inline-block truncate">{t.specialization}</span>
                      </td>
                      <td className="td text-gray-500 dark:text-gray-400">{t.yearsWorked} жил</td>
                      <td className="td">
                        <Badge variant={t.active ? 'success' : 'muted'}>
                          {t.active ? 'Идэвхтэй' : 'Идэвхгүй'}
                        </Badge>
                      </td>
                    </tr>
                  ))
              }
            </tbody>
          </table>
          {!loading && filtered.length === 0 && <EmptyState message="Багш олдсонгүй." />}
        </div>
      </div>
    </div>
  );
}
