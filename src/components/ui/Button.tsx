import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, GestureResponderEvent, ViewStyle } from 'react-native';
import { useAppTheme } from '../../theme/theme';

type Props = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  loading?: boolean;
  variant?: 'primary' | 'outline' | 'ghost';
  style?: ViewStyle;
};

export const Button: React.FC<Props> = ({ title, onPress, loading, variant = 'primary', style }) => {
  const { colors } = useAppTheme();
  const base = [styles.base, style];
  const vStyles = {
    primary: { backgroundColor: colors.accent },
    outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.accent },
    ghost: { backgroundColor: 'transparent' }
  }[variant];

  return (
    <TouchableOpacity style={[...base, vStyles]} onPress={onPress} activeOpacity={0.8} disabled={loading}>
      {loading ? <ActivityIndicator color={colors.white} /> : (
        <Text style={[styles.text, { color: variant === 'primary' ? colors.white : colors.accent }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: { fontSize: 16, fontWeight: '600' }
});


