import React from 'react';
import { StyleSheet } from 'react-native';
import { FAB } from 'react-native-paper';
import { COLORS } from '../../../constants';

const ActionButton = ({ 
  icon = 'plus',
  label,
  onPress,
  style,
  ...props 
}) => {
  return (
    <FAB
      style={[styles.fab, style]}
      icon={icon}
      onPress={onPress}
      label={label}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});

export default ActionButton; 