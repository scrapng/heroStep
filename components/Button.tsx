import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return COLORS.surfaceLight;
    if (variant === 'primary') return COLORS.accent;
    if (variant === 'secondary') return COLORS.surface;
    if (variant === 'danger') return COLORS.error;
    return COLORS.accent;
  };

  const getTextColor = () => {
    if (variant === 'primary' || variant === 'danger') return COLORS.background;
    return COLORS.text;
  };

  const getPadding = () => {
    if (size === 'sm') return { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.md };
    if (size === 'md') return { paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg };
    return { paddingVertical: SPACING.lg, paddingHorizontal: SPACING.xl };
  };

  const getFontSize = () => {
    if (size === 'sm') return 14;
    if (size === 'md') return 16;
    return 18;
  };

  const styles = StyleSheet.create({
    button: {
      backgroundColor: getBackgroundColor(),
      borderRadius: RADIUS.lg,
      justifyContent: 'center',
      alignItems: 'center',
      ...getPadding(),
      borderWidth: variant === 'secondary' ? 1 : 0,
      borderColor: COLORS.border,
      opacity: disabled ? 0.5 : 1,
    },
    text: {
      color: getTextColor(),
      fontSize: getFontSize(),
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
