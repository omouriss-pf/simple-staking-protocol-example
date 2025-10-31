# Frontend - Protocole de Staking

Interface utilisateur moderne pour le protocole de staking décentralisé.

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **wagmi** & **viem** - Intégration Web3
- **RainbowKit** - Connexion wallet UI
- **Tailwind CSS** - Styling moderne
- **shadcn/ui** - Composants UI réutilisables

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env.local
cp .env.example .env.local
# Puis remplissez NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
```

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env.local` dans le dossier `front-end/` :

```bash
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
```

Obtenez votre Project ID gratuitement sur [WalletConnect Cloud](https://cloud.walletconnect.com/).

### Adresses des contrats

Mettez à jour les adresses des contrats dans `src/contracts/addresses.ts` après le déploiement.

## 🏃 Développement

```bash
# Démarrer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Démarrer le serveur de production
npm start

# Lancer les tests (si configurés)
npm test
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure

```
front-end/
├── src/
│   ├── app/              # Pages Next.js (App Router)
│   ├── components/        # Composants React
│   │   ├── ui/           # Composants shadcn/ui
│   │   └── ...           # Composants métier
│   ├── contracts/        # ABIs et adresses des contrats
│   ├── hooks/            # Hooks React personnalisés
│   └── lib/              # Utilitaires et configuration
└── public/               # Fichiers statiques
```

## 🎨 Composants Principaux

- **WalletConnect** - Connexion wallet
- **StakingTerminal** - Interface de staking/unstaking
- **StatisticsCards** - Statistiques du protocole
- **ChartsSection** - Graphiques et visualisations
- **AdminInterface** - Interface d'administration (owner uniquement)

## 🔗 Réseaux Supportés

- **Localhost** (31337) - Développement local avec Anvil
- **Sepolia** (11155111) - Testnet Ethereum
- **Mainnet** (1) - Réseau principal Ethereum

## 🛠️ Scripts Disponibles

- `npm run dev` - Développement avec hot-reload
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Vérification du code
- `npm run type-check` - Vérification TypeScript

## 🔒 Sécurité

- Les variables d'environnement publiques (NEXT_PUBLIC_*) sont visibles côté client
- Ne stockez jamais de clés privées dans le code frontend
- Vérifiez toujours les adresses des contrats avant les transactions

## 📚 Documentation

- [wagmi Documentation](https://wagmi.sh/)
- [Next.js Documentation](https://nextjs.org/docs)
- [RainbowKit Documentation](https://www.rainbowkit.com/)

## 🤝 Contribution

Voir le README principal du projet pour les guidelines de contribution.
