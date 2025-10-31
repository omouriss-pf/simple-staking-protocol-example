import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESSES } from '@/contracts/addresses'
import { STAKE_TOKEN_ABI } from '@/contracts/abis'
import { useState } from 'react'
import { useChainId } from 'wagmi'

export function useStakeTokenContract() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [error, setError] = useState<string | null>(null)
  
  // Adresse du contrat StakeToken basée sur la chaîne
  const contractAddress = CONTRACT_ADDRESSES.StakeToken[chainId as keyof typeof CONTRACT_ADDRESSES.StakeToken] as `0x${string}`
  
  // Vérifier si l'adresse du contrat est valide
  if (!contractAddress || contractAddress === '0x0000000000000000000000000000000000000000') {
    console.warn(`No StakeToken contract address found for chain ${chainId}`)
  }
  
  // Lecture des informations du token
  const { data: name, error: nameError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'name',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: string | undefined, error: Error | null }
  
  const { data: symbol, error: symbolError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'symbol',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: string | undefined, error: Error | null }
  
  const { data: decimals, error: decimalsError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'decimals',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: number | undefined, error: Error | null }
  
  const { data: totalSupply, error: totalSupplyError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'totalSupply',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: bigint | undefined, error: Error | null }
  
  // Lecture du solde de l'utilisateur
  const { data: balance, error: balanceError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!contractAddress && !!address,
    }
  }) as { data: bigint | undefined, error: Error | null }
  
  // Lecture du propriétaire du contrat
  const { data: owner, error: ownerError } = useReadContract({
    address: contractAddress,
    abi: STAKE_TOKEN_ABI,
    functionName: 'owner',
    query: {
      enabled: !!contractAddress,
    }
  }) as { data: `0x${string}` | undefined, error: Error | null }
  
  // Écriture des contrats
  const { writeContract: writeContract, isPending: isMinting } = useWriteContract()
  const { writeContract: writeContract2, isPending: isTransferring } = useWriteContract()
  
  // Fonction pour minter des tokens
  const mint = async ({ args }: { args: [`0x${string}`, bigint] }) => {
    try {
      setError(null)
      await writeContract({
        address: contractAddress,
        abi: STAKE_TOKEN_ABI,
        functionName: 'mint',
        args,
      })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du mint des tokens'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour transférer des tokens
  const transfer = async ({ args }: { args: [`0x${string}`, bigint] }) => {
    try {
      setError(null)
      await writeContract2({
        address: contractAddress,
        abi: STAKE_TOKEN_ABI,
        functionName: 'transfer',
        args,
      })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du transfert'
      setError(errorMessage)
      throw err
    }
  }
  
  // Fonction pour rafraîchir toutes les données
  const refetchAll = () => {
    // Les hooks wagmi se rafraîchissent automatiquement
  }
  
  // Vérifier si l'utilisateur est le propriétaire
  const isOwner = owner && address ? owner.toLowerCase() === address.toLowerCase() : false
  
  // Gestion d'erreur globale
  const globalError = error || nameError || symbolError || decimalsError || totalSupplyError || balanceError || ownerError
  
  return {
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
    error: globalError?.message || null,
    setError,
    refetchAll,
  }
}
