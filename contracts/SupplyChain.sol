// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title ChainTrack Supply Chain
/// @notice Stores every product and ownership transfer directly on Ethereum.
contract SupplyChain {
    struct Product {
        uint id;
        string name;
        address currentOwner;
        string[] history;
    }

    mapping(uint => Product) private products;
    uint[] private productIds;
    uint public nextProductId;

    event ProductAdded(uint indexed id, string name, address indexed owner);
    event OwnershipTransferred(uint indexed productId, address indexed previousOwner, address indexed newOwner);

    modifier productExists(uint productId) {
        require(products[productId].currentOwner != address(0), "Product does not exist");
        _;
    }

    modifier onlyCurrentOwner(uint productId) {
        require(products[productId].currentOwner == msg.sender, "Only current owner can transfer");
        _;
    }

    function addProduct(string memory name) external {
        require(bytes(name).length > 0, "Product name required");

        uint productId = nextProductId;
        Product storage product = products[productId];
        product.id = productId;
        product.name = name;
        product.currentOwner = msg.sender;
        product.history.push(string(abi.encodePacked("Product created by ", toAsciiString(msg.sender))));

        productIds.push(productId);
        nextProductId++;

        emit ProductAdded(productId, name, msg.sender);
    }

    function transferProduct(uint productId, address newOwner)
        external
        productExists(productId)
        onlyCurrentOwner(productId)
    {
        require(newOwner != address(0), "New owner cannot be zero address");
        require(newOwner != msg.sender, "New owner must be different");

        address previousOwner = products[productId].currentOwner;
        products[productId].currentOwner = newOwner;
        products[productId].history.push(
            string(
                abi.encodePacked(
                    "Ownership transferred from ",
                    toAsciiString(previousOwner),
                    " to ",
                    toAsciiString(newOwner)
                )
            )
        );

        emit OwnershipTransferred(productId, previousOwner, newOwner);
    }

    function getProduct(uint productId)
        external
        view
        productExists(productId)
        returns (uint id, string memory name, address currentOwner)
    {
        Product storage product = products[productId];
        return (product.id, product.name, product.currentOwner);
    }

    function getProductHistory(uint productId)
        external
        view
        productExists(productId)
        returns (string[] memory)
    {
        return products[productId].history;
    }

    /// @notice Frontend helper for database-free product listing.
    function getAllProductIds() external view returns (uint[] memory) {
        return productIds;
    }

    function toAsciiString(address account) internal pure returns (string memory) {
        bytes memory data = new bytes(42);
        data[0] = "0";
        data[1] = "x";

        for (uint i = 0; i < 20; i++) {
            bytes1 currentByte = bytes1(uint8(uint(uint160(account)) / (2 ** (8 * (19 - i)))));
            bytes1 hi = bytes1(uint8(currentByte) / 16);
            bytes1 lo = bytes1(uint8(currentByte) - 16 * uint8(hi));
            data[2 + 2 * i] = char(hi);
            data[3 + 2 * i] = char(lo);
        }

        return string(data);
    }

    function char(bytes1 value) internal pure returns (bytes1) {
        if (uint8(value) < 10) {
            return bytes1(uint8(value) + 0x30);
        }
        return bytes1(uint8(value) + 0x57);
    }
}
