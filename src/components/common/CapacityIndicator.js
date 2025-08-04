import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants';

const CapacityIndicator = ({ 
  current, 
  max, 
  style 
}) => {
  const capacityPercentage = max ? (current / max) * 100 : 0;
  const isHighCapacity = capacityPercentage > 80;
  const isMediumCapacity = capacityPercentage > 50;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.capacityInfo}>
        <MaterialCommunityIcons 
          name="account-group" 
          size={16} 
          color={COLORS.text.secondary} 
        />
        <Text style={styles.capacityText}>
          {current} / {max || 'N/A'}
        </Text>
      </View>
      <Text style={styles.capacityLabel}>Capacidad</Text>
      {max && (
        <View style={styles.percentageContainer}>
          <Text style={[
            styles.percentageText,
            { color: isHighCapacity ? COLORS.error : isMediumCapacity ? COLORS.warning : COLORS.success }
          ]}>
            {Math.round(capacityPercentage)}%
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  capacityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  capacityText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  capacityLabel: {
    fontSize: 12,
    color: COLORS.text.disabled,
  },
  percentageContainer: {
    marginLeft: 8,
  },
  percentageText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default CapacityIndicator; 