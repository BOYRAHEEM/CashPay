import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from './api';
import { useAuth } from './auth';

type Transaction = { 
  id: string; 
  title: string; 
  amount: number; 
  time: string;
  type?: string;
  category?: string;
  status?: string;
};

type MobileMoneyAccount = { network: string; number: string };

const WalletContext = createContext({
  totalBalance: 0,
  transactions: [] as Transaction[],
  recentTransactions: [] as Transaction[],
  analytics: [] as number[],
  hasLinkedMobileMoney: false,
  linkedMobileMoney: null as MobileMoneyAccount | null,
  linkMobileMoneyAccount: async (_: MobileMoneyAccount) => {},
  loading: false,
  refreshData: async () => {},
});

export const WalletProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { user, token } = useAuth();
  const [totalBalance, setTotalBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [analytics, setAnalytics] = useState<number[]>([]);
  const [linkedAccount, setLinkedAccount] = useState<MobileMoneyAccount | null>(null);
  const [loading, setLoading] = useState(false);

  const loadWalletData = useCallback(async () => {
    if (!token) return;

    try {
      setLoading(true);
      
      // Load balance
      const balanceRes = await api.getWalletBalance();
      if (balanceRes.success) {
        setTotalBalance(balanceRes.balance.total || 0);
      }

      // Load transactions
      const txRes = await api.getTransactions({ limit: 50 });
      if (txRes.success) {
        const formattedTxs = txRes.transactions.map((tx: any) => ({
          id: tx.id,
          title: tx.description || tx.merchant?.name || 'Transaction',
          amount: tx.amount,
          time: new Date(tx.createdAt).toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }),
          type: tx.type,
          category: tx.category,
          status: tx.status,
        }));
        setTransactions(formattedTxs);
      }

      // Load analytics
      const analyticsRes = await api.getWalletAnalytics('week');
      if (analyticsRes.success) {
        setAnalytics(analyticsRes.analytics.dailySpending || []);
      }

      // Load mobile money status
      const mmRes = await api.getMobileMoneyStatus();
      if (mmRes.success && mmRes.mobileMoneyAccount?.network) {
        setLinkedAccount({
          network: mmRes.mobileMoneyAccount.network,
          number: mmRes.mobileMoneyAccount.number,
        });
      }
    } catch (error) {
      console.error('Error loading wallet data:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (user?.hasMobileMoney) {
      loadWalletData();
    }
  }, [user, loadWalletData]);

  const linkMobileMoneyAccount = async (account: MobileMoneyAccount) => {
    try {
      const response = await api.linkMobileMoney(account.network, account.number);
      if (response.success) {
        setLinkedAccount(account);
        await loadWalletData();
      }
      return response;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to link mobile money account');
    }
  };

  const value = {
    totalBalance,
    transactions,
    recentTransactions: transactions.slice(0, 5),
    analytics,
    hasLinkedMobileMoney: !!linkedAccount || user?.hasMobileMoney || false,
    linkedMobileMoney: linkedAccount,
    linkMobileMoneyAccount,
    loading,
    refreshData: loadWalletData,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};

export const useWallet = () => useContext(WalletContext);
