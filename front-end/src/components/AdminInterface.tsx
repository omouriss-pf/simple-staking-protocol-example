"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader, CheckCircle, Shield, Coins, Send } from "lucide-react";
import { useStakeTokenContract } from '@/hooks/useStakeTokenContract';
import { formatEther, parseEther, isAddress } from 'viem';

export function AdminInterface() {
  const { toast } = useToast();
  const { 
    name, 
    symbol, 
    decimals, 
    totalSupply, 
    balance, 
    owner, 
    mint, 
    transfer, 
    isMinting, 
    isTransferring, 
    isOwner, 
    error 
  } = useStakeTokenContract();
  
  const [mintAddress, setMintAddress] = useState("");
  const [mintAmount, setMintAmount] = useState("");
  const [transferAddress, setTransferAddress] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const handleMint = async () => {
    if (!mintAddress || !mintAmount || parseFloat(mintAmount) <= 0) {
      toast({ variant: "destructive", title: "Invalid Input", description: "Please enter a valid address and amount." });
      return;
    }

    if (!isAddress(mintAddress)) {
      toast({ variant: "destructive", title: "Invalid Address", description: "Please enter a valid Ethereum address." });
      return;
    }

    try {
      const amount = parseEther(mintAmount);
      await mint({ args: [mintAddress as `0x${string}`, amount] });
      toast({ 
        title: "Mint Successful",
        description: `Successfully minted ${mintAmount} ${symbol || 'tokens'} to ${mintAddress.slice(0, 6)}...${mintAddress.slice(-4)}!`,
        action: <CheckCircle className="text-green-500" />
      });
      setMintAddress("");
      setMintAmount("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Mint Failed", description: error.message || "Transaction failed" });
    }
  };

  const handleTransfer = async () => {
    if (!transferAddress || !transferAmount || parseFloat(transferAmount) <= 0) {
      toast({ variant: "destructive", title: "Invalid Input", description: "Please enter a valid address and amount." });
      return;
    }

    if (!isAddress(transferAddress)) {
      toast({ variant: "destructive", title: "Invalid Address", description: "Please enter a valid Ethereum address." });
      return;
    }

    try {
      const amount = parseEther(transferAmount);
      await transfer({ args: [transferAddress as `0x${string}`, amount] });
      toast({ 
        title: "Transfer Successful",
        description: `Successfully transferred ${transferAmount} ${symbol || 'tokens'} to ${transferAddress.slice(0, 6)}...${transferAddress.slice(-4)}!`,
        action: <CheckCircle className="text-green-500" />
      });
      setTransferAddress("");
      setTransferAmount("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Transfer Failed", description: error.message || "Transaction failed" });
    }
  };

  if (!isOwner) {
    return (
      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-500" />
            Interface d'Administration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Shield className="mx-auto h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-lg font-semibold text-red-500 mb-2">Accès Refusé</h3>
            <p className="text-muted-foreground">
              Seul le propriétaire du contrat peut accéder à cette interface.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Propriétaire actuel: {owner ? `${owner.slice(0, 6)}...${owner.slice(-4)}` : 'Chargement...'}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-500" />
            Interface d'Administration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Token Name</Label>
                <p className="text-lg font-semibold">{name || 'Chargement...'}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Symbol</Label>
                <p className="text-lg font-semibold">{symbol || 'Chargement...'}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Total Supply</Label>
                <p className="text-lg font-semibold">{formatEther(totalSupply || BigInt(0))} {symbol || 'tokens'}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Votre Balance</Label>
                <p className="text-lg font-semibold">{formatEther(balance || BigInt(0))} {symbol || 'tokens'}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card/80 border-border">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Coins className="h-5 w-5 text-blue-500" />
              Mint Tokens
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="mint-address">Adresse de destination</Label>
                <Input
                  id="mint-address"
                  type="text"
                  placeholder="0x..."
                  value={mintAddress}
                  onChange={(e) => setMintAddress(e.target.value)}
                  className="font-mono"
                  disabled={isMinting}
                />
              </div>
              <div>
                <Label htmlFor="mint-amount">Montant à minter</Label>
                <Input
                  id="mint-amount"
                  type="number"
                  placeholder="1000"
                  value={mintAmount}
                  onChange={(e) => setMintAmount(e.target.value)}
                  disabled={isMinting}
                />
              </div>
              <Button 
                onClick={handleMint} 
                disabled={isMinting || !mintAddress || !mintAmount || parseFloat(mintAmount) <= 0}
                className="w-full"
              >
                {isMinting ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Coins className="mr-2 h-4 w-4" />}
                Mint Tokens
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/80 border-border">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Send className="h-5 w-5 text-purple-500" />
              Transfer Tokens
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="transfer-address">Adresse de destination</Label>
                <Input
                  id="transfer-address"
                  type="text"
                  placeholder="0x..."
                  value={transferAddress}
                  onChange={(e) => setTransferAddress(e.target.value)}
                  className="font-mono"
                  disabled={isTransferring}
                />
              </div>
              <div>
                <Label htmlFor="transfer-amount">Montant à transférer</Label>
                <Input
                  id="transfer-amount"
                  type="number"
                  placeholder="100"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  disabled={isTransferring}
                />
              </div>
              <Button 
                onClick={handleTransfer} 
                disabled={isTransferring || !transferAddress || !transferAmount || parseFloat(transferAmount) <= 0}
                className="w-full"
              >
                {isTransferring ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                Transfer Tokens
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Card className="bg-red-500/10 border-red-500/20">
          <CardContent className="pt-6">
            <p className="text-red-500 text-sm">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
