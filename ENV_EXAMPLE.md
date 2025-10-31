# Configuration des Variables d'Environnement

## 📋 Variables Requises

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```bash
# Clé privée du déployeur (sans le préfixe 0x)
PRIVATE_KEY=your_private_key_here_without_0x_prefix

# URLs RPC pour les différents réseaux
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
MAINNET_RPC_URL=https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID

# Clé API Etherscan (optionnel, pour la vérification)
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

## 📱 Variables Frontend

Créez un fichier `.env.local` dans le dossier `front-end/` avec :

```bash
# WalletConnect Project ID (obtenez-le sur https://cloud.walletconnect.com/)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
```

## ⚠️  Sécurité

- **NE COMMITEZ JAMAIS** le fichier `.env` ou `.env.local` avec vos vraies clés
- Ces fichiers sont automatiquement ignorés par Git (voir `.gitignore`)
- Utilisez des clés de test pour le développement local
- Ne partagez jamais vos clés privées

