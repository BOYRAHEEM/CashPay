import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoundedCard } from '../../components';
import { SmoothLineChart } from '../../components/ui/Chart';
import { useAppTheme } from '../../theme/theme';

type TimePeriod = 'Day' | 'Week' | 'Month' | 'Year';

interface Transaction {
  id: string;
  name: string;
  initials: string;
  type: 'Receive' | 'Transfer' | 'Online Shopping' | 'Sent';
  amount: number;
  time: string;
  date?: string;
}

export default function Transactions() {
  const { title, body, colors } = useAppTheme();
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('Week');

  const timePeriods: TimePeriod[] = ['Day', 'Week', 'Month', 'Year'];

  // Mock spending data for the chart
  const spendingData = [45, 52, 48, 61, 55, 69, 58, 65, 70, 68, 72, 75];
  const spendingData2 = [30, 35, 40, 38, 42, 45, 50, 48, 52, 55, 58, 60];

  // Mock transactions grouped by day
  const transactions: { date: string; items: Transaction[] }[] = [
    {
      date: 'TODAY',
      items: [
        {
          id: '1',
          name: 'Mikel Borle',
          initials: 'MB',
          type: 'Receive',
          amount: 350.0,
          time: '10:30 AM',
        },
        {
          id: '2',
          name: 'Uber',
          initials: 'U',
          type: 'Transfer',
          amount: -10.0,
          time: '08:25 AM',
        },
        {
          id: '3',
          name: 'Amazon Shopping',
          initials: 'a',
          type: 'Online Shopping',
          amount: -124.0,
          time: '09:45 AM',
        },
      ],
    },
    {
      date: 'YESTERDAY',
      items: [
        {
          id: '4',
          name: 'Noah Lucas',
          initials: 'NL',
          type: 'Sent',
          amount: -250.0,
          time: '29 May, 2025',
        },
      ],
    },
  ];

  const totalSpendings = 6340.0;

  const renderTransaction = (item: Transaction) => {
    const isPositive = item.amount >= 0;
    return (
      <RoundedCard style={styles.transactionCard}>
        <View style={styles.transactionContent}>
          <View style={styles.transactionLeft}>
            <View style={styles.transactionAvatar}>
              <Text style={styles.transactionAvatarText}>{item.initials}</Text>
            </View>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionName}>{item.name}</Text>
              <Text style={styles.transactionTime}>{item.time}</Text>
            </View>
          </View>
          <View style={styles.transactionRight}>
            <Text
              style={[
                styles.transactionAmount,
                { color: isPositive ? colors.success : colors.danger },
              ]}
            >
              {isPositive ? '+' : ''}${Math.abs(item.amount).toFixed(2)}
            </Text>
            <Text style={styles.transactionType}>{item.type}</Text>
          </View>
        </View>
      </RoundedCard>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Statistic</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="search" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="refresh" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Time Period Selector */}
      <View style={styles.periodSelector}>
        {timePeriods.map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive,
              ]}
            >
              {period}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Total Spendings */}
      <View style={styles.spendingSection}>
        <Text style={styles.spendingLabel}>Total Spendings</Text>
        <Text style={styles.spendingAmount}>${totalSpendings.toFixed(2)}</Text>
      </View>

      {/* Spending Chart */}
      <RoundedCard style={styles.chartCard}>
        <View style={styles.chartContainer}>
          <View style={styles.chartWrapper}>
            <SmoothLineChart values={spendingData2} color={colors.greenLight} />
            <View style={StyleSheet.absoluteFill}>
              <SmoothLineChart values={spendingData} color={colors.accent} />
            </View>
          </View>
          <View style={styles.chartMarker}>
            <View style={styles.markerDot} />
            <Text style={styles.markerText}>$69.00</Text>
          </View>
        </View>
      </RoundedCard>

      {/* Transaction History */}
      <View style={styles.historySection}>
        <View style={styles.historyHeader}>
          <Text style={[title, { fontSize: 18 }]}>Transaction History</Text>
          <TouchableOpacity>
            <Text style={[body, { color: colors.accent }]}>View all &gt;</Text>
          </TouchableOpacity>
        </View>

        {transactions.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.transactionGroup}>
            <Text style={styles.groupDate}>{group.date}</Text>
            {group.items.map((item) => (
              <View key={item.id}>
                {renderTransaction(item)}
              </View>
            ))}
          </View>
        ))}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIcon: {
    padding: 4,
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#0F5132',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
  },
  spendingSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  spendingLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  spendingAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
  },
  chartCard: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 24,
    padding: 16,
    height: 200,
  },
  chartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  chartWrapper: {
    width: '100%',
    height: 160,
    position: 'relative',
  },
  chartMarker: {
    position: 'absolute',
    top: 20,
    right: 40,
    alignItems: 'center',
  },
  markerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#198754',
    marginBottom: 4,
  },
  markerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  historySection: {
    paddingHorizontal: 20,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  transactionGroup: {
    marginBottom: 24,
  },
  groupDate: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  transactionCard: {
    padding: 16,
    marginBottom: 12,
  },
  transactionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionAvatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  transactionTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  transactionType: {
    fontSize: 12,
    color: '#6B7280',
  },
});
