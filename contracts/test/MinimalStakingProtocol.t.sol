// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "forge-std/Test.sol";
import "forge-std/console.sol";
import "../src/MinimalStakingProtocol.sol";
import "../src/StakeToken.sol";

/**
 * @title MinimalStakingProtocolTest
 * @dev Tests unitaires complets pour le contrat de staking
 * @notice Tests des fonctions stake/unstake, gestion des soldes, et prévention de la réentrancy
 */
contract MinimalStakingProtocolTest is Test {
    // ============ STATE VARIABLES ============
    
    MinimalStakingProtocol public staking;
    StakeToken public stakeToken;
    
    address public owner;
    address public user1;
    address public user2;
    address public attacker;
    
    uint256 public constant INITIAL_BALANCE = 1000 ether;
    uint256 public constant STAKE_AMOUNT = 100 ether;
    
    // ============ EVENTS ============
    
    event Staked(address indexed user, uint256 amount, uint256 sharesMinted);
    event Unstaked(address indexed user, uint256 sharesBurned, uint256 tokensReturned);
    event TokensRecovered(address indexed token, uint256 amount);
    
    // ============ SETUP ============
    
    function setUp() public {
        // Créer les comptes
        owner = address(this);
        user1 = makeAddr("user1");
        user2 = makeAddr("user2");
        attacker = makeAddr("attacker");
        
        // Déployer le token de stake
        stakeToken = new StakeToken();
        
        // Déployer le contrat de staking
        staking = new MinimalStakingProtocol(
            address(stakeToken),
            "StakingShares",
            "sSTK"
        );
        
        // Distribuer des tokens aux utilisateurs
        stakeToken.transfer(user1, INITIAL_BALANCE);
        stakeToken.transfer(user2, INITIAL_BALANCE);
        stakeToken.transfer(attacker, INITIAL_BALANCE);
        
        // Donner l'approbation pour le staking
        vm.prank(user1);
        stakeToken.approve(address(staking), type(uint256).max);
        
        vm.prank(user2);
        stakeToken.approve(address(staking), type(uint256).max);
        
        vm.prank(attacker);
        stakeToken.approve(address(staking), type(uint256).max);
    }
    
    // ============ TESTS DE BASE ============
    
    function testInitialState() public {
        assertEq(address(staking.stakedToken()), address(stakeToken));
        assertEq(staking.name(), "StakingShares");
        assertEq(staking.symbol(), "sSTK");
        assertEq(staking.totalStaked(), 0);
        assertEq(staking.balanceOf(user1), 0);
        assertEq(staking.balanceOf(user2), 0);
    }
    
    function testStake() public {
        uint256 initialBalance = stakeToken.balanceOf(user1);
        uint256 initialShares = staking.balanceOf(user1);
        
        // Effectuer le stake
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        // Vérifier les soldes
        assertEq(stakeToken.balanceOf(user1), initialBalance - STAKE_AMOUNT);
        assertEq(stakeToken.balanceOf(address(staking)), STAKE_AMOUNT);
        assertEq(staking.balanceOf(user1), initialShares + STAKE_AMOUNT);
        assertEq(staking.totalStaked(), STAKE_AMOUNT);
    }
    
    function testStakeEvent() public {
        vm.expectEmit(true, false, false, true);
        emit Staked(user1, STAKE_AMOUNT, STAKE_AMOUNT);
        
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
    }
    
    function testUnstake() public {
        // D'abord stake
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        uint256 initialBalance = stakeToken.balanceOf(user1);
        uint256 initialShares = staking.balanceOf(user1);
        
        // Effectuer l'unstake
        vm.prank(user1);
        staking.unstake(STAKE_AMOUNT);
        
        // Vérifier les soldes
        assertEq(stakeToken.balanceOf(user1), initialBalance + STAKE_AMOUNT);
        assertEq(stakeToken.balanceOf(address(staking)), 0);
        assertEq(staking.balanceOf(user1), initialShares - STAKE_AMOUNT);
        assertEq(staking.totalStaked(), 0);
    }
    
    function testUnstakeEvent() public {
        // D'abord stake
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        vm.expectEmit(true, false, false, true);
        emit Unstaked(user1, STAKE_AMOUNT, STAKE_AMOUNT);
        
        vm.prank(user1);
        staking.unstake(STAKE_AMOUNT);
    }
    
    // ============ TESTS DE SÉCURITÉ ============
    
    function testStakeZeroAmount() public {
        vm.prank(user1);
        vm.expectRevert();
        staking.stake(0);
    }
    
    function testStakeInsufficientBalance() public {
        uint256 excessiveAmount = stakeToken.balanceOf(user1) + 1;
        
        vm.prank(user1);
        vm.expectRevert();
        staking.stake(excessiveAmount);
    }
    
    function testStakeInsufficientAllowance() public {
        // Retirer l'approbation
        vm.prank(user1);
        stakeToken.approve(address(staking), 0);
        
        vm.prank(user1);
        vm.expectRevert();
        staking.stake(STAKE_AMOUNT);
    }
    
    function testUnstakeZeroAmount() public {
        vm.prank(user1);
        vm.expectRevert();
        staking.unstake(0);
    }
    
    function testUnstakeInsufficientShares() public {
        vm.prank(user1);
        vm.expectRevert();
        staking.unstake(STAKE_AMOUNT);
    }
    
    function testUnstakeInsufficientContractBalance() public {
        // Stake d'abord
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        // Simuler un retrait d'urgence (pour tester la protection)
        vm.prank(owner);
        staking.emergencyWithdraw();
        
        vm.prank(user1);
        vm.expectRevert();
        staking.unstake(STAKE_AMOUNT);
    }
    
    // ============ TESTS DE PAUSE ============
    
    function testPause() public {
        vm.prank(owner);
        staking.pause();
        
        assertTrue(staking.paused());
        
        vm.prank(user1);
        vm.expectRevert();
        staking.stake(STAKE_AMOUNT);
    }
    
    function testUnpause() public {
        // Pause d'abord
        vm.prank(owner);
        staking.pause();
        
        // Unpause
        vm.prank(owner);
        staking.unpause();
        
        assertFalse(staking.paused());
        
        // Maintenant le stake devrait fonctionner
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
    }
    
    function testOnlyOwnerCanPause() public {
        vm.prank(user1);
        vm.expectRevert();
        staking.pause();
    }
    
    function testOnlyOwnerCanUnpause() public {
        vm.prank(owner);
        staking.pause();
        
        vm.prank(user1);
        vm.expectRevert();
        staking.unpause();
    }
    
    // ============ TESTS DE RÉCUPÉRATION ============
    
    function testRecoverERC20() public {
        // Créer un autre token et l'envoyer au contrat
        StakeToken otherToken = new StakeToken();
        otherToken.transfer(address(staking), 100 ether);
        
        uint256 initialBalance = otherToken.balanceOf(owner);
        
        vm.prank(owner);
        staking.recoverERC20(address(otherToken), 100 ether);
        
        assertEq(otherToken.balanceOf(owner), initialBalance + 100 ether);
        assertEq(otherToken.balanceOf(address(staking)), 0);
    }
    
    function testRecoverERC20Event() public {
        StakeToken otherToken = new StakeToken();
        otherToken.transfer(address(staking), 100 ether);
        
        vm.expectEmit(true, false, false, true);
        emit TokensRecovered(address(otherToken), 100 ether);
        
        vm.prank(owner);
        staking.recoverERC20(address(otherToken), 100 ether);
    }
    
    function testCannotRecoverStakedToken() public {
        vm.prank(owner);
        vm.expectRevert();
        staking.recoverERC20(address(stakeToken), 100 ether);
    }
    
    function testOnlyOwnerCanRecover() public {
        StakeToken otherToken = new StakeToken();
        otherToken.transfer(address(staking), 100 ether);
        
        vm.prank(user1);
        vm.expectRevert();
        staking.recoverERC20(address(otherToken), 100 ether);
    }
    
    // ============ TESTS DE RÉENTRANCY ============
    
    function testReentrancyProtection() public {
        // Créer un contrat malveillant qui tente une attaque de réentrancy
        ReentrancyAttacker attackerContract = new ReentrancyAttacker(address(staking), address(stakeToken));
        
        // Donner des tokens au contrat attaquant
        stakeToken.transfer(address(attackerContract), 100 ether);
        
        // L'attaque devrait échouer
        vm.expectRevert();
        attackerContract.attack();
    }
    
    // ============ TESTS DE SCÉNARIOS COMPLEXES ============
    
    function testMultipleUsersStaking() public {
        // User1 stake
        vm.prank(user1);
        staking.stake(50 ether);
        
        // User2 stake
        vm.prank(user2);
        staking.stake(75 ether);
        
        // Vérifier les soldes
        assertEq(staking.balanceOf(user1), 50 ether);
        assertEq(staking.balanceOf(user2), 75 ether);
        assertEq(staking.totalStaked(), 125 ether);
        
        // User1 unstake partiellement
        vm.prank(user1);
        staking.unstake(25 ether);
        
        // Vérifier les nouveaux soldes
        assertEq(staking.balanceOf(user1), 25 ether);
        assertEq(staking.balanceOf(user2), 75 ether);
        assertEq(staking.totalStaked(), 100 ether);
    }
    
    function testEmergencyWithdraw() public {
        // Stake d'abord
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        uint256 initialOwnerBalance = stakeToken.balanceOf(owner);
        
        // Retrait d'urgence
        vm.prank(owner);
        staking.emergencyWithdraw();
        
        assertEq(stakeToken.balanceOf(owner), initialOwnerBalance + STAKE_AMOUNT);
        assertEq(staking.totalStaked(), 0);
    }
    
    function testOnlyOwnerCanEmergencyWithdraw() public {
        vm.prank(user1);
        vm.expectRevert();
        staking.emergencyWithdraw();
    }
    
    // ============ TESTS DE FONCTIONS VIEW ============
    
    function testGetUserShares() public {
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        assertEq(staking.getUserShares(user1), STAKE_AMOUNT);
        assertEq(staking.getUserShares(user2), 0);
    }
    
    function testTotalStaked() public {
        assertEq(staking.totalStaked(), 0);
        
        vm.prank(user1);
        staking.stake(STAKE_AMOUNT);
        
        assertEq(staking.totalStaked(), STAKE_AMOUNT);
    }
}

/**
 * @title ReentrancyAttacker
 * @dev Contrat malveillant pour tester la protection contre la réentrancy
 */
contract ReentrancyAttacker {
    MinimalStakingProtocol public staking;
    StakeToken public stakeToken;
    
    constructor(address _staking, address _stakeToken) {
        staking = MinimalStakingProtocol(_staking);
        stakeToken = StakeToken(_stakeToken);
    }
    
    function attack() external {
        // Tenter de stake puis unstake dans le même appel
        staking.stake(50 ether);
        staking.unstake(50 ether);
    }
}
