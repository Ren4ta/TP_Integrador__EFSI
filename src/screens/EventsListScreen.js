import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { useEvent } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';
import EventList from '../components/EventList';
import { SearchBar, ActionButton } from '../components/common';
import { COLORS } from '../constants';

const EventsListScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const { events, loading, fetchEvents, hasMore } = useEvent();
  const { token } = useAuth();

  useEffect(() => {
    loadEvents();
  }, [filters]);

  const loadEvents = useCallback(async (append = false) => {
    await fetchEvents(filters, 1, append);
  }, [filters, fetchEvents]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  }, [loadEvents]);

  const handleSearch = useCallback(() => {
    const newFilters = {};
    if (searchQuery.trim()) {
      newFilters.name = searchQuery.trim();
    }
    setFilters(newFilters);
  }, [searchQuery]);

  const handleEventPress = useCallback((event) => {
    navigation.navigate('EventDetail', { eventId: event.id });
  }, [navigation]);

  const handleCreateEvent = useCallback(() => {
    if (!token) {
      Alert.alert('Error', 'Debes iniciar sesión para crear eventos');
      return;
    }
    navigation.navigate('CreateEvent');
  }, [token, navigation]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading) {
      fetchEvents(filters, 1, true);
    }
  }, [hasMore, loading, fetchEvents, filters]);

  return (
    <View style={styles.container}>
      <SearchBar
        placeholder="Buscar eventos..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        onSubmitEditing={handleSearch}
      />

      <EventList
        events={events}
        loading={loading}
        refreshing={refreshing}
        hasMore={hasMore}
        onRefresh={onRefresh}
        onLoadMore={handleLoadMore}
        onEventPress={handleEventPress}
        contentContainerStyle={styles.listContainer}
      />

      <ActionButton
        icon="plus"
        onPress={handleCreateEvent}
        label="Crear Evento"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  listContainer: {
    padding: 16,
  },


});

export default EventsListScreen; 