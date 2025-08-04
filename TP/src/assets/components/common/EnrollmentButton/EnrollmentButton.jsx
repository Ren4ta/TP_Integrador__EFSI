import React from 'react';
import { COLORS } from '../constants/colors';
import './EnrollmentButton.css';

const EnrollmentButton = ({ isEnrolled, onEnroll, onUnenroll, enabled = true, loading = false }) => {
  if (!onEnroll && !onUnenroll) return null;

  return (
    <div className="enrollment-button">
      {isEnrolled ? (
        <button 
          className="unenroll-button" 
          onClick={onUnenroll} 
          disabled={loading}
        >
          Cancelar Inscripción
        </button>
      ) : (
        <button 
          className="enroll-button" 
          onClick={onEnroll} 
          disabled={!enabled || loading}
        >
          Inscribirse
        </button>
      )}
    </div>
  );
};

export default EnrollmentButton;
