import React from 'react';
import { StyleSheet } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { COLORS } from '../../constants';

const SearchBar = ({ 
  placeholder = 'Buscar...',
  value,
  onChangeText,
  onSubmitEditing,
  style,
  ...props 
}) => {
  return (
    <Searchbar
      placeholder={placeholder}
      onChangeText={onChangeText}
      value={value}
      onSubmitEditing={onSubmitEditing}
      style={[styles.searchbar, style]}
      iconColor={COLORS.text.secondary}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  searchbar: {
    margin: 16,
    elevation: 2,
    backgroundColor: COLORS.surface,
  },
});

export default SearchBar; 