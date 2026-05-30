'use client';

import { useEffect, useState, useCallback } from 'react';
import { Users, GraduationCap, BookOpen, TrendingUp, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { DashboardSummary, CommissionStats, TeacherStrictnessStats } from '@/types';
import StatCard from '@/components/ui/StatCard';
import FilterBar from '@/components/ui/FilterBar';
import PageHeader from '@/components/ui/PageHeader';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import GradeDistributionChart from '@/components/charts/GradeDistributionChart';
import CommissionComparisonChart from '@/components/charts/CommissionComparisonChart';
import Badge, { gradeBadge } from '@/components/ui/Badge';
import ErrorBanner from '@/components/ui/ErrorBanner';

export default function DashboardPage() {
  const [year, setYear] = useState('');
  const [season, setSeason] = useState('');
  const [years, setYears] = useState<number[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [commissions, setCommissions] = useState<CommissionStats[]>([]);
  const [strict, setStrict] = useState<TeacherStrictnessStats[]>([]);
  const [lenient, setLenient] = useState<TeacherStrictnessStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.reference.years().then(setYears).catch(() => {});
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [s, c, st, ln] = await Promise.all([
        api.analytics.summary(year || undefined, season || undefined),
        api.analytics.commissionComparison(year || undefined, season || undefined),
        api.analytics.strictTeachers(3, year || undefined, season || undefined),
        api.analytics.lenientTeachers(3, year || undefined, season || undefined),
      ]);
      setSummary(s);
      setCommissions(c);
      setStrict(st);
      setLenient(ln);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [year, season]);

  useEffect(() => { load(); }, [load]);

  if (loading && !summary) return <PageLoading />;

  const gradeEntries = summary
    ? Object.entries(summary.letterGradeDistribution).sort((a, b) => a[0].localeCompare(b[0]))
    : [];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <PageHeader
        title="Dashboard"
        sub="Overview of diploma defense results and analytics"
      >
        <FilterBar
          year={year} season={season} years={years}
          onYear={setYear} onSeason={setSeason}
        />
      </PageHeader>

      {error && (
        <div className="mb-6">
          <ErrorBanner message={error} onRetry={load} />
        </div>
      )}

      {/* Stat cards */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Students" value={summary.totalStudents.toLocaleString()} icon={GraduationCap} accent />
          <StatCard label="Commissions"    value={summary.totalCommissions.toLocaleString()} icon={BookOpen} />
          <StatCard label="Teachers"       value={summary.totalTeachers.toLocaleString()} icon={Users} />
          <StatCard label="Avg Score"      value={summary.averageTotalScore.toFixed(2)} sub="out of 100 points" icon={TrendingUp} />
        </div>
      )}

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="card p-5 lg:col-span-1">
          <h2 className="section-title mb-1">Grade Distribution</h2>
          <p className="section-sub mb-4">By letter grade</p>
          {summary && Object.keys(summary.letterGradeDistribution).length > 0
            ? <GradeDistributionChart distribution={summary.letterGradeDistribution} />
            : <div className="flex flex-col gap-2 py-4">
                {gradeEntries.map(([g, count]) => (
                  <div key={g} className="flex items-center gap-3">
                    <Badge variant={gradeBadge(g)} className="w-8 justify-center">{g}</Badge>
                    <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                      <div className="h-2 rounded-full bg-accent"
                        style={{ width: `${(count / (summary?.totalStudents || 1)) * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-500 w-12 text-right">{count}</span>
                  </div>
                ))}
              </div>
          }
        </div>

        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title">Commission Comparison</h2>
              <p className="section-sub">Average total score per commission</p>
            </div>
            <Link href="/analytics" className="btn-ghost text-xs flex items-center gap-1">
              Full view <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {commissions.length > 0
            ? <CommissionComparisonChart data={commissions.slice(0, 12)} />
            : <div className="text-sm text-gray-400 text-center py-16">No data</div>
          }
        </div>
      </div>

      {/* Strict vs Lenient teachers */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                Strictest Teachers
              </h2>
              <p className="section-sub">Consistently score below peer average</p>
            </div>
            <Link href="/analytics" className="btn-ghost text-xs flex items-center gap-1">
              Ranking <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2">
            {strict.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-red-500 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400 truncate">{t.department}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-red-500">{t.avgDeviation.toFixed(2)}</p>
                  <p className="text-[10px] text-gray-400">deviation</p>
                </div>
              </div>
            ))}
            {strict.length === 0 && !error && <p className="text-sm text-gray-400 text-center py-8">No data</p>}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                Most Lenient Teachers
              </h2>
              <p className="section-sub">Consistently score above peer average</p>
            </div>
            <Badge variant="success" className="text-[10px]">Top 3</Badge>
          </div>
          <div className="space-y-2">
            {lenient.map((t, i) => (
              <div key={t.teacherId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{t.teacherName}</p>
                  <p className="text-xs text-gray-400 truncate">{t.department}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-emerald-500">+{t.avgDeviation.toFixed(2)}</p>
                  <p className="text-[10px] text-gray-400">deviation</p>
                </div>
              </div>
            ))}
            {lenient.length === 0 && !error && <p className="text-sm text-gray-400 text-center py-8">No data</p>}
          </div>
        </div>
      </div>

      {/* Grade breakdown */}
      {summary && gradeEntries.length > 0 && (
        <div className="card p-5 mt-5">
          <h2 className="section-title mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" /> Grade Breakdown
          </h2>
          <div className="flex flex-wrap gap-4">
            {gradeEntries.map(([g, count]) => {
              const pct = ((count / summary.totalStudents) * 100).toFixed(1);
              return (
                <div key={g} className="flex-1 min-w-[120px] rounded-2xl border border-border p-4 text-center hover:border-accent-border transition-colors">
                  <Badge variant={gradeBadge(g)} className="text-base px-3 py-1 mb-2">{g}</Badge>
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{pct}% of total</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
