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

  useEffect(() => {
    api.reference.years().then(setYears).catch(() => {});
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [r, c] = await Promise.all([
        api.analytics.teacherRanking(year || undefined, season || undefined),
        api.analytics.commissionComparison(year || undefined, season || undefined),
      ]);
      setRanking(r);
      setCommissions(c);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }, [year, season]);

  useEffect(() => { load(); }, [load]);

  if (loading && ranking.length === 0) return <PageLoading />;

  const sorted = [...ranking].sort((a, b) => a.avgDeviation - b.avgDeviation);
  const strictest = sorted.slice(0, 5);
  const lenient = [...sorted].reverse().slice(0, 5);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader title="Analytics" sub="Teacher strictness, grade distribution and commission performance">
        <FilterBar
          year={year} season={season} years={years}
          onYear={setYear} onSeason={setSeason}
        />
      </PageHeader>

      {error && <div className="mb-6"><ErrorBanner message={error} onRetry={load} /></div>}

      {/* Top cards */}
      <div className="grid sm:grid-cols-2 gap-5 mb-6">
        {/* Top strict */}
        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-red-400" /> Top 5 Strictest
          </h2>
          <p className="section-sub mb-4">Consistently score below peer average (negative deviation)</p>
          <div className="space-y-2">
            {strictest.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-red-500 text-xs font-bold
                                 flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400">{t.department} · {t.evaluationCount} evals</p>
                </div>
                <div className="text-right shrink-0 space-y-0.5">
                  <p className="text-sm font-bold text-red-500">{t.avgDeviation.toFixed(3)}</p>
                  <p className="text-[10px] text-gray-400">avg {t.averageScoreGiven.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top lenient */}
        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Top 5 Most Lenient
          </h2>
          <p className="section-sub mb-4">Consistently score above peer average (positive deviation)</p>
          <div className="space-y-2">
            {lenient.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold
                                 flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400">{t.department} · {t.evaluationCount} evals</p>
                </div>
                <div className="text-right shrink-0 space-y-0.5">
                  <p className="text-sm font-bold text-emerald-500">+{t.avgDeviation.toFixed(3)}</p>
                  <p className="text-[10px] text-gray-400">avg {t.averageScoreGiven.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full teacher ranking chart */}
      <div className="card p-5 mb-6">
        <h2 className="section-title mb-1 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-accent" /> Full Teacher Strictness Ranking
        </h2>
        <p className="section-sub mb-5">
          Red = strict (below peer avg) · Green = lenient (above peer avg) · Reference line = neutral
        </p>
        {ranking.length > 0
          ? <TeacherRankingChart data={ranking} />
          : <div className="text-center text-sm text-gray-400 py-16">No data available</div>
        }
      </div>

      {/* Commission comparison */}
      <div className="card p-5 mb-6">
        <h2 className="section-title mb-1">Commission Score Comparison</h2>
        <p className="section-sub mb-5">Average total score per commission · dashed line = overall average</p>
        {commissions.length > 0
          ? <CommissionComparisonChart data={commissions} />
          : <div className="text-center text-sm text-gray-400 py-16">No data available</div>
        }
      </div>

      {/* Commission stats table */}
      {commissions.length > 0 && (
        <div className="card p-5">
          <h2 className="section-title mb-4">Commission Stats Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="th">Commission</th>
                  <th className="th">Year</th>
                  <th className="th">Season</th>
                  <th className="th text-right">Students</th>
                  <th className="th text-right">Avg Score</th>
                  <th className="th text-right">Min</th>
                  <th className="th text-right">Max</th>
                  <th className="th text-right">Avg Defense</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {commissions
                  .sort((a, b) => b.averageTotalScore - a.averageTotalScore)
                  .map(c => (
                    <tr key={c.commissionId} className="hover:bg-muted/50 transition-colors">
                      <td className="td font-medium text-gray-900">{c.commissionName}</td>
                      <td className="td text-gray-500">{c.year}</td>
                      <td className="td">
                        <Badge variant={c.season === 'WINTER' ? 'info' : 'success'}>
                          {c.season === 'WINTER' ? 'Өвөл' : 'Хавар'}
                        </Badge>
                      </td>
                      <td className="td text-right">{c.studentCount}</td>
                      <td className="td text-right font-bold text-gray-900">{c.averageTotalScore.toFixed(2)}</td>
                      <td className="td text-right text-red-500">{c.minTotalScore.toFixed(1)}</td>
                      <td className="td text-right text-emerald-600">{c.maxTotalScore.toFixed(1)}</td>
                      <td className="td text-right text-accent">{c.averageRealDefenseAvg.toFixed(2)}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full ranking table */}
      {ranking.length > 0 && (
        <div className="card p-5 mt-5">
          <h2 className="section-title mb-4">Teacher Evaluation Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="th">#</th>
                  <th className="th">Teacher</th>
                  <th className="th">Department</th>
                  <th className="th text-right">Evaluations</th>
                  <th className="th text-right">Avg Given</th>
                  <th className="th text-right">Peer Avg</th>
                  <th className="th text-right">Deviation</th>
                  <th className="th">Bias</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sorted.map((t, i) => (
                  <tr key={t.teacherId} className="hover:bg-muted/50 transition-colors">
                    <td className="td text-gray-400">{i + 1}</td>
                    <td className="td font-medium text-gray-900">{t.teacherName}</td>
                    <td className="td text-gray-500">{t.department}</td>
                    <td className="td text-right">{t.evaluationCount}</td>
                    <td className="td text-right font-semibold">{t.averageScoreGiven.toFixed(2)}</td>
                    <td className="td text-right text-gray-500">{t.peerAverage.toFixed(2)}</td>
                    <td className={`td text-right font-bold ${t.avgDeviation < 0 ? 'text-red-500' : 'text-emerald-600'}`}>
                      {t.avgDeviation > 0 ? '+' : ''}{t.avgDeviation.toFixed(3)}
                    </td>
                    <td className="td">
                      <Badge variant={t.avgDeviation < -1 ? 'danger' : t.avgDeviation < 0 ? 'warning' : t.avgDeviation < 1 ? 'success' : 'info'}>
                        {t.avgDeviation < -1 ? 'Very Strict' : t.avgDeviation < 0 ? 'Strict' : t.avgDeviation < 1 ? 'Lenient' : 'Very Lenient'}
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
