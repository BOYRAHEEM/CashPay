import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../theme/theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export const QuickAction: React.FC<Props> = ({ icon, label, onPress, style }) => {
  const { colors } = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[{ alignItems: 'center' }, style]}
    >
      <Ionicons name={icon} size={24} color={colors.accent} />
      <Text style={{ marginTop: 6, fontWeight: '600', color: colors.text }}>{label}</Text>
    </TouchableOpacity>
  );
};


