import React from 'react';
import './InfoRow.css';

const InfoRow = ({ icon, text, textColor = '#666' }) => {
  return (
    <div className="info-row">
      {icon}
      <span style={{ color: textColor }}>{text}</span>
    </div>
  );
};

export default InfoRow;
