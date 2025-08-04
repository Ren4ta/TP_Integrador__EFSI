import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Button,
  Divider,
  Text,
  Surface,
  List,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEvent } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';

const EventDetailScreen = ({ route, navigation }) => {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const { fetchEventById, enrollInEvent, unenrollFromEvent, fetchEventParticipants } = useEvent();
  const { user } = useAuth();

  useEffect(() => {
    loadEventDetails();
  }, [eventId]);

  const loadEventDetails = async () => {
    try {
      setLoading(true);
      const eventData = await fetchEventById(eventId);
      setEvent(eventData);
      
      // Cargar participantes
      const participantsData = await fetchEventParticipants(eventId);
      setParticipants(participantsData);
      
      // Verificar si el usuario actual está inscrito
      const currentUserEnrolled = participantsData.some(
        participant => participant.user.username === user?.username
      );
      setIsEnrolled(currentUserEnrolled);
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el evento');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      const result = await enrollInEvent(eventId);
      if (result.success) {
        Alert.alert('Éxito', 'Te has inscrito al evento');
        setIsEnrolled(true);
        loadEventDetails(); // Recargar para actualizar participantes
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo inscribir al evento');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUnenroll = async () => {
    setEnrolling(true);
    try {
      const result = await unenrollFromEvent(eventId);
      if (result.success) {
        Alert.alert('Éxito', 'Has cancelado tu inscripción');
        setIsEnrolled(false);
        loadEventDetails(); // Recargar para actualizar participantes
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo cancelar la inscripción');
    } finally {
      setEnrolling(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatPrice = (price) => {
    return `$${parseInt(price).toLocaleString()}`;
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Cargando evento...</Text>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Evento no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.header}>
        <Title style={styles.title}>{event.name}</Title>
        {event.enabled_for_enrollment && (
          <Chip 
            icon="check-circle" 
            style={styles.enabledChip}
            textStyle={styles.chipText}
          >
            Inscripciones Abiertas
          </Chip>
        )}
      </Surface>

      <Card style={styles.card}>
        <Card.Content>
          <Paragraph style={styles.description}>
            {event.description}
          </Paragraph>

          <Divider style={styles.divider} />

          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="calendar" size={20} color="#666" />
              <Text style={styles.infoText}>
                {formatDate(event.start_date)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="clock-outline" size={20} color="#666" />
              <Text style={styles.infoText}>
                Duración: {formatDuration(event.duration_in_minutes)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="currency-usd" size={20} color="#666" />
              <Text style={styles.infoText}>
                Precio: {formatPrice(event.price)}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="account-group" size={20} color="#666" />
              <Text style={styles.infoText}>
                Capacidad: {event.max_assistance} / {event.event_location?.max_capacity || 'N/A'}
              </Text>
            </View>
          </View>

          {event.tags && event.tags.length > 0 && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.tagsSection}>
                <Text style={styles.sectionTitle}>Etiquetas</Text>
                <View style={styles.tagsContainer}>
                  {event.tags.map((tag) => (
                    <Chip key={tag.id} style={styles.tag}>
                      {tag.name}
                    </Chip>
                  ))}
                </View>
              </View>
            </>
          )}

          {event.event_location && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.locationSection}>
                <Text style={styles.sectionTitle}>Ubicación</Text>
                <View style={styles.locationInfo}>
                  <MaterialCommunityIcons name="map-marker" size={20} color="#666" />
                  <View style={styles.locationDetails}>
                    <Text style={styles.locationName}>{event.event_location.name}</Text>
                    <Text style={styles.locationAddress}>
                      {event.event_location.full_address}
                    </Text>
                    {event.event_location.location && (
                      <Text style={styles.locationArea}>
                        {event.event_location.location.name}, {event.event_location.location.province?.name}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            </>
          )}

          {event.creator_user && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.creatorSection}>
                <Text style={styles.sectionTitle}>Organizador</Text>
                <View style={styles.creatorInfo}>
                  <MaterialCommunityIcons name="account" size={20} color="#666" />
                  <Text style={styles.creatorText}>
                    {event.creator_user.first_name} {event.creator_user.last_name}
                  </Text>
                </View>
              </View>
            </>
          )}

          <Divider style={styles.divider} />

          <View style={styles.enrollmentSection}>
            {isEnrolled ? (
              <Button
                mode="outlined"
                onPress={handleUnenroll}
                style={styles.unenrollButton}
                icon="calendar-remove"
                loading={enrolling}
                disabled={enrolling}
              >
                Cancelar Inscripción
              </Button>
            ) : (
              <Button
                mode="contained"
                onPress={handleEnroll}
                style={styles.enrollButton}
                icon="calendar-plus"
                loading={enrolling}
                disabled={enrolling || !event.enabled_for_enrollment}
              >
                Inscribirse al Evento
              </Button>
            )}
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Participantes ({participants.length})</Title>
          {participants.length > 0 ? (
            participants.map((participant, index) => (
              <List.Item
                key={participant.user.id}
                title={`${participant.user.first_name} ${participant.user.last_name}`}
                description={participant.user.username}
                left={(props) => (
                  <List.Icon {...props} icon="account" />
                )}
                right={() => (
                  <View style={styles.participantStatus}>
                    {participant.attended && (
                      <Chip compact style={styles.attendedChip}>
                        Asistió
                      </Chip>
                    )}
                    {participant.rating && (
                      <Text style={styles.ratingText}>⭐ {participant.rating}</Text>
                    )}
                  </View>
                )}
                style={styles.participantItem}
              />
            ))
          ) : (
            <Text style={styles.noParticipants}>Aún no hay participantes inscritos</Text>
          )}
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#666',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  enabledChip: {
    backgroundColor: '#4caf50',
    alignSelf: 'flex-start',
  },
  chipText: {
    color: 'white',
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  infoSection: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#e3f2fd',
  },
  locationSection: {
    marginBottom: 16,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationDetails: {
    marginLeft: 12,
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  locationAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  locationArea: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  creatorSection: {
    marginBottom: 16,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  creatorText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  enrollmentSection: {
    alignItems: 'center',
  },
  enrollButton: {
    backgroundColor: '#6200ee',
    paddingHorizontal: 32,
  },
  unenrollButton: {
    borderColor: '#f44336',
    paddingHorizontal: 32,
  },
  participantItem: {
    paddingVertical: 8,
  },
  participantStatus: {
    alignItems: 'center',
  },
  attendedChip: {
    backgroundColor: '#4caf50',
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
  },
  noParticipants: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    marginTop: 20,
  },
});

export default EventDetailScreen; 