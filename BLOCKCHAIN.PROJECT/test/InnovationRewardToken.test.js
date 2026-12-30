const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("InnovationRewardToken (IRT)", function () {
  const TOKEN_NAME = "Innovation Reward Token";
  const TOKEN_SYMBOL = "IRT";
  const DECIMALS = 18;
  const INITIAL_SUPPLY_WHOLE = 1_000_000n;
  const parseIRT = (amount) => ethers.parseUnits(amount.toString(), DECIMALS);
  const INITIAL_SUPPLY = parseIRT(INITIAL_SUPPLY_WHOLE);

  async function deployFixture() {
    const [walletA, walletB, walletC] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("InnovationRewardToken");
    const token = await Factory.deploy();
    await token.waitForDeployment();
    return { token, walletA, walletB, walletC };
  }

  it("1. Sets exact token metadata and mints fixed 1,000,000 IRT supply to deployer", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    expect(await token.name()).to.equal(TOKEN_NAME);
    expect(await token.symbol()).to.equal(TOKEN_SYMBOL);
    expect(await token.decimals()).to.equal(DECIMALS);
    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
    expect(await token.INITIAL_SUPPLY()).to.equal(INITIAL_SUPPLY);
    expect(await token.balanceOf(walletA.address)).to.equal(INITIAL_SUPPLY);
    expect(await token.balanceOf(walletB.address)).to.equal(0n);
    expect(await token.balanceOf(walletC.address)).to.equal(0n);

    // Confirm no external mint/burn/owner helpers exist
    expect(token.interface.getFunction("mint")).to.be.null;
    expect(token.interface.getFunction("burn")).to.be.null;
    expect(token.interface.getFunction("owner")).to.be.null;
  });

  it("2. Transfers tokens directly and updates balances with Transfer event", async function () {
    const { token, walletA, walletB } = await deployFixture();

    await expect(token.connect(walletA).transfer(walletB.address, parseIRT(100)))
      .to.emit(token, "Transfer")
      .withArgs(walletA.address, walletB.address, parseIRT(100));

    expect(await token.balanceOf(walletA.address)).to.equal(parseIRT(999_900));
    expect(await token.balanceOf(walletB.address)).to.equal(parseIRT(100));
    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
  });

  it("3. Grants allowance via approve without changing balances", async function () {
    const { token, walletA, walletB } = await deployFixture();

    await expect(token.connect(walletA).approve(walletB.address, parseIRT(50)))
      .to.emit(token, "Approval")
      .withArgs(walletA.address, walletB.address, parseIRT(50));

    expect(await token.allowance(walletA.address, walletB.address)).to.equal(parseIRT(50));
    expect(await token.balanceOf(walletA.address)).to.equal(INITIAL_SUPPLY);
    expect(await token.balanceOf(walletB.address)).to.equal(0n);
  });

  it("4. Executes delegated transferFrom and decrements remaining allowance", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    await token.connect(walletA).transfer(walletB.address, parseIRT(100));
    await token.connect(walletA).approve(walletB.address, parseIRT(50));

    await expect(
      token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(30))
    )
      .to.emit(token, "Transfer")
      .withArgs(walletA.address, walletC.address, parseIRT(30));

    expect(await token.balanceOf(walletA.address)).to.equal(parseIRT(999_870));
    expect(await token.balanceOf(walletB.address)).to.equal(parseIRT(100));
    expect(await token.balanceOf(walletC.address)).to.equal(parseIRT(30));
    expect(await token.allowance(walletA.address, walletB.address)).to.equal(parseIRT(20));
  });

  it("5. Reverts on insufficient balance and preserves state", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    await expect(token.connect(walletB).transfer(walletC.address, parseIRT(1)))
      .to.be.revertedWithCustomError(token, "ERC20InsufficientBalance")
      .withArgs(walletB.address, 0n, parseIRT(1));

    await expect(token.connect(walletA).transfer(walletB.address, parseIRT(1_000_001)))
      .to.be.revertedWithCustomError(token, "ERC20InsufficientBalance")
      .withArgs(walletA.address, INITIAL_SUPPLY, parseIRT(1_000_001));

    expect(await token.balanceOf(walletA.address)).to.equal(INITIAL_SUPPLY);
    expect(await token.balanceOf(walletB.address)).to.equal(0n);
    expect(await token.balanceOf(walletC.address)).to.equal(0n);
  });

  it("6. Reverts when delegated transfer exceeds allowance or sender has none", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    await token.connect(walletA).approve(walletB.address, parseIRT(50));
    await token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(30));

    // B tries 21 more (only 20 remains)
    await expect(
      token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(21))
    )
      .to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance")
      .withArgs(walletB.address, parseIRT(20), parseIRT(21));

    // C tries 31 (0 allowance)
    await expect(
      token.connect(walletC).transferFrom(walletA.address, walletC.address, parseIRT(31))
    )
      .to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance")
      .withArgs(walletC.address, 0n, parseIRT(31));

    expect(await token.balanceOf(walletA.address)).to.equal(parseIRT(999_970));
    expect(await token.balanceOf(walletC.address)).to.equal(parseIRT(30));
    expect(await token.allowance(walletA.address, walletB.address)).to.equal(parseIRT(20));
  });

  it("7. Revokes remaining allowance and rejects zero-address receiver or spender", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    await token.connect(walletA).approve(walletB.address, parseIRT(50));
    await expect(token.connect(walletA).approve(walletB.address, 0n))
      .to.emit(token, "Approval")
      .withArgs(walletA.address, walletB.address, 0n);

    expect(await token.allowance(walletA.address, walletB.address)).to.equal(0n);

    await expect(
      token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(1))
    )
      .to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance")
      .withArgs(walletB.address, 0n, parseIRT(1));

    await expect(token.connect(walletA).transfer(ethers.ZeroAddress, parseIRT(1)))
      .to.be.revertedWithCustomError(token, "ERC20InvalidReceiver")
      .withArgs(ethers.ZeroAddress);

    await expect(token.connect(walletA).approve(ethers.ZeroAddress, parseIRT(10)))
      .to.be.revertedWithCustomError(token, "ERC20InvalidSpender")
      .withArgs(ethers.ZeroAddress);

    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
  });

  it("8. Passes full acceptance criteria workflow including 10 IRT prototype award", async function () {
    const { token, walletA, walletB, walletC } = await deployFixture();

    // A -> B (100)
    await token.connect(walletA).transfer(walletB.address, parseIRT(100));
    expect(await token.balanceOf(walletA.address)).to.equal(parseIRT(999_900));
    expect(await token.balanceOf(walletB.address)).to.equal(parseIRT(100));

    // A approves B (50)
    await token.connect(walletA).approve(walletB.address, parseIRT(50));
    expect(await token.allowance(walletA.address, walletB.address)).to.equal(parseIRT(50));

    // B transferFrom A -> C (30)
    await token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(30));
    expect(await token.balanceOf(walletA.address)).to.equal(parseIRT(999_870));
    expect(await token.balanceOf(walletB.address)).to.equal(parseIRT(100));
    expect(await token.balanceOf(walletC.address)).to.equal(parseIRT(30));
    expect(await token.allowance(walletA.address, walletB.address)).to.equal(parseIRT(20));

    // B tries 21; C tries 31
    await expect(
      token.connect(walletB).transferFrom(walletA.address, walletC.address, parseIRT(21))
    ).to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance");
    await expect(
      token.connect(walletC).transferFrom(walletA.address, walletC.address, parseIRT(31))
    ).to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance");

    // A revokes remaining allowance
    await token.connect(walletA).approve(walletB.address, 0n);
    expect(await token.allowance(walletA.address, walletB.address)).to.equal(0n);

    // Group-feature: 10 IRT prototype award
    const beforeC = await token.balanceOf(walletC.address);
    await token.connect(walletA).transfer(walletC.address, parseIRT(10));
    expect(await token.balanceOf(walletC.address)).to.equal(beforeC + parseIRT(10));

    // Supply invariant always holds
    expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
  });
});
