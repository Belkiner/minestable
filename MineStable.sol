// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MineStable is ERC20, Ownable {
    uint256 public treasuryBalance;

    constructor() ERC20("MineStable", "MST") {}

    // Депозит доходів від майнінгу
    function depositRevenue(uint256 amount) external onlyOwner {
        treasuryBalance += amount;
        _mint(msg.sender, amount);
    }

    // Редемпшн токенів
    function redeem(uint256 amount) external {
        require(balanceOf(msg.sender) >= amount, "Not enough tokens");
        _burn(msg.sender, amount);
        treasuryBalance -= amount;
        // Логіка виплати доходу (наприклад, через міст у BTC)
    }
}
