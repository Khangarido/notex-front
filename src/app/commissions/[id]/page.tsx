'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Commission } from '@/types';
import Badge, { seasonLabel } from '@/components/ui/Badge';
import { PageLoading } from '@/components/ui/LoadingSpinner';
import { ArrowLeft, Users, Crown, FileText } from 'lucide-react';

export default function CommissionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [commission, setCommission] = useState<Commission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.commissions.get(id)
      .then(setCommission)
      .catch(e => setError(e.message || 'Not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoading />;
  if (error || !commission) return (
    <div className="p-6">
      <button onClick={() => router.back()} className="btn-ghost mb-4 flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <div className="card p-8 text-center">
        <p className="text-red-500">{error || 'Commission not found'}</p>
      </div>
    </div>
  );

  const internal = commission.members.filter(m => m.memberType === 'INTERNAL_TEACHER');
  const external = commission.members.filter(m => m.memberType === 'EXTERNAL_EXPERT');

  const roleIcon = (role: string) => {
    if (role.toLowerCase().includes('chair') || role.toLowerCase().includes('дарга'))
      return <Crown className="w-3.5 h-3.5 text-amber-500" />;
    if (role.toLowerCase().includes('secretary') || role.toLowerCase().includes('нарийн'))
      return <FileText className="w-3.5 h-3.5 text-blue-400" />;
    return <Users className="w-3.5 h-3.5 text-gray-400" />;
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button onClick={() => router.back()} className="btn-ghost mb-5 flex items-center gap-2 -ml-1">
        <ArrowLeft className="w-4 h-4" /> Back to Commissions
      </button>

      {/* Header */}
      <div className="card p-6 mb-5 bg-gradient-to-r from-accent/5 to-purple-500/5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-accent-light flex items-center justify-center shrink-0">
            <Users className="w-6 h-6 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-gray-900 mb-1">{commission.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500">{commission.year}</span>
              <Badge variant={commission.season === 'WINTER' ? 'info' : 'success'}>
                {seasonLabel(commission.season)}
              </Badge>
              <Badge variant="accent">{commission.totalMembers} members</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Internal teachers */}
        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            Internal Teachers
          </h2>
          <p className="section-sub mb-4">{internal.length} faculty members</p>
          <div className="space-y-2">
            {internal.map(m => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <div className="w-8 h-8 rounded-xl bg-accent-light text-accent text-xs font-bold
                                flex items-center justify-center shrink-0">
                  {(m.teacherId || '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">ID: {m.teacherId}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {roleIcon(m.role)}
                  <span className="text-xs text-gray-600">{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* External experts */}
        <div className="card p-5">
          <h2 className="section-title mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            External Experts
          </h2>
          <p className="section-sub mb-4">{external.length} industry members</p>
          <div className="space-y-2">
            {external.map(m => (
              <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-bold
                                flex items-center justify-center shrink-0">
                  {(m.expertId || '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">ID: {m.expertId}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {roleIcon(m.role)}
                  <span className="text-xs text-gray-600">{m.role}</span>
                </div>
              </div>
            ))}
            {external.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-6">No external experts</p>
            )}
          </div>
        </div>
      </div>

      {/* Full members table */}
      <div className="card p-5 mt-5">
        <h2 className="section-title mb-4">All Members</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="th">#</th>
                <th className="th">Member ID</th>
                <th className="th">Type</th>
                <th className="th">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {commission.members.map((m, i) => (
                <tr key={m.id} className="hover:bg-muted/50 transition-colors">
                  <td className="td text-gray-400">{i + 1}</td>
                  <td className="td font-mono text-xs text-gray-700">
                    {m.teacherId ?? m.expertId}
                  </td>
                  <td className="td">
                    <Badge variant={m.memberType === 'INTERNAL_TEACHER' ? 'accent' : 'success'}>
                      {m.memberType === 'INTERNAL_TEACHER' ? 'Internal' : 'External'}
                    </Badge>
                  </td>
                  <td className="td">
                    <div className="flex items-center gap-1.5">
                      {roleIcon(m.role)}
                      <span>{m.role}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
