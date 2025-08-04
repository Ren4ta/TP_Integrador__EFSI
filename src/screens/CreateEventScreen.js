import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  TextInput,
  Button,
  Title,
  Surface,
  Switch,
  Text,
  HelperText,
} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useEvent } from '../contexts/EventContext';

const CreateEventScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [maxAssistance, setMaxAssistance] = useState('');
  const [enabledForEnrollment, setEnabledForEnrollment] = useState(true);
  const [idEventLocation, setIdEventLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const { createEvent } = useEvent();

  const validateForm = () => {
    if (!name.trim() || name.length < 3) {
      Alert.alert('Error', 'El nombre debe tener al menos 3 caracteres');
      return false;
    }

    if (!description.trim() || description.length < 3) {
      Alert.alert('Error', 'La descripción debe tener al menos 3 caracteres');
      return false;
    }

    if (!duration || parseInt(duration) <= 0) {
      Alert.alert('Error', 'La duración debe ser mayor a 0');
      return false;
    }

    if (!price || parseInt(price) < 0) {
      Alert.alert('Error', 'El precio no puede ser negativo');
      return false;
    }

    if (!maxAssistance || parseInt(maxAssistance) <= 0) {
      Alert.alert('Error', 'La capacidad máxima debe ser mayor a 0');
      return false;
    }

    if (!idEventLocation) {
      Alert.alert('Error', 'Debes seleccionar una ubicación');
      return false;
    }

    return true;
  };

  const handleCreateEvent = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const eventData = {
        name: name.trim(),
        description: description.trim(),
        start_date: startDate.toISOString(),
        duration_in_minutes: parseInt(duration),
        price: price,
        enabled_for_enrollment: enabledForEnrollment ? "1" : "0",
        max_assistance: parseInt(maxAssistance),
        id_event_location: parseInt(idEventLocation),
      };

      const result = await createEvent(eventData);
      if (result.success) {
        Alert.alert(
          'Éxito',
          'Evento creado exitosamente',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      Alert.alert('Error', 'Error al crear el evento');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setStartDate(selectedDate);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Surface style={styles.surface}>
          <Title style={styles.title}>Crear Nuevo Evento</Title>

          <TextInput
            label="Nombre del Evento"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
            maxLength={100}
          />
          <HelperText type="info">
            Mínimo 3 caracteres
          </HelperText>

          <TextInput
            label="Descripción"
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            style={styles.input}
            multiline
            numberOfLines={4}
            maxLength={500}
          />
          <HelperText type="info">
            Mínimo 3 caracteres
          </HelperText>

          <Button
            mode="outlined"
            onPress={() => setShowDatePicker(true)}
            style={styles.dateButton}
            icon="calendar"
          >
            {formatDate(startDate)}
          </Button>
          <HelperText type="info">
            Fecha y hora del evento
          </HelperText>

          {showDatePicker && (
            <DateTimePicker
              value={startDate}
              mode="datetime"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}

          <TextInput
            label="Duración (minutos)"
            value={duration}
            onChangeText={setDuration}
            mode="outlined"
            style={styles.input}
            keyboardType="numeric"
          />
          <HelperText type="info">
            Duración en minutos
          </HelperText>

          <TextInput
            label="Precio"
            value={price}
            onChangeText={setPrice}
            mode="outlined"
            style={styles.input}
            keyboardType="numeric"
            left={<TextInput.Icon icon="currency-usd" />}
          />
          <HelperText type="info">
            Precio de la entrada
          </HelperText>

          <TextInput
            label="Capacidad Máxima"
            value={maxAssistance}
            onChangeText={setMaxAssistance}
            mode="outlined"
            style={styles.input}
            keyboardType="numeric"
            left={<TextInput.Icon icon="account-group" />}
          />
          <HelperText type="info">
            Número máximo de participantes
          </HelperText>

          <TextInput
            label="ID de Ubicación"
            value={idEventLocation}
            onChangeText={setIdEventLocation}
            mode="outlined"
            style={styles.input}
            keyboardType="numeric"
            left={<TextInput.Icon icon="map-marker" />}
          />
          <HelperText type="info">
            ID de la ubicación del evento
          </HelperText>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>
              Habilitado para inscripciones
            </Text>
            <Switch
              value={enabledForEnrollment}
              onValueChange={setEnabledForEnrollment}
              color="#6200ee"
            />
          </View>

          <Button
            mode="contained"
            onPress={handleCreateEvent}
            style={styles.button}
            loading={loading}
            disabled={loading}
            icon="plus"
          >
            Crear Evento
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}
          >
            Cancelar
          </Button>
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 16,
  },
  surface: {
    padding: 20,
    borderRadius: 10,
    elevation: 4,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#6200ee',
  },
  input: {
    marginBottom: 8,
  },
  dateButton: {
    marginBottom: 8,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    marginTop: 20,
    marginBottom: 10,
    paddingVertical: 8,
    backgroundColor: '#6200ee',
  },
  cancelButton: {
    marginTop: 10,
  },
});

export default CreateEventScreen; 