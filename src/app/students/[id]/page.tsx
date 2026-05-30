'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { StudentGradeDetail } from '@/types';
import Badge, { gradeBadge, seasonLabel } from '@/components/ui/Badge';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import { ArrowLeft, User, BookOpen, Star, Users } from 'lucide-react';

interface ScoreStage {
  label: string;
  score: number;
  max: number;
  color: string;
}

function ScoreBar({ label, score, max, color }: ScoreStage) {
  const pct = (score / max) * 100;
  return (
    <div className="flex items-center gap-4">
      <div className="w-36 shrink-0">
        <p className="text-xs font-medium text-gray-600">{label}</p>
        <p className="text-[10px] text-gray-400">max {max} pts</p>
      </div>
      <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
        <div
          className="h-2.5 rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div className="w-20 text-right shrink-0">
        <span className="text-sm font-bold text-gray-900">{score.toFixed(2)}</span>
        <span className="text-xs text-gray-400"> / {max}</span>
      </div>
    </div>
  );
}

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [detail, setDetail] = useState<StudentGradeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.students.grade(id)
      .then(setDetail)
      .catch(e => setError(e.message || 'Failed to load student'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoading />;
  if (error) return (
    <div className="p-6">
      <button onClick={() => router.back()} className="btn-ghost mb-4 flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <div className="card p-8 text-center">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    </div>
  );
  if (!detail) return null;

  const { student, grade, advisorName, reviewerName, topicTitle, commissionName, memberScores } = detail;

  const stages: ScoreStage[] = [
    { label: 'Advisor Score',     score: grade.advisorScore,      max: 15, color: '#10B981' },
    { label: 'First Review',      score: grade.firstReviewScore,  max: 20, color: '#6366F1' },
    { label: 'Preliminary',       score: grade.preliminaryScore,  max: 25, color: '#F59E0B' },
    { label: 'Real Defense (avg)',score: grade.realDefenseAvg,    max: 35, color: '#8B5CF6' },
    { label: 'Reviewer Score',    score: grade.reviewerScore,     max: 5,  color: '#EC4899' },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Back */}
      <button onClick={() => router.back()} className="btn-ghost mb-5 flex items-center gap-2 -ml-1">
        <ArrowLeft className="w-4 h-4" /> Back to Students
      </button>

      {/* Student header */}
      <div className="card p-6 mb-5 bg-gradient-to-r from-accent/5 to-purple-500/5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-purple-600
                          text-white text-xl font-bold flex items-center justify-center shrink-0">
            {student.fullName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-900">{student.fullName}</h1>
              <Badge variant={gradeBadge(grade.letterGrade)} className="text-sm px-3 py-1">
                Grade {grade.letterGrade}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mb-3">{student.registration} · {student.major}</p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs bg-white border border-border rounded-lg px-2.5 py-1.5 text-gray-600">
                <User className="w-3 h-3" /> GPA {student.gpa.toFixed(2)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-white border border-border rounded-lg px-2.5 py-1.5 text-gray-600">
                <BookOpen className="w-3 h-3" /> {student.graduationYear}
              </span>
              <Badge variant={student.season === 'WINTER' ? 'info' : 'success'}>
                {seasonLabel(student.season)}
              </Badge>
              {commissionName && (
                <span className="inline-flex items-center gap-1.5 text-xs bg-white border border-border rounded-lg px-2.5 py-1.5 text-gray-600">
                  <Users className="w-3 h-3" /> {commissionName}
                </span>
              )}
            </div>
          </div>
          <div className="text-center shrink-0 bg-white rounded-2xl border border-border px-6 py-4 shadow-card">
            <p className="text-4xl font-black text-gray-900">{grade.totalScore.toFixed(1)}</p>
            <p className="text-xs text-gray-400 mt-0.5">/ 100 points</p>
            <div className="mt-2 w-full bg-muted rounded-full h-1.5 overflow-hidden">
              <div
                className="h-1.5 rounded-full bg-accent"
                style={{ width: `${grade.totalScore}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Score breakdown */}
        <div className="card p-5 lg:col-span-2">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <Star className="w-4 h-4 text-accent" /> Score Breakdown
          </h2>
          <p className="section-sub mb-5">5-stage evaluation</p>
          <div className="space-y-4">
            {stages.map(s => <ScoreBar key={s.label} {...s} />)}
            <div className="border-t border-border pt-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-600">Total Score</span>
              <div className="text-right">
                <span className="text-xl font-black text-gray-900">{grade.totalScore.toFixed(2)}</span>
                <span className="text-sm text-gray-400"> / 100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="space-y-4">
          {/* Meta */}
          <div className="card p-5">
            <h2 className="section-title mb-3">Details</h2>
            <dl className="space-y-2.5">
              {[
                { label: 'Defense Date', value: grade.defenseDate },
                { label: 'Advisor',      value: advisorName || '—' },
                { label: 'Reviewer',     value: reviewerName || '—' },
                { label: 'Commission',   value: commissionName || '—' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{label}</dt>
                  <dd className="text-sm font-medium text-gray-800 mt-0.5 truncate">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Topic */}
          {topicTitle && (
            <div className="card p-5">
              <h2 className="section-title mb-2">Topic</h2>
              <p className="text-sm text-gray-700 leading-relaxed">{topicTitle}</p>
            </div>
          )}
        </div>
      </div>

      {/* Member scores */}
      {memberScores.length > 0 && (
        <div className="card p-5 mt-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" /> Commission Member Scores
          </h2>
          <p className="section-sub mb-4">Individual real defense scores (max 35 pts)</p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="th">Member</th>
                  <th className="th">Type</th>
                  <th className="th">Role</th>
                  <th className="th text-right">Score / 35</th>
                  <th className="th">Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {memberScores.map((m, i) => (
                  <tr key={`${m.memberId}-${i}`} className="hover:bg-muted/50 transition-colors">
                    <td className="td font-medium text-gray-900">{m.memberName}</td>
                    <td className="td">
                      <Badge variant={m.memberType === 'Дотоод багш' ? 'accent' : 'info'}>
                        {m.memberType}
                      </Badge>
                    </td>
                    <td className="td text-gray-500">{m.role}</td>
                    <td className="td text-right font-bold text-gray-900">{m.realDefenseScore.toFixed(2)}</td>
                    <td className="td w-40">
                      <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-1.5 rounded-full bg-accent"
                          style={{ width: `${(m.realDefenseScore / 35) * 100}%` }}
                        />
                      </div>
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
