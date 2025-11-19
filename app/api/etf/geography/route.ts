import { NextRequest, NextResponse } from "next/server";
import { getFromCache, setInCache } from "@/lib/cache";
import { CountryWeightingSchema } from "@/types/etf";
import { z } from "zod";

const FMP_API_KEY = process.env.FMP_API_KEY;
const FMP_BASE_URL = "https://financialmodelingprep.com/api/v3";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ticker = searchParams.get("ticker");

    // Validate input
    if (!ticker) {
      return NextResponse.json(
        { error: "Missing ticker parameter" },
        { status: 400 }
      );
    }

    if (!FMP_API_KEY) {
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const tickerUpper = ticker.toUpperCase();
    const cacheKey = `geography:${tickerUpper}`;

    // Check cache first
    const cachedData = getFromCache(cacheKey);
    if (cachedData) {
      return NextResponse.json(cachedData);
    }

    // Fetch from FMP API
    const url = `${FMP_BASE_URL}/etf-country-weightings/${tickerUpper}?apikey=${FMP_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: "ETF not found", message: `No data found for ticker: ${tickerUpper}` },
          { status: 404 }
        );
      }

      throw new Error(`FMP API error: ${response.status}`);
    }

    const data = await response.json();

    // Validate and transform data
    const geography = z.array(CountryWeightingSchema).parse(data);

    // Cache the result
    setInCache(cacheKey, geography);

    return NextResponse.json(geography);
  } catch (error) {
    console.error("Error fetching ETF geography:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid data format", message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        error: "Failed to fetch ETF geography",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
