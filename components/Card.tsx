import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
  padding?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  shadow = 'md',
  padding = 'lg',
}) => {
  const getPadding = () => {
    if (padding === 'sm') return SPACING.sm;
    if (padding === 'md') return SPACING.md;
    return SPACING.lg;
  };

  const shadowStyle = SHADOWS[shadow] || SHADOWS.md;

  const styles = StyleSheet.create({
    card: {
      backgroundColor: COLORS.surface,
      borderRadius: RADIUS.lg,
      padding: getPadding(),
      borderWidth: 1,
      borderColor: COLORS.border,
      ...shadowStyle,
    },
  });

  return <View style={[styles.card, style]}>{children}</View>;
};
