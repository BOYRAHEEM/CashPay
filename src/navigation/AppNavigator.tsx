import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, View } from 'react-native';
import LoginSignUp from '../screens/auth/LoginSignUp';
import KycVerification from '../screens/kyc/KycVerification';
import Dashboard from '../screens/home/Dashboard';
import LinkMobileMoney from '../screens/momo/LinkMobileMoney';
import VirtualCard from '../screens/cards/VirtualCardScreen';
import CardDetailsScreen from '../screens/cards/CardDetailsScreen';
import Transactions from '../screens/transactions/Transactions';
import ProfileSettings from '../screens/profile/ProfileSettings';
import SendMoney from '../screens/transfer/SendMoney';
import BuyBundle from '../screens/transfer/BuyBundle';
import ExchangeCurrency from '../screens/transfer/ExchangeCurrency';
import { useAppTheme } from '../theme/theme';
import { useAuth } from '../services/auth';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { colors } = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarStyle: { borderTopWidth: 0, backgroundColor: '#FFFFFF', elevation: 8, shadowOpacity: 0.1 },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: 'home',
            Cards: 'card',
            Transactions: 'swap-vertical',
            Profile: 'person'
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={Dashboard} />
      <Tab.Screen name="Cards" component={VirtualCard} />
      <Tab.Screen name="Transactions" component={Transactions} />
      <Tab.Screen name="Profile" component={ProfileSettings} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors } = useAppTheme();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F7FAFF' }}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="Login" component={LoginSignUp} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen 
            name="KYC" 
            component={KycVerification} 
            options={{ 
              headerShown: true,
              title: 'KYC Verification', 
              headerTintColor: colors.text,
              headerStyle: { backgroundColor: colors.white }
            }} 
          />
          <Stack.Screen 
            name="LinkMomo" 
            component={LinkMobileMoney} 
            options={{ 
              headerShown: true,
              title: 'Link Mobile Money',
              headerTintColor: colors.text,
              headerStyle: { backgroundColor: colors.white }
            }} 
          />
          <Stack.Screen 
            name="CardDetails" 
            component={CardDetailsScreen} 
            options={{ 
              headerShown: false
            }} 
          />
          <Stack.Screen 
            name="SendMoney" 
            component={SendMoney} 
            options={{ 
              headerShown: false
            }} 
          />
          <Stack.Screen 
            name="BuyBundle" 
            component={BuyBundle} 
            options={{ 
              headerShown: false
            }} 
          />
          <Stack.Screen 
            name="ExchangeCurrency" 
            component={ExchangeCurrency} 
            options={{ 
              headerShown: false
            }} 
          />
        </>
      )}
    </Stack.Navigator>
  );
}


