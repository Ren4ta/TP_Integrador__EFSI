// EventCard.jsx
import React from 'react';
import { MdCheckCircle, MdCalendarToday, MdAccessTime, MdAttachMoney, MdLocationOn, MdAccountCircle } from 'react-icons/md';
import CapacityIndicator from './CapacityIndicator';
import InfoRow from './InfoRow';
import TagsContainer from './TagsContainer';
import EnrollmentButton from './EnrollmentButton';
import { COLORS } from '../constants/colors';
import './EventCard.css';

const EventCard = ({ event, onPress, onEnroll, onUnenroll, isEnrolled, showEnrollment = true }) => {
  return (
    <div className="event-card" onClick={() => onPress && onPress(event)}>
      <div className="event-card-header">
        <h2 className="event-title">{event.name}</h2>
        {event.enabled_for_enrollment && (
          <div className="chip">
            <MdCheckCircle size={14} /> Inscripciones Abiertas
          </div>
        )}
      </div>

      <p className="event-description">{event.description}</p>

      <InfoRow icon={<MdCalendarToday />} text={event.start_date} />
      <InfoRow icon={<MdAccessTime />} text={`Duración: ${event.duration_in_minutes} min`} />
      <InfoRow icon={<MdAttachMoney />} text={`Precio: $${event.price}`} />

      {event.event_location && (
        <InfoRow icon={<MdLocationOn />} text={event.event_location.name} />
      )}

      <CapacityIndicator 
        current={event.max_assistance} 
        max={event.event_location?.max_capacity} 
      />

      <TagsContainer tags={event.tags} />

      {event.creator_user && (
        <InfoRow 
          icon={<MdAccountCircle />} 
          text={`Creado por: ${event.creator_user.first_name} ${event.creator_user.last_name}`}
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
    </div>
  );
};

export default EventCard;
