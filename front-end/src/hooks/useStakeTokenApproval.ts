import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'
import { STAKE_TOKEN_ABI } from '@/contracts/abis'
import { useState } from 'react'
import { useChainId } from 'wagmi'
import { parseEther } from 'viem'

export function useStakeTokenApproval() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [error, setError] = useState<string | null>(null)
  
  // Adresses des contrats
  const stakeTokenAddress = CONTRACT_ADDRESSES.StakeToken[chainId as keyof typeof CONTRACT_ADDRESSES.StakeToken] as `0x${string}`
  const stakingContractAddress = CONTRACT_ADDRESSES.StakingContract[chainId as keyof typeof CONTRACT_ADDRESSES.StakingContract] as `0x${string}`
  
  // Vérifier si les adresses sont valides
  if (!stakeTokenAddress || stakeTokenAddress === '0x0000000000000000000000000000000000000000') {
    console.warn(`No StakeToken contract address found for chain ${chainId}`)
  }
  
  if (!stakingContractAddress || stakingContractAddress === '0x0000000000000000000000000000000000000000') {
    console.warn(`No StakingContract address found for chain ${chainId}`)
  }
  
  // Lire l'allowance actuelle
  const { data: allowance, refetch: refetchAllowance, error: allowanceError } = useReadContract({
    address: stakeTokenAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'allowance',
    args: address && stakingContractAddress ? [address, stakingContractAddress] : undefined,
    query: {
      enabled: !!address && !!stakeTokenAddress && !!stakingContractAddress,
    }
  }) as { data: bigint | undefined, refetch: () => void, error: Error | null }
  
  // Lire le solde de l'utilisateur
  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: stakeTokenAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!stakeTokenAddress,
    }
  }) as { data: bigint | undefined, refetch: () => void }
  
  // Hook pour les transactions d'écriture
  const { writeContract, isPending: isApproving } = useWriteContract()
  
  // Fonction pour approuver le contrat de staking
  const approve = async (amount: bigint) => {
    try {
      setError(null)
      await writeContract({
        address: stakeTokenAddress,
        abi: STAKE_TOKEN_ABI,
        functionName: 'approve',
        args: [stakingContractAddress, amount],
      })
      // Rafraîchir immédiatement après l'approbation
      await refetchAllowance()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'approbation'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour approuver un montant maximum
  const approveMax = async () => {
    const maxAmount = parseEther('1000000') // 1 million de tokens
    return approve(maxAmount)
  }
  
  // Vérifier si l'utilisateur a besoin d'approuver
  const needsApproval = (amount: bigint) => {
    if (!allowance || !balance) return true
    return allowance < amount || allowance === BigInt(0)
  }
  
  // Vérifier si l'utilisateur a assez de tokens
  const hasEnoughBalance = (amount: bigint) => {
    if (!balance) return false
    return balance >= amount
  }
  
  // Fonction pour rafraîchir toutes les données
  const refetchAll = () => {
    refetchAllowance()
    refetchBalance()
  }
  
  return {
    allowance,
    balance,
    approve,
    approveMax,
    isApproving,
    needsApproval,
    hasEnoughBalance,
    error: error || allowanceError?.message || null,
    setError,
    refetchAll,
  }
}
