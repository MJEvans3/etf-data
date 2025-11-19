import type {
  ETFDataResponse,
  SectorWeighting,
  CountryWeighting,
  Holding,
} from "@/types/etf";

const API_BASE_URL = "/api/etf";

export class APIError extends Error {
  constructor(
    message: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = "APIError";
  }
}

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(endpoint, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({
      error: "API Error",
      message: `HTTP ${response.status}: ${response.statusText}`,
    }));

    throw new APIError(
      errorData.message || "An error occurred while fetching data",
      response.status
    );
  }

  return response.json();
}

export async function getETFHoldings(ticker: string): Promise<Holding[]> {
  return fetchAPI<Holding[]>(`${API_BASE_URL}/holdings?ticker=${ticker}`);
}

export async function getETFSectors(
  ticker: string
): Promise<SectorWeighting[]> {
  return fetchAPI<SectorWeighting[]>(`${API_BASE_URL}/sectors?ticker=${ticker}`);
}

export async function getETFGeography(
  ticker: string
): Promise<CountryWeighting[]> {
  return fetchAPI<CountryWeighting[]>(
    `${API_BASE_URL}/geography?ticker=${ticker}`
  );
}

export async function getETFData(ticker: string): Promise<ETFDataResponse> {
  const [holdings, sectors, geography] = await Promise.all([
    getETFHoldings(ticker),
    getETFSectors(ticker),
    getETFGeography(ticker),
  ]);

  return {
    holdings,
    sectors,
    geography,
  };
}
