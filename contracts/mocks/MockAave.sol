// SPDX-License-Identifier: MIT

pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

// 1. The Mock "Yield" Token (e.g., aUSDC)
contract MockAToken is ERC20 {
    address public pool;

    constructor() ERC20("Aave Base USDC", "aUSDC") {
        pool = msg.sender;
    }

    // Only the pool can mint new tokens (when you deposit)
    function mint(address _to, uint256 _amount) external {
        require(msg.sender == pool, "Only pool can mint");
        _mint(_to, _amount);
    }

    // Only the pool can burn tokens (when you withdraw)
    function burn(address _from, uint256 _amount) external {
        require(msg.sender == pool, "Only pool can burn");
        _burn(_from, _amount);
    }

    // TEST HELPER: Call this to simulate gaining interest!
    // It magically prints money into the target wallet.
    function simulateYield(address _target, uint256 _amount) external {
        _mint(_target, _amount);
    }
}

// 2. The Mock Aave Pool
contract MockPool {
    IERC20 public usdc;
    MockAToken public aToken;

    constructor(address _usdcAddress) {
        usdc = IERC20(_usdcAddress);
        aToken = new MockAToken(); // Automatically deploy the aToken
    }

    // Aave V3 Interface Match: supply
    function supply(address asset, uint256 amount, address onBehalfOf, uint16 /* referralCode */) external {
        require(asset == address(usdc), "Unsupported asset");
        
        // 1. Take USDC from user
        usdc.transferFrom(msg.sender, address(this), amount);
        
        // 2. Give aTokens to the user (1:1 ratio for simplicity)
        aToken.mint(onBehalfOf, amount);
    }

    // Aave V3 Interface Match: withdraw
    function withdraw(address asset, uint256 amount, address to) external returns (uint256) {
        require(asset == address(usdc), "Unsupported asset");

        uint256 withdrawAmount = amount;
        
        // If requesting Max Uint, withdraw full balance
        if (amount == type(uint256).max) {
            withdrawAmount = aToken.balanceOf(msg.sender);
        }

        // 1. Burn aTokens
        aToken.burn(msg.sender, withdrawAmount);

        // 2. Return USDC
        usdc.transfer(to, withdrawAmount);

        return withdrawAmount;
    }

    // Aave V3 Interface Match: getReserveData
    // SmartDeposit needs this to find the aToken address
    struct ReserveData {
        // We only care about this one field for the MVP
        uint256 configuration;
        uint128 liquidityIndex;
        uint128 currentLiquidityRate;
        uint128 variableBorrowIndex;
        uint128 currentVariableBorrowRate;
        uint128 currentStableBorrowRate;
        uint40 lastUpdateTimestamp;
        uint16 id;
        address aTokenAddress; // <--- This is what we need
        address stableDebtTokenAddress;
        address variableDebtTokenAddress;
        address interestRateStrategyAddress;
        uint128 accruedToTreasury;
        uint128 unbacked;
        uint128 isolationModeTotalDebt;
    }

    function getReserveData(address /* asset */) external view returns (ReserveData memory) {
        // Return dummy data, but with the correct aToken address
        return ReserveData(
            0, 0, 0, 0, 0, 0, 0, 0, 
            address(aToken), // The real address of our mock token
            address(0), address(0), address(0), 0, 0, 0
        );
    }
}

