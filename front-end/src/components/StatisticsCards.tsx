"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, DatabaseZap, PieChart } from "lucide-react";
import { formatEther } from 'viem';

interface StatisticsCardsProps {
  userStakeTokenBalance: bigint | undefined;
  stakeTokenSymbol: string | undefined;
  userShares: bigint | undefined;
  stakingSymbol: string | undefined;
  stakeTokenTotalSupply: bigint | undefined;
}

export function StatisticsCards({
  userStakeTokenBalance,
  stakeTokenSymbol,
  userShares,
  stakingSymbol,
  stakeTokenTotalSupply
}: StatisticsCardsProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="bg-card/80 border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Your StakeToken Balance</CardTitle>
          <Coins className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatEther(userStakeTokenBalance || BigInt(0))}</div>
          <p className="text-xs text-muted-foreground">{stakeTokenSymbol || 'STK'}</p>
        </CardContent>
      </Card>
      
      <Card className="bg-card/80 border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Your Staking Shares</CardTitle>
          <DatabaseZap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatEther(userShares || BigInt(0))}</div>
          <p className="text-xs text-muted-foreground">{stakingSymbol || 'shares'}</p>
        </CardContent>
      </Card>
      
      <Card className="bg-card/80 border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total StakeToken Supply</CardTitle>
          <PieChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatEther(stakeTokenTotalSupply || BigInt(0))}</div>
          <p className="text-xs text-muted-foreground">{stakeTokenSymbol || 'STK'}</p>
        </CardContent>
      </Card>
    </div>
  );
}
