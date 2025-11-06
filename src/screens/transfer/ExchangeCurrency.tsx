import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/theme';
import { RoundedCard } from '../../components';
import { useCards } from '../../services/cards';
import { useWallet } from '../../services/wallet';

export default function ExchangeCurrency({ navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { currentCard, refreshCards } = useCards();
  const { refreshBalance } = useWallet();
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('GHS');
  const [loading, setLoading] = useState(false);

  // Mock exchange rates (in production, fetch from API)
  const exchangeRates: Record<string, Record<string, number>> = {
    USD: { GHS: 12.5, EUR: 0.92, GBP: 0.79 },
    GHS: { USD: 0.08, EUR: 0.074, GBP: 0.063 },
    EUR: { USD: 1.09, GHS: 13.59, GBP: 0.86 },
    GBP: { USD: 1.27, GHS: 15.87, EUR: 1.16 },
  };

  const calculateExchange = (amount: string, from: string, to: string) => {
    if (!amount || parseFloat(amount) <= 0) {
      setToAmount('');
      return;
    }
    const rate = exchangeRates[from]?.[to] || 1;
    const converted = (parseFloat(amount) * rate).toFixed(2);
    setToAmount(converted);
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    calculateExchange(value, fromCurrency, toCurrency);
  };

  const handleCurrencySwap = () => {
    const tempCurrency = fromCurrency;
    const tempAmount = fromAmount;
    setFromCurrency(toCurrency);
    setToCurrency(tempCurrency);
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  const handleExchange = async () => {
    if (!currentCard) {
      Alert.alert('Error', 'You need a card to exchange currency');
      return;
    }

    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (fromCurrency === 'USD' && parseFloat(fromAmount) > (currentCard.balance || 0)) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    setLoading(true);
    try {
      // In a real app, this would call an API endpoint to exchange currency
      // For now, we'll simulate it
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Exchange Successful',
        `Successfully exchanged ${fromAmount} ${fromCurrency} to ${toAmount} ${toCurrency}`,
        [
          {
            text: 'OK',
            onPress: () => {
              refreshCards();
              refreshBalance();
              navigation.goBack();
            }
          }
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to exchange currency');
    } finally {
      setLoading(false);
    }
  };

  const currencies = ['USD', 'GHS', 'EUR', 'GBP'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[title, { flex: 1, textAlign: 'center', marginRight: 40 }]}>Exchange Currency</Text>
      </View>

      <View style={styles.content}>
        {!currentCard ? (
          <RoundedCard style={styles.errorCard}>
            <Ionicons name="card-outline" size={48} color={colors.error} />
            <Text style={[title, { marginTop: 16, textAlign: 'center' }]}>No Card Available</Text>
            <Text style={[body, { marginTop: 8, textAlign: 'center', color: colors.mutedText }]}>
              You need to create a virtual card first
            </Text>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.accent, marginTop: 24 }]}
              onPress={() => navigation.navigate('Cards')}
            >
              <Text style={[styles.buttonText, { color: colors.white }]}>Create Card</Text>
            </TouchableOpacity>
          </RoundedCard>
        ) : (
          <>
            <RoundedCard style={styles.formCard}>
              <Text style={[title, { fontSize: 18, marginBottom: 24 }]}>Currency Exchange</Text>

              {/* From Currency */}
              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>From</Text>
                <View style={styles.currencyRow}>
                  <View style={[styles.currencySelector, { borderColor: colors.border }]}>
                    <Text style={[body, { color: colors.text, fontWeight: '600' }]}>{fromCurrency}</Text>
                  </View>
                  <View style={[styles.inputContainer, { borderColor: colors.border, flex: 1, marginLeft: 12 }]}>
                    <TextInput
                      style={[styles.input, { color: colors.text }]}
                      placeholder="0.00"
                      placeholderTextColor={colors.mutedText}
                      value={fromAmount}
                      onChangeText={handleFromAmountChange}
                      keyboardType="decimal-pad"
                    />
                  </View>
                </View>
              </View>

              {/* Swap Button */}
              <TouchableOpacity
                style={[styles.swapButton, { backgroundColor: colors.accent }]}
                onPress={handleCurrencySwap}
              >
                <Ionicons name="swap-vertical" size={24} color={colors.white} />
              </TouchableOpacity>

              {/* To Currency */}
              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>To</Text>
                <View style={styles.currencyRow}>
                  <View style={[styles.currencySelector, { borderColor: colors.border }]}>
                    <Text style={[body, { color: colors.text, fontWeight: '600' }]}>{toCurrency}</Text>
                  </View>
                  <View style={[styles.inputContainer, { borderColor: colors.border, flex: 1, marginLeft: 12 }]}>
                    <TextInput
                      style={[styles.input, { color: colors.text }]}
                      placeholder="0.00"
                      placeholderTextColor={colors.mutedText}
                      value={toAmount}
                      editable={false}
                    />
                  </View>
                </View>
              </View>

              {/* Exchange Rate Info */}
              {fromAmount && toAmount && (
                <RoundedCard style={styles.rateCard}>
                  <Text style={[body, { color: colors.mutedText }]}>
                    1 {fromCurrency} = {(exchangeRates[fromCurrency]?.[toCurrency] || 1).toFixed(4)} {toCurrency}
                  </Text>
                </RoundedCard>
              )}

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.accent },
                  loading && styles.buttonDisabled
                ]}
                onPress={handleExchange}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <>
                    <Ionicons name="swap-horizontal" size={20} color={colors.white} style={styles.buttonIcon} />
                    <Text style={[styles.buttonText, { color: colors.white }]}>Exchange</Text>
                  </>
                )}
              </TouchableOpacity>
            </RoundedCard>

            <RoundedCard style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12, flex: 1, color: colors.mutedText }]}>
                Exchange rates are updated in real-time. Small fees may apply.
              </Text>
            </RoundedCard>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 60,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  content: {
    padding: 16,
  },
  formCard: {
    padding: 20,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySelector: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  swapButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 8,
  },
  rateCard: {
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  errorCard: {
    padding: 32,
    alignItems: 'center',
  },
});

