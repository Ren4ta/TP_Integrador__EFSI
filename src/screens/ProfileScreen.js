import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Avatar,
  List,
  Divider,
  Text,
  Surface,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      title: 'Mis Eventos',
      icon: 'calendar-check',
      onPress: () => navigation.navigate('MyEvents'),
    },
    {
      title: 'Ubicaciones',
      icon: 'map-marker',
      onPress: () => navigation.navigate('EventLocations'),
    },
    {
      title: 'Configuración',
      icon: 'cog',
      onPress: () => {
        // Aquí podrías navegar a una pantalla de configuración
        Alert.alert('Configuración', 'Función en desarrollo');
      },
    },
    {
      title: 'Ayuda',
      icon: 'help-circle',
      onPress: () => {
        Alert.alert(
          'Ayuda',
          'Esta aplicación te permite explorar y gestionar eventos. Puedes crear eventos, inscribirte a ellos y ver los detalles completos.'
        );
      },
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.header}>
        <Avatar.Text 
          size={80} 
          label={user?.username?.charAt(0).toUpperCase() || 'U'} 
          style={styles.avatar}
        />
        <Title style={styles.name}>
          {user?.username || 'Usuario'}
        </Title>
        <Paragraph style={styles.email}>
          {user?.username || 'usuario@ejemplo.com'}
        </Paragraph>
      </Surface>

      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Información de la Cuenta</Title>
          <List.Item
            title="Email"
            description={user?.username || 'No disponible'}
            left={(props) => <List.Icon {...props} icon="email" />}
            style={styles.listItem}
          />
          <Divider />
          <List.Item
            title="Estado"
            description="Activo"
            left={(props) => <List.Icon {...props} icon="check-circle" />}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Menú</Title>
          {menuItems.map((item, index) => (
            <View key={index}>
              <List.Item
                title={item.title}
                left={(props) => <List.Icon {...props} icon={item.icon} />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={item.onPress}
                style={styles.listItem}
              />
              {index < menuItems.length - 1 && <Divider />}
            </View>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Estadísticas</Title>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="calendar-multiple" size={24} color="#6200ee" />
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Eventos Creados</Text>
            </View>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="account-group" size={24} color="#6200ee" />
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Inscripciones</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="outlined"
        onPress={handleLogout}
        style={styles.logoutButton}
        icon="logout"
        textColor="#f44336"
      >
        Cerrar Sesión
      </Button>

      <View style={styles.footer}>
        <Text style={styles.version}>Versión 1.0.0</Text>
        <Text style={styles.copyright}>© 2024 Eventos App</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: 'white',
    elevation: 2,
  },
  avatar: {
    backgroundColor: '#6200ee',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  listItem: {
    paddingVertical: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  logoutButton: {
    margin: 16,
    borderColor: '#f44336',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  version: {
    fontSize: 12,
    color: '#999',
  },
  copyright: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});

export default ProfileScreen; 