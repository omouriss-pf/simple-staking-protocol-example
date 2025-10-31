import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'
import { STAKING_CONTRACT_ABI } from '@/contracts/abis'
import { useState } from 'react'
import { useChainId } from 'wagmi'

export function useStakingContract() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [error, setError] = useState<string | null>(null)
  
  // Adresse du contrat MinimalStakingProtocol basée sur la chaîne
  const contractAddress = CONTRACT_ADDRESSES.StakingContract[chainId as keyof typeof CONTRACT_ADDRESSES.StakingContract] as `0x${string}`
  
  // Vérifier si l'adresse du contrat est valide
  if (!contractAddress || contractAddress === '0x0000000000000000000000000000000000000000') {
    console.warn(`No contract address found for chain ${chainId}`)
  }
  
  // Lecture du solde de shares de l'utilisateur
  const { data: userShares, refetch: refetchUserShares, error: userSharesError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'getUserShares',
    args: address ? [address] : undefined,
    query: {
      enabled: !!contractAddress && !!address,
    }
  }) as { data: bigint | undefined, refetch: () => void, error: Error | null }
  
  
  // Lecture des informations du token
  const { data: name, error: nameError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'name',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: string | undefined, error: Error | null }
  
  const { data: symbol, error: symbolError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'symbol',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: string | undefined, error: Error | null }
  
  const { data: decimals, error: decimalsError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'decimals',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: number | undefined, error: Error | null }
  
  const { data: totalSupply, error: totalSupplyError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'totalSupply',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: bigint | undefined, error: Error | null }
  
  // Lecture du total de tokens stakés dans le contrat
  const { data: totalStaked, refetch: refetchTotalStaked, error: totalStakedError } = useReadContract({
    address: contractAddress,
    abi: STAKING_CONTRACT_ABI,
    functionName: 'totalStaked',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: bigint | undefined, refetch: () => void, error: Error | null }
  
  // Écriture des contrats
  const { writeContract: writeContract, isPending: isStaking } = useWriteContract()
  const { writeContract: writeContract2, isPending: isUnstaking } = useWriteContract()
  
  // Fonction pour staker des tokens
  const stake = async ({ args }: { args: [bigint] }) => {
    try {
      setError(null)
      await writeContract({
        address: contractAddress,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'stake',
        args,
      })
      // Rafraîchir immédiatement après le stake
      await Promise.all([
        refetchUserShares(),
        refetchTotalStaked()
      ])
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du staking'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour unstaker des tokens
  const unstake = async ({ args }: { args: [bigint] }) => {
    try {
      setError(null)
      await writeContract2({
        address: contractAddress,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'unstake',
        args,
      })
      // Rafraîchir immédiatement après l'unstake
      await Promise.all([
        refetchUserShares(),
        refetchTotalStaked()
      ])
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'unstaking'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour rafraîchir toutes les données
  const refetchAll = () => {
    refetchUserShares()
    refetchTotalStaked()
  }
  
  // Vérifier si l'utilisateur a des shares (peut unstaker)
  const canUnstake = userShares ? userShares > BigInt(0) : false
  
  // Gestion d'erreur globale
  const globalError = error || userSharesError || nameError || symbolError || decimalsError || totalSupplyError || totalStakedError
  
  return {
    userShares,
    name,
    symbol,
    decimals,
    totalSupply,
    totalStaked,
    stake,
    unstake,
    isStaking,
    isUnstaking,
    canUnstake,
    error: globalError instanceof Error ? globalError.message : globalError || null,
    setError,
    refetchAll,
  }
}
