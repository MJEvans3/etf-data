"use client";

import { useState, FormEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ETFSearchProps {
  onSearch: (ticker: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function ETFSearch({ onSearch, isLoading, className }: ETFSearchProps) {
  const [ticker, setTicker] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const trimmedTicker = ticker.trim().toUpperCase();

    if (!trimmedTicker) {
      setError("Please enter an ETF ticker symbol");
      return;
    }

    if (trimmedTicker.length > 10) {
      setError("Ticker symbol is too long");
      return;
    }

    if (!/^[A-Z]+$/.test(trimmedTicker)) {
      setError("Ticker symbol should only contain letters");
      return;
    }

    onSearch(trimmedTicker);
  };

  return (
    <div className={cn("w-full space-y-2", className)}>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter ETF ticker (e.g., SPY, QQQ, VTI)"
            value={ticker}
            onChange={(e) => {
              setTicker(e.target.value.toUpperCase());
              setError("");
            }}
            className="pl-10"
            disabled={isLoading}
            aria-label="ETF ticker symbol"
          />
        </div>
        <Button type="submit" disabled={isLoading || !ticker.trim()}>
          {isLoading ? "Searching..." : "Search"}
        </Button>
      </form>
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <p className="text-sm text-muted-foreground">Popular ETFs:</p>
        {["SPY", "QQQ", "VTI", "VOO", "IWM"].map((popularTicker) => (
          <button
            key={popularTicker}
            type="button"
            onClick={() => {
              setTicker(popularTicker);
              onSearch(popularTicker);
            }}
            disabled={isLoading}
            className="text-sm text-primary hover:underline disabled:opacity-50"
          >
            {popularTicker}
          </button>
        ))}
      </div>
    </div>
  );
}
