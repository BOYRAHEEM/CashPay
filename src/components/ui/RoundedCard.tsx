import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useAppTheme } from '../../theme/theme';

type Props = React.PropsWithChildren<{ style?: ViewStyle }>;

export const RoundedCard: React.FC<Props> = ({ children, style }) => {
  const { cardStyle } = useAppTheme();
  return <View style={[cardStyle, style]}>{children}</View>;
};


