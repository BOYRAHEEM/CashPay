import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GreenGradient, useAppTheme } from '../../theme/theme';

type Props = {
  brand: 'visa' | 'mastercard';
  maskedPan: string;
  holder: string;
  expiry: string;
};

export const VirtualCard: React.FC<Props> = ({ brand, maskedPan, holder, expiry }) => {
  const { colors } = useAppTheme();
  return (
    <GreenGradient height={220} radius={24}>
      <View style={styles.container}>
        <View style={styles.cardHeader}>
          {brand === 'mastercard' ? (
            <View style={styles.mastercardLogo}>
              <View style={[styles.mcCircle, { backgroundColor: '#EB001B' }]} />
              <View style={[styles.mcCircle, { backgroundColor: '#F79E1B', marginLeft: -10 }]} />
            </View>
          ) : (
            <Text style={[styles.brandText, { color: colors.white }]}>VISA</Text>
          )}
        </View>
        <View style={styles.cardNumberContainer}>
          <Text style={[styles.pan, { color: colors.white }]}>{maskedPan}</Text>
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.cardInfo}>
            <Text style={[styles.metaLabel, { color: 'rgba(255, 255, 255, 0.7)' }]}>Card holder</Text>
            <Text style={[styles.meta, { color: colors.white }]}>{holder}</Text>
          </View>
          <View style={styles.cardInfo}>
            <Text style={[styles.metaLabel, { color: 'rgba(255, 255, 255, 0.7)' }]}>Exp</Text>
            <Text style={[styles.meta, { color: colors.white }]}>{expiry}</Text>
          </View>
        </View>
      </View>
    </GreenGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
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
  brandText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },
  cardNumberContainer: {
    marginVertical: 20,
  },
  pan: { fontSize: 24, fontWeight: '700', letterSpacing: 2 },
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
  metaLabel: { fontSize: 12, marginBottom: 4 },
  meta: { fontSize: 14, fontWeight: '700' }
});


