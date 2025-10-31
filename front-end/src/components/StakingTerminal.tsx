"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader, CheckCircle, Shield, AlertTriangle } from "lucide-react";
import { parseEther, formatEther } from 'viem';
import { useStakeTokenApproval } from '@/hooks/useStakeTokenApproval';

interface StakingTerminalProps {
  stake: ({ args }: { args: [bigint] }) => Promise<void>;
  unstake: ({ args }: { args: [bigint] }) => Promise<void>;
  isStaking: boolean;
  isUnstaking: boolean;
  refetchAll?: () => void;
}

export function StakingTerminal({ stake, unstake, isStaking, isUnstaking, refetchAll }: StakingTerminalProps) {
  const { toast } = useToast();
  const [stakeAmount, setStakeAmount] = useState("");
  const [unstakeAmount, setUnstakeAmount] = useState("");
  
  // Hook pour gérer l'approbation des tokens
  const {
    allowance,
    balance,
    approve,
    approveMax,
    isApproving,
    needsApproval,
    hasEnoughBalance,
    refetchAll: refetchApproval,
    error: approvalError
  } = useStakeTokenApproval();

  const handleStake = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount." });
      return;
    }

    const amount = parseEther(stakeAmount);
    
    // Vérifier si l'utilisateur a assez de tokens
    if (!hasEnoughBalance(amount)) {
      toast({ 
        variant: "destructive", 
        title: "Insufficient Balance", 
        description: `You need at least ${stakeAmount} tokens to stake.` 
      });
      return;
    }

    // Vérifier si l'approbation est nécessaire
    if (needsApproval(amount)) {
      toast({ 
        variant: "destructive", 
        title: "Approval Required", 
        description: "You need to approve the staking contract first." 
      });
      return;
    }

    try {
      await stake({ args: [amount] });
      // Rafraîchir toutes les données après le stake
      await refetchApproval();
      if (refetchAll) await refetchAll();
      
      toast({ 
        title: "Stake Successful",
        description: `Successfully staked ${stakeAmount} tokens!`,
        action: <CheckCircle className="text-green-500" />
      });
      setStakeAmount("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Stake Failed", description: error.message || "Transaction failed" });
    }
  };

  const handleApprove = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount first." });
      return;
    }

    try {
      const amount = parseEther(stakeAmount);
      await approve(amount);
      // Rafraîchir les données après l'approbation
      await refetchApproval();
      
      toast({ 
        title: "Approval Successful",
        description: `Approved ${stakeAmount} tokens for staking!`,
        action: <CheckCircle className="text-green-500" />
      });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Approval Failed", description: error.message || "Transaction failed" });
    }
  };

  const handleApproveMax = async () => {
    try {
      await approveMax();
      // Rafraîchir les données après l'approbation max
      await refetchApproval();
      
      toast({ 
        title: "Max Approval Successful",
        description: "Approved maximum amount for staking!",
        action: <CheckCircle className="text-green-500" />
      });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Approval Failed", description: error.message || "Transaction failed" });
    }
  };

  const handleUnstake = async () => {
    if (!unstakeAmount || parseFloat(unstakeAmount) <= 0) {
      toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid amount." });
      return;
    }

    try {
      const amount = parseEther(unstakeAmount);
      await unstake({ args: [amount] });
      // Rafraîchir toutes les données après l'unstake
      await refetchApproval();
      if (refetchAll) await refetchAll();
      
      toast({ 
        title: "Unstake Successful",
        description: `Successfully unstaked ${unstakeAmount} shares!`,
        action: <CheckCircle className="text-green-500" />
      });
      setUnstakeAmount("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Unstake Failed", description: error.message || "Transaction failed" });
    }
  };
  
  const actionInProgress = isStaking || isUnstaking || isApproving;
  
  // Calculer les montants pour l'affichage
  const stakeAmountBigInt = stakeAmount ? parseEther(stakeAmount) : BigInt(0);
  const needsApprovalForAmount = needsApproval(stakeAmountBigInt);
  const hasEnoughBalanceForAmount = hasEnoughBalance(stakeAmountBigInt);

  return (
    <Card className="h-full bg-card/80 border-border">
      <CardHeader>
        <CardTitle className="font-headline">Staking Terminal</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="stake">
          <TabsList className="grid w-full grid-cols-2 bg-input">
            <TabsTrigger value="stake">Stake Tokens</TabsTrigger>
            <TabsTrigger value="unstake">Unstake Shares</TabsTrigger>
          </TabsList>
                <TabsContent value="stake" className="mt-6">
                  <div className="space-y-4">
                    <Input
                      type="number"
                      placeholder="Amount to stake"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      className="font-code text-lg h-12"
                      disabled={actionInProgress}
                    />
                    
                    {/* Informations sur l'approbation */}
                    {stakeAmount && parseFloat(stakeAmount) > 0 && (
                      <div className="space-y-2 p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Your Balance:</span>
                          <span className="font-semibold">{formatEther(balance || BigInt(0))}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Current Allowance:</span>
                          <span className="font-semibold">{formatEther(allowance || BigInt(0))}</span>
                        </div>
                        {needsApprovalForAmount && (
                          <div className="flex items-center gap-2 text-amber-600 text-sm">
                            <AlertTriangle className="h-4 w-4" />
                            <span>Approval required for this amount</span>
                          </div>
                        )}
                        {!hasEnoughBalanceForAmount && (
                          <div className="flex items-center gap-2 text-red-600 text-sm">
                            <AlertTriangle className="h-4 w-4" />
                            <span>Insufficient balance</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Boutons d'action */}
                    <div className="space-y-2">
                      {needsApprovalForAmount && hasEnoughBalanceForAmount ? (
                        <div className="space-y-2">
                          <Button 
                            onClick={handleApprove} 
                            disabled={actionInProgress || !stakeAmount || parseFloat(stakeAmount) <= 0}
                            className="w-full"
                            variant="outline"
                          >
                            {isApproving ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Shield className="mr-2 h-4 w-4" />}
                            Approve {stakeAmount} Tokens
                          </Button>
                          <Button 
                            onClick={handleApproveMax} 
                            disabled={actionInProgress}
                            className="w-full"
                            variant="secondary"
                          >
                            {isApproving ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Shield className="mr-2 h-4 w-4" />}
                            Approve Max Amount
                          </Button>
                        </div>
                      ) : (
                        <Button 
                          onClick={handleStake} 
                          disabled={actionInProgress || !stakeAmount || parseFloat(stakeAmount) <= 0 || needsApprovalForAmount || !hasEnoughBalanceForAmount}
                          className="w-full shadow-[0_0_10px_hsl(var(--primary))] hover:shadow-[0_0_20px_hsl(var(--primary))] transition-shadow duration-300"
                        >
                          {isStaking ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
                          Stake Tokens
                        </Button>
                      )}
                    </div>
                  </div>
                </TabsContent>
          <TabsContent value="unstake" className="mt-6">
            <div className="space-y-4">
              <Input
                type="number"
                placeholder="Shares to unstake"
                value={unstakeAmount}
                onChange={(e) => setUnstakeAmount(e.target.value)}
                className="font-code text-lg h-12"
                disabled={actionInProgress}
              />
              <Button 
                onClick={handleUnstake} 
                disabled={actionInProgress || !unstakeAmount || parseFloat(unstakeAmount) <= 0}
                className="w-full shadow-[0_0_10px_hsl(var(--primary))] hover:shadow-[0_0_20px_hsl(var(--primary))] transition-shadow duration-300"
              >
                {isUnstaking ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
                Unstake Shares
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
