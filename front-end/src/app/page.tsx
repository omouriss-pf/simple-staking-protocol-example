"use client";

import { useAccount } from 'wagmi';
import { useStakingContract } from '@/hooks/useStakingContract';
import { useStakeTokenContract } from '@/hooks/useStakeTokenContract';
import { Wallet, AlertTriangle } from "lucide-react";
import { AdminInterface } from '@/components/AdminInterface';
import { WalletConnect } from '@/components/WalletConnect';
import { StatisticsCards } from '@/components/StatisticsCards';
import { ChartsSection } from '@/components/ChartsSection';
import { StakingTerminal } from '@/components/StakingTerminal';
import { ProtocolInfo } from '@/components/ProtocolInfo';

export default function Home() {
  const { address, isConnected } = useAccount();
  
  const { 
    userShares, 
    name, 
    symbol, 
    decimals, 
    totalSupply: stakingTotalSupply, 
    totalStaked, 
    stake, 
    unstake, 
    isStaking, 
    isUnstaking, 
    error,
    refetchAll: refetchStaking
  } = useStakingContract();
  
  const { 
    totalSupply: stakeTokenTotalSupply,
    symbol: stakeTokenSymbol,
    balance: userStakeTokenBalance,
    refetchAll: refetchStakeToken
  } = useStakeTokenContract();

  const renderContent = () => {
    if (!isConnected) {
      return (
        <div className="text-center py-20">
          <Wallet className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-2xl font-semibold">Connect your wallet</h2>
          <p className="mt-2 text-muted-foreground">Please connect your wallet using the button above to start using the staking protocol.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-20">
          <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="mt-4 text-2xl font-semibold">Error</h2>
          <p className="mt-2 text-muted-foreground">{error}</p>
        </div>
      );
    }

    return (
      <div className="grid gap-8">
        <StatisticsCards
          userStakeTokenBalance={userStakeTokenBalance}
          stakeTokenSymbol={stakeTokenSymbol}
          userShares={userShares}
          stakingSymbol={symbol}
          stakeTokenTotalSupply={stakeTokenTotalSupply}
        />

        <ChartsSection
          userShares={userShares}
          stakingTotalSupply={stakingTotalSupply}
        />

        <div className="grid md:grid-cols-2 gap-8">
          <StakingTerminal
            stake={stake}
            unstake={unstake}
            isStaking={isStaking}
            isUnstaking={isUnstaking}
            refetchAll={() => {
              refetchStaking();
              refetchStakeToken();
            }}
          />
          
          <ProtocolInfo
            name={name}
            symbol={symbol}
            decimals={decimals}
            totalStaked={totalStaked}
          />
        </div>

        <div className="mt-8">
          <AdminInterface />
        </div>
      </div>
    );
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-6">
          <h1 className="text-3xl font-bold">Staking Protocol</h1>
          <WalletConnect />
        </div>
        
        <main className="py-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}