// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title StakeToken
 * @dev Jeton ERC-20 simple pour les tests du protocole de staking
 * @notice Ce jeton représente le jeton que les utilisateurs vont déposer dans le contrat de staking
 */
contract StakeToken is ERC20, Ownable {
    uint256 public constant INITIAL_SUPPLY = 1_000_000 * 10**18; // 1 million de tokens

    constructor() ERC20("StakeToken", "STK") Ownable(msg.sender) {
        _mint(msg.sender, INITIAL_SUPPLY);
    }

    /**
     * @dev Fonction pour mint des tokens supplémentaires (uniquement pour les tests)
     * @param to Adresse qui recevra les tokens
     * @param amount Montant de tokens à mint
     */
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
