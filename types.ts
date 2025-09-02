export interface HourlyDataPoint {
  time: string; // "HH:00"
  soilMoisture: number;
  temperature: number;
  humidity: number;
  solarIrradiance: number;
  openFieldSolarIrradiance: number;
  powerOutput: number;
  waterSavings: number;
}

export interface DailyData {
  date: string; // "YYYY-MM-DD"
  hourly: HourlyDataPoint[];
  dli: {
    openField: number;
    agrivoltaic: number;
  };
  forecast: string;
  recommendation: string;
}

export interface KPI {
  title: string;
  value: string;
  icon: JSX.Element;
  color: string;
}

export interface AnnualMetrics {
    annualWaterSavingsPercentage: number;
    avgDliUnderPanels: number;
    avgDliInOpenField: number;
}

export interface MonthlyData {
    month: string;
    saved: number;
}
