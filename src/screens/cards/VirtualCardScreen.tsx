import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, RoundedCard, VirtualCard as Card } from '../../components';
import { useAppTheme } from '../../theme/theme';
import { useCards } from '../../services/cards';
import { useWallet } from '../../services/wallet';

export default function VirtualCardScreen({ navigation }: any) {
  const { title, body, colors } = useAppTheme();
  const { currentCard, cards, topUp, freeze, remove, createCard, loading: cardsLoading } = useCards();
  const { hasLinkedMobileMoney } = useWallet();
  const [selectedBrand, setSelectedBrand] = useState<'visa' | 'mastercard' | null>(null);

  // Check if user has linked mobile money
  const hasMobileMoney = hasLinkedMobileMoney;

  if (cardsLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!currentCard) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.emptyState}>
          <View style={styles.iconContainer}>
            <Ionicons name="card-outline" size={64} color={colors.accent} />
          </View>
          
          <Text style={[title, { marginTop: 24, marginBottom: 12, textAlign: 'center' }]}>
            Get Your Virtual Card
          </Text>
          
          <Text style={[body, { textAlign: 'center', marginBottom: 8, color: colors.mutedText }]}>
            Create a Visa or Mastercard virtual card from your mobile money wallet
          </Text>
          
          <Text style={[body, { textAlign: 'center', marginBottom: 32, color: colors.mutedText, fontSize: 14 }]}>
            Perfect for online shopping, subscriptions, and international payments
          </Text>

          {!hasMobileMoney && (
            <RoundedCard style={styles.warningCard}>
              <View style={styles.warningHeader}>
                <Ionicons name="information-circle" size={24} color={colors.warning} />
                <Text style={[title, { fontSize: 16, marginLeft: 8 }]}>Link Mobile Money First</Text>
              </View>
              <Text style={[body, { marginTop: 8, color: colors.mutedText, lineHeight: 20 }]}>
                You need to link your Ghana mobile money account (MTN, Vodafone, or AirtelTigo) before creating a virtual card.
              </Text>
              <View style={{ height: 16 }} />
              <Button 
                title="Link Mobile Money" 
                onPress={() => navigation.navigate('LinkMomo')} 
              />
            </RoundedCard>
          )}

          {hasMobileMoney && (
            <>
              <RoundedCard style={styles.cardTypeCard}>
                <Text style={[title, { fontSize: 18, marginBottom: 16 }]}>Choose Card Type</Text>
                <View style={styles.cardTypeOptions}>
                  <TouchableOpacity
                    style={[
                      styles.cardTypeButton,
                      selectedBrand === 'visa' && styles.cardTypeButtonActive,
                    ]}
                    onPress={() => setSelectedBrand('visa')}
                  >
                    <Text style={[styles.cardTypeText, selectedBrand === 'visa' && styles.cardTypeTextActive]}>
                      VISA
                    </Text>
                    <Text style={[styles.cardTypeSubtext, selectedBrand === 'visa' && styles.cardTypeSubtextActive]}>
                      Accepted worldwide
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.cardTypeButton,
                      selectedBrand === 'mastercard' && styles.cardTypeButtonActive,
                    ]}
                    onPress={() => setSelectedBrand('mastercard')}
                  >
                    <Text style={[styles.cardTypeText, selectedBrand === 'mastercard' && styles.cardTypeTextActive]}>
                      MASTERCARD
                    </Text>
                    <Text style={[styles.cardTypeSubtext, selectedBrand === 'mastercard' && styles.cardTypeSubtextActive]}>
                      Accepted worldwide
                    </Text>
                  </TouchableOpacity>
                </View>
              </RoundedCard>

              <View style={{ height: 16 }} />

              <RoundedCard style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[body, { marginLeft: 8, flex: 1 }]}>Use for online shopping</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[body, { marginLeft: 8, flex: 1 }]}>Pay for subscriptions (Netflix, Spotify, etc.)</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[body, { marginLeft: 8, flex: 1 }]}>International payments</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                  <Text style={[body, { marginLeft: 8, flex: 1 }]}>Funded from your mobile money</Text>
                </View>
              </RoundedCard>

              <View style={{ height: 16 }} />

              <Button
                title={selectedBrand ? `Create ${selectedBrand.toUpperCase()} Card` : 'Select Card Type'}
                onPress={async () => {
                  if (!selectedBrand) {
                    Alert.alert('Select Card Type', 'Please choose Visa or Mastercard');
                    return;
                  }
                  try {
                    await createCard(selectedBrand);
                    Alert.alert('Success', 'Virtual card created successfully!');
                  } catch (error: any) {
                    Alert.alert('Error', error.message || 'Failed to create card');
                  }
                }}
                disabled={!selectedBrand}
              />
            </>
          )}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        style={styles.cardSection}
        onPress={() => navigation.navigate('CardDetails')}
        activeOpacity={0.9}
      >
        <Card 
          brand={currentCard.brand} 
          maskedPan={currentCard.maskedPan} 
          holder={currentCard.holder} 
          expiry={currentCard.expiry} 
        />
      </TouchableOpacity>

      <View style={styles.actionsSection}>
        <RoundedCard style={styles.balanceCard}>
          <Text style={[body, { color: colors.mutedText }]}>Card Balance</Text>
          <Text style={[title, { fontSize: 32, marginVertical: 8 }]}>
            ${currentCard.balance.toFixed(2)}
          </Text>
          <Text style={[body, { fontSize: 14, color: colors.mutedText }]}>
            Funded from your mobile money wallet
          </Text>
        </RoundedCard>

        <View style={{ height: 16 }} />

        <Button 
          title="Top Up from Mobile Money" 
          onPress={async () => {
            if (!currentCard) return;
            try {
              await topUp(currentCard.id, 20);
              Alert.alert('Success', 'Card topped up successfully!');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Top-up failed');
            }
          }} 
        />

        <View style={{ height: 12 }} />

        <View style={styles.cardActions}>
          <Button
            title={currentCard.frozen ? 'Unfreeze Card' : 'Freeze Card'}
            variant="outline"
            onPress={async () => {
              if (!currentCard) return;
              try {
                await freeze(currentCard.id);
              } catch (error: any) {
                Alert.alert('Error', error.message || 'Failed to freeze/unfreeze card');
              }
            }}
            style={{ flex: 1, marginRight: 8 }}
          />
          <Button
            title="Delete Card"
            variant="ghost"
            onPress={async () => {
              if (!currentCard) return;
              Alert.alert(
                'Delete Card',
                'Are you sure you want to delete this virtual card?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { 
                    text: 'Delete', 
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await remove(currentCard.id);
                        Alert.alert('Success', 'Card deleted successfully');
                      } catch (error: any) {
                        Alert.alert('Error', error.message || 'Failed to delete card');
                      }
                    }
                  }
                ]
              );
            }}
            style={{ flex: 1, marginLeft: 8 }}
          />
        </View>

        <View style={{ height: 24 }} />

        <RoundedCard style={styles.usageCard}>
          <Text style={[title, { fontSize: 18, marginBottom: 12 }]}>Use Your Card For:</Text>
          <View style={styles.usageList}>
            <View style={styles.usageItem}>
              <Ionicons name="cart-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12 }]}>Online shopping</Text>
            </View>
            <View style={styles.usageItem}>
              <Ionicons name="musical-notes-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12 }]}>Streaming services</Text>
            </View>
            <View style={styles.usageItem}>
              <Ionicons name="globe-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12 }]}>International websites</Text>
            </View>
            <View style={styles.usageItem}>
              <Ionicons name="card-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12 }]}>Recurring payments</Text>
            </View>
          </View>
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
  emptyState: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  warningCard: {
    padding: 20,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTypeCard: {
    padding: 20,
  },
  cardTypeOptions: {
    gap: 12,
  },
  cardTypeButton: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  cardTypeButtonActive: {
    borderColor: '#198754',
    backgroundColor: '#E8F5E9',
  },
  cardTypeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
  },
  cardTypeTextActive: {
    color: '#198754',
  },
  cardTypeSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  cardTypeSubtextActive: {
    color: '#198754',
  },
  infoCard: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardSection: {
    padding: 20,
    paddingTop: 60,
  },
  actionsSection: {
    paddingHorizontal: 20,
  },
  balanceCard: {
    padding: 20,
  },
  cardActions: {
    flexDirection: 'row',
  },
  usageCard: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  usageList: {
    gap: 16,
  },
  usageItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
