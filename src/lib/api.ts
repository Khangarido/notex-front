import {
  Teacher,
  Commission,
  Student,
  StudentGradeDetail,
  DashboardSummary,
  TeacherStrictnessStats,
  CommissionStats,
  ExternalExpert,
  Topic,
} from '@/types';

// Use relative path so Next.js rewrites handle the proxy — no CORS ever.
const BASE = '/api';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Request failed: ${res.status}`);
  }
  return res.json();
}

function q(params: Record<string, string | number | undefined | null>) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  }
  const s = qs.toString();
  return s ? `?${s}` : '';
}

export const api = {
  reference: {
    years:   () => get<number[]>(`${BASE}/reference/years`),
    seasons: () => get<string[]>(`${BASE}/reference/seasons`),
    experts: () => get<ExternalExpert[]>(`${BASE}/reference/experts`),
    topics:  () => get<Topic[]>(`${BASE}/reference/topics`),
  },

  teachers: {
    list: (activeOnly = true) =>
      get<Teacher[]>(`${BASE}/teachers${q({ activeOnly: String(activeOnly) })}`),
    get: (id: string) => get<Teacher>(`${BASE}/teachers/${id}`),
  },

  commissions: {
    list: (year?: number | string, season?: string) =>
      get<Commission[]>(`${BASE}/commissions${q({ year, season })}`),
    get: (id: string) => get<Commission>(`${BASE}/commissions/${id}`),
  },

  students: {
    list: (year?: number | string, season?: string) =>
      get<Student[]>(`${BASE}/students${q({ year, season })}`),
    search: (query: string, year?: number | string, season?: string) =>
      get<Student[]>(`${BASE}/students/search${q({ q: query, year, season })}`),
    get: (id: string) => get<Student>(`${BASE}/students/${id}`),
    grade: (id: string) => get<StudentGradeDetail>(`${BASE}/students/${id}/grade`),
  },

  analytics: {
    summary: (year?: number | string, season?: string) =>
      get<DashboardSummary>(`${BASE}/analytics/summary${q({ year, season })}`),
    strictTeachers: (limit = 5, year?: number | string, season?: string) =>
      get<TeacherStrictnessStats[]>(`${BASE}/analytics/strict-teachers${q({ limit, year, season })}`),
    lenientTeachers: (limit = 5, year?: number | string, season?: string) =>
      get<TeacherStrictnessStats[]>(`${BASE}/analytics/lenient-teachers${q({ limit, year, season })}`),
    teacherRanking: (year?: number | string, season?: string) =>
      get<TeacherStrictnessStats[]>(`${BASE}/analytics/teacher-ranking${q({ year, season })}`),
    commissionComparison: (year?: number | string, season?: string) =>
      get<CommissionStats[]>(`${BASE}/analytics/commission-comparison${q({ year, season })}`),
  },
};
