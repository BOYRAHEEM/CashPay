import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from './api';
import { useAuth } from './auth';

type VCard = {
  id: string;
  brand: 'visa' | 'mastercard';
  maskedPan: string;
  holder: string;
  expiry: string;
  balance: number;
  frozen: boolean;
  status?: string;
};

const CardsContext = createContext({
  currentCard: null as VCard | null,
  cards: [] as VCard[],
  loading: false,
  topUp: async (_cardId: string, _amount: number) => {},
  freeze: async (_cardId: string) => {},
  remove: async (_cardId: string) => {},
  createCard: async (_brand: 'visa' | 'mastercard') => {},
  refreshCards: async () => {},
});

export const CardsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { token } = useAuth();
  const [cards, setCards] = useState<VCard[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCards = useCallback(async () => {
    if (!token) return;

    try {
      setLoading(true);
      const response = await api.getCards();
      if (response.success) {
        const formattedCards = response.cards.map((card: any) => ({
          id: card.id,
          brand: card.brand,
          maskedPan: card.maskedPan,
          holder: card.cardholderName,
          expiry: `${card.expiryMonth}/${card.expiryYear}`,
          balance: card.balance,
          frozen: card.status === 'frozen',
          status: card.status,
        }));
        setCards(formattedCards);
      }
    } catch (error) {
      console.error('Error loading cards:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const createCard = async (brand: 'visa' | 'mastercard') => {
    try {
      const response = await api.createCard(brand);
      if (response.success) {
        await loadCards();
        return response.card;
      }
      throw new Error(response.message || 'Failed to create card');
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create card');
    }
  };

  const topUp = async (cardId: string, amount: number) => {
    try {
      const response = await api.topUpCard(cardId, amount);
      if (response.success) {
        await loadCards();
        return response;
      }
      throw new Error(response.message || 'Top-up failed');
    } catch (error: any) {
      throw new Error(error.message || 'Top-up failed');
    }
  };

  const freeze = async (cardId: string) => {
    try {
      const response = await api.freezeCard(cardId);
      if (response.success) {
        await loadCards();
        return response;
      }
      throw new Error(response.message || 'Failed to freeze/unfreeze card');
    } catch (error: any) {
      throw new Error(error.message || 'Failed to freeze/unfreeze card');
    }
  };

  const remove = async (cardId: string) => {
    try {
      const response = await api.deleteCard(cardId);
      if (response.success) {
        await loadCards();
        return response;
      }
      throw new Error(response.message || 'Failed to delete card');
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete card');
    }
  };

  const currentCard = cards.find(card => card.status === 'active') || null;

  const value = {
    currentCard,
    cards,
    loading,
    topUp,
    freeze,
    remove,
    createCard,
    refreshCards: loadCards,
  };

  return <CardsContext.Provider value={value}>{children}</CardsContext.Provider>;
};

export const useCards = () => useContext(CardsContext);
