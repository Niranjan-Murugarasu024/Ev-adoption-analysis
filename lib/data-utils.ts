import { EVStateData, ReadinessScore, StateSummary } from "@/types/ev";
import { EV_DATA } from "@/data/ev_data";

export function getLatestData(data: EVStateData[] = EV_DATA): EVStateData[] {
  return data.filter((d) => d.year === 2026);
}

export function getStateSummary(state: string, data: EVStateData[] = EV_DATA): StateSummary {
  const stateData = data.filter((d) => d.state === state);
  const latest = stateData.find((d) => d.year === 2026);
  const first = stateData.find((d) => d.year === 2020);

  if (!latest || !first) {
    return {
      state,
      total_sales: 0,
      avg_readiness: 0,
      stations: 0,
      growth_rate: 0,
    };
  }

  const totalSalesLatest = latest.sales_2w + latest.sales_3w + latest.sales_4w;
  const totalSalesFirst = first.sales_2w + first.sales_3w + first.sales_4w;
  
  const growthRate = totalSalesFirst > 0 
    ? ((totalSalesLatest - totalSalesFirst) / totalSalesFirst) * 100 
    : 0;

  return {
    state,
    total_sales: totalSalesLatest,
    avg_readiness: calculateReadiness(latest, data).score,
    stations: latest.charging_stations,
    growth_rate: growthRate,
  };
}

export function calculateReadiness(item: EVStateData, allData: EVStateData[]): ReadinessScore {
  const latestData = getLatestData(allData);
  const maxSales = Math.max(...latestData.map(d => d.sales_2w + d.sales_3w + d.sales_4w));
  const maxStations = Math.max(...latestData.map(d => d.charging_stations));

  const totalSales = item.sales_2w + item.sales_3w + item.sales_4w;
  
  const salesGrowthNorm = (totalSales / maxSales) * 100;
  const chargingDensityNorm = (item.charging_stations / maxStations) * 100;
  const policyScoreNorm = item.policy_score;

  const score = (salesGrowthNorm * 0.5) + (chargingDensityNorm * 0.3) + (policyScoreNorm * 0.2);

  return {
    state: item.state,
    score: Math.round(score),
    sales_growth_norm: Math.round(salesGrowthNorm),
    charging_density_norm: Math.round(chargingDensityNorm),
    policy_score_norm: Math.round(policyScoreNorm),
  };
}

export function getNationalTrend(data: EVStateData[] = EV_DATA) {
  const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
  return years.map(year => {
    const yearData = data.filter(d => d.year === year);
    return {
      year,
      sales: yearData.reduce((acc, d) => acc + d.sales_2w + d.sales_3w + d.sales_4w, 0),
      stations: yearData.reduce((acc, d) => acc + d.charging_stations, 0),
    };
  });
}

export function getVehicleTypeSplit(year: number = 2026, data: EVStateData[] = EV_DATA) {
  const yearData = data.filter(d => d.year === year);
  return [
    { name: "2W", value: yearData.reduce((acc, d) => acc + d.sales_2w, 0) },
    { name: "3W", value: yearData.reduce((acc, d) => acc + d.sales_3w, 0) },
    { name: "4W", value: yearData.reduce((acc, d) => acc + d.sales_4w, 0) },
  ];
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}
