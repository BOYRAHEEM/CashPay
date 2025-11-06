import React from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle, TextInputProps } from 'react-native';
import { useAppTheme } from '../../theme/theme';

type Props = TextInputProps & {
  label?: string;
  containerStyle?: ViewStyle;
};

export const TextField: React.FC<Props> = ({ label, containerStyle, ...props }) => {
  const { colors } = useAppTheme();
  return (
    <View style={[containerStyle]}> 
      {label ? <Text style={[styles.label, { color: colors.mutedText }]}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#9CA3AF"
        style={[styles.input, { backgroundColor: colors.white, borderColor: '#E5E7EB' }]}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  label: { marginBottom: 8, fontWeight: '600' },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14
  }
});


