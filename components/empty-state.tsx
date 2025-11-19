"use client";

import { Search } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="rounded-full bg-primary/10 p-6 mb-4">
        <Search className="h-12 w-12 text-primary" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Search for an ETF</h3>
      <p className="text-sm text-muted-foreground max-w-md">
        Enter an ETF ticker symbol above to view its holdings, sector
        allocation, and geographic distribution.
      </p>
    </div>
  );
}
