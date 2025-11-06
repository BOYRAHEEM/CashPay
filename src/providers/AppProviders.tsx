import React from 'react';
import { AuthProvider } from '../services/auth';
import { WalletProvider } from '../services/wallet';
import { CardsProvider } from '../services/cards';

export const AppProviders: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <AuthProvider>
      <WalletProvider>
        <CardsProvider>{children}</CardsProvider>
      </WalletProvider>
    </AuthProvider>
  );
};


