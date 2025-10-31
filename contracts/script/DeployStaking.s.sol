// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "forge-std/Script.sol";
import "../src/MinimalStakingProtocol.sol";
import "../src/StakeToken.sol";

/**
 * @title DeployStakingScript
 * @dev Script de déploiement pour le protocole de staking
 * @notice Ce script déploie le token de stake et le contrat de staking
 */
contract DeployStakingScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        
        console.log("Deploying contracts with account:", deployer);
        console.log("Account balance:", deployer.balance);
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Déployer le token de stake
        StakeToken stakeToken = new StakeToken();
        console.log("StakeToken deployed at:", address(stakeToken));
        
        // Déployer le contrat de staking
        MinimalStakingProtocol staking = new MinimalStakingProtocol(
            address(stakeToken),
            "StakingShares",
            "sSTK"
        );
        console.log("MinimalStakingProtocol deployed at:", address(staking));
        
        vm.stopBroadcast();
        
        console.log("Deployment completed successfully!");
        console.log("StakeToken address:", address(stakeToken));
        console.log("Staking contract address:", address(staking));
    }
}
