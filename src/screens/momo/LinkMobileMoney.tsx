import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, TextField, RoundedCard } from '../../components';
import { useAppTheme } from '../../theme/theme';
import { useWallet } from '../../services/wallet';

export default function LinkMobileMoney({ navigation }: any) {
  const { title, body, colors } = useAppTheme();
  const { linkMobileMoneyAccount } = useWallet();
  const [network, setNetwork] = useState('MTN MoMo');
  const [number, setNumber] = useState('');

  const networks = ['MTN MoMo', 'Vodafone Cash', 'AirtelTigo Money'];

  async function link() {
    if (!number.trim()) {
      Alert.alert('Error', 'Please enter your mobile money number');
      return;
    }

    try {
      await linkMobileMoneyAccount({ network, number });
      Alert.alert('Success', 'Mobile money account linked successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to link mobile money account');
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Link Mobile Money</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <RoundedCard style={styles.infoCard}>
          <View style={styles.iconContainer}>
            <Ionicons name="phone-portrait" size={48} color={colors.accent} />
          </View>
          <Text style={[title, { marginTop: 16, marginBottom: 8, textAlign: 'center' }]}>
            Link Your Ghana Mobile Money
          </Text>
          <Text style={[body, { textAlign: 'center', color: colors.mutedText }]}>
            Connect your MTN Mobile Money, Vodafone Cash, or AirtelTigo Money account to create and fund your virtual Visa or Mastercard for online payments.
          </Text>
        </RoundedCard>

        <View style={styles.formSection}>
          <Text style={[title, { fontSize: 18, marginBottom: 16 }]}>Select Network</Text>
          <View style={styles.networkButtons}>
            {networks.map((net) => (
              <TouchableOpacity
                key={net}
                style={[
                  styles.networkButton,
                  network === net && styles.networkButtonActive,
                ]}
                onPress={() => setNetwork(net)}
              >
                <Text
                  style={[
                    styles.networkButtonText,
                    network === net && styles.networkButtonTextActive,
                  ]}
                >
                  {net}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 24 }} />

          <TextField
            label="Phone Number"
            placeholder="Enter your mobile money number"
            keyboardType="phone-pad"
            value={number}
            onChangeText={setNumber}
            containerStyle={{ marginBottom: 16 }}
          />

          <Button
            title="Link Account"
            onPress={link}
            loading={false}
          />
        </View>

        <RoundedCard style={styles.helpCard}>
          <View style={styles.helpHeader}>
            <Ionicons name="information-circle" size={24} color={colors.accent} />
            <Text style={[title, { fontSize: 16, marginLeft: 8 }]}>Why Link Mobile Money?</Text>
          </View>
          <Text style={[body, { marginTop: 12, color: colors.mutedText, lineHeight: 22 }]}>
            • Required to create your virtual Visa or Mastercard{'\n'}
            • Transfer funds from mobile money to your card{'\n'}
            • Use your card for online shopping worldwide{'\n'}
            • Pay for subscriptions, apps, and international services
          </Text>
        </RoundedCard>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  content: {
    padding: 20,
  },
  infoCard: {
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formSection: {
    marginBottom: 24,
  },
  networkButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  networkButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  networkButtonActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#198754',
  },
  networkButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  networkButtonTextActive: {
    color: '#198754',
  },
  helpCard: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  helpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
