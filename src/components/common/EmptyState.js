import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants';

const EmptyState = ({ 
  icon = 'calendar-blank',
  title = 'No se encontraron elementos',
  subtitle = 'Intenta con otros filtros de búsqueda',
  iconSize = 64,
  style 
}) => {
  return (
    <View style={[styles.container, style]}>
      <MaterialCommunityIcons 
        name={icon} 
        size={iconSize} 
        color={COLORS.text.disabled} 
      />
      <Text style={styles.title}>
        {title}
      </Text>
      <Text style={styles.subtitle}>
        {subtitle}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text.disabled,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default EmptyState; 