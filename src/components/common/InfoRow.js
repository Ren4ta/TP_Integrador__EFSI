import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants';

const InfoRow = ({ 
  icon, 
  text, 
  numberOfLines = 1,
  iconColor = COLORS.text.secondary,
  textColor = COLORS.text.secondary,
  style 
}) => {
  return (
    <View style={[styles.container, style]}>
      <MaterialCommunityIcons 
        name={icon} 
        size={16} 
        color={iconColor} 
      />
      <Text 
        style={[styles.text, { color: textColor }]} 
        numberOfLines={numberOfLines}
      >
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  text: {
    marginLeft: 8,
    fontSize: 14,
  },
});

export default InfoRow; 