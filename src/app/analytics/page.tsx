'use client';

import { useEffect, useState, useCallback } from 'react';
import { api } from '@/lib/api';
import { TeacherStrictnessStats, CommissionStats } from '@/types';
import FilterBar from '@/components/ui/FilterBar';
import PageHeader from '@/components/ui/PageHeader';
import Badge from '@/components/ui/Badge';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import ErrorBanner from '@/components/ui/ErrorBanner';
import TeacherRankingChart from '@/components/charts/TeacherRankingChart';
import CommissionComparisonChart from '@/components/charts/CommissionComparisonChart';
import { TrendingDown, TrendingUp, BarChart3 } from 'lucide-react';

export default function AnalyticsPage() {
  const [year, setYear] = useState('');
  const [season, setSeason] = useState('');
  const [years, setYears] = useState<number[]>([]);
  const [ranking, setRanking] = useState<TeacherStrictnessStats[]>([]);
  const [commissions, setCommissions] = useState<CommissionStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { api.reference.years().then(setYears).catch(() => {}); }, []);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [r, c] = await Promise.all([
        api.analytics.teacherRanking(year || undefined, season || undefined),
        api.analytics.commissionComparison(year || undefined, season || undefined),
      ]);
      setRanking(r); setCommissions(c);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Аналитик мэдээлэл ачааллахад алдаа гарлаа');
    } finally { setLoading(false); }
  }, [year, season]);

  useEffect(() => { load(); }, [load]);

  if (loading && ranking.length === 0) return <PageLoading />;

  const sorted   = [...ranking].sort((a, b) => a.avgDeviation - b.avgDeviation);
  const strictest = sorted.slice(0, 5);
  const lenient   = [...sorted].reverse().slice(0, 5);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader title="Аналитик"
        sub="Багшийн чандчиллал, үнэлгээний тархалт, комиссын гүйцэтгэл">
        <FilterBar year={year} season={season} years={years} onYear={setYear} onSeason={setSeason} />
      </PageHeader>

      {error && <div className="mb-6"><ErrorBanner message={error} onRetry={load} /></div>}

      {/* Top cards */}
      <div className="grid sm:grid-cols-2 gap-5 mb-6">
        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-red-400" /> Хамгийн чанд 5 багш
          </h2>
          <p className="section-sub mb-4">
            Хамтрагчдын дунджаас доогуур дүн тавьдаг (сөрөг хазайлт)
          </p>
          <div className="space-y-2">
            {strictest.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-500 dark:text-red-400
                                 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {t.department} · {t.evaluationCount} үнэлгээ
                  </p>
                </div>
                <div className="text-right shrink-0 space-y-0.5">
                  <p className="text-sm font-bold text-red-500">{t.avgDeviation.toFixed(3)}</p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500">дунд {t.averageScoreGiven.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Хамгийн зөөлөн 5 багш
          </h2>
          <p className="section-sub mb-4">
            Хамтрагчдын дунджаас дээгүүр дүн тавьдаг (эерэг хазайлт)
          </p>
          <div className="space-y-2">
            {lenient.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400
                                 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {t.department} · {t.evaluationCount} үнэлгээ
                  </p>
                </div>
                <div className="text-right shrink-0 space-y-0.5">
                  <p className="text-sm font-bold text-emerald-500">+{t.avgDeviation.toFixed(3)}</p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500">дунд {t.averageScoreGiven.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Teacher ranking chart */}
      <div className="card p-5 mb-6">
        <h2 className="section-title mb-1 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-accent" /> Багшийн чандчиллалын бүрэн эрэмбэлэлт
        </h2>
        <p className="section-sub mb-5">
          Улаан = чанд (дунджаас доош) · Ногоон = зөөлөн (дунджаас дээш) · Лавлагаа шугам = саармаг
        </p>
        {ranking.length > 0
          ? <TeacherRankingChart data={ranking} />
          : <div className="text-center text-sm text-gray-400 dark:text-gray-500 py-16">
              Мэдээлэл байхгүй
            </div>
        }
      </div>

      {/* Commission comparison */}
      <div className="card p-5 mb-6">
        <h2 className="section-title mb-1">Комиссын оноон харьцуулалт</h2>
        <p className="section-sub mb-5">
          Комисс тус бүрийн дундаж нийт оноо · тасархай шугам = нийт дундаж
        </p>
        {commissions.length > 0
          ? <CommissionComparisonChart data={commissions} />
          : <div className="text-center text-sm text-gray-400 dark:text-gray-500 py-16">
              Мэдээлэл байхгүй
            </div>
        }
      </div>

      {/* Commission stats table */}
      {commissions.length > 0 && (
        <div className="card p-5">
          <h2 className="section-title mb-4">Комиссын статистик хүснэгт</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-muted/50">
                  <th className="th">Комисс</th>
                  <th className="th">Жил</th>
                  <th className="th">Улирал</th>
                  <th className="th text-right">Оюутан</th>
                  <th className="th text-right">Дундаж оноо</th>
                  <th className="th text-right">Хамгийн бага</th>
                  <th className="th text-right">Хамгийн их</th>
                  <th className="th text-right">Дундаж хамгаалалт</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {[...commissions].sort((a, b) => b.averageTotalScore - a.averageTotalScore).map(c => (
                  <tr key={c.commissionId} className="hover:bg-muted/50 transition-colors">
                    <td className="td font-medium text-gray-900 dark:text-gray-100">{c.commissionName}</td>
                    <td className="td text-gray-500 dark:text-gray-400">{c.year}</td>
                    <td className="td">
                      <Badge variant={c.season === 'WINTER' ? 'info' : 'success'}>
                        {c.season === 'WINTER' ? 'Өвөл' : 'Хавар'}
                      </Badge>
                    </td>
                    <td className="td text-right">{c.studentCount}</td>
                    <td className="td text-right font-bold text-gray-900 dark:text-gray-50">
                      {c.averageTotalScore.toFixed(2)}
                    </td>
                    <td className="td text-right text-red-500">{c.minTotalScore.toFixed(1)}</td>
                    <td className="td text-right text-emerald-600 dark:text-emerald-400">
                      {c.maxTotalScore.toFixed(1)}
                    </td>
                    <td className="td text-right text-accent">{c.averageRealDefenseAvg.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full ranking table */}
      {ranking.length > 0 && (
        <div className="card p-5 mt-5">
          <h2 className="section-title mb-4">Багшийн үнэлгээний дэлгэрэнгүй</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-muted/50">
                  <th className="th">#</th>
                  <th className="th">Багш</th>
                  <th className="th">Тэнхим</th>
                  <th className="th text-right">Үнэлгээ</th>
                  <th className="th text-right">Дундаж оноо</th>
                  <th className="th text-right">Хамтрагчийн дундаж</th>
                  <th className="th text-right">Хазайлт</th>
                  <th className="th">Хандлага</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {sorted.map((t, i) => (
                  <tr key={t.teacherId} className="hover:bg-muted/50 transition-colors">
                    <td className="td text-gray-400 dark:text-gray-500">{i + 1}</td>
                    <td className="td font-medium text-gray-900 dark:text-gray-100">{t.teacherName}</td>
                    <td className="td text-gray-500 dark:text-gray-400">{t.department}</td>
                    <td className="td text-right">{t.evaluationCount}</td>
                    <td className="td text-right font-semibold">{t.averageScoreGiven.toFixed(2)}</td>
                    <td className="td text-right text-gray-500 dark:text-gray-400">{t.peerAverage.toFixed(2)}</td>
                    <td className={`td text-right font-bold ${t.avgDeviation < 0 ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {t.avgDeviation > 0 ? '+' : ''}{t.avgDeviation.toFixed(3)}
                    </td>
                    <td className="td">
                      <Badge variant={t.avgDeviation < -1 ? 'danger' : t.avgDeviation < 0 ? 'warning' : t.avgDeviation < 1 ? 'success' : 'info'}>
                        {t.avgDeviation < -1 ? 'Маш чанд' : t.avgDeviation < 0 ? 'Чанд' : t.avgDeviation < 1 ? 'Зөөлөн' : 'Маш зөөлөн'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
