export const addHederaNetwork = async () => {
  if (typeof window === "undefined" || !(window as any).ethereum) {
    throw new Error("MetaMask not detected");
  }

  try {
    const ethereum = (window as any).ethereum;
    // Try to switch to the testnet first
    try {
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x128" }],
      });
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask.
      if (switchError.code === 4902) {
        await ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0x128",
              chainName: "Hedera Testnet",
              nativeCurrency: {
                name: "HBAR",
                symbol: "HBAR",
                decimals: 18,
              },
              rpcUrls: ["https://testnet.hashio.io/api"],
              blockExplorerUrls: ["https://hashscan.io/testnet"],
            },
          ],
        });
      } else {
        throw switchError;
      }
    }
  } catch (error) {
    console.error("Failed to setup Hedera network in MetaMask:", error);
    throw error;
  }
};
