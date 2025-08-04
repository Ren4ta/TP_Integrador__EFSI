import React, { createContext, useState, useContext } from 'react';
import { api } from '../services/api';

const EventContext = createContext({});

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
};

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchEvents = async (filters = {}, page = 1, append = false) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (filters.name) params.append('name', filters.name);
      if (filters.startdate) params.append('startdate', filters.startdate);
      if (filters.tag) params.append('tag', filters.tag);
      
      const response = await api.get(`/api/event/?${params.toString()}`);
      
      if (append) {
        setEvents(prev => [...prev, ...response.data.collection]);
      } else {
        setEvents(response.data.collection);
      }
      
      setCurrentPage(page);
      setHasMore(response.data.collection.length > 0);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEventById = async (id) => {
    try {
      const response = await api.get(`/api/event/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching event:', error);
      throw error;
    }
  };

  const createEvent = async (eventData) => {
    try {
      const response = await api.post('/api/event/', eventData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error creating event:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al crear evento' 
      };
    }
  };

  const updateEvent = async (eventData) => {
    try {
      const response = await api.put('/api/event/', eventData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error updating event:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al actualizar evento' 
      };
    }
  };

  const deleteEvent = async (id) => {
    try {
      await api.delete(`/api/event/${id}`);
      return { success: true };
    } catch (error) {
      console.error('Error deleting event:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al eliminar evento' 
      };
    }
  };

  const enrollInEvent = async (eventId) => {
    try {
      await api.post(`/api/event/${eventId}/enrollment/`);
      return { success: true };
    } catch (error) {
      console.error('Error enrolling in event:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al inscribirse' 
      };
    }
  };

  const unenrollFromEvent = async (eventId) => {
    try {
      await api.delete(`/api/event/${eventId}/enrollment/`);
      return { success: true };
    } catch (error) {
      console.error('Error unenrolling from event:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al cancelar inscripción' 
      };
    }
  };

  const fetchEventParticipants = async (eventId) => {
    try {
      const response = await api.get(`/api/event/${eventId}/participants`);
      return response.data.collection;
    } catch (error) {
      console.error('Error fetching participants:', error);
      throw error;
    }
  };

  const value = {
    events,
    loading,
    currentPage,
    hasMore,
    fetchEvents,
    fetchEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    enrollInEvent,
    unenrollFromEvent,
    fetchEventParticipants,
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
}; 