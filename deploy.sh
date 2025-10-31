#!/bin/bash

# Script de déploiement pour le protocole de staking
# Usage: ./deploy.sh [network]

source .env

set -e

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction pour afficher des messages colorés
print_message() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Vérifier que Foundry est installé
if ! command -v forge &> /dev/null; then
    print_error "Foundry n'est pas installé. Installez-le d'abord : https://book.getfoundry.sh/getting-started/installation"
    exit 1
fi

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null; then
    print_error "Node.js n'est pas installé. Installez-le d'abord : https://nodejs.org/"
    exit 1
fi

# Réseau par défaut
NETWORK=${1:-localhost}

print_step "Déploiement du protocole de staking sur $NETWORK"

# Aller dans le dossier des contrats
cd contracts

# Compiler les contrats
print_step "Compilation des contrats..."
forge build

# Déployer selon le réseau
case $NETWORK in
    "localhost")
        print_step "Déploiement sur localhost..."
        forge script script/DeployStaking.s.sol --rpc-url http://localhost:8545 --broadcast
        ;;
    "sepolia")
        print_step "Déploiement sur Sepolia..."
        if [ -z "$SEPOLIA_RPC_URL" ]; then
            print_error "Variable d'environnement SEPOLIA_RPC_URL non définie"
            exit 1
        fi
        forge script script/DeployStaking.s.sol --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
        ;;
    "mainnet")
        print_warning "Déploiement sur Mainnet - Vérifiez bien vos paramètres !"
        if [ -z "$MAINNET_RPC_URL" ]; then
            print_error "Variable d'environnement MAINNET_RPC_URL non définie"
            exit 1
        fi
        forge script script/DeployStaking.s.sol --rpc-url $MAINNET_RPC_URL --broadcast --verify
        ;;
    *)
        print_error "Réseau non supporté: $NETWORK"
        print_message "Réseaux supportés: localhost, sepolia, mainnet"
        exit 1
        ;;
esac

print_message "Déploiement terminé avec succès !"
print_message "Vérifiez les adresses des contrats dans le fichier de broadcast"
print_message "Mettez à jour front-end/src/config/constants.ts avec les vraies adresses"

