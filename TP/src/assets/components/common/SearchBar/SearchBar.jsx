import React from 'react';
import './SearchBar.css';

const SearchBar = ({ placeholder, value, onChangeText, onSubmitEditing }) => {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChangeText(e.target.value)}
      onKeyPress={(e) => e.key === 'Enter' && onSubmitEditing()}
      className="search-bar"
    />
  );
};

export default SearchBar;
