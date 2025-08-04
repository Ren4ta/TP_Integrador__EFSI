import React, { useCallback } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import EventCard from './EventCard';
import { EmptyState, LoadingScreen } from './common';
import { COLORS } from '../constants';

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
  style,
  contentContainerStyle,
}) => {
  const renderEvent = useCallback(({ item }) => (
    <EventCard
      event={item}
      onPress={onEventPress}
      onEnroll={onEnroll}
      onUnenroll={onUnenroll}
      isEnrolled={isEnrolled}
      showEnrollment={showEnrollment}
    />
  ), [onEventPress, onEnroll, onUnenroll, isEnrolled, showEnrollment]);

  const renderEmptyState = useCallback(() => (
    <EmptyState 
      icon="calendar-blank"
      title="No se encontraron eventos"
      subtitle="Intenta con otros filtros de búsqueda"
    />
  ), []);

  const renderFooter = useCallback(() => {
    if (!loading) return null;
    return (
      <LoadingScreen 
        message="Cargando más eventos..."
        size="small"
        style={{ paddingVertical: 20 }}
      />
    );
  }, [loading]);

  const renderRefreshControl = useCallback(() => (
    <RefreshControl 
      refreshing={refreshing} 
      onRefresh={onRefresh}
      colors={[COLORS.primary]}
      tintColor={COLORS.primary}
    />
  ), [refreshing, onRefresh]);

  if (loading && events.length === 0) {
    return <LoadingScreen message="Cargando eventos..." />;
  }

  return (
    <FlatList
      data={events}
      renderItem={renderEvent}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={contentContainerStyle}
      refreshControl={renderRefreshControl()}
      ListEmptyComponent={renderEmptyState}
      ListFooterComponent={renderFooter}
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.1}
      showsVerticalScrollIndicator={false}
      style={style}
    />
  );
};

export default EventList; 