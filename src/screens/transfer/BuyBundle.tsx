import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/theme';
import { RoundedCard } from '../../components';
import { useCards } from '../../services/cards';
import { useWallet } from '../../services/wallet';

export default function BuyBundle({ navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { currentCard, refreshCards } = useCards();
  const { refreshBalance } = useWallet();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedBundle, setSelectedBundle] = useState<string | null>(null);
  const [bundleType, setBundleType] = useState<'data' | 'airtime'>('data');
  const [loading, setLoading] = useState(false);

  // Bundle options (in GHS)
  const dataBundles = [
    { id: '1', name: '500MB', price: 5, validity: '1 day' },
    { id: '2', name: '1GB', price: 10, validity: '3 days' },
    { id: '3', name: '2GB', price: 20, validity: '7 days' },
    { id: '4', name: '5GB', price: 45, validity: '30 days' },
    { id: '5', name: '10GB', price: 85, validity: '30 days' },
  ];

  const airtimeBundles = [
    { id: '1', name: 'GHS 5', price: 5 },
    { id: '2', name: 'GHS 10', price: 10 },
    { id: '3', name: 'GHS 20', price: 20 },
    { id: '4', name: 'GHS 50', price: 50 },
    { id: '5', name: 'GHS 100', price: 100 },
  ];

  const bundles = bundleType === 'data' ? dataBundles : airtimeBundles;

  // Exchange rate: 1 USD = 12.5 GHS (approximate)
  const usdToGhs = 12.5;

  const handleBuy = async () => {
    if (!currentCard) {
      Alert.alert('Error', 'You need a card to buy bundles');
      return;
    }

    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    if (!selectedBundle) {
      Alert.alert('Error', 'Please select a bundle');
      return;
    }

    const bundle = bundles.find(b => b.id === selectedBundle);
    if (!bundle) return;

    // Convert GHS to USD
    const amountInUSD = bundle.price / usdToGhs;

    if (amountInUSD > (currentCard.balance || 0)) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    setLoading(true);
    try {
      // In a real app, this would call an API endpoint to purchase bundle
      // For now, we'll simulate it
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Bundle Purchased',
        `Successfully purchased ${bundle.name} ${bundleType === 'data' ? 'data bundle' : 'airtime'} for ${phoneNumber}`,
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
      Alert.alert('Error', error.message || 'Failed to purchase bundle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[title, { flex: 1, textAlign: 'center', marginRight: 40 }]}>Buy Bundle</Text>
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
            <RoundedCard style={styles.balanceCard}>
              <Text style={[body, { color: colors.mutedText }]}>Available Balance</Text>
              <Text style={[title, { fontSize: 32, marginTop: 8 }]}>
                ${(currentCard.balance || 0).toFixed(2)}
              </Text>
            </RoundedCard>

            <RoundedCard style={styles.formCard}>
              <Text style={[title, { fontSize: 18, marginBottom: 24 }]}>Buy Bundle</Text>

              {/* Bundle Type Selector */}
              <View style={styles.typeSelector}>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    bundleType === 'data' && { backgroundColor: colors.accent },
                    bundleType !== 'data' && { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border }
                  ]}
                  onPress={() => {
                    setBundleType('data');
                    setSelectedBundle(null);
                  }}
                >
                  <Ionicons 
                    name="wifi" 
                    size={20} 
                    color={bundleType === 'data' ? colors.white : colors.text} 
                  />
                  <Text style={[
                    body, 
                    { 
                      marginLeft: 8, 
                      fontWeight: '600',
                      color: bundleType === 'data' ? colors.white : colors.text 
                    }
                  ]}>
                    Data
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    bundleType === 'airtime' && { backgroundColor: colors.accent },
                    bundleType !== 'airtime' && { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border }
                  ]}
                  onPress={() => {
                    setBundleType('airtime');
                    setSelectedBundle(null);
                  }}
                >
                  <Ionicons 
                    name="call" 
                    size={20} 
                    color={bundleType === 'airtime' ? colors.white : colors.text} 
                  />
                  <Text style={[
                    body, 
                    { 
                      marginLeft: 8, 
                      fontWeight: '600',
                      color: bundleType === 'airtime' ? colors.white : colors.text 
                    }
                  ]}>
                    Airtime
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Phone Number Input */}
              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>Phone Number</Text>
                <View style={[styles.inputContainer, { borderColor: colors.border }]}>
                  <Ionicons name="phone-portrait-outline" size={20} color={colors.mutedText} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, { color: colors.text }]}
                    placeholder="0244 123 456"
                    placeholderTextColor={colors.mutedText}
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Bundle Selection */}
              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 12 }]}>
                  Select {bundleType === 'data' ? 'Data' : 'Airtime'} Bundle
                </Text>
                <View style={styles.bundleGrid}>
                  {bundles.map((bundle) => (
                    <TouchableOpacity
                      key={bundle.id}
                      style={[
                        styles.bundleCard,
                        { borderColor: colors.border },
                        selectedBundle === bundle.id && { borderColor: colors.accent, borderWidth: 2 }
                      ]}
                      onPress={() => setSelectedBundle(bundle.id)}
                    >
                      <Text style={[title, { fontSize: 16 }]}>{bundle.name}</Text>
                      <Text style={[body, { color: colors.mutedText, marginTop: 4 }]}>
                        GHS {bundle.price}
                      </Text>
                      {bundleType === 'data' && 'validity' in bundle && (
                        <Text style={[body, { color: colors.mutedText, fontSize: 12, marginTop: 2 }]}>
                          {bundle.validity}
                        </Text>
                      )}
                      <Text style={[body, { color: colors.accent, fontSize: 12, marginTop: 4 }]}>
                        ${(bundle.price / usdToGhs).toFixed(2)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.accent },
                  loading && styles.buttonDisabled
                ]}
                onPress={handleBuy}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <>
                    <Ionicons name="cart" size={20} color={colors.white} style={styles.buttonIcon} />
                    <Text style={[styles.buttonText, { color: colors.white }]}>Buy Bundle</Text>
                  </>
                )}
              </TouchableOpacity>
            </RoundedCard>

            <RoundedCard style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12, flex: 1, color: colors.mutedText }]}>
                Bundles are activated instantly. Make sure the phone number is correct.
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
  balanceCard: {
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  formCard: {
    padding: 20,
    marginBottom: 16,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  bundleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  bundleCard: {
    width: '47%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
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

