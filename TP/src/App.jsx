import React, { useState, useEffect } from 'react';
import EventList from './components/EventList';
import SearchBar from './components/SearchBar';
import { COLORS } from './constants/colors';
import './App.css';

const mockEvents = [
  {
    id: 1,
    name: 'Evento React Avanzado',
    description: 'Aprende React como un PRO!',
    start_date: '2025-09-01',
    duration_in_minutes: 120,
    price: 50,
    max_assistance: 25,
    event_location: { name: 'Auditorio A', max_capacity: 50 },
    tags: [{ id: 't1', name: 'React' }, { id: 't2', name: 'Advanced' }],
    creator_user: { first_name: 'Juan', last_name: 'Pérez' },
    enabled_for_enrollment: true,
  },
  // puedes agregar más eventos aquí
];

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    setLoading(true);
    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      // Simula una recarga de datos
      setEvents([...mockEvents]);
      setRefreshing(false);
    }, 1000);
  };

  const onLoadMore = () => {
    alert('Cargar más eventos... (Simulado)');
  };

  const onEnroll = (event) => {
    alert(`Inscribirse a: ${event.name}`);
  };

  const onUnenroll = (event) => {
    alert(`Cancelar inscripción de: ${event.name}`);
  };

  const isEnrolled = (event) => {
    // Lógica de inscripción aquí (simulada)
    return false;
  };

  return (
    <div className="app-container" style={{ backgroundColor: COLORS.background }}>
      <SearchBar 
        value={search} 
        onChangeText={setSearch} 
        onSubmitEditing={() => alert(`Buscar: ${search}`)} 
      />
      <EventList
        events={events}
        loading={loading}
        refreshing={refreshing}
        hasMore={false}
        onRefresh={onRefresh}
        onLoadMore={onLoadMore}
        onEventPress={(event) => alert(`Detalles de: ${event.name}`)}
        onEnroll={onEnroll}
        onUnenroll={onUnenroll}
        isEnrolled={isEnrolled}
        showEnrollment={true}
      />
    </div>
  );
}

export default App;
