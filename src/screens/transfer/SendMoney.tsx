import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/theme';
import { RoundedCard } from '../../components';
import { useCards } from '../../services/cards';
import { useWallet } from '../../services/wallet';
import { api } from '../../services/api';

export default function SendMoney({ navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { currentCard, refreshCards } = useCards();
  const { refreshBalance } = useWallet();
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!currentCard) {
      Alert.alert('Error', 'You need a card to send money');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (!recipient) {
      Alert.alert('Error', 'Please enter recipient details');
      return;
    }

    if (parseFloat(amount) > (currentCard.balance || 0)) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }

    setLoading(true);
    try {
      // In a real app, this would call an API endpoint to send money
      // For now, we'll simulate it
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Success',
        `Successfully sent $${parseFloat(amount).toFixed(2)} to ${recipient}`,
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
      Alert.alert('Error', error.message || 'Failed to send money');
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
        <Text style={[title, { flex: 1, textAlign: 'center', marginRight: 40 }]}>Send Money</Text>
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
              <Text style={[title, { fontSize: 18, marginBottom: 24 }]}>Send Money</Text>

              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>Recipient</Text>
                <View style={[styles.inputContainer, { borderColor: colors.border }]}>
                  <Ionicons name="person-outline" size={20} color={colors.mutedText} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, { color: colors.text }]}
                    placeholder="Phone number, email, or card number"
                    placeholderTextColor={colors.mutedText}
                    value={recipient}
                    onChangeText={setRecipient}
                    keyboardType="default"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>Amount (USD)</Text>
                <View style={[styles.inputContainer, { borderColor: colors.border }]}>
                  <Text style={[body, { color: colors.mutedText, marginRight: 8 }]}>$</Text>
                  <TextInput
                    style={[styles.input, { color: colors.text, flex: 1 }]}
                    placeholder="0.00"
                    placeholderTextColor={colors.mutedText}
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="decimal-pad"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[body, { color: colors.mutedText, marginBottom: 8 }]}>Description (Optional)</Text>
                <View style={[styles.inputContainer, { borderColor: colors.border, minHeight: 80 }]}>
                  <TextInput
                    style={[styles.input, { color: colors.text, textAlignVertical: 'top' }]}
                    placeholder="Add a note"
                    placeholderTextColor={colors.mutedText}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: colors.accent },
                  loading && styles.buttonDisabled
                ]}
                onPress={handleSend}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <>
                    <Ionicons name="send" size={20} color={colors.white} style={styles.buttonIcon} />
                    <Text style={[styles.buttonText, { color: colors.white }]}>Send Money</Text>
                  </>
                )}
              </TouchableOpacity>
            </RoundedCard>

            <RoundedCard style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={20} color={colors.accent} />
              <Text style={[body, { marginLeft: 12, flex: 1, color: colors.mutedText }]}>
                Money will be sent instantly. Make sure the recipient details are correct.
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

