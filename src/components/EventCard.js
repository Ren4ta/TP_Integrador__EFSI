import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
} from 'react-native-paper';
import { formatDate, formatPrice, formatDuration } from '../utils';
import { COLORS, SHADOWS } from '../constants';
import { InfoRow, TagsContainer, EnrollmentButton, CapacityIndicator } from './common';

const EventCard = ({ 
  event, 
  onPress, 
  onEnroll, 
  onUnenroll, 
  isEnrolled,
  showEnrollment = true,
  style 
}) => {
  const handlePress = () => {
    if (onPress) {
      onPress(event);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
      <Card style={[styles.card, style]} mode="outlined">
        <Card.Content>
          <View style={styles.header}>
            <Title style={styles.title} numberOfLines={2}>
              {event.name}
            </Title>
            {event.enabled_for_enrollment && (
              <Chip 
                icon="check-circle" 
                style={styles.enabledChip}
                textStyle={styles.chipText}
              >
                Inscripciones Abiertas
              </Chip>
            )}
          </View>

          <Paragraph style={styles.description} numberOfLines={3}>
            {event.description}
          </Paragraph>

          <InfoRow 
            icon="calendar" 
            text={formatDate(event.start_date)}
          />

          <InfoRow 
            icon="clock-outline" 
            text={`Duración: ${formatDuration(event.duration_in_minutes)}`}
          />

          <InfoRow 
            icon="currency-usd" 
            text={`Precio: ${formatPrice(event.price)}`}
          />

          {event.event_location && (
            <InfoRow 
              icon="map-marker" 
              text={event.event_location.name}
              numberOfLines={1}
            />
          )}

          <CapacityIndicator 
            current={event.max_assistance}
            max={event.event_location?.max_capacity}
          />

          <TagsContainer tags={event.tags} />

          {event.creator_user && (
            <InfoRow 
              icon="account" 
              text={`Creado por: ${event.creator_user.first_name} ${event.creator_user.last_name}`}
              textColor={COLORS.text.disabled}
              style={styles.creatorRow}
            />
          )}

          {showEnrollment && (
            <EnrollmentButton
              isEnrolled={isEnrolled}
              onEnroll={onEnroll}
              onUnenroll={onUnenroll}
              enabled={event.enabled_for_enrollment}
            />
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
    color: COLORS.text.primary,
  },
  enabledChip: {
    backgroundColor: COLORS.enrollment.enabled,
  },
  chipText: {
    color: COLORS.text.white,
    fontSize: 10,
  },
  description: {
    marginBottom: 12,
    color: COLORS.text.secondary,
    lineHeight: 20,
  },
  creatorRow: {
    marginTop: 8,
  },
});

export default EventCard; 