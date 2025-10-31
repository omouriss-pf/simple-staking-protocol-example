"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StakingHistoryChart from '@/components/charts/staking-history-chart';
import StakingDistributionChart from '@/components/charts/staking-distribution-chart';

interface ChartsSectionProps {
  userShares: bigint | undefined;
  stakingTotalSupply: bigint | undefined;
}

export function ChartsSection({ userShares, stakingTotalSupply }: ChartsSectionProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-headline">Staking History (Total Staked)</CardTitle>
        </CardHeader>
        <CardContent>
          <StakingHistoryChart />
        </CardContent>
      </Card>
      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-headline">Your Staking Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <StakingDistributionChart 
            userShares={userShares || BigInt(0)} 
            totalShares={stakingTotalSupply || BigInt(0)} 
          />
        </CardContent>
      </Card>
    </div>
  );
}
