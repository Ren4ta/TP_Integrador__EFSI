import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import EventsListScreen from './EventsListScreen';
import MyEventsScreen from './MyEventsScreen';
import ProfileScreen from './ProfileScreen';
import EventLocationsScreen from './EventLocationsScreen';

const Tab = createBottomTabNavigator();

const HomeScreen = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Events') {
            iconName = focused ? 'calendar-multiple' : 'calendar-multiple-outline';
          } else if (route.name === 'MyEvents') {
            iconName = focused ? 'calendar-check' : 'calendar-check-outline';
          } else if (route.name === 'Locations') {
            iconName = focused ? 'map-marker' : 'map-marker-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'account' : 'account-outline';
          }

          return (
            <MaterialCommunityIcons name={iconName} size={size} color={color} />
          );
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#6200ee',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Events" 
        component={EventsListScreen} 
        options={{ title: 'Eventos' }}
      />
      <Tab.Screen 
        name="MyEvents" 
        component={MyEventsScreen} 
        options={{ title: 'Mis Eventos' }}
      />
      <Tab.Screen 
        name="Locations" 
        component={EventLocationsScreen} 
        options={{ title: 'Ubicaciones' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
};

export default HomeScreen; 