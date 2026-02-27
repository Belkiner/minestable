const hre = require("hardhat");

async function main() {
  const MineStable = await hre.ethers.getContractFactory("MineStable");
  const mineStable = await MineStable.deploy();
  await mineStable.deployed();
  console.log("MineStable deployed to:", mineStable.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
