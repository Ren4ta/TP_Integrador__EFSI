import React from 'react';
import './TagsContainer.css';

const TagsContainer = ({ tags, maxVisible = 3 }) => {
  if (!tags || tags.length === 0) return null;

  const visibleTags = tags.slice(0, maxVisible);
  const hiddenCount = tags.length - maxVisible;

  return (
    <div className="tags-container">
      {visibleTags.map((tag) => (
        <span key={tag.id} className="tag">{tag.name}</span>
      ))}
      {hiddenCount > 0 && (
        <span className="more-tags">+{hiddenCount}</span>
      )}
    </div>
  );
};

export default TagsContainer;
