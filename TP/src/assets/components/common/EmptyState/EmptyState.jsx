import React from 'react';
import { MdEventBusy } from 'react-icons/md';
import { COLORS } from '../constants/colors';
import './EmptyState.css';

const EmptyState = ({ icon: Icon = MdEventBusy, title, subtitle }) => {
  return (
    <div className="empty-state">
      <Icon size={64} color={COLORS.text.disabled} />
      <h3>{title}</h3>
      <p>{subtitle}</p>
    </div>
  );
};

export default EmptyState;
