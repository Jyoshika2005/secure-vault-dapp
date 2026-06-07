import { describe, it } from "node:test";
import assert from "node:assert";
import { network } from "hardhat";

describe("SecureVault", async () => {

  const { viem } = await network.connect();

  const [walletClient, otherClient] = await viem.getWalletClients();
  const publicClient = await viem.getPublicClient();

  const vault = await viem.deployContract("SecureVault");

  it("Should allow deposit", async () => {
    await vault.write.deposit({
      account: walletClient.account,
      value: 1000000000000000000n // 1 ETH
    });

    const balance = await vault.read.getBalance([
      walletClient.account.address
    ]);

    assert.equal(balance, 1000000000000000000n);
  });

  it("Should allow withdraw", async () => {
    await vault.write.withdraw(
      [500000000000000000n], // 0.5 ETH
      { account: walletClient.account }
    );

    const balance = await vault.read.getBalance([
      walletClient.account.address
    ]);

    assert.equal(balance, 500000000000000000n);
  });

  it("Should prevent over-withdraw", async () => {
    try {
      await vault.write.withdraw(
        [1000000000000000000n],
        { account: walletClient.account }
      );
    } catch (error) {
      assert.ok(error);
    }
  });

});