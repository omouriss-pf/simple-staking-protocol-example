# Protocole de Staking Minimaliste

## 📋 Description

Ce projet implémente un protocole de staking minimaliste et sécurisé permettant aux utilisateurs de déposer des tokens ERC-20 et de recevoir des shares tokens en échange (ratio 1:1).

## 🏗️ Architecture

### Contrats Principaux

1. **StakeToken.sol** - Jeton ERC-20 utilisé pour les dépôts
2. **MinimalStakingProtocol.sol** - Contrat principal de staking

### Fonctionnalités

- ✅ **Staking** : Dépôt de tokens avec émission de shares (ratio 1:1)
- ✅ **Unstaking** : Retrait de tokens en brûlant les shares
- ✅ **Sécurité** : Protection contre la réentrancy avec `ReentrancyGuard`
- ✅ **Pause d'urgence** : Fonctionnalité de pause/unpause pour l'owner
- ✅ **Récupération** : Fonction pour récupérer des tokens envoyés par erreur
- ✅ **Gestion des erreurs** : Validation complète des entrées et des autorisations

## 🔧 Installation et Utilisation

### Prérequis

- Foundry installé
- Node.js (optionnel)

### Installation

```bash
# Cloner le projet
git clone <repository-url>
cd my-defi-contracts

# Installer les dépendances
forge install OpenZeppelin/openzeppelin-contracts
```

### Compilation

```bash
forge build
```

### Tests

```bash
# Lancer tous les tests
forge test

# Lancer les tests avec plus de détails
forge test -vvv

# Lancer un test spécifique
forge test --match-test testStake
```

### Déploiement

```bash
# Déployer sur un réseau local
forge script script/DeployStaking.s.sol --rpc-url http://localhost:8545 --broadcast

# Déployer sur un réseau de test (ex: Sepolia)
forge script script/DeployStaking.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

## 📊 Fonctions Principales

### Pour les Utilisateurs

#### `stake(uint256 amount)`
- Permet de déposer des tokens
- Émet des shares équivalents (ratio 1:1)
- Émet l'événement `Staked`

#### `unstake(uint256 sharesAmount)`
- Permet de retirer des tokens
- Brûle les shares correspondants
- Émet l'événement `Unstaked`

### Pour l'Administrateur

#### `pause()` / `unpause()`
- Met en pause ou reprend le fonctionnement du contrat
- Seul l'owner peut utiliser ces fonctions

#### `recoverERC20(address tokenAddress, uint256 amount)`
- Récupère des tokens ERC-20 envoyés par erreur
- Ne peut pas récupérer le token de stake principal

#### `emergencyWithdraw()`
- Fonction d'urgence pour retirer tous les tokens stakés
- ⚠️ **ATTENTION** : Peut causer des pertes pour les utilisateurs

## 🧪 Tests

Le projet inclut une suite de tests complète couvrant :

- ✅ Tests de base (stake/unstake)
- ✅ Tests de sécurité (réentrancy, autorisations)
- ✅ Tests de pause/unpause
- ✅ Tests de récupération de tokens
- ✅ Tests de scénarios complexes (multi-utilisateurs)
- ✅ Tests de protection contre les attaques

### Exécution des Tests

```bash
# Tous les tests
forge test

# Tests avec couverture
forge coverage

# Tests avec gas reporting
forge test --gas-report
```

## 🔒 Sécurité

### Mesures de Sécurité Implémentées

1. **ReentrancyGuard** : Protection contre les attaques de réentrancy
2. **Ownable** : Contrôle d'accès pour les fonctions administratives
3. **Pausable** : Possibilité de mettre en pause le contrat en cas d'urgence
4. **Validation des entrées** : Vérification complète des paramètres
5. **Gestion des erreurs** : Messages d'erreur explicites

### Bonnes Pratiques

- Utilisation des standards OpenZeppelin
- Documentation complète du code
- Tests exhaustifs
- Gestion des cas d'erreur

## 📈 Événements

```solidity
event Staked(address indexed user, uint256 amount, uint256 sharesMinted);
event Unstaked(address indexed user, uint256 sharesBurned, uint256 tokensReturned);
event TokensRecovered(address indexed token, uint256 amount);
```

## 🚀 Améliorations Futures

- [ ] Système de récompenses
- [ ] Ratio variable de staking
- [ ] Interface utilisateur
- [ ] Intégration avec d'autres protocoles DeFi
- [ ] Mécanisme de gouvernance

## 📝 Licence

MIT License - Voir le fichier LICENSE pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésite pas à :
- Ouvrir une issue pour signaler un bug
- Proposer de nouvelles fonctionnalités
- Soumettre une pull request

## ⚠️ Avertissement

Ce code est fourni à des fins éducatives et de démonstration. Il n'a pas été audité et ne doit pas être utilisé en production sans une vérification de sécurité appropriée.
