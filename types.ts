export interface SalesSummary {
  totalRevenue: number;
  revenueGrowthYoY: number;
  targetAttainment: number;
  mrr: number;
  mrrGrowth: number;
  totalCustomers: number;
  customerGrowthYoY: number;
  cac: number;
  cacChange: number;
  ltv: number;
  ltvCacRatio: number;
  netRetentionRate: number;
  avgDealSize: number;
  winRate: number;
}

export interface MonthlyTrend {
  month: string;
  revenue: number;
  target: number;
  mrr: number;
  newCustomers: number;
  cac: number;
  churnRate: number;
}

export interface RegionalPerformance {
  id: string;
  name: string;
  code: string;
  revenue: number;
  deals: number;
  growth: number;
  marketShare: number;
  target: number;
  fulfillment: number;
  topDestination: string;
}

export interface TopPerformer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  revenue: number;
  dealsClosed: number;
  quota: number;
  attainment: number;
  winRate: number;
  region: string;
  status?: string;
}

export interface AcquisitionStage {
  stage: string;
  count: number;
  cost: number;
  conversionRate?: number;
}

export interface ProductBreakdown {
  category: string;
  revenue: number;
  share: number;
  growth: number;
}

export interface Transaction {
  id: string;
  client: string;
  destination: string;
  region: string;
  amount: number;
  date: string;
  rep: string;
  status: 'Completed' | 'Pending' | 'Processing';
}

export interface SalesDataset {
  lastSynced: string;
  source: string;
  currency: string;
  summary: SalesSummary;
  monthlyTrends: MonthlyTrend[];
  regionalPerformance: RegionalPerformance[];
  topUsers: TopPerformer[];
  acquisitionFunnel: AcquisitionStage[];
  productBreakdown: ProductBreakdown[];
  recentTransactions: Transaction[];
}
