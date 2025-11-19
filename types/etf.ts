import { z } from "zod";

// Zod Schemas for validation
export const SectorWeightingSchema = z.object({
  sector: z.string(),
  weightPercentage: z.string(),
});

export const CountryWeightingSchema = z.object({
  country: z.string(),
  weightPercentage: z.string(),
});

export const HoldingSchema = z.object({
  asset: z.string(),
  name: z.string().optional(),
  sharesNumber: z.number().optional(),
  weightPercentage: z.string(),
  marketValue: z.number().optional(),
  updated: z.string().optional(),
});

export const ETFProfileSchema = z.object({
  symbol: z.string(),
  companyName: z.string(),
  description: z.string().optional(),
  sector: z.string().optional(),
  industry: z.string().optional(),
  marketCap: z.number().optional(),
});

export const ETFDataResponseSchema = z.object({
  holdings: z.array(HoldingSchema),
  sectors: z.array(SectorWeightingSchema),
  geography: z.array(CountryWeightingSchema),
  profile: ETFProfileSchema.optional(),
});

// TypeScript Types
export type SectorWeighting = z.infer<typeof SectorWeightingSchema>;
export type CountryWeighting = z.infer<typeof CountryWeightingSchema>;
export type Holding = z.infer<typeof HoldingSchema>;
export type ETFProfile = z.infer<typeof ETFProfileSchema>;
export type ETFDataResponse = z.infer<typeof ETFDataResponseSchema>;

// Chart Data Types
export interface ChartDataPoint {
  name: string;
  value: number;
  percentage: string;
  fill?: string;
}

export interface SectorChartData extends ChartDataPoint {
  sector: string;
}

export interface GeographyChartData extends ChartDataPoint {
  country: string;
}

// API Error Response
export interface APIError {
  error: string;
  message: string;
  statusCode?: number;
}

// API Request Types
export interface ETFQueryParams {
  ticker: string;
}

// Component Props Types
export interface ETFSearchProps {
  onSearch: (ticker: string) => void;
  isLoading?: boolean;
}

export interface SectorChartProps {
  data: SectorWeighting[];
  isLoading?: boolean;
}

export interface GeographyChartProps {
  data: CountryWeighting[];
  isLoading?: boolean;
}

export interface HoldingsTableProps {
  holdings: Holding[];
  isLoading?: boolean;
  limit?: number;
}

// Cache Types
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

// Constants
export const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
] as const;

export const CACHE_DURATION = 1000 * 60 * 60; // 1 hour in milliseconds
export const MAX_HOLDINGS_DISPLAY = 5;
