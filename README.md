# 🚀 Protocole de Staking - Documentation Complète

## 📋 Vue d'ensemble

Ce projet implémente un protocole de staking décentralisé complet avec :
- **Smart Contracts** sécurisés en Solidity
- **Frontend** moderne avec React et TypeScript
- **Intégration Web3** avec wagmi/viem
- **Design** responsive et ergonomique

## 🏗️ Architecture du Projet

```
my-defi-contracts/
├── contracts/                 # Smart Contracts (Foundry)
│   ├── src/
│   │   ├── MinimalStakingProtocol.sol  # Contrat principal
│   │   └── StakeToken.sol             # Token ERC-20
│   ├── script/
│   │   └── DeployStaking.s.sol        # Script de déploiement
│   ├── test/
│   │   └── MinimalStakingProtocol.t.sol # Tests unitaires
│   └── lib/                           # Dépendances (OpenZeppelin)
├── front-end/                 # Interface utilisateur
│   ├── src/
│   │   ├── components/        # Composants React
│   │   ├── config/            # Configuration Web3
│   │   ├── types/             # Types TypeScript
│   │   └── App.tsx            # Application principale
│   └── package.json           # Dépendances frontend
└── deploy.sh                  # Script de déploiement
```

## 🔧 Installation et Configuration

### Prérequis

- **Node.js** 18+ et npm
- **Foundry** pour les smart contracts
- **Git** pour le versioning

### Installation

```bash
# Cloner le projet
git clone <repository-url>
cd my-defi-contracts

# Installer les dépendances des contrats
cd contracts
forge install OpenZeppelin/openzeppelin-contracts

# Installer les dépendances du frontend
cd ../front-end
npm install
```

## 🚀 Déploiement

### 1. Déploiement des Smart Contracts

```bash
# Déploiement sur localhost (pour les tests)
./deploy.sh localhost

# Déploiement sur Sepolia (testnet)
export SEPOLIA_RPC_URL="https://sepolia.infura.io/v3/YOUR_KEY"
./deploy.sh sepolia

# Déploiement sur Mainnet (production)
export MAINNET_RPC_URL="https://mainnet.infura.io/v3/YOUR_KEY"
./deploy.sh mainnet
```

### 2. Configuration des Variables d'Environnement

⚠️ **IMPORTANT** : Créez les fichiers `.env` nécessaires (voir `ENV_EXAMPLE.md` pour les détails).

**À la racine du projet** (pour le déploiement des contrats) :
```bash
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
MAINNET_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY
```

**Dans `front-end/.env.local`** (pour le frontend) :
```bash
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

### 3. Configuration du Frontend

Après le déploiement, mettez à jour `front-end/src/contracts/addresses.ts` avec les adresses déployées.

## 🎯 Fonctionnalités

### Smart Contracts

#### MinimalStakingProtocol.sol
- ✅ **Staking** : Dépôt de tokens avec émission de shares (ratio 1:1)
- ✅ **Unstaking** : Retrait de tokens en brûlant les shares
- ✅ **Sécurité** : Protection contre la réentrancy avec `ReentrancyGuard`
- ✅ **Pause d'urgence** : Fonctionnalité de pause/unpause pour l'owner
- ✅ **Récupération** : Fonction pour récupérer des tokens envoyés par erreur
- ✅ **Custom Errors** : Messages d'erreur optimisés pour le gas

#### StakeToken.sol
- ✅ **ERC-20** standard avec fonctionnalités de base
- ✅ **Mint** pour les tests et le développement
- ✅ **Ownable** pour la gestion administrative

### Frontend

#### Composants Principaux
- ✅ **Header** : Connexion wallet et navigation
- ✅ **Dashboard** : Interface principale avec onglets
- ✅ **StakingCard** : Interface de staking avec validation
- ✅ **UnstakingCard** : Interface de retrait avec avertissements
- ✅ **StatsCard** : Statistiques du protocole en temps réel
- ✅ **TransactionHistory** : Historique des transactions

#### Fonctionnalités Web3
- ✅ **Connexion** : MetaMask, WalletConnect, Injected
- ✅ **Lecture** : Soldes, allowances, statistiques
- ✅ **Écriture** : Staking, unstaking, approbations
- ✅ **Suivi** : Statut des transactions en temps réel

## 🎨 Design System

### Couleurs
- **Primary** : Bleu (#3b82f6) - Actions principales
- **Secondary** : Gris (#64748b) - Éléments secondaires
- **Success** : Vert (#22c55e) - Succès et confirmations
- **Warning** : Orange (#f59e0b) - Avertissements
- **Error** : Rouge (#ef4444) - Erreurs et échecs

### Composants
- **Cards** : `.card` - Cartes avec ombre et bordure
- **Buttons** : `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-danger`
- **Inputs** : `.input-field` - Champs de saisie stylisés
- **Gradients** : `.gradient-text` - Texte avec dégradé

## 🧪 Tests

### Tests des Smart Contracts

```bash
cd contracts
forge test                    # Tous les tests
forge test -vvv              # Tests avec logs détaillés
forge test --match-test testStake  # Test spécifique
forge coverage               # Couverture de code
```

### Tests du Frontend

```bash
cd front-end
npm run dev                  # Serveur de développement
npm run build               # Build de production
npm run preview             # Preview du build
```

## 🔒 Sécurité

### Smart Contracts
- ✅ **ReentrancyGuard** : Protection contre les attaques de réentrancy
- ✅ **Ownable** : Contrôle d'accès pour les fonctions administratives
- ✅ **Pausable** : Possibilité de mettre en pause le contrat
- ✅ **Custom Errors** : Messages d'erreur optimisés
- ✅ **Validation** : Vérification complète des paramètres
- ✅ **Tests** : Couverture de tests exhaustive

### Frontend
- ✅ **Validation** : Vérification des entrées utilisateur
- ✅ **Gestion d'erreurs** : Messages d'erreur explicites
- ✅ **TypeScript** : Typage strict pour la sécurité
- ✅ **Sanitisation** : Protection contre les attaques XSS

## 📊 Performance

### Smart Contracts
- ✅ **Gas optimisé** : Utilisation des custom errors
- ✅ **Efficacité** : Fonctions view pour les lectures
- ✅ **Batch operations** : Opérations groupées quand possible

### Frontend
- ✅ **Lazy loading** : Chargement à la demande
- ✅ **Code splitting** : Division du code par routes
- ✅ **Cache** : Mise en cache des requêtes Web3
- ✅ **Optimisation** : Images et assets optimisés

## 🌐 Réseaux Supportés

- **Localhost** (31337) : Développement local
- **Sepolia** (11155111) : Testnet Ethereum
- **Mainnet** (1) : Réseau principal Ethereum

## 📱 Responsive Design

L'interface s'adapte automatiquement :
- **Mobile** : Layout en colonne unique
- **Tablet** : Grille 2 colonnes
- **Desktop** : Grille 3 colonnes avec sidebar

## 🚀 Déploiement en Production

### 1. Préparation
```bash
# Vérifier les tests
forge test
npm run build

# Vérifier la configuration
# - Adresses des contrats
# - RPC URLs
# - WalletConnect Project ID
```

### 2. Déploiement
```bash
# Déployer les contrats
./deploy.sh mainnet

# Déployer le frontend (Vercel)
vercel --prod

# Ou Netlify
npm run build
# Uploader le dossier dist/
```

### 3. Vérification
- ✅ Contrats vérifiés sur Etherscan
- ✅ Interface accessible et fonctionnelle
- ✅ Tests d'intégration réussis
- ✅ Monitoring en place

## 🤝 Contribution

### Workflow
1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

### Standards
- **Code** : Respecter les conventions ESLint/Prettier
- **Commits** : Messages clairs et descriptifs
- **Tests** : Couvrir les nouvelles fonctionnalités
- **Documentation** : Mettre à jour la doc si nécessaire

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support et Aide

### Documentation
- [Foundry Book](https://book.getfoundry.sh/)
- [wagmi Documentation](https://wagmi.sh/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Problèmes Courants

#### Erreur de connexion wallet
- Vérifiez que MetaMask est installé
- Assurez-vous d'être sur le bon réseau
- Vérifiez la configuration WalletConnect

#### Transaction échouée
- Vérifiez le solde de gas
- Assurez-vous d'avoir assez de tokens
- Vérifiez l'approbation si nécessaire

#### Interface ne se charge pas
- Vérifiez les adresses des contrats
- Assurez-vous que les contrats sont déployés
- Vérifiez la configuration RPC

### Contact
- **Issues** : Ouvrir une issue sur GitHub
- **Discussions** : Utiliser les discussions GitHub
- **Email** : [votre-email@example.com]

---

**Développé avec ❤️ pour la communauté DeFi**

*Version 1.0.0 - Dernière mise à jour : $(date)*

