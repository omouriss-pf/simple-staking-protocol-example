// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";

// Custom Errors pour le protocole de staking
error StakingAmountZero();
error InsufficientStakeBalance(uint256 balance, uint256 needed);
error InsufficientStakeAllowance(uint256 allowance, uint256 needed);
error InsufficientSharesBalance(uint256 balance, uint256 needed);
error InsufficientContractBalance(uint256 balance, uint256 needed);
error CannotRecoverStakedToken();
error InvalidTokenAddress();
error InvalidAmount();
error TransferFailed();

/**
 * @title MinimalStakingProtocol
 * @dev Contrat de staking minimaliste permettant aux utilisateurs de déposer des tokens
 *      et de recevoir des shares tokens en échange (ratio 1:1)
 * @notice Ce contrat implémente un système de staking basique avec protection contre la réentrancy
 *         et gestion des pauses d'urgence
 */
contract MinimalStakingProtocol is ERC20, Ownable, ReentrancyGuard, Pausable {
    // ============ STATE VARIABLES ============
    
    /// @dev Jeton que les utilisateurs déposent
    IERC20 public immutable stakedToken;
    
    /// @dev Jeton de liquidité représentant les parts des utilisateurs
    /// @notice Ce contrat hérite d'ERC20 et émet ses propres tokens comme shares
    
    // ============ EVENTS ============
    
    /**
     * @dev Émis quand un utilisateur stake des tokens
     * @param user Adresse de l'utilisateur
     * @param amount Montant de tokens stakés
     * @param sharesMinted Nombre de shares mintés
     */
    event Staked(address indexed user, uint256 amount, uint256 sharesMinted);
    
    /**
     * @dev Émis quand un utilisateur unstake des tokens
     * @param user Adresse de l'utilisateur
     * @param sharesBurned Nombre de shares brûlés
     * @param tokensReturned Montant de tokens retournés
     */
    event Unstaked(address indexed user, uint256 sharesBurned, uint256 tokensReturned);
    
    /**
     * @dev Émis quand l'owner récupère des tokens ERC-20
     * @param token Adresse du token récupéré
     * @param amount Montant récupéré
     */
    event TokensRecovered(address indexed token, uint256 amount);
    
    // ============ CONSTRUCTOR ============
    
    /**
     * @dev Constructeur du contrat de staking
     * @param _stakedToken Adresse du token ERC-20 que les utilisateurs vont déposer
     * @param _sharesTokenName Nom du token de shares
     * @param _sharesTokenSymbol Symbole du token de shares
     */
    constructor(
        address _stakedToken,
        string memory _sharesTokenName,
        string memory _sharesTokenSymbol
    ) ERC20(_sharesTokenName, _sharesTokenSymbol) Ownable(msg.sender) {
        require(_stakedToken != address(0), "Staking: Invalid staked token address");
        stakedToken = IERC20(_stakedToken);
    }
    
    // ============ PUBLIC FUNCTIONS ============
    
    /**
     * @dev Permet à un utilisateur de déposer des tokens et de recevoir des shares
     * @param amount Montant de tokens à déposer
     * @notice Le ratio est de 1:1 (1 token déposé = 1 share émis)
     */
    function stake(uint256 amount) external nonReentrant whenNotPaused {
        if (amount == 0) revert StakingAmountZero();
        if (amount > stakedToken.balanceOf(msg.sender)) revert InsufficientStakeBalance(stakedToken.balanceOf(msg.sender), amount);
        if (amount > stakedToken.allowance(msg.sender, address(this))) revert InsufficientStakeAllowance(stakedToken.allowance(msg.sender, address(this)), amount);
        
        // Transférer les tokens de l'utilisateur vers ce contrat
        if (!stakedToken.transferFrom(msg.sender, address(this), amount)) revert TransferFailed();
        
        // Mint des shares équivalents (ratio 1:1)
        _mint(msg.sender, amount);
        
        emit Staked(msg.sender, amount, amount);
    }
    
    /**
     * @dev Permet à un utilisateur de retirer ses tokens en brûlant ses shares
     * @param sharesAmount Montant de shares à brûler
     * @notice Le ratio est de 1:1 (1 share brûlé = 1 token retourné)
     */
    function unstake(uint256 sharesAmount) external nonReentrant whenNotPaused {
        if (sharesAmount == 0) revert StakingAmountZero();
        if (sharesAmount > balanceOf(msg.sender)) revert InsufficientSharesBalance(balanceOf(msg.sender), sharesAmount);
        if (sharesAmount > stakedToken.balanceOf(address(this))) revert InsufficientContractBalance(stakedToken.balanceOf(address(this)), sharesAmount);
        
        // Brûler les shares de l'utilisateur
        _burn(msg.sender, sharesAmount);
        
        // Transférer les tokens de retour à l'utilisateur
        if (!stakedToken.transfer(msg.sender, sharesAmount)) revert TransferFailed();
        
        emit Unstaked(msg.sender, sharesAmount, sharesAmount);
    }
    
    // ============ VIEW FUNCTIONS ============
    
    /**
     * @dev Retourne le solde de tokens stakés dans le contrat
     * @return Solde de tokens stakés
     */
    function totalStaked() external view returns (uint256) {
        return stakedToken.balanceOf(address(this));
    }
    
    /**
     * @dev Retourne le solde de shares d'un utilisateur
     * @param user Adresse de l'utilisateur
     * @return Solde de shares de l'utilisateur
     */
    function getUserShares(address user) external view returns (uint256) {
        return balanceOf(user);
    }
    
    // ============ ADMIN FUNCTIONS ============
    
    /**
     * @dev Permet à l'owner de récupérer des tokens ERC-20 envoyés par erreur
     * @param tokenAddress Adresse du token à récupérer
     * @param amount Montant à récupérer
     * @notice Ne peut pas récupérer le stakedToken pour éviter les pertes
     */
    function recoverERC20(address tokenAddress, uint256 amount) external onlyOwner {
        if (tokenAddress == address(stakedToken)) revert CannotRecoverStakedToken();
        if (tokenAddress == address(0)) revert InvalidTokenAddress();
        if (amount == 0) revert InvalidAmount();
        
        IERC20 token = IERC20(tokenAddress);
        if (amount > token.balanceOf(address(this))) revert InsufficientContractBalance(token.balanceOf(address(this)), amount);
        
        if (!token.transfer(owner(), amount)) revert TransferFailed();
        emit TokensRecovered(tokenAddress, amount);
    }
    
    /**
     * @dev Met en pause le contrat (stake et unstake)
     * @notice Seul l'owner peut mettre en pause
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Reprend le fonctionnement du contrat
     * @notice Seul l'owner peut reprendre
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    // ============ EMERGENCY FUNCTIONS ============
    
    /**
     * @dev Fonction d'urgence pour récupérer tous les tokens stakés
     * @notice ATTENTION: Cette fonction doit être utilisée uniquement en cas d'urgence
     *         et peut causer des pertes pour les utilisateurs
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = stakedToken.balanceOf(address(this));
        if (balance > 0) {
            stakedToken.transfer(owner(), balance);
        }
    }
}
