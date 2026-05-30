'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Commission } from '@/types';
import FilterBar from '@/components/ui/FilterBar';
import PageHeader from '@/components/ui/PageHeader';
import Badge, { seasonLabel } from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { Users, ChevronRight, Calendar } from 'lucide-react';

export default function CommissionsPage() {
  const router = useRouter();
  const [year, setYear] = useState('');
  const [season, setSeason] = useState('');
  const [years, setYears] = useState<number[]>([]);
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { api.reference.years().then(setYears).catch(() => {}); }, []);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await api.commissions.list(year || undefined, season || undefined);
      setCommissions(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Комиссын мэдээлэл ачааллахад алдаа гарлаа');
    } finally { setLoading(false); }
  }, [year, season]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <PageHeader title="Комиссууд" sub={`${commissions.length} комисс`}>
        <FilterBar year={year} season={season} years={years} onYear={setYear} onSeason={setSeason} />
      </PageHeader>

      {error && <div className="mb-4"><ErrorBanner message={error} onRetry={load} /></div>}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card p-5 animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-3" />
              <div className="h-3 bg-muted rounded w-1/2 mb-4" />
              <div className="flex gap-2">
                <div className="h-6 bg-muted rounded-lg w-16" />
                <div className="h-6 bg-muted rounded-lg w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : commissions.length === 0 ? (
        <div className="card"><EmptyState message="Комисс олдсонгүй." /></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {commissions.map(c => (
            <div key={c.id} className="card-hover p-5 cursor-pointer group"
              onClick={() => router.push(`/commissions/${c.id}`)}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600
                                        group-hover:text-accent transition-colors mt-1" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-snug mb-1">
                {c.name}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
                  <Calendar className="w-3 h-3" /> {c.year}
                </span>
                <Badge variant={c.season === 'WINTER' ? 'info' : 'success'} className="text-[10px]">
                  {seasonLabel(c.season)}
                </Badge>
                <Badge variant="muted" className="text-[10px]">{c.totalMembers} гишүүн</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
