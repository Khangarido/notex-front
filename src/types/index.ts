export interface Teacher {
  id: string;
  fullName: string;
  rank: string;
  department: string;
  specialization: string;
  yearsWorked: number;
  active: boolean;
}

export interface ExternalExpert {
  id: string;
  fullName: string;
  type: string;
  organization: string;
  specialization: string;
}

export interface Topic {
  id: string;
  title: string;
  category: string;
  subCategory: string;
  difficulty: string;
  technology: string;
}

export interface CommissionMember {
  id: string;
  commissionId: string;
  teacherId: string | null;
  expertId: string | null;
  role: string;
  memberType: 'INTERNAL_TEACHER' | 'EXTERNAL_EXPERT';
}

export interface Commission {
  id: string;
  name: string;
  year: number;
  season: 'WINTER' | 'SPRING';
  chairTeacherId: string;
  secretaryTeacherId: string;
  totalMembers: number;
  members: CommissionMember[];
}

export interface Student {
  id: string;
  registration: string;
  fullName: string;
  gender: string;
  major: string;
  gpa: number;
  advisorTeacherId: string;
  reviewerTeacherId: string;
  topicId: string;
  graduationYear: number;
  season: 'WINTER' | 'SPRING';
}

export interface Grade {
  id: string;
  studentId: string;
  commissionId: string;
  defenseDate: string;
  season: 'WINTER' | 'SPRING';
  advisorScore: number;
  firstReviewScore: number;
  preliminaryScore: number;
  realDefenseAvg: number;
  reviewerScore: number;
  totalScore: number;
  letterGrade: string;
}

export interface MemberScore {
  memberId: string;
  memberName: string;
  memberType: string;
  role: string;
  realDefenseScore: number;
}

export interface StudentGradeDetail {
  student: Student;
  grade: Grade;
  advisorName: string | null;
  reviewerName: string | null;
  topicTitle: string | null;
  commissionName: string | null;
  memberScores: MemberScore[];
}

export interface DashboardSummary {
  totalStudents: number;
  totalCommissions: number;
  totalTeachers: number;
  averageTotalScore: number;
  letterGradeDistribution: Record<string, number>;
}

export interface TeacherStrictnessStats {
  teacherId: string;
  teacherName: string;
  department: string;
  evaluationCount: number;
  averageScoreGiven: number;
  peerAverage: number;
  avgDeviation: number;
}

export interface CommissionStats {
  commissionId: string;
  commissionName: string;
  year: number;
  season: 'WINTER' | 'SPRING';
  studentCount: number;
  averageTotalScore: number;
  minTotalScore: number;
  maxTotalScore: number;
  averageRealDefenseAvg: number;
}

export type SeasonFilter = 'WINTER' | 'SPRING' | '';
