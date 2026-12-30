// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title InnovationRewardToken
 * @notice Fixed-supply ERC-20 testnet token for the BGI Innovation Cell prototype.
 * @dev Standard OpenZeppelin v5.2.0 ERC-20 with 1,000,000 IRT minted once to the deployer.
 *      Intentionally omits external minting, burning, payable checkout, and custom ownership.
 *      Educational test-only prototype: activity labels and prototype metadata are interface-only.
 */
contract InnovationRewardToken is ERC20 {
    uint256 public constant INITIAL_SUPPLY = 1_000_000 * 10 ** 18;

    constructor() ERC20("Innovation Reward Token", "IRT") {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
}
