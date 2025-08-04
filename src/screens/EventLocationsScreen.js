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
  List,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { api } from '../services/api';

const EventLocationsScreen = ({ navigation }) => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/event-location');
      setLocations(response.data);
    } catch (error) {
      console.error('Error loading locations:', error);
      Alert.alert('Error', 'No se pudieron cargar las ubicaciones');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLocations();
    setRefreshing(false);
  };

  const handleDeleteLocation = async (locationId) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que quieres eliminar esta ubicación?',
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
              await api.delete(`/api/event-location/${locationId}`);
              Alert.alert('Éxito', 'Ubicación eliminada exitosamente');
              loadLocations();
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar la ubicación');
            }
          },
        },
      ]
    );
  };

  const renderLocation = ({ item }) => (
    <Card style={styles.locationCard}>
      <Card.Content>
        <View style={styles.locationHeader}>
          <View style={styles.locationInfo}>
            <Title style={styles.locationName}>{item.name}</Title>
            <Paragraph style={styles.locationAddress}>
              {item.full_address}
            </Paragraph>
            <View style={styles.locationDetails}>
              <Text style={styles.capacityText}>
                Capacidad: {item.max_capacity}
              </Text>
              {item.latitude && item.longitude && (
                <Text style={styles.coordinatesText}>
                  Coordenadas: {item.latitude}, {item.longitude}
                </Text>
              )}
            </View>
          </View>
          <IconButton
            icon="delete"
            size={20}
            onPress={() => handleDeleteLocation(item.id)}
            style={styles.deleteButton}
          />
        </View>
      </Card.Content>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons 
        name="map-marker-off" 
        size={64} 
        color="#ccc" 
      />
      <Text style={styles.emptyText}>
        No tienes ubicaciones registradas
      </Text>
      <Text style={styles.emptySubtext}>
        Crea ubicaciones para tus eventos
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
        data={locations}
        renderItem={renderLocation}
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
        onPress={() => {
          Alert.alert(
            'Crear Ubicación',
            'Esta funcionalidad estará disponible próximamente. Por ahora, puedes crear ubicaciones desde el backend.'
          );
        }}
        label="Crear Ubicación"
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
  locationCard: {
    marginBottom: 12,
    elevation: 2,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  locationAddress: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  locationDetails: {
    marginTop: 8,
  },
  capacityText: {
    fontSize: 12,
    color: '#333',
    fontWeight: 'bold',
  },
  coordinatesText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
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

export default EventLocationsScreen; 