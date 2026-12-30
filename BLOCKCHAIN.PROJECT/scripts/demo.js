const { ethers, network } = require("hardhat");

const fmt = (val) => ethers.formatUnits(val, 18);
const parse = (val) => ethers.parseUnits(val.toString(), 18);

async function snapshot(token, a, b, c) {
  const [balA, balB, balC, allowAB, allowAC, supply] = await Promise.all([
    token.balanceOf(a.address),
    token.balanceOf(b.address),
    token.balanceOf(c.address),
    token.allowance(a.address, b.address),
    token.allowance(a.address, c.address),
    token.totalSupply()
  ]);
  return {
    A: fmt(balA),
    B: fmt(balB),
    C: fmt(balC),
    allowAB: fmt(allowAB),
    allowAC: fmt(allowAC),
    supply: fmt(supply)
  };
}

async function execAndReport(label, estimateFn, txFn) {
  const gasEstimate = await estimateFn();
  const tx = await txFn();
  const receipt = await tx.wait();
  const gasPrice = receipt.gasPrice ?? 0n;
  const actualFee = ethers.formatEther(receipt.gasUsed * gasPrice);
  console.log(`\n[${label}]`);
  console.log(`  Tx Hash      : ${tx.hash}`);
  console.log(`  Block Number : ${receipt.blockNumber}`);
  console.log(`  Gas Estimate : ${gasEstimate.toString()}`);
  console.log(`  Gas Used     : ${receipt.gasUsed.toString()}`);
  console.log(`  Actual Fee   : ${actualFee} ETH`);
  return receipt;
}

async function expectReject(label, fn) {
  try {
    const tx = await fn();
    await tx.wait();
    throw new Error(`Expected rejection but succeeded: ${label}`);
  } catch (err) {
    const reason = err?.revert?.name || err?.shortMessage || err?.message || "Reverted";
    console.log(`\n[${label}] -> REJECTED as expected`);
    console.log(`  Reason       : ${reason}`);
    return reason;
  }
}

async function main() {
  const [accountA, accountB, accountC] = await ethers.getSigners();
  const net = await ethers.provider.getNetwork();
  const validationRows = [];

  console.log("=".repeat(72));
  console.log("CSA - E: Innovation Reward Token (IRT) — Acceptance Criteria Walkthrough");
  console.log("=".repeat(72));
  console.log(`Network  : ${network.name} (Chain ID: ${net.chainId.toString()})`);
  console.log(`Wallet A : ${accountA.address} (Treasury / Coordinator)`);
  console.log(`Wallet B : ${accountB.address} (Innovator / Delegate Reviewer)`);
  console.log(`Wallet C : ${accountC.address} (Second Recipient)`);

  // 1. Fresh Deployment
  const Factory = await ethers.getContractFactory("InnovationRewardToken");
  const token = await Factory.deploy();
  const deployTx = token.deploymentTransaction();
  const deployReceipt = await deployTx.wait();
  const addr = await token.getAddress();
  console.log(`\n[1. Initial Deployment]`);
  console.log(`  Contract     : ${addr}`);
  console.log(`  Tx Hash      : ${deployTx.hash}`);
  console.log(`  Block Number : ${deployReceipt.blockNumber}`);
  console.log(`  Gas Used     : ${deployReceipt.gasUsed.toString()}`);
  let s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  Balances     : A=${s.A}, B=${s.B}, C=${s.C}, Supply=${s.supply}`);
  validationRows.push({
    op: "Initial deployment",
    expected: "A=1000000, B=0, C=0",
    actual: `A=${s.A}, B=${s.B}, C=${s.C}`,
    pass: s.A === "1000000.0" && s.B === "0.0" && s.C === "0.0"
  });

  // 2. A transfers 100 to B
  await execAndReport(
    "2. A transfers 100 IRT to B",
    () => token.connect(accountA).transfer.estimateGas(accountB.address, parse(100)),
    () => token.connect(accountA).transfer(accountB.address, parse(100))
  );
  s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  After        : A=${s.A}, B=${s.B}, C=${s.C}`);
  validationRows.push({
    op: "A transfers 100 to B",
    expected: "A=999900, B=100",
    actual: `A=${s.A}, B=${s.B}`,
    pass: s.A === "999900.0" && s.B === "100.0"
  });

  // 3. A grants B allowance of 50
  await execAndReport(
    "3. A grants B allowance of 50 IRT",
    () => token.connect(accountA).approve.estimateGas(accountB.address, parse(50)),
    () => token.connect(accountA).approve(accountB.address, parse(50))
  );
  s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  After        : A=${s.A}, B=${s.B}, C=${s.C}, Allow(A->B)=${s.allowAB}`);
  validationRows.push({
    op: "A grants B allowance 50",
    expected: "Allow(A->B)=50, balances unchanged",
    actual: `Allow(A->B)=${s.allowAB}, A=${s.A}, B=${s.B}`,
    pass: s.allowAB === "50.0" && s.A === "999900.0" && s.B === "100.0"
  });

  // 4. B sends 30 from A to C
  await execAndReport(
    "4. B sends 30 IRT from A to C (transferFrom)",
    () => token.connect(accountB).transferFrom.estimateGas(accountA.address, accountC.address, parse(30)),
    () => token.connect(accountB).transferFrom(accountA.address, accountC.address, parse(30))
  );
  s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  After        : A=${s.A}, B=${s.B}, C=${s.C}, Allow(A->B)=${s.allowAB}`);
  validationRows.push({
    op: "B sends 30 from A to C",
    expected: "A=999870, B=100, C=30, Allow=20",
    actual: `A=${s.A}, B=${s.B}, C=${s.C}, Allow=${s.allowAB}`,
    pass: s.A === "999870.0" && s.B === "100.0" && s.C === "30.0" && s.allowAB === "20.0"
  });

  // 5a. B tries 21 more (exceeds remaining allowance of 20)
  await expectReject("5a. B tries 21 more from A to C", () =>
    token.connect(accountB).transferFrom(accountA.address, accountC.address, parse(21))
  );
  // 5b. C tries to send 31 (no allowance)
  await expectReject("5b. C tries 31 from A to C", () =>
    token.connect(accountC).transferFrom(accountA.address, accountC.address, parse(31))
  );
  s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  After Rejects: A=${s.A}, B=${s.B}, C=${s.C}, Allow(A->B)=${s.allowAB}`);
  validationRows.push({
    op: "B tries 21; C tries 31",
    expected: "Both rejected; state unchanged",
    actual: `A=${s.A}, B=${s.B}, C=${s.C}, Allow=${s.allowAB}`,
    pass: s.A === "999870.0" && s.B === "100.0" && s.C === "30.0" && s.allowAB === "20.0"
  });

  // 6. A revokes remaining allowance
  await execAndReport(
    "6. A revokes B's remaining allowance (approve 0)",
    () => token.connect(accountA).approve.estimateGas(accountB.address, 0n),
    () => token.connect(accountA).approve(accountB.address, 0n)
  );
  s = await snapshot(token, accountA, accountB, accountC);
  console.log(`  After        : Allow(A->B)=${s.allowAB}, Supply=${s.supply}`);
  validationRows.push({
    op: "A revokes remaining allowance",
    expected: "Allow=0, Supply=1000000",
    actual: `Allow=${s.allowAB}, Supply=${s.supply}`,
    pass: s.allowAB === "0.0" && s.supply === "1000000.0"
  });

  // 7. Group-Specific Feature Test: 10 IRT confirmed award + cancelled award
  const beforeAwardC = await token.balanceOf(accountC.address);
  await execAndReport(
    "7a. Prototype Award Confirmed — 'AeroPulse Grid Monitor' (+10 IRT to C)",
    () => token.connect(accountA).transfer.estimateGas(accountC.address, parse(10)),
    () => token.connect(accountA).transfer(accountC.address, parse(10))
  );
  const afterAwardC = await token.balanceOf(accountC.address);
  console.log(`  Prototype #1 : Recipient C ${fmt(beforeAwardC)} -> ${fmt(afterAwardC)} IRT (+10.0)`);

  // Simulated cancellation before signing/broadcasting
  console.log("\n[7b. Prototype Award Cancelled — 'CivicLoop Waste Router' (10 IRT)]");
  console.log("  Action       : Cancelled before broadcast — 0 transactions sent");
  const afterCancelC = await token.balanceOf(accountC.address);
  console.log(`  Recipient C  : ${fmt(afterCancelC)} IRT (unchanged)`);

  validationRows.push({
    op: "Group feature: confirm 10 & cancel",
    expected: "C increases +10 (30->40); cancel unchanged",
    actual: `C=${fmt(beforeAwardC)}->${fmt(afterAwardC)}->${fmt(afterCancelC)}`,
    pass: afterAwardC - beforeAwardC === parse(10) && afterCancelC === afterAwardC
  });

  console.log("\n" + "=".repeat(72));
  console.log("Expected vs Actual Validation Summary");
  console.log("=".repeat(72));
  for (const row of validationRows) {
    console.log(
      `${row.pass ? "PASS" : "FAIL"} | ${row.op}\n     Expected: ${row.expected}\n     Actual  : ${row.actual}`
    );
  }
  console.log("=".repeat(72));

  if (validationRows.some((r) => !r.pass)) {
    throw new Error("One or more acceptance checks failed.");
  }
}

main().catch((error) => {
  console.error("Demo failed:", error);
  process.exitCode = 1;
});
