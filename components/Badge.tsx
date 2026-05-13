import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'error' | 'warning' | 'info' | 'accent' | 'default';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'default', size = 'sm' }) => {
  const getColor = () => {
    switch (variant) {
      case 'success':
        return COLORS.success;
      case 'error':
        return COLORS.error;
      case 'warning':
        return COLORS.warning;
      case 'info':
        return COLORS.info;
      case 'accent':
        return COLORS.accent;
      default:
        return COLORS.surfaceLight;
    }
  };

  const isPadded = variant !== 'default';
  const padding = size === 'sm' ? SPACING.xs : SPACING.sm;
  const fontSize = size === 'sm' ? 12 : 14;

  const styles = StyleSheet.create({
    badge: {
      backgroundColor: isPadded ? getColor() : COLORS.surfaceLight,
      borderRadius: RADIUS.full,
      paddingVertical: padding,
      paddingHorizontal: padding * 1.5,
      alignSelf: 'flex-start',
    },
    text: {
      color: isPadded ? (variant === 'info' ? COLORS.text : COLORS.background) : COLORS.text,
      fontSize,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};
