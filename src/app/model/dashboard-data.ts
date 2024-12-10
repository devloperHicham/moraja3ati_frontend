export interface CycleData {
    id: number;
    name: string;
    total_students: number;
    levels: { name: string; students_count: number }[];
  }

  export interface DashboardData {
    active: number;
    inactive: number;
    deponse: number;
    caisse: number;
    percentageActive: number;
    percentageInactive: number;
    percentageDeponse: number;
    percentageCaisse: number;
    cycleActives: CycleData[];
    cycleInactives: CycleData[];
    totalActiveStudentsPerCycle: Record<number, number>;
    totalInactiveStudentsPerCycle: Record<number, number>;
    graph_students: { month_id: number; count: number }[];
    graph_paiements: { month_id: number; count: number }[];
  }