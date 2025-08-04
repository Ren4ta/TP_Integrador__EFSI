import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, EventProvider } from './src/contexts';

// Screens
import {
  LoginScreen,
  RegisterScreen,
  HomeScreen,
  EventDetailScreen,
  CreateEventScreen,
  EditEventScreen,
  MyEventsScreen,
  ProfileScreen,
  EventLocationsScreen,
} from './src/screens';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <EventProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator
              initialRouteName="Login"
              screenOptions={{
                headerStyle: {
                  backgroundColor: '#6200ee',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            >
              <Stack.Screen 
                name="Login" 
                component={LoginScreen} 
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="Register" 
                component={RegisterScreen} 
                options={{ title: 'Registro' }}
              />
              <Stack.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="EventDetail" 
                component={EventDetailScreen} 
                options={{ title: 'Detalle del Evento' }}
              />
              <Stack.Screen 
                name="CreateEvent" 
                component={CreateEventScreen} 
                options={{ title: 'Crear Evento' }}
              />
              <Stack.Screen 
                name="EditEvent" 
                component={EditEventScreen} 
                options={{ title: 'Editar Evento' }}
              />
              <Stack.Screen 
                name="MyEvents" 
                component={MyEventsScreen} 
                options={{ title: 'Mis Eventos' }}
              />
              <Stack.Screen 
                name="Profile" 
                component={ProfileScreen} 
                options={{ title: 'Perfil' }}
              />
              <Stack.Screen 
                name="EventLocations" 
                component={EventLocationsScreen} 
                options={{ title: 'Ubicaciones' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </EventProvider>
      </AuthProvider>
    </PaperProvider>
  );
} 