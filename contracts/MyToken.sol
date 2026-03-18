// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// OpenZeppelin provides a standard ERC-20 implementation.
// Using this helps ensure the contract is ERC-20 compliant.
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

// Ownable restricts certain functions so only the contract owner can call them.
// In this assignment, the deployer is the owner.
import "@openzeppelin/contracts/access/Ownable.sol";

// MyToken is our custom ERC-20 token contract.
// It inherits all normal ERC-20 behaviour from OpenZeppelin.
contract MyToken is ERC20, Ownable {
    // This custom event is emitted whenever a transfer is made through
    // transferWithTag(). It records the sender, receiver, token amount,
    // and a human-readable tag such as FINAL-3978535.
    event TaggedTransfer(
        address indexed from,
        address indexed to,
        uint256 amount,
        string tag
    );

    // The constructor runs once at deployment time.
    // initialOwner becomes the contract owner.
    // ERC20("AssignmentToken", "AST") sets the token name and symbol.
    constructor(address initialOwner)
        ERC20("AssignmentToken", "AST")
        Ownable(initialOwner)
    {
        // Mint an initial supply of 1,000,000 AST to the deployer wallet.
        // decimals() is 18 by default in OpenZeppelin ERC-20,
        // so we multiply by 10^18 to express whole tokens correctly.
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    // Required by the assignment:
    // only the owner (deployer) can mint additional tokens later.
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    // This function performs a normal token transfer and also stores
    // a tag string inside the transaction calldata.
    // That is how FINAL-3978535 appears in the transaction data field.
    function transferWithTag(
        address to,
        uint256 amount,
        string calldata tag
    ) public returns (bool) {
        // Move tokens from the caller to the recipient.
        _transfer(msg.sender, to, amount);

        // Emit an event so the tagged transfer is visible in logs as well.
        emit TaggedTransfer(msg.sender, to, amount, tag);

        return true;
    }
}