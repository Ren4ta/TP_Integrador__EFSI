import React from 'react';
import { MdGroups } from 'react-icons/md';
import './CapacityIndicator.css'; // Si prefieres CSS Modules: CapacityIndicator.module.css

const COLORS = {
  text: { primary: '#000', secondary: '#666', disabled: '#999' },
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336'
};

const CapacityIndicator = ({ current, max, style }) => {
  const capacityPercentage = max ? (current / max) * 100 : 0;
  const isHighCapacity = capacityPercentage > 80;
  const isMediumCapacity = capacityPercentage > 50;

  const percentageColor = isHighCapacity 
    ? COLORS.error 
    : isMediumCapacity 
      ? COLORS.warning 
      : COLORS.success;

  return (
    <div className="capacity-container" style={style}>
      <div className="capacity-info">
        <MdGroups size={16} color={COLORS.text.secondary} />
        <span className="capacity-text">{current} / {max || 'N/A'}</span>
      </div>
      <span className="capacity-label">Capacidad</span>
      {max && (
        <div className="percentage-container">
          <span className="percentage-text" style={{ color: percentageColor }}>
            {Math.round(capacityPercentage)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default CapacityIndicator;
