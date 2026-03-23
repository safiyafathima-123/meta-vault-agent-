"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DAppConnector, HederaSessionEvent, HederaJsonRpcMethod } from "@hashgraph/hedera-wallet-connect";
import { LedgerId } from "@hashgraph/sdk";
import { WalletConnectModal } from "@walletconnect/modal";
import { ethers } from "ethers";
import { addHederaNetwork } from "@/lib/addHederaNetwork";

export interface WalletState {
  isConnected: boolean;
  accountId: string | null;
  network: "testnet" | "mainnet";
  balance: number | null;
  walletType: "hashpack" | "metamask" | "blade" | "manual" | null;
  connect: (walletType: string, manualId?: string) => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletState | undefined>(undefined);

let hashgraphConnector: DAppConnector | null = null;
let wcModal: WalletConnectModal | null = null;

export function WalletProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [network] = useState<"testnet" | "mainnet">("testnet");
  const [balance, setBalance] = useState<number | null>(null);
  const [walletType, setWalletType] = useState<"hashpack" | "metamask" | "blade" | "manual" | null>(null);

  useEffect(() => {
    // Rehydrate connection securely
    const savedAccount = localStorage.getItem("mv_account_id");
    const savedType = localStorage.getItem("mv_wallet_type") as any;
    
    // Init HashPack via Hedera WalletConnect
    const initWC = async () => {
      try {
        wcModal = new WalletConnectModal({
          projectId: "1234567890abcdef1234567890abcdef",
          themeMode: "dark",
        });

        hashgraphConnector = new DAppConnector(
          {
            name: "Meta-Vault Intelligence Agent",
            description: "Autonomous DeFi capital allocation on Hedera Testnet",
            url: window.location.origin,
            icons: [],
          },
          LedgerId.TESTNET,
          "1234567890abcdef1234567890abcdef", // projectId
          [HederaJsonRpcMethod.SignMessage, HederaJsonRpcMethod.SignAndExecuteTransaction],
          [HederaSessionEvent.ChainChanged, HederaSessionEvent.AccountsChanged]
        );
        await hashgraphConnector.init();
        
        // Restore if previously connected
        if (savedAccount && savedType) {
           setAccountId(savedAccount);
           setWalletType(savedType);
           setIsConnected(true);
           if (savedType !== "metamask") {
             fetchHbarBalance(savedAccount);
           }
        }
      } catch (err) {
        console.warn("WalletConnect Initialisation Failed", err);
      }
    };
    initWC();

    // Re-fetch EVM balance if metamorphosed
    if (savedType === "metamask" && savedAccount) {
      const ethereum = (window as any).ethereum;
      if (ethereum) {
        const provider = new ethers.BrowserProvider(ethereum);
        provider.getBalance(savedAccount).then(bal => {
          setBalance(parseFloat(ethers.formatEther(bal)));
        }).catch(console.error);
      }
    }

  }, []);

  const fetchHbarBalance = async (accId: string) => {
    try {
      const res = await fetch(`https://testnet.mirrornode.hedera.com/api/v1/accounts/${accId}`);
      if (res.ok) {
        const data = await res.json();
        setBalance(data.balance.balance / 100_000_000);
      }
    } catch (e) { console.error("Mirror Node fetch error", e); }
  };

  const connect = async (type: string, manualId?: string) => {
    if (type === "manual" && manualId) {
      setAccountId(manualId);
      setWalletType("manual");
      setIsConnected(true);
      fetchHbarBalance(manualId);
      localStorage.setItem("mv_account_id", manualId);
      localStorage.setItem("mv_wallet_type", "manual");
      return;
    }

    if (type === "hashpack" || type === "blade") {
      if (!hashgraphConnector || !wcModal) throw new Error("WalletConnect DAppConnector is not initialized.");
      
      await hashgraphConnector.connect((uri: string) => {
        wcModal?.openModal({ uri });
      });
      wcModal.closeModal();

      const accounts = hashgraphConnector.signers;
      if (accounts && accounts.length > 0) {
        const accId = accounts[0].getAccountId().toString();
        setAccountId(accId);
        setWalletType(type as "hashpack" | "blade");
        setIsConnected(true);
        fetchHbarBalance(accId);
        localStorage.setItem("mv_account_id", accId);
        localStorage.setItem("mv_wallet_type", type);
      }
    }

    if (type === "metamask") {
      await addHederaNetwork();
      const ethereum = (window as any).ethereum;
      const provider = new ethers.BrowserProvider(ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      
      if (accounts.length > 0) {
        const evmAddress = accounts[0];
        let finalAccId = evmAddress;
        
        // Optionally fetch formal Hedera account ID matching EVM address via mirror node
        try {
          const res = await fetch(`https://testnet.mirrornode.hedera.com/api/v1/accounts/${evmAddress}`);
          if (res.ok) {
            const data = await res.json();
            if (data.account) finalAccId = data.account;
          }
        } catch (e) {}

        const bal = await provider.getBalance(evmAddress);
        setBalance(parseFloat(ethers.formatEther(bal)));
        setAccountId(finalAccId);
        setWalletType("metamask");
        setIsConnected(true);
        localStorage.setItem("mv_account_id", finalAccId);
        localStorage.setItem("mv_wallet_type", "metamask");
      }
    }
  };

  const disconnect = async () => {
    try {
      if ((walletType === "hashpack" || walletType === "blade") && hashgraphConnector) {
        await hashgraphConnector.disconnectAll();
      }
    } catch (e) {
      console.warn("Soft disconnect error from WC server", e);
    } finally {
      setIsConnected(false);
      setAccountId(null);
      setBalance(null);
      setWalletType(null);
      localStorage.removeItem("mv_account_id");
      localStorage.removeItem("mv_wallet_type");
    }
  };

  return (
    <WalletContext.Provider value={{ isConnected, accountId, network, balance, walletType, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used inside a WalletProvider wrapper.");
  }
  return context;
};
