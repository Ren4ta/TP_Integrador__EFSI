import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  ActivityIndicator,
  Text,
  IconButton,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEvent } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';
import EventCard from '../components/EventCard';

const MyEventsScreen = ({ navigation }) => {
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { events, fetchEvents, deleteEvent } = useEvent();
  const { user } = useAuth();

  useEffect(() => {
    loadMyEvents();
  }, [events]);

  const loadMyEvents = () => {
    // Filtrar eventos creados por el usuario actual
    const userEvents = events.filter(
      event => event.creator_user?.username === user?.username
    );
    setMyEvents(userEvents);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEvents();
    setRefreshing(false);
  };

  const handleEditEvent = (event) => {
    navigation.navigate('EditEvent', { event });
  };

  const handleDeleteEvent = async (eventId) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que quieres eliminar este evento?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await deleteEvent(eventId);
              if (result.success) {
                Alert.alert('Éxito', 'Evento eliminado exitosamente');
                loadMyEvents();
              } else {
                Alert.alert('Error', result.message);
              }
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el evento');
            }
          },
        },
      ]
    );
  };

  const handleEventPress = (event) => {
    navigation.navigate('EventDetail', { eventId: event.id });
  };

  const renderEvent = ({ item }) => (
    <View style={styles.eventContainer}>
      <EventCard
        event={item}
        onPress={() => handleEventPress(item)}
      />
      <View style={styles.actionButtons}>
        <IconButton
          icon="pencil"
          size={20}
          onPress={() => handleEditEvent(item)}
          style={styles.editButton}
        />
        <IconButton
          icon="delete"
          size={20}
          onPress={() => handleDeleteEvent(item.id)}
          style={styles.deleteButton}
        />
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons 
        name="calendar-blank" 
        size={64} 
        color="#ccc" 
      />
      <Text style={styles.emptyText}>
        No has creado ningún evento
      </Text>
      <Text style={styles.emptySubtext}>
        Crea tu primer evento para comenzar
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.loadingFooter}>
        <ActivityIndicator size="small" color="#6200ee" />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={myEvents}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('CreateEvent')}
        label="Crear Evento"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 16,
  },
  eventContainer: {
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    elevation: 1,
  },
  editButton: {
    backgroundColor: '#2196f3',
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: '#f44336',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  loadingFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
});

export default MyEventsScreen; 