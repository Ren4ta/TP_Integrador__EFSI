import React from 'react';
import EventCard from './EventCard';
import EmptyState from './EmptyState';
import LoadingScreen from './LoadingScreen';

const EventList = ({
  events,
  loading,
  refreshing,
  hasMore,
  onRefresh,
  onLoadMore,
  onEventPress,
  onEnroll,
  onUnenroll,
  isEnrolled,
  showEnrollment = true,
  style = {},
}) => {
  if (loading && events.length === 0) {
    return <LoadingScreen message="Cargando eventos..." />;
  }

  return (
    <div style={style}>
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onPress={onEventPress}
          onEnroll={onEnroll}
          onUnenroll={onUnenroll}
          isEnrolled={isEnrolled}
          showEnrollment={showEnrollment}
        />
      ))}

      {events.length === 0 && !loading && (
        <EmptyState
          icon="MdEventBusy"
          title="No se encontraron eventos"
          subtitle="Intenta con otros filtros de búsqueda"
        />
      )}

      {hasMore && !loading && (
        <button onClick={onLoadMore}>Cargar más</button>
      )}

      {loading && events.length > 0 && (
        <LoadingScreen message="Cargando más eventos..." size="small" />
      )}
    </div>
  );
};

export default EventList;
