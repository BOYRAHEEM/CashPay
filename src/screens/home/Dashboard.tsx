import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GreenGradient, useAppTheme } from '../../theme/theme';
import { RoundedCard } from '../../components';
import { useWallet } from '../../services/wallet';
import { useCards } from '../../services/cards';

export default function Dashboard({ navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { totalBalance } = useWallet();
  const { currentCard } = useCards();

  // Mock data for recent transactions
  const recentContacts = [
    { id: '1', name: 'Ethan', avatar: 'E' },
    { id: '2', name: 'Noah', avatar: 'N' },
    { id: '3', name: 'Mason', avatar: 'M' },
    { id: '4', name: 'Lucas', avatar: 'L' },
    { id: '5', name: 'Oliver', avatar: 'O' },
  ];

  // Shop suggestions with logo URLs and website URLs
  const shopSuggestions = [
    { 
      id: '1', 
      name: 'Shein', 
      logoUrl: 'https://cdn.simpleicons.org/shein/FF6B9D',
      websiteUrl: 'https://www.shein.com',
      color: '#FF6B9D' 
    },
    { 
      id: '2', 
      name: 'Amazon', 
      logoUrl: 'https://cdn.simpleicons.org/amazon/FF9900',
      websiteUrl: 'https://www.amazon.com',
      color: '#FF9900' 
    },
    { 
      id: '3', 
      name: 'Spotify', 
      logoUrl: 'https://cdn.simpleicons.org/spotify/1DB954',
      websiteUrl: 'https://www.spotify.com',
      color: '#1DB954' 
    },
    { 
      id: '4', 
      name: 'Apple', 
      logoUrl: 'https://cdn.simpleicons.org/apple/FFFFFF',
      websiteUrl: 'https://www.apple.com',
      color: '#000000' 
    },
  ];

  // Function to open shop website
  const handleShopPress = async (shop: typeof shopSuggestions[0]) => {
    try {
      const supported = await Linking.canOpenURL(shop.websiteUrl);
      if (supported) {
        await Linking.openURL(shop.websiteUrl);
      } else {
        Alert.alert('Error', `Cannot open ${shop.name} website`);
      }
    } catch (error) {
      Alert.alert('Error', `Failed to open ${shop.name} website`);
      console.error('Error opening URL:', error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SR</Text>
            </View>
            <View style={styles.greeting}>
          <Text style={styles.greetingText}>Hello Sajibur</Text>
          <Text style={styles.welcomeText}>Your Virtual Card for Online Payments</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="refresh" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>${(totalBalance || 0).toFixed(2)}</Text>
        </View>
      </View>

      {/* Bank Card */}
      {currentCard ? (
        <TouchableOpacity
          style={styles.cardContainer}
          onPress={() => navigation.navigate('CardDetails')}
          activeOpacity={0.9}
        >
          <GreenGradient height={220} radius={24}>
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                {currentCard.brand === 'mastercard' ? (
                  <View style={styles.mastercardLogo}>
                    <View style={[styles.mcCircle, { backgroundColor: '#EB001B' }]} />
                    <View style={[styles.mcCircle, { backgroundColor: '#F79E1B', marginLeft: -10 }]} />
                  </View>
                ) : (
                  <Text style={styles.visaText}>VISA</Text>
                )}
              </View>
              <View style={styles.cardNumberContainer}>
                <Text style={styles.cardNumber}>{currentCard.maskedPan}</Text>
              </View>
              <View style={styles.cardFooter}>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardInfoLabel}>Card holder</Text>
                  <Text style={styles.cardInfoValue}>{currentCard.holder}</Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardInfoLabel}>Exp</Text>
                  <Text style={styles.cardInfoValue}>{currentCard.expiry}</Text>
                </View>
              </View>
            </View>
          </GreenGradient>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.cardContainer}
          onPress={() => navigation.navigate('Cards')}
          activeOpacity={0.9}
        >
          <RoundedCard style={styles.noCardContainer}>
            <View style={styles.noCardContent}>
              <Ionicons name="card-outline" size={48} color={colors.mutedText} />
              <Text style={[title, { marginTop: 16, textAlign: 'center' }]}>No Card Yet</Text>
              <Text style={[body, { marginTop: 8, textAlign: 'center', color: colors.mutedText }]}>
                Tap to create your virtual card
              </Text>
            </View>
          </RoundedCard>
        </TouchableOpacity>
      )}

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('SendMoney')}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="arrow-up" size={24} color={colors.accent} />
          </View>
          <Text style={styles.actionLabel}>Send</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('BuyBundle')}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="cart" size={24} color={colors.accent} />
          </View>
          <Text style={styles.actionLabel}>Buy Bundle</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('ExchangeCurrency')}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="swap-horizontal" size={24} color={colors.accent} />
          </View>
          <Text style={styles.actionLabel}>Exchange</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('LinkMomo')}
        >
          <View style={styles.actionIconContainer}>
            <Ionicons name="phone-portrait" size={24} color={colors.accent} />
          </View>
          <Text style={styles.actionLabel}>Link MoMo</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[title, { fontSize: 18 }]}>Recent Transaction</Text>
          <TouchableOpacity>
            <Text style={[body, { color: colors.accent }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.contactsScroll}>
          {recentContacts.map((contact) => (
            <View key={contact.id} style={styles.contactItem}>
              <View style={styles.contactAvatar}>
                <Text style={styles.contactAvatarText}>{contact.avatar}</Text>
              </View>
              <Text style={styles.contactName}>{contact.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Shop Suggestions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[title, { fontSize: 18 }]}>Shop Suggestions</Text>
          <TouchableOpacity>
            <Text style={[body, { color: colors.accent }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.shopsScroll}>
          {shopSuggestions.map((shop) => (
            <TouchableOpacity 
              key={shop.id} 
              style={styles.shopCard}
              activeOpacity={0.8}
              onPress={() => handleShopPress(shop)}
            >
              <RoundedCard style={[styles.shopCardContent, { backgroundColor: shop.color }]}>
                <View style={styles.shopIconContainer}>
                  <Image
                    source={{ uri: shop.logoUrl }}
                    style={styles.shopLogo}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.shopName}>{shop.name}</Text>
              </RoundedCard>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0F5132',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  greeting: {
    justifyContent: 'center',
  },
  greetingText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  welcomeText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  balanceSection: {
    marginTop: 8,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0F172A',
  },
  cardContainer: {
    marginHorizontal: 20,
    marginTop: -20,
    marginBottom: 24,
  },
  cardContent: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  mastercardLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mcCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    opacity: 0.9,
  },
  cardNumberContainer: {
    marginVertical: 20,
  },
  cardNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  cardInfo: {
    flex: 1,
  },
  cardInfoLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  cardInfoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  contactItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  contactAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactAvatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  contactName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  shopsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  shopCard: {
    marginRight: 16,
  },
  shopCardContent: {
    width: 100,
    height: 120,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  shopIconContainer: {
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
  },
  shopLogo: {
    width: 50,
    height: 50,
  },
  shopName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  visaText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  noCardContainer: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCardContent: {
    alignItems: 'center',
    padding: 20,
  },
});
