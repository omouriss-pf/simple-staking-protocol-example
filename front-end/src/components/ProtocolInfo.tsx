"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEther } from 'viem';

interface ProtocolInfoProps {
  name: string | undefined;
  symbol: string | undefined;
  decimals: number | undefined;
  totalStaked: bigint | undefined;
}

export function ProtocolInfo({ name, symbol, decimals, totalStaked }: ProtocolInfoProps) {
  return (
    <Card className="h-full bg-card/80 border-border">
      <CardHeader>
        <CardTitle className="font-headline">Protocol Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Protocol Name:</span>
            <span className="font-semibold">{name || 'Loading...'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Share Symbol:</span>
            <span className="font-semibold">{symbol || 'Loading...'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Decimals:</span>
            <span className="font-semibold">{decimals || 'Loading...'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Total Staked:</span>
            <span className="font-semibold">{formatEther(totalStaked || BigInt(0))}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
