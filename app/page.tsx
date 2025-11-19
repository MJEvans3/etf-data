"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ETFSearch } from "@/components/etf-search";
import { SectorChart } from "@/components/sector-chart";
import { GeographyChart } from "@/components/geography-chart";
import { HoldingsTable } from "@/components/holdings-table";
import { ErrorDisplay } from "@/components/error-display";
import { EmptyState } from "@/components/empty-state";
import { ThemeToggle } from "@/components/theme-toggle";
import { getETFData } from "@/lib/api-client";
import { TrendingUp } from "lucide-react";

export default function Home() {
  const [ticker, setTicker] = useState<string>("");

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["etf-data", ticker],
    queryFn: () => getETFData(ticker),
    enabled: !!ticker,
  });

  const handleSearch = (newTicker: string) => {
    setTicker(newTicker);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">ETF Holdings Analyzer</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Analyze ETF Holdings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore ETF composition by sector allocation, geographic
              distribution, and top holdings
            </p>
          </div>

          {/* Search Section */}
          <div className="max-w-2xl mx-auto">
            <ETFSearch onSearch={handleSearch} isLoading={isLoading} />
          </div>

          {/* Results Section */}
          {error && (
            <ErrorDisplay
              error={error as Error}
              onRetry={() => refetch()}
            />
          )}

          {!ticker && !data && !error && <EmptyState />}

          {(data || isLoading) && !error && (
            <div className="space-y-6">
              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SectorChart
                  data={data?.sectors || []}
                  isLoading={isLoading}
                />
                <GeographyChart
                  data={data?.geography || []}
                  isLoading={isLoading}
                />
              </div>

              {/* Holdings Table */}
              <HoldingsTable
                holdings={data?.holdings || []}
                isLoading={isLoading}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>
            Built with Next.js, TypeScript, and Tailwind CSS. Data provided by
            Financial Modeling Prep API.
          </p>
        </div>
      </footer>
    </div>
  );
}
