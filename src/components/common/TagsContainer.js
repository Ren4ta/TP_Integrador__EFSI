import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Chip, Text } from 'react-native-paper';
import { COLORS } from '../../constants';

const TagsContainer = ({ tags, maxVisible = 3, style }) => {
  if (!tags || tags.length === 0) return null;

  const visibleTags = tags.slice(0, maxVisible);
  const hiddenCount = tags.length - maxVisible;

  return (
    <View style={[styles.container, style]}>
      {visibleTags.map((tag) => (
        <Chip 
          key={tag.id} 
          style={styles.tag} 
          compact
          textStyle={styles.tagText}
        >
          {tag.name}
        </Chip>
      ))}
      {hiddenCount > 0 && (
        <Text style={styles.moreTags}>+{hiddenCount}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    marginBottom: 8,
  },
  tag: {
    marginRight: 6,
    marginBottom: 4,
    backgroundColor: COLORS.chip.background,
  },
  tagText: {
    color: COLORS.chip.text,
    fontSize: 12,
  },
  moreTags: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginLeft: 4,
    alignSelf: 'center',
  },
});

export default TagsContainer; 