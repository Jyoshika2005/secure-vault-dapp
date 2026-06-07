import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("SecureVaultModule", (m) => {
  const secureVault = m.contract("SecureVault");
  return { secureVault };
});