export interface EVStateData {
  state: string;
  year: number;
  sales_2w: number;
  sales_3w: number;
  sales_4w: number;
  charging_stations: number;
  policy_score: number; // 0-100
}

export interface StateSummary {
  state: string;
  total_sales: number;
  avg_readiness: number;
  stations: number;
  growth_rate: number;
}

export interface ReadinessScore {
  state: string;
  score: number;
  sales_growth_norm: number;
  charging_density_norm: number;
  policy_score_norm: number;
}
