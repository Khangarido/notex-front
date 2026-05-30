'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Student } from '@/types';
import FilterBar from '@/components/ui/FilterBar';
import PageHeader from '@/components/ui/PageHeader';
import Badge, { gradeBadge, seasonLabel } from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import { ChevronRight } from 'lucide-react';

export default function StudentsPage() {
  const router = useRouter();
  const [year, setYear] = useState('');
  const [season, setSeason] = useState('');
  const [search, setSearch] = useState('');
  const [years, setYears] = useState<number[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { api.reference.years().then(setYears).catch(() => {}); }, []);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = search.trim()
        ? await api.students.search(search.trim(), year || undefined, season || undefined)
        : await api.students.list(year || undefined, season || undefined);
      setStudents(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Оюутны мэдээлэл ачааллахад алдаа гарлаа');
    } finally { setLoading(false); }
  }, [year, season, search]);

  useEffect(() => {
    const t = setTimeout(() => load(), search ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, search]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader title="Оюутнууд" sub={`${students.length.toLocaleString()} оюутан олдлоо`}>
        <FilterBar year={year} season={season} years={years}
          onYear={setYear} onSeason={setSeason}
          searchValue={search} onSearch={setSearch}
          searchPlaceholder="Нэрээр хайх…" />
      </PageHeader>

      {error && <div className="mb-4"><ErrorBanner message={error} onRetry={load} /></div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-muted/50">
                <th className="th">Оюутан</th>
                <th className="th">Бүртгэлийн №</th>
                <th className="th">Мэргэжил</th>
                <th className="th">ДҮД</th>
                <th className="th">Жил</th>
                <th className="th">Улирал</th>
                <th className="th w-8" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="td">
                          <div className="h-4 bg-muted rounded-lg animate-pulse w-24" />
                        </td>
                      ))}
                    </tr>
                  ))
                : students.map(s => (
                    <tr key={s.id} className="tr-hover" onClick={() => router.push(`/students/${s.id}`)}>
                      <td className="td">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-accent-light text-accent text-xs font-bold
                                          flex items-center justify-center shrink-0">
                            {s.fullName.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-gray-100">{s.fullName}</span>
                        </div>
                      </td>
                      <td className="td font-mono text-gray-500 dark:text-gray-400">{s.registration}</td>
                      <td className="td">
                        <span className="max-w-[160px] inline-block truncate text-gray-700 dark:text-gray-300">
                          {s.major}
                        </span>
                      </td>
                      <td className="td">
                        <span className={`font-semibold ${s.gpa >= 3.5 ? 'text-emerald-600 dark:text-emerald-400'
                          : s.gpa >= 2.5 ? 'text-amber-600 dark:text-amber-400' : 'text-red-500'}`}>
                          {s.gpa.toFixed(2)}
                        </span>
                      </td>
                      <td className="td text-gray-500 dark:text-gray-400">{s.graduationYear}</td>
                      <td className="td">
                        <Badge variant={s.season === 'WINTER' ? 'info' : 'success'}>
                          {seasonLabel(s.season)}
                        </Badge>
                      </td>
                      <td className="td">
                        <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                      </td>
                    </tr>
                  ))
              }
            </tbody>
          </table>
          {!loading && students.length === 0 && (
            <EmptyState message="Оюутан олдсонгүй. Шүүлтүүр эсвэл хайлтаа өөрчилнө үү." />
          )}
        </div>
      </div>
    </div>
  );
}
