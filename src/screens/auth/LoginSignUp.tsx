import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { Button, TextField } from '../../components';
import { GreenGradient, useAppTheme } from '../../theme/theme';
import { useAuth } from '../../services/auth';

export default function LoginSignUp({ navigation }: any) {
  const { colors, title, body } = useAppTheme();
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleBiometric() {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert('Not Available', 'Biometric authentication is not available on this device');
        return;
      }
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!enrolled) {
        Alert.alert('Not Set Up', 'Please set up biometric authentication in your device settings');
        return;
      }
      const res = await LocalAuthentication.authenticateAsync({ 
        promptMessage: 'Authenticate to access CashPay' 
      });
      if (res.success) {
        // In a real app, you'd retrieve stored credentials and auto-login
        navigation.replace('Main');
      }
    } catch (error) {
      console.error('Biometric error:', error);
    }
  }

  async function handleSubmit() {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!isLogin && (!firstName || !lastName || !phone)) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        // Navigation will be handled by AppNavigator when user state changes
      } else {
        await register({ firstName, lastName, email, phone, password });
        Alert.alert('Success', 'Account created successfully!', [
          { text: 'OK' }
        ]);
        // Navigation will be handled by AppNavigator when user state changes
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <GreenGradient height={260} radius={0}>
        <View style={{ padding: 24, paddingTop: 80 }}>
          <Text style={[{ color: colors.white, fontSize: 28, fontWeight: '800' }]}>CashPay</Text>
          <Text style={[{ color: 'rgba(255,255,255,0.9)', marginTop: 8, fontSize: 16 }]}>
            Virtual Cards for Ghana Mobile Money Users
          </Text>
        </View>
      </GreenGradient>
      <View style={{ padding: 20, marginTop: -40 }}>
        <View style={styles.card}>
          <Text style={[title, { marginBottom: 10 }]}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </Text>
          <Text style={[body, { marginBottom: 20 }]}>
            {isLogin 
              ? 'Sign in to your account' 
              : 'Sign up to get your virtual card'}
          </Text>

          {!isLogin && (
            <>
              <TextField 
                label="First Name" 
                value={firstName} 
                onChangeText={setFirstName}
                autoCapitalize="words"
              />
              <View style={{ height: 14 }} />
              <TextField 
                label="Last Name" 
                value={lastName} 
                onChangeText={setLastName}
                autoCapitalize="words"
              />
              <View style={{ height: 14 }} />
              <TextField 
                label="Phone Number" 
                value={phone} 
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="0XXXXXXXXX"
              />
              <View style={{ height: 14 }} />
            </>
          )}

          <TextField 
            label="Email" 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address" 
            autoCapitalize="none" 
          />
          <View style={{ height: 14 }} />
          <TextField 
            label="Password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
          />
          <View style={{ height: 16 }} />
          <Button 
            title={isLogin ? 'Sign In' : 'Create Account'} 
            onPress={handleSubmit} 
            loading={loading} 
          />
          <View style={{ height: 12 }} />
          
          {isLogin && (
            <Button 
              title="Use Face/Touch ID" 
              variant="outline" 
              onPress={handleBiometric} 
            />
          )}

          <View style={styles.switchContainer}>
            <Text style={[body, { color: colors.mutedText }]}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
            </Text>
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={[body, { color: colors.accent, fontWeight: '600' }]}>
                {isLogin ? 'Sign Up' : 'Sign In'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFF' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 3
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16
  }
});
