import "@nomicfoundation/hardhat-ethers";
import dotenv from "dotenv";

dotenv.config();

const { PRIVATE_KEY, MUMBAI_RPC_URL } = process.env;
const hasValidPrivateKey = /^0x[0-9a-fA-F]{64}$/.test(PRIVATE_KEY || "");

export default {
    solidity: "0.8.28",
    networks: {
        mumbai: {
            type: "http",
            chainType: "l1",
            url: MUMBAI_RPC_URL || "",
            accounts: hasValidPrivateKey ? [PRIVATE_KEY] : []
        }
    }
};
