// Adresses des contrats déployés
export const CONTRACT_ADDRESSES = {
  StakingContract: {
    1: '0x0000000000000000000000000000000000000000', // Mainnet - À remplacer après déploiement
    11155111: '0x0000000000000000000000000000000000000000', // Sepolia - À remplacer après déploiement
    31337: '0xe7f1725e7734ce288f8367e1bb143e90bb3f0512', // Anvil local - DÉPLOYÉ
  },
  StakeToken: {
    1: '0x0000000000000000000000000000000000000000', // Mainnet - À remplacer après déploiement
    11155111: '0x0000000000000000000000000000000000000000', // Sepolia - À remplacer après déploiement
    31337: '0x5fbdb2315678afecb367f032d93f642f64180aa3', // Anvil local - DÉPLOYÉ
  }
}

// Configuration des réseaux
export const SUPPORTED_CHAINS = {
  localhost: {
    id: 31337,
    name: 'Localhost',
    network: 'localhost',
    nativeCurrency: {
      decimals: 18,
      name: 'Ether',
      symbol: 'ETH',
    },
    rpcUrls: {
      default: { http: ['http://127.0.0.1:8545'] },
      public: { http: ['http://127.0.0.1:8545'] },
    },
  },
  sepolia: {
    id: 11155111,
    name: 'Sepolia',
    network: 'sepolia',
    nativeCurrency: {
      decimals: 18,
      name: 'Sepolia Ether',
      symbol: 'SEP',
    },
    rpcUrls: {
      default: { http: ['https://sepolia.infura.io/v3/YOUR_PROJECT_ID'] },
      public: { http: ['https://sepolia.infura.io/v3/YOUR_PROJECT_ID'] },
    },
  },
}

