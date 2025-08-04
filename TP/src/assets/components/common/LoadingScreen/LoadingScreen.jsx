import React from 'react';
import { COLORS } from '../constants/colors';
import './LoadingScreen.css';

const LoadingScreen = ({ message = 'Cargando...', size = 'large' }) => {
  return (
    <div className="loading-screen">
      <div className={`spinner ${size}`}></div>
      <p>{message}</p>
    </div>
  );
};

export default LoadingScreen;
