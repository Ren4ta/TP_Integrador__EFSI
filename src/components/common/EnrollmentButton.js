import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { COLORS } from '../../constants';

const EnrollmentButton = ({ 
  isEnrolled, 
  onEnroll, 
  onUnenroll, 
  enabled = true,
  loading = false,
  style 
}) => {
  if (!onEnroll && !onUnenroll) return null;

  return (
    <View style={[styles.container, style]}>
      {isEnrolled ? (
        <Button
          mode="outlined"
          onPress={onUnenroll}
          style={styles.unenrollButton}
          icon="calendar-remove"
          loading={loading}
          disabled={loading}
        >
          Cancelar Inscripción
        </Button>
      ) : (
        <Button
          mode="contained"
          onPress={onEnroll}
          style={styles.enrollButton}
          icon="calendar-plus"
          disabled={!enabled || loading}
          loading={loading}
        >
          Inscribirse
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  enrollButton: {
    backgroundColor: COLORS.primary,
  },
  unenrollButton: {
    borderColor: COLORS.enrollment.disabled,
  },
});

export default EnrollmentButton; 