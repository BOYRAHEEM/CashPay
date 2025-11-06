import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GreenGradient, useAppTheme } from '../../theme/theme';
import { RoundedCard, VirtualCard as Card } from '../../components';
import { useCards } from '../../services/cards';
import * as Clipboard from 'expo-clipboard';

export default function CardDetailsScreen({ route, navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { currentCard } = useCards();

  if (!currentCard) {
    return (
      <View style={styles.container}>
        <Text style={[title, { textAlign: 'center', marginTop: 50 }]}>No card found</Text>
      </View>
    );
  }

  const copyToClipboard = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Copied', `${label} copied to clipboard`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Card Details</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Card Display */}
      <View style={styles.cardSection}>
        <Card
          brand={currentCard.brand}
          maskedPan={currentCard.maskedPan}
          holder={currentCard.holder}
          expiry={currentCard.expiry}
        />
      </View>

      {/* Card Information */}
      <View style={styles.detailsSection}>
        <RoundedCard style={styles.detailCard}>
          <Text style={[title, { fontSize: 18, marginBottom: 20 }]}>Card Information</Text>

          {/* Card Number */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>Card Number</Text>
              <Text style={[title, { fontSize: 16 }]}>
                {currentCard.maskedPan}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => copyToClipboard(currentCard.maskedPan, 'Card number')}
              style={styles.iconButton}
            >
              <Ionicons
                name="copy-outline"
                size={20}
                color={colors.accent}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Cardholder Name */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>Cardholder Name</Text>
              <Text style={[title, { fontSize: 16 }]}>{currentCard.holder}</Text>
            </View>
            <TouchableOpacity
              onPress={() => copyToClipboard(currentCard.holder, 'Cardholder name')}
              style={styles.iconButton}
            >
              <Ionicons name="copy-outline" size={20} color={colors.accent} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Expiry Date */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>Expiry Date</Text>
              <Text style={[title, { fontSize: 16 }]}>{currentCard.expiry}</Text>
            </View>
            <TouchableOpacity
              onPress={() => copyToClipboard(currentCard.expiry, 'Expiry date')}
              style={styles.iconButton}
            >
              <Ionicons name="copy-outline" size={20} color={colors.accent} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* CVV */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>CVV</Text>
              <Text style={[title, { fontSize: 16 }]}>
                •••
              </Text>
              <Text style={[body, { fontSize: 12, color: colors.mutedText, marginTop: 4 }]}>
                Tap to reveal (for security, CVV is not stored)
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                Alert.alert(
                  'CVV Security',
                  'For security reasons, CVV is not stored. Please refer to your card creation confirmation or contact support.',
                  [{ text: 'OK' }]
                );
              }}
              style={styles.iconButton}
            >
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={colors.accent}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Card Brand */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>Card Type</Text>
              <Text style={[title, { fontSize: 16, textTransform: 'uppercase' }]}>
                {currentCard.brand}
              </Text>
            </View>
            <View style={styles.brandBadge}>
              <Text style={styles.brandText}>{currentCard.brand === 'visa' ? 'VISA' : 'MC'}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Card Status */}
          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[body, { color: colors.mutedText, marginBottom: 4 }]}>Status</Text>
              <View style={styles.statusContainer}>
                <View style={[styles.statusDot, { backgroundColor: currentCard.frozen ? colors.warning : colors.success }]} />
                <Text style={[title, { fontSize: 16, marginLeft: 8 }]}>
                  {currentCard.frozen ? 'Frozen' : 'Active'}
                </Text>
              </View>
            </View>
          </View>
        </RoundedCard>

        {/* Balance */}
        <RoundedCard style={styles.balanceCard}>
          <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>Available Balance</Text>
          <Text style={[title, { fontSize: 32, color: colors.accent }]}>
            ${currentCard.balance.toFixed(2)}
          </Text>
        </RoundedCard>

        {/* Security Notice */}
        <RoundedCard style={styles.securityCard}>
          <View style={styles.securityHeader}>
            <Ionicons name="shield-checkmark" size={24} color={colors.accent} />
            <Text style={[title, { fontSize: 16, marginLeft: 8 }]}>Security Tips</Text>
          </View>
          <Text style={[body, { marginTop: 12, color: colors.mutedText, lineHeight: 22 }]}>
            • Never share your CVV with anyone{'\n'}
            • Keep your card details secure{'\n'}
            • Report any suspicious activity immediately{'\n'}
            • Use this card only for online payments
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
  cardSection: {
    padding: 20,
  },
  detailsSection: {
    paddingHorizontal: 20,
  },
  detailCard: {
    padding: 20,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailLeft: {
    flex: 1,
  },
  iconButton: {
    padding: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  brandBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
  },
  brandText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#198754',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  balanceCard: {
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  securityCard: {
    padding: 20,
    backgroundColor: '#F0F9FF',
  },
  securityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

