// SPDX-License-Identifier: MIT

pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@aave/core-v3/contracts/interfaces/IPool.sol";
import "@aave/core-v3/contracts/protocol/libraries/types/DataTypes.sol";

contract SmartDeposit {
    
    // --- State Variables ---
    address public landlord;
    address public tenant;
    uint256 public leaseEndTimestamp;
    
    IERC20 public usdc;
    IPool public aavePool;
    IERC20 public aUSDC; // The yield-bearing token we get back
    
    // Deposit State
    uint256 public principalAmount;
    bool public isDeposited;
    bool public isSettled;

    // Damages Claim
    uint256 public pendingClaimAmount;
    bool public claimActive;

    // Events
    event DepositLocked(address indexed tenant, uint256 amount);
    event ClaimSubmitted(uint256 amount);
    event ClaimApproved(uint256 amount);
    event FullRefund(uint256 totalAmount, uint256 yieldGenerated);

    constructor(
        address _landlord, 
        address _tenant, 
        address _usdc, 
        address _aavePool,
        uint256 _leaseDuration
    ) {
        landlord = _landlord;
        tenant = _tenant;
        usdc = IERC20(_usdc);
        aavePool = IPool(_aavePool);
        leaseEndTimestamp = block.timestamp + _leaseDuration;
    }

    // 1. Tenant Deposits Funds
    function deposit(uint256 _amount) external {
        require(msg.sender == tenant, "Only tenant can deposit");
        require(!isDeposited, "Deposit already made");

        // Transfer USDC from Tenant to Contract
        // NOTE: Tenant must have called USDC.approve(address(this), _amount) first
        usdc.transferFrom(msg.sender, address(this), _amount);

        // Approve Aave to spend our USDC
        usdc.approve(address(aavePool), _amount);

        // Supply to Aave (Referral code 0)
        aavePool.supply(address(usdc), _amount, address(this), 0);
        
        // Get the aToken address dynamically to track balance later
        DataTypes.ReserveData memory data = aavePool.getReserveData(address(usdc));
        aUSDC = IERC20(data.aTokenAddress);

        principalAmount = _amount;
        isDeposited = true;
        
        emit DepositLocked(msg.sender, _amount);
    }

    // 2. Landlord Submits a Damage Claim
    function submitClaim(uint256 _amount) external {
        require(msg.sender == landlord, "Only landlord can claim");
        require(isDeposited && !isSettled, "Contract not active");
        require(_amount <= currentBalance(), "Claim exceeds balance");
        
        pendingClaimAmount = _amount;
        claimActive = true;
        emit ClaimSubmitted(_amount);
    }

    // 3. Tenant Approves Claim (Release Funds)
    function approveClaim() external {
        require(msg.sender == tenant, "Only tenant can approve");
        require(claimActive, "No active claim");

        _settle(pendingClaimAmount);
        emit ClaimApproved(pendingClaimAmount);
    }

    // 4. End of Lease (Full Refund)
    function endLeaseRefund() external {
        require(block.timestamp >= leaseEndTimestamp, "Lease not ended");
        require(!claimActive, "Resolve claim first");
        
        // Return everything to tenant
        _settle(0);
    }

    // Internal Settlement Logic
    function _settle(uint256 _landlordAmount) internal {
        require(!isSettled, "Already settled");
        
        // Withdraw everything from Aave
        aavePool.withdraw(address(usdc), type(uint256).max, address(this));

        // Pay Landlord
        if (_landlordAmount > 0) {
            usdc.transfer(landlord, _landlordAmount);
        }

        // Pay Remainder to Tenant (Principal + Yield - Damages)
        uint256 remainder = usdc.balanceOf(address(this));
        if (remainder > 0) {
            usdc.transfer(tenant, remainder);
        }

        isSettled = true;
    }

    // View Helper
    function currentBalance() public view returns (uint256) {
        if (!isDeposited) return 0;
        return aUSDC.balanceOf(address(this));
    }
}

