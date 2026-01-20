import { create } from 'zustand';
import type { FlightState } from '../models/flightState';

export const useFlightStore = create<FlightState>((set, get) => ({
  flights: [],
  airlines: {},
  filteredFlights: [],
  isInitial: true,
  isLoading: false,
  error: null,

  setFlights: (flights, airlines) => set({ 
    flights, 
    airlines, 
    filteredFlights: flights,
    isInitial: false
  }),

  setLoading: (status) => set({ isLoading: status }),

  setError: (message) => set({ 
    error: message, 
    isLoading: false, 
    isInitial: false
  }),

  applyFilters: (criteria) => {
    const { flights } = get();
    
    const filtered = flights.filter((flight) => {
      const priceMatch = parseFloat(flight.price.total) <= criteria.maxPrice;
      const stopsMatch = criteria.stops === 'all' || 
                         flight.itineraries[0].segments.length - 1 === Number(criteria.stops);
      const airlineMatch = criteria.airline === 'all' || 
                           flight.validatingAirlineCodes.includes(criteria.airline);
      
      return priceMatch && stopsMatch && airlineMatch;
    });

    set({ filteredFlights: filtered });
  },
}));