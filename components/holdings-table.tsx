"use client";

import { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatPercentage, formatNumber } from "@/lib/utils";
import type { Holding } from "@/types/etf";
import { MAX_HOLDINGS_DISPLAY } from "@/types/etf";

interface HoldingsTableProps {
  holdings: Holding[];
  isLoading?: boolean;
  limit?: number;
}

export function HoldingsTable({
  holdings,
  isLoading,
  limit = MAX_HOLDINGS_DISPLAY,
}: HoldingsTableProps) {
  const topHoldings = useMemo(() => {
    return holdings
      .sort((a, b) => {
        const aWeight = parseFloat(a.weightPercentage);
        const bWeight = parseFloat(b.weightPercentage);
        return bWeight - aWeight;
      })
      .slice(0, limit);
  }, [holdings, limit]);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top {limit} Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Array.from({ length: limit }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!holdings || holdings.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top {limit} Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-8">
            No holdings data available
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top {limit} Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">Rank</TableHead>
              <TableHead>Symbol</TableHead>
              <TableHead className="hidden md:table-cell">Name</TableHead>
              <TableHead className="text-right">Weight</TableHead>
              <TableHead className="text-right hidden lg:table-cell">
                Shares
              </TableHead>
              <TableHead className="text-right hidden lg:table-cell">
                Market Value
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topHoldings.map((holding, index) => (
              <TableRow key={holding.asset + index}>
                <TableCell className="font-medium">
                  <Badge variant={index < 3 ? "default" : "secondary"}>
                    {index + 1}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono font-semibold">
                  {holding.asset}
                </TableCell>
                <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                  {holding.name || "N/A"}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatPercentage(parseFloat(holding.weightPercentage))}
                </TableCell>
                <TableCell className="text-right hidden lg:table-cell">
                  {holding.sharesNumber
                    ? formatNumber(holding.sharesNumber)
                    : "N/A"}
                </TableCell>
                <TableCell className="text-right hidden lg:table-cell">
                  {holding.marketValue
                    ? formatCurrency(holding.marketValue)
                    : "N/A"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
