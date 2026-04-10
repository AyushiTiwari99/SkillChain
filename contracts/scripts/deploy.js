import hre from "hardhat";

async function main() {
    const SkillChain = await hre.ethers.getContractFactory("SkillChain");
    const skillChain = await SkillChain.deploy();
    await skillChain.waitForDeployment();

    const deployedAddress = await skillChain.getAddress();
    console.log(`SkillChain deployed to: ${deployedAddress}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
